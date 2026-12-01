import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import express from 'express';
import { createPayPalRouter } from '../server/paypalRouter.ts';
import { type StoredPaymentTransaction, validatePaymentInput } from '../server/paypalService.ts';

function startMockPayPalApi() {
  const state = {
    captureCallCount: 0,
    lastCreatePayload: null as Record<string, unknown> | null,
    nextCaptureBehavior: 'COMPLETED' as
      | 'COMPLETED'
      | 'DECLINED'
      | 'AMOUNT_MISMATCH'
      | 'PENDING_CURRENCY',
    webhookVerifyBehavior: 'SUCCESS' as 'SUCCESS' | 'FAILURE' | 'HTTP_ERROR',
    lastWebhookVerifyPayload: null as Record<string, unknown> | null,
    orders: new Map<string, { amount: string; currency: string; captureId: string }>(),
  };

  const mockApp = express();
  mockApp.use(express.json());
  mockApp.use(express.urlencoded({ extended: false }));

  mockApp.post('/v1/oauth2/token', (req, res) => {
    const auth = req.headers.authorization || '';
    if (!auth.startsWith('Basic ')) {
      res.status(401).json({ error: 'invalid_client' });
      return;
    }
    res.json({ access_token: 'mock-sandbox-access-token', expires_in: 3600 });
  });

  mockApp.post('/v2/checkout/orders', (req, res) => {
    state.lastCreatePayload = req.body;
    const pu = req.body.purchase_units?.[0];
    const orderId = `MOCK-PP-ORDER-${state.orders.size + 1}`;
    const captureId = `MOCK-TX-${state.orders.size + 1}`;
    state.orders.set(orderId, {
      amount: pu.amount.value,
      currency: pu.amount.currency_code,
      captureId,
    });
    res.status(201).json({
      id: orderId,
      status: 'CREATED',
      links: [
        {
          rel: 'approve',
          href: `https://www.sandbox.paypal.com/checkoutnow?token=${orderId}`,
        },
      ],
    });
  });

  mockApp.post('/v2/checkout/orders/:orderId/capture', (req, res) => {
    state.captureCallCount += 1;
    const order = state.orders.get(req.params.orderId);
    if (!order) {
      res.status(404).json({ message: 'RESOURCE_NOT_FOUND' });
      return;
    }

    if (state.nextCaptureBehavior === 'DECLINED') {
      res.status(422).json({
        name: 'UNPROCESSABLE_ENTITY',
        details: [
          {
            issue: 'INSTRUMENT_DECLINED',
            description: 'The instrument presented was declined.',
          },
        ],
      });
      return;
    }

    const isPendingCurrency = state.nextCaptureBehavior === 'PENDING_CURRENCY';
    const capturedAmount =
      state.nextCaptureBehavior === 'AMOUNT_MISMATCH' ? '0.01' : order.amount;

    res.status(201).json({
      id: req.params.orderId,
      status: 'COMPLETED',
      payer: { email_address: 'buyer@example.com.au' },
      purchase_units: [
        {
          payments: {
            captures: [
              {
                id: order.captureId,
                status: isPendingCurrency ? 'PENDING' : 'COMPLETED',
                ...(isPendingCurrency
                  ? {
                      status_details: {
                        reason: 'RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION',
                      },
                    }
                  : {}),
                amount: {
                  currency_code: order.currency,
                  value: capturedAmount,
                },
              },
            ],
          },
        },
      ],
    });
  });

  mockApp.post('/v1/notifications/verify-webhook-signature', (req, res) => {
    state.lastWebhookVerifyPayload = req.body;
    if (state.webhookVerifyBehavior === 'HTTP_ERROR') {
      res.status(500).json({ message: 'VERIFY_SERVICE_UNAVAILABLE' });
      return;
    }
    res.json({
      verification_status:
        state.webhookVerifyBehavior === 'SUCCESS' ? 'SUCCESS' : 'FAILURE',
    });
  });

  return new Promise<{ baseUrl: string; state: typeof state; close: () => Promise<void> }>(
    (resolve) => {
      const server = mockApp.listen(0, '127.0.0.1', () => {
        const addr = server.address() as { port: number };
        resolve({
          baseUrl: `http://127.0.0.1:${addr.port}`,
          state,
          close: () => new Promise<void>((r) => server.close(() => r())),
        });
      });
    }
  );
}

function startAppServer(opts: {
  apiBaseUrl: string;
  clientId?: string;
  clientSecret?: string;
  webhookId?: string;
  storageFile: string;
  onPaymentCompleted?: (record: StoredPaymentTransaction) => Promise<void>;
}) {
  const app = express();
  app.use(
    '/api/paypal',
    createPayPalRouter({
      clientId: opts.clientId ?? 'test-sandbox-client-id',
      clientSecret: opts.clientSecret ?? 'test-sandbox-secret-key',
      webhookId: opts.webhookId ?? '',
      mode: 'sandbox',
      apiBaseUrl: opts.apiBaseUrl,
      storageFile: opts.storageFile,
      disableEmailNotification: !opts.onPaymentCompleted,
      onPaymentCompleted: opts.onPaymentCompleted,
    })
  );

  return new Promise<{ baseUrl: string; close: () => Promise<void> }>((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address() as { port: number };
      resolve({
        baseUrl: `http://127.0.0.1:${addr.port}`,
        close: () => new Promise<void>((r) => server.close(() => r())),
      });
    });
  });
}

function buildWebhookHeaders(overrides: Record<string, string> = {}) {
  return {
    'Content-Type': 'application/json',
    'paypal-auth-algo': 'SHA256withRSA',
    'paypal-cert-url': 'https://api.sandbox.paypal.com/v1/notifications/certs/CERT-360caa42-fca2a594',
    'paypal-transmission-id': 'tx-12345-67890',
    'paypal-transmission-sig': 'mock-signature-base64',
    'paypal-transmission-time': new Date().toISOString(),
    ...overrides,
  };
}

function extractCookies(headers: Headers): string {
  const setCookies = headers.getSetCookie();
  return setCookies.map((c) => c.split(';')[0]).join('; ');
}

const VALID_CUSTOMER_FORM = {
  customerName: 'Alex Taylor',
  businessName: 'Gold Coast Coastal Co',
  businessAddress: '10 Surfers Paradise Blvd, Surfers Paradise QLD 4217',
  websiteLink: 'https://example.com.au',
  emailAddress: 'alex@coastalco.com.au',
  phoneNumber: '0485 921 955',
  projectDetails: 'Custom Laravel and React eCommerce website deposit invoice',
  amount: '1450.50',
  currency: 'AUD',
};

test('validates customer details, Australian phones, and decimal AUD amounts', () => {
  const bad = validatePaymentInput({
    ...VALID_CUSTOMER_FORM,
    emailAddress: 'invalid-email',
    phoneNumber: '123',
    amount: '-50.00',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.emailAddress);
  assert.ok(bad.errors.phoneNumber);
  assert.ok(bad.errors.amount);

  const threeDecimals = validatePaymentInput({
    ...VALID_CUSTOMER_FORM,
    amount: '99.999',
  });
  assert.equal(threeDecimals.valid, false);
  assert.ok(threeDecimals.errors.amount);

  const ok = validatePaymentInput(VALID_CUSTOMER_FORM);
  assert.equal(ok.valid, true);
  assert.equal(ok.normalized?.amount, '1450.50');
  assert.equal(ok.normalized?.currency, 'AUD');
});

test('never exposes client secret and returns 503 when merchant credentials missing', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cd-pp-'));
  const storageFile = path.join(tmpDir, 'tx.json');
  const appSrv = await startAppServer({
    apiBaseUrl: 'http://127.0.0.1:1',
    clientId: '',
    clientSecret: '',
    storageFile,
  });

  try {
    const cfgRes = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    assert.equal(cfgRes.status, 200);
    const cfg = await cfgRes.json();
    assert.equal(cfg.configured, false);
    assert.equal('clientSecret' in cfg, false);

    const cookieHeader = extractCookies(cfgRes.headers);
    const createRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    assert.equal(createRes.status, 503);
    const errBody = await createRes.json();
    assert.equal(errBody.code, 'PAYPAL_NOT_CONFIGURED');
  } finally {
    await appSrv.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('full PayPal Sandbox order creation, server capture, duplicate guard, and ownership verification', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cd-pp-'));
  const storageFile = path.join(tmpDir, 'tx.json');
  const mockPayPal = await startMockPayPalApi();
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    storageFile,
  });

  try {
    // 1. Fetch CSRF & session cookie
    const cfgRes = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cfg = await cfgRes.json();
    assert.equal(cfg.configured, true);
    assert.equal(cfg.mode, 'sandbox');
    const cookieHeader = extractCookies(cfgRes.headers);

    // 2. Reject missing CSRF token
    const noCsrfRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    assert.equal(noCsrfRes.status, 403);

    // 3. Create PayPal order with dynamic AUD amount
    const createRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    assert.equal(createRes.status, 201);
    const order = await createRes.json();
    assert.match(order.paymentReference, /^CD-PAY-\d{8}-[A-F0-9]{6}$/);
    assert.ok(order.paypalOrderId);
    assert.match(order.approveUrl, /sandbox\.paypal\.com\/checkoutnow/);

    // Receipt must not be accessible before verified server capture
    const uncapturedReceiptRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/transactions/${order.paymentReference}`,
      { headers: { Cookie: cookieHeader } }
    );
    assert.equal(uncapturedReceiptRes.status, 409);

    // Reject capture from different browser session (no ownership cookie)
    const otherCfgRes = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const otherCfg = await otherCfgRes.json();
    const otherCookie = extractCookies(otherCfgRes.headers);
    const stolenCaptureRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${order.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': otherCfg.csrfToken, Cookie: otherCookie },
      }
    );
    assert.equal(stolenCaptureRes.status, 403);

    // 4. Valid server-side capture
    const capRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${order.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
      }
    );
    assert.equal(capRes.status, 200);
    const capBody = await capRes.json();
    assert.equal(capBody.alreadyCaptured, false);
    assert.equal(capBody.receipt.status, 'COMPLETED');
    assert.equal(capBody.receipt.amount, '1450.50');
    assert.equal(capBody.receipt.currency, 'AUD');
    assert.equal(capBody.receipt.customerName, VALID_CUSTOMER_FORM.customerName);
    assert.equal(mockPayPal.state.captureCallCount, 1);

    // 5. Duplicate capture must not re-call PayPal capture endpoint
    const dupRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${order.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
      }
    );
    assert.equal(dupRes.status, 200);
    const dupBody = await dupRes.json();
    assert.equal(dupBody.alreadyCaptured, true);
    assert.equal(mockPayPal.state.captureCallCount, 1);

    // 6. Verified receipt fetch works cleanly for owner
    const receiptRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/transactions/${order.paymentReference}`,
      { headers: { Cookie: cookieHeader } }
    );
    assert.equal(receiptRes.status, 200);
    const receiptData = await receiptRes.json();
    assert.equal(receiptData.receipt.transactionId, capBody.receipt.transactionId);

    // 7. Test declined payment flow
    mockPayPal.state.nextCaptureBehavior = 'DECLINED';
    const declinedCreateRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ ...VALID_CUSTOMER_FORM, amount: '299.00' }),
    });
    const declinedOrder = await declinedCreateRes.json();
    const declinedCapRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${declinedOrder.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
      }
    );
    assert.equal(declinedCapRes.status, 422);

    // 8. Test cancelled payment flow
    const cancelCreateRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ ...VALID_CUSTOMER_FORM, amount: '99.00' }),
    });
    const cancelOrder = await cancelCreateRes.json();
    const cancelRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${cancelOrder.paypalOrderId}/cancel`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': cfg.csrfToken,
          Cookie: cookieHeader,
        },
        body: JSON.stringify({ status: 'CANCELLED', reason: 'User cancelled' }),
      }
    );
    assert.equal(cancelRes.status, 200);

    // Cancelled order cannot be captured later
    mockPayPal.state.nextCaptureBehavior = 'COMPLETED';
    const capCancelledRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${cancelOrder.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
      }
    );
    assert.equal(capCancelledRes.status, 409);

    // 9. Server-side amount integrity check
    mockPayPal.state.nextCaptureBehavior = 'AMOUNT_MISMATCH';
    const mismatchCreateRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ ...VALID_CUSTOMER_FORM, amount: '500.00' }),
    });
    const mismatchOrder = await mismatchCreateRes.json();
    const mismatchCapRes = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${mismatchOrder.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
      }
    );
    assert.equal(mismatchCapRes.status, 422);
    const mismatchErr = await mismatchCapRes.json();
    assert.equal(mismatchErr.code, 'AMOUNT_MISMATCH');
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('preserves local dev return_url while using APP_URL for production hosts', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cd-pp-'));
  const storageFile = path.join(tmpDir, 'tx.json');
  const mockPayPal = await startMockPayPalApi();
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    storageFile,
  });

  const prevAppUrl = process.env.APP_URL;
  process.env.APP_URL = 'https://chinedigital.com.au';

  try {
    const cfgRes = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cfg = await cfgRes.json();
    const cookieHeader = extractCookies(cfgRes.headers);

    // Localhost/LAN request keeps its own origin for PayPal return_url
    const localRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'http://192.168.1.13:3000',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    assert.equal(localRes.status, 201);
    const localCtx = mockPayPal.state.lastCreatePayload?.application_context as { return_url?: string };
    assert.ok(localCtx?.return_url?.startsWith('http://192.168.1.13:3000/make-payment'));

    // Tunnel hosts (trycloudflare / ngrok) keep their own origin for PayPal return_url
    const tunnelRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://biggest-silver-phys-continually.trycloudflare.com',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    assert.equal(tunnelRes.status, 201);
    const tunnelCtx = mockPayPal.state.lastCreatePayload?.application_context as { return_url?: string };
    assert.ok(
      tunnelCtx?.return_url?.startsWith(
        'https://biggest-silver-phys-continually.trycloudflare.com/make-payment'
      )
    );

    // Public host request respects configured APP_URL
    const prodRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://staging.chinedigital.com.au',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    assert.equal(prodRes.status, 201);
    const prodCtx = mockPayPal.state.lastCreatePayload?.application_context as { return_url?: string };
    assert.ok(prodCtx?.return_url?.startsWith('https://chinedigital.com.au/make-payment'));
  } finally {
    if (prevAppUrl === undefined) delete process.env.APP_URL;
    else process.env.APP_URL = prevAppUrl;
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('sends notification email with full projectDetails once per verified capture and tolerates mail errors', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cd-pp-'));
  const storageFile = path.join(tmpDir, 'tx.json');
  const mockPayPal = await startMockPayPalApi();
  const notified: StoredPaymentTransaction[] = [];
  let shouldFailEmail = false;

  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    storageFile,
    onPaymentCompleted: async (record) => {
      if (shouldFailEmail) {
        throw new Error('Transient SMTP error');
      }
      notified.push(record);
    },
  });

  try {
    const cfgRes = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cfg = await cfgRes.json();
    const cookieHeader = extractCookies(cfgRes.headers);

    const longDetails =
      'Complete custom eCommerce build + Laravel API integration + 12-month hosting & technical SEO retainer invoice #4021.';
    const createRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify({
        ...VALID_CUSTOMER_FORM,
        projectDetails: longDetails,
      }),
    });
    assert.equal(createRes.status, 201);
    const order = await createRes.json();
    // Creating order alone does not fire completion email
    assert.equal(notified.length, 0);

    // Capturing order triggers notification exactly once with full projectDetails
    const capRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders/${order.paypalOrderId}/capture`, {
      method: 'POST',
      headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
    });
    assert.equal(capRes.status, 200);
    assert.equal(notified.length, 1);
    assert.equal(notified[0].projectDetails, longDetails);
    assert.equal(notified[0].amount, '1450.50');
    assert.equal(notified[0].status, 'COMPLETED');

    // Duplicate capture must NOT send duplicate email
    const dupRes = await fetch(`${appSrv.baseUrl}/api/paypal/orders/${order.paypalOrderId}/capture`, {
      method: 'POST',
      headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
    });
    assert.equal(dupRes.status, 200);
    assert.equal(notified.length, 1);

    // Email failure after successful PayPal capture must still return verified receipt cleanly
    shouldFailEmail = true;
    const secondCreate = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ ...VALID_CUSTOMER_FORM, amount: '250.00' }),
    });
    const secondOrder = await secondCreate.json();
    const secondCap = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${secondOrder.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
      }
    );
    assert.equal(secondCap.status, 200);
    const secondBody = await secondCap.json();
    assert.equal(secondBody.receipt.status, 'COMPLETED');
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('webhook config fails closed without PAYPAL_WEBHOOK_ID and never exposes webhookId', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'paypal-wh-cfg-'));
  const storageFile = path.join(tmpDir, 'transactions.json');
  const mockPayPal = await startMockPayPalApi();
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    storageFile,
  });

  try {
    const cfgResp = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    assert.equal(cfgResp.status, 200);
    const cfg = await cfgResp.json();
    assert.equal(cfg.webhookConfigured, false);
    assert.equal('webhookId' in cfg, false);

    const whResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders(),
      body: JSON.stringify({
        id: 'EVT-UNCONFIGURED-1',
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        resource: {},
      }),
    });
    assert.equal(whResp.status, 503);
    const whErr = await whResp.json();
    assert.equal(whErr.code, 'WEBHOOK_NOT_CONFIGURED');
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('webhook rejects missing headers, invalid JSON, and invalid PayPal signature', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'paypal-wh-auth-'));
  const storageFile = path.join(tmpDir, 'transactions.json');
  const mockPayPal = await startMockPayPalApi();
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    webhookId: 'WH-TEST-SANDBOX-123',
    storageFile,
  });

  try {
    const cfgResp = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cfg = await cfgResp.json();
    assert.equal(cfg.webhookConfigured, true);
    assert.equal('webhookId' in cfg, false);

    // Missing required signature header -> 400
    const missingHdrResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'EVT-1', event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: {} }),
    });
    assert.equal(missingHdrResp.status, 400);
    assert.equal((await missingHdrResp.json()).code, 'WEBHOOK_HEADERS_MISSING');

    // Invalid JSON -> 400
    const badJsonResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders(),
      body: '{not-valid-json',
    });
    assert.equal(badJsonResp.status, 400);
    assert.equal((await badJsonResp.json()).code, 'WEBHOOK_INVALID_JSON');

    // Invalid cryptographic signature -> 401
    mockPayPal.state.webhookVerifyBehavior = 'FAILURE';
    const badSigResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders(),
      body: JSON.stringify({ id: 'EVT-2', event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: {} }),
    });
    assert.equal(badSigResp.status, 401);
    assert.equal((await badSigResp.json()).code, 'WEBHOOK_SIGNATURE_INVALID');
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('PAYMENT.CAPTURE.COMPLETED recovers uncaptured order once and deduplicates repeat events & emails', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'paypal-wh-ok-'));
  const storageFile = path.join(tmpDir, 'transactions.json');
  const mockPayPal = await startMockPayPalApi();
  let emailCount = 0;
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    webhookId: 'WH-TEST-SANDBOX-123',
    storageFile,
    onPaymentCompleted: async () => {
      emailCount += 1;
    },
  });

  try {
    // Order 1: Completed asynchronously by webhook (user closed browser before /capture)
    const cfgResp1 = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cookie1 = extractCookies(cfgResp1.headers);
    const cfg1 = await cfgResp1.json();

    const createResp1 = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg1.csrfToken,
        Cookie: cookie1,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    const order1 = await createResp1.json();

    const rawWebhookPayload = JSON.stringify({
      id: 'WH-EVT-COMPLETE-1',
      event_type: 'PAYMENT.CAPTURE.COMPLETED',
      resource: {
        id: 'CAP-WH-RECOVERY-1',
        amount: { currency_code: 'AUD', value: '1450.50' },
        supplementary_data: { related_ids: { order_id: order1.paypalOrderId } },
        update_time: '2026-12-01T10:30:00Z',
      },
    });

    const whResp1 = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-recover-1' }),
      body: rawWebhookPayload,
    });
    assert.equal(whResp1.status, 200);
    const whBody1 = await whResp1.json();
    assert.equal(whBody1.verified, true);
    assert.equal(whBody1.matchedOrderId, order1.paypalOrderId);
    assert.equal(whBody1.transactionStatus, 'COMPLETED');
    assert.equal(whBody1.duplicate, false);
    assert.equal(emailCount, 1);

    assert.equal(mockPayPal.state.lastWebhookVerifyPayload?.webhook_id, 'WH-TEST-SANDBOX-123');
    assert.equal(mockPayPal.state.lastWebhookVerifyPayload?.transmission_id, 'tx-recover-1');

    // Duplicate delivery of the exact same webhook event -> duplicate: true, no second email
    const whDupResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-recover-dup' }),
      body: rawWebhookPayload,
    });
    assert.equal(whDupResp.status, 200);
    const whDupBody = await whDupResp.json();
    assert.equal(whDupBody.duplicate, true);
    assert.equal(emailCount, 1);

    // Verified receipt now resolves cleanly for the customer session
    const txResp = await fetch(`${appSrv.baseUrl}/api/paypal/transactions/${order1.paymentReference}`, {
      headers: { Cookie: cookie1 },
    });
    assert.equal(txResp.status, 200);
    const txBody = await txResp.json();
    assert.equal(txBody.receipt.transactionId, 'CAP-WH-RECOVERY-1');

    // Order 2: Synchronous /capture completes & emails once, then webhook does NOT send a duplicate email
    const createResp2 = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg1.csrfToken,
        Cookie: cookie1,
      },
      body: JSON.stringify({ ...VALID_CUSTOMER_FORM, amount: '320.00' }),
    });
    const order2 = await createResp2.json();

    const capResp2 = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${order2.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg1.csrfToken, Cookie: cookie1 },
      }
    );
    assert.equal(capResp2.status, 200);
    const capBody2 = await capResp2.json();
    assert.equal(emailCount, 2);

    const whAfterCapResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-after-cap' }),
      body: JSON.stringify({
        id: 'WH-EVT-COMPLETE-2',
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        resource: {
          id: capBody2.receipt.transactionId,
          amount: { currency_code: 'AUD', value: '320.00' },
          supplementary_data: { related_ids: { order_id: order2.paypalOrderId } },
        },
      }),
    });
    assert.equal(whAfterCapResp.status, 200);
    assert.equal((await whAfterCapResp.json()).transactionStatus, 'COMPLETED');
    assert.equal(emailCount, 2);

    // Refund webhook updates completed order status via capture link fallback
    const refundResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-refund-2' }),
      body: JSON.stringify({
        id: 'WH-EVT-REFUND-2',
        event_type: 'PAYMENT.CAPTURE.REFUNDED',
        resource: {
          id: 'REFUND-999',
          links: [
            {
              rel: 'up',
              href: `https://api.sandbox.paypal.com/v2/payments/captures/${capBody2.receipt.transactionId}`,
              method: 'GET',
            },
          ],
        },
      }),
    });
    assert.equal(refundResp.status, 200);
    const refundBody = await refundResp.json();
    assert.equal(refundBody.matchedOrderId, order2.paypalOrderId);
    assert.equal(refundBody.transactionStatus, 'REFUNDED');
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('webhook rejects captured amount tampering with 422 AMOUNT_MISMATCH', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'paypal-wh-tamper-'));
  const storageFile = path.join(tmpDir, 'transactions.json');
  const mockPayPal = await startMockPayPalApi();
  let emailCount = 0;
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    webhookId: 'WH-TEST-SANDBOX-123',
    storageFile,
    onPaymentCompleted: async () => {
      emailCount += 1;
    },
  });

  try {
    const cfgResp = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cookieHeader = extractCookies(cfgResp.headers);
    const cfg = await cfgResp.json();

    const createResp = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    const order = await createResp.json();

    const whResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-tamper-1' }),
      body: JSON.stringify({
        id: 'WH-EVT-TAMPER-1',
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        resource: {
          id: 'CAP-TAMPER-1',
          amount: { currency_code: 'AUD', value: '0.01' },
          supplementary_data: { related_ids: { order_id: order.paypalOrderId } },
        },
      }),
    });
    assert.equal(whResp.status, 422);
    const whErr = await whResp.json();
    assert.equal(whErr.code, 'AMOUNT_MISMATCH');
    assert.equal(emailCount, 0);
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('webhook enforces 5-minute replay freshness, rejects malformed events, and handles voided & custom_id fallback', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'paypal-wh-replay-'));
  const storageFile = path.join(tmpDir, 'transactions.json');
  const mockPayPal = await startMockPayPalApi();
  let emailCount = 0;
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    webhookId: 'WH-TEST-SANDBOX-123',
    storageFile,
    onPaymentCompleted: async () => {
      emailCount += 1;
    },
  });

  try {
    // 1. Invalid paypal-transmission-time format -> 400
    const badTimeResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-time': 'not-a-timestamp' }),
      body: JSON.stringify({ id: 'EVT-BADTIME-1', event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: {} }),
    });
    assert.equal(badTimeResp.status, 400);
    assert.equal((await badTimeResp.json()).code, 'WEBHOOK_TIMESTAMP_INVALID');

    // 2. Stale replay transmission timestamp (> 5 minutes old) -> 401
    const staleTime = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const replayResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-time': staleTime }),
      body: JSON.stringify({ id: 'EVT-STALE-1', event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: {} }),
    });
    assert.equal(replayResp.status, 401);
    assert.equal((await replayResp.json()).code, 'WEBHOOK_REPLAY_EXPIRED');

    // 3. Malformed payload missing id or event_type -> 400
    const malformedResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders(),
      body: JSON.stringify({ resource: {} }),
    });
    assert.equal(malformedResp.status, 400);
    assert.equal((await malformedResp.json()).code, 'WEBHOOK_MALFORMED');

    // Setup session & two orders
    const cfgResp = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cookieHeader = extractCookies(cfgResp.headers);
    const cfg = await cfgResp.json();

    const createCustom = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    const orderCustom = await createCustom.json();

    // 4. PAYMENT.CAPTURE.COMPLETED matching solely via resource.custom_id (paymentReference)
    const customWhResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-custom-id-1' }),
      body: JSON.stringify({
        id: 'WH-EVT-CUSTOM-1',
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        resource: {
          id: 'CAP-BY-CUSTOM-ID-1',
          custom_id: orderCustom.paymentReference,
          amount: { currency_code: 'AUD', value: '1450.50' },
        },
      }),
    });
    assert.equal(customWhResp.status, 200);
    const customWhBody = await customWhResp.json();
    assert.equal(customWhBody.matchedOrderId, orderCustom.paypalOrderId);
    assert.equal(customWhBody.transactionStatus, 'COMPLETED');
    assert.equal(emailCount, 1);

    // 5. CHECKOUT.ORDER.VOIDED transitions CREATED -> FAILED
    const createVoid = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ ...VALID_CUSTOMER_FORM, amount: '90.00' }),
    });
    const orderVoid = await createVoid.json();

    const voidWhResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-void-1' }),
      body: JSON.stringify({
        id: 'WH-EVT-VOID-1',
        event_type: 'CHECKOUT.ORDER.VOIDED',
        resource: {
          id: orderVoid.paypalOrderId,
        },
      }),
    });
    assert.equal(voidWhResp.status, 200);
    const voidWhBody = await voidWhResp.json();
    assert.equal(voidWhBody.matchedOrderId, orderVoid.paypalOrderId);
    assert.equal(voidWhBody.transactionStatus, 'FAILED');
    assert.equal(emailCount, 1);
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('surfaces clear message on PENDING currency hold and recovers when PAYMENT.CAPTURE.COMPLETED webhook arrives', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'paypal-pending-recover-'));
  const storageFile = path.join(tmpDir, 'transactions.json');
  const mockPayPal = await startMockPayPalApi();
  let emailCount = 0;
  const appSrv = await startAppServer({
    apiBaseUrl: mockPayPal.baseUrl,
    webhookId: 'WH-TEST-SANDBOX-123',
    storageFile,
    onPaymentCompleted: async () => {
      emailCount += 1;
    },
  });

  try {
    const cfgResp = await fetch(`${appSrv.baseUrl}/api/paypal/config`);
    const cookieHeader = extractCookies(cfgResp.headers);
    const cfg = await cfgResp.json();

    const createResp = await fetch(`${appSrv.baseUrl}/api/paypal/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': cfg.csrfToken,
        Cookie: cookieHeader,
      },
      body: JSON.stringify(VALID_CUSTOMER_FORM),
    });
    const order = await createResp.json();

    mockPayPal.state.nextCaptureBehavior = 'PENDING_CURRENCY';
    const capResp = await fetch(
      `${appSrv.baseUrl}/api/paypal/orders/${order.paypalOrderId}/capture`,
      {
        method: 'POST',
        headers: { 'X-CSRF-Token': cfg.csrfToken, Cookie: cookieHeader },
      }
    );
    assert.equal(capResp.status, 422);
    const capErr = await capResp.json();
    assert.equal(capErr.code, 'PAYPAL_CAPTURE_NOT_COMPLETED');
    assert.ok(capErr.error.includes('Payment Receiving Preferences'));
    assert.equal(emailCount, 0);

    // Merchant accepts the currency in PayPal -> PAYMENT.CAPTURE.COMPLETED webhook settles the order
    const settleWhResp = await fetch(`${appSrv.baseUrl}/api/paypal/webhook`, {
      method: 'POST',
      headers: buildWebhookHeaders({ 'paypal-transmission-id': 'tx-settle-pending-1' }),
      body: JSON.stringify({
        id: 'WH-EVT-SETTLE-1',
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        resource: {
          id: 'CAP-SETTLED-1',
          custom_id: order.paymentReference,
          amount: { currency_code: 'AUD', value: '1450.50' },
          supplementary_data: { related_ids: { order_id: order.paypalOrderId } },
        },
      }),
    });
    assert.equal(settleWhResp.status, 200);
    const settleBody = await settleWhResp.json();
    assert.equal(settleBody.transactionStatus, 'COMPLETED');
    assert.equal(emailCount, 1);

    const stored = JSON.parse(await fs.readFile(storageFile, 'utf8'));
    assert.equal(stored[0].failureReason, undefined);
  } finally {
    await appSrv.close();
    await mockPayPal.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});
