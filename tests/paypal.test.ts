import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import express from 'express';
import { createPayPalRouter } from '../server/paypalRouter.ts';
import { validatePaymentInput } from '../server/paypalService.ts';

function startMockPayPalApi() {
  const state = {
    captureCallCount: 0,
    lastCreatePayload: null as Record<string, unknown> | null,
    nextCaptureBehavior: 'COMPLETED' as 'COMPLETED' | 'DECLINED' | 'AMOUNT_MISMATCH',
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
                status: 'COMPLETED',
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

function startAppServer(opts: { apiBaseUrl: string; clientId?: string; clientSecret?: string; storageFile: string }) {
  const app = express();
  app.use(
    '/api/paypal',
    createPayPalRouter({
      clientId: opts.clientId ?? 'test-sandbox-client-id',
      clientSecret: opts.clientSecret ?? 'test-sandbox-secret-key',
      mode: 'sandbox',
      apiBaseUrl: opts.apiBaseUrl,
      storageFile: opts.storageFile,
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
