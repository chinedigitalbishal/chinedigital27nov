import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export type PayPalMode = 'sandbox' | 'live';

export type SupportedCurrency = 'AUD' | 'USD' | 'NZD' | 'GBP' | 'EUR' | 'SGD' | 'CAD';

export interface CurrencyMeta {
  code: SupportedCurrency;
  label: string;
  symbol: string;
}

export const SUPPORTED_CURRENCIES: CurrencyMeta[] = [
  { code: 'AUD', label: 'AUD – Australian Dollar', symbol: 'A$' },
  { code: 'USD', label: 'USD – US Dollar', symbol: 'US$' },
  { code: 'NZD', label: 'NZD – New Zealand Dollar', symbol: 'NZ$' },
  { code: 'GBP', label: 'GBP – British Pound', symbol: '£' },
  { code: 'EUR', label: 'EUR – Euro', symbol: '€' },
  { code: 'SGD', label: 'SGD – Singapore Dollar', symbol: 'S$' },
  { code: 'CAD', label: 'CAD – Canadian Dollar', symbol: 'CA$' },
];

export interface PaymentCustomerInput {
  customerName: string;
  businessName: string;
  businessAddress: string;
  websiteLink?: string;
  emailAddress: string;
  phoneNumber: string;
  projectDetails: string;
  amount: string | number;
  currency?: string;
}

export const PAYPAL_WEBHOOK_EVENT_TYPES = [
  'CHECKOUT.ORDER.APPROVED',
  'CHECKOUT.ORDER.VOIDED',
  'PAYMENT.CAPTURE.COMPLETED',
  'PAYMENT.CAPTURE.DENIED',
  'PAYMENT.CAPTURE.REFUNDED',
  'PAYMENT.CAPTURE.REVERSED',
] as const;

export type TransactionStatus =
  | 'CREATED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'FAILED'
  | 'REFUNDED';

export interface StoredPaymentTransaction {
  paymentReference: string;
  paypalOrderId: string;
  paypalTransactionId: string | null;
  status: TransactionStatus;
  amount: string;
  currency: SupportedCurrency;
  customerName: string;
  businessName: string;
  businessAddress: string;
  websiteLink: string;
  emailAddress: string;
  phoneNumber: string;
  projectDetails: string;
  ownershipHash: string;
  mode: PayPalMode;
  payerEmail?: string;
  failureReason?: string;
  createdAt: string;
  updatedAt: string;
  capturedAt?: string;
  emailNotifiedAt?: string;
  processedWebhookEvents?: string[];
}

export interface VerifiedPaymentReceipt {
  paymentReference: string;
  paypalOrderId: string;
  transactionId: string;
  transactionDate: string;
  status: TransactionStatus;
  amount: string;
  currency: SupportedCurrency;
  customerName: string;
  businessName: string;
  emailAddress: string;
  projectDetails: string;
  mode: PayPalMode;
}

export interface PayPalWebhookHeaders {
  authAlgo: string;
  certUrl: string;
  transmissionId: string;
  transmissionSig: string;
  transmissionTime: string;
}

export interface PayPalWebhookResult {
  received: boolean;
  verified: boolean;
  eventId: string;
  eventType: string;
  matchedOrderId: string | null;
  transactionStatus: TransactionStatus | null;
  duplicate: boolean;
  ignored: boolean;
}

export interface PayPalServiceOptions {
  clientId?: string;
  clientSecret?: string;
  mode?: string;
  webhookId?: string;
  apiBaseUrl?: string;
  storageFile?: string;
  fetchFn?: typeof fetch;
  onPaymentCompleted?: (record: StoredPaymentTransaction) => Promise<void>;
}

export class PayPalServiceError extends Error {
  statusCode: number;
  code: string;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    statusCode = 400,
    code = 'PAYMENT_ERROR',
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = 'PayPalServiceError';
    this.statusCode = statusCode;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const AU_OR_INTL_PHONE_REGEX =
  /^(?:\+?61\s?(?:\(?0?\)?)?[23478]\d{8}|0[23478]\d{8}|1[38]00\d{6}|13\d{4}|\+[1-9]\d{6,14})$/;

export function normalizePhoneForValidation(raw: string): string {
  return raw.replace(/[\s\-().]/g, '');
}

export function validatePaymentInput(input: PaymentCustomerInput): {
  valid: boolean;
  errors: Record<string, string>;
  normalized?: {
    customerName: string;
    businessName: string;
    businessAddress: string;
    websiteLink: string;
    emailAddress: string;
    phoneNumber: string;
    projectDetails: string;
    amount: string;
    currency: SupportedCurrency;
  };
} {
  const errors: Record<string, string> = {};

  const customerName = String(input.customerName || '').trim();
  const businessName = String(input.businessName || '').trim();
  const businessAddress = String(input.businessAddress || '').trim();
  const websiteRaw = String(input.websiteLink || '').trim();
  const emailAddress = String(input.emailAddress || '').trim();
  const phoneNumber = String(input.phoneNumber || '').trim();
  const projectDetails = String(input.projectDetails || '').trim();

  if (customerName.length < 2 || customerName.length > 120) {
    errors.customerName = 'Please enter a valid customer name (2–120 characters).';
  }
  if (businessName.length < 2 || businessName.length > 160) {
    errors.businessName = 'Please enter a valid business name (2–160 characters).';
  }
  if (businessAddress.length < 5 || businessAddress.length > 400) {
    errors.businessAddress = 'Please enter your complete business address.';
  }

  let websiteLink = '';
  if (websiteRaw) {
    const candidateUrl = /^https?:\/\//i.test(websiteRaw)
      ? websiteRaw
      : `https://${websiteRaw}`;
    try {
      const parsed = new URL(candidateUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.websiteLink = 'Please enter a valid HTTP or HTTPS website URL.';
      } else {
        websiteLink = parsed.toString();
      }
    } catch {
      errors.websiteLink = 'Please enter a valid website URL (e.g. https://example.com.au).';
    }
  }

  if (!EMAIL_REGEX.test(emailAddress) || emailAddress.length > 160) {
    errors.emailAddress = 'Please enter a valid email address.';
  }

  const compactPhone = normalizePhoneForValidation(phoneNumber);
  if (!AU_OR_INTL_PHONE_REGEX.test(compactPhone)) {
    errors.phoneNumber =
      'Please enter a valid Australian phone number (e.g. 0485 921 955 or (07) 5500 1234).';
  }

  if (projectDetails.length < 5 || projectDetails.length > 2000) {
    errors.projectDetails = 'Please describe your project, services or payment purpose.';
  }

  const rawCurrency = String(input.currency || 'AUD').trim().toUpperCase() as SupportedCurrency;
  const currencySupported = SUPPORTED_CURRENCIES.some((c) => c.code === rawCurrency);
  const currency: SupportedCurrency = currencySupported ? rawCurrency : 'AUD';
  if (!currencySupported) {
    errors.currency = 'Unsupported payment currency selected.';
  }

  const rawAmountStr = String(input.amount ?? '').trim();
  const numericAmount = Number(rawAmountStr);
  if (
    !/^\d+(?:\.\d{1,2})?$/.test(rawAmountStr) ||
    !Number.isFinite(numericAmount) ||
    numericAmount <= 0 ||
    numericAmount > 250000
  ) {
    errors.amount =
      'Enter a valid positive payment amount up to two decimal places (max $250,000.00).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    normalized: {
      customerName,
      businessName,
      businessAddress,
      websiteLink,
      emailAddress,
      phoneNumber,
      projectDetails,
      amount: numericAmount.toFixed(2),
      currency,
    },
  };
}

export function hashOwnershipToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function generatePaymentReference(now = new Date()): string {
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CD-PAY-${yyyy}${mm}${dd}-${suffix}`;
}

export function toPublicReceipt(record: StoredPaymentTransaction): VerifiedPaymentReceipt {
  return {
    paymentReference: record.paymentReference,
    paypalOrderId: record.paypalOrderId,
    transactionId: record.paypalTransactionId || record.paypalOrderId,
    transactionDate: record.capturedAt || record.updatedAt,
    status: record.status,
    amount: record.amount,
    currency: record.currency,
    customerName: record.customerName,
    businessName: record.businessName,
    emailAddress: record.emailAddress,
    projectDetails: record.projectDetails,
    mode: record.mode,
  };
}

export function createPayPalService(options: PayPalServiceOptions = {}) {
  const fetchImpl = options.fetchFn || globalThis.fetch;
  const storageFile =
    options.storageFile ||
    path.resolve(process.cwd(), 'data', 'paypal-transactions.json');

  let cachedToken: { value: string; expiresAtMs: number; key: string } | null = null;
  let storageQueue: Promise<unknown> = Promise.resolve();
  const activeCaptureLocks = new Map<string, Promise<VerifiedPaymentReceipt>>();

  function getRuntimeConfig() {
    const clientId = (options.clientId ?? process.env.PAYPAL_CLIENT_ID ?? '').trim();
    const clientSecret = (
      options.clientSecret ??
      process.env.PAYPAL_CLIENT_SECRET ??
      ''
    ).trim();
    const webhookId = (options.webhookId ?? process.env.PAYPAL_WEBHOOK_ID ?? '').trim();
    const rawMode = (options.mode ?? process.env.PAYPAL_MODE ?? 'sandbox')
      .trim()
      .toLowerCase();
    const mode: PayPalMode = rawMode === 'live' ? 'live' : 'sandbox';
    const apiBaseUrl =
      options.apiBaseUrl ||
      (mode === 'live'
        ? 'https://api-m.paypal.com'
        : 'https://api-m.sandbox.paypal.com');

    const missing: string[] = [];
    if (!clientId) missing.push('PAYPAL_CLIENT_ID');
    if (!clientSecret) missing.push('PAYPAL_CLIENT_SECRET');

    return {
      configured: Boolean(clientId && clientSecret),
      webhookConfigured: Boolean(webhookId),
      webhookId,
      clientId,
      clientSecret,
      mode,
      apiBaseUrl,
      missing,
    };
  }

  async function readStore(): Promise<StoredPaymentTransaction[]> {
    try {
      const raw = await fs.readFile(storageFile, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err: unknown) {
      if ((err as NodeJS.ErrnoException)?.code === 'ENOENT') {
        return [];
      }
      throw err;
    }
  }

  async function writeStore(records: StoredPaymentTransaction[]): Promise<void> {
    await fs.mkdir(path.dirname(storageFile), { recursive: true });
    const tmpFile = `${storageFile}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(records, null, 2), 'utf8');
    await fs.rename(tmpFile, storageFile);
  }

  function mutateStore<T>(
    mutator: (records: StoredPaymentTransaction[]) => Promise<{ records: StoredPaymentTransaction[]; result: T }> | { records: StoredPaymentTransaction[]; result: T }
  ): Promise<T> {
    const next = storageQueue.then(async () => {
      const current = await readStore();
      const { records, result } = await mutator(current);
      await writeStore(records);
      return result;
    });
    storageQueue = next.catch(() => undefined);
    return next;
  }

  async function getAccessToken(): Promise<{
    accessToken: string;
    apiBaseUrl: string;
    mode: PayPalMode;
  }> {
    const cfg = getRuntimeConfig();
    if (!cfg.configured) {
      throw new PayPalServiceError(
        `PayPal Checkout is not configured on the server. Missing environment variable(s): ${cfg.missing.join(', ')}.`,
        503,
        'PAYPAL_NOT_CONFIGURED'
      );
    }

    const cacheKey = `${cfg.mode}:${cfg.clientId}:${cfg.apiBaseUrl}`;
    if (cachedToken && cachedToken.key === cacheKey && Date.now() < cachedToken.expiresAtMs) {
      return { accessToken: cachedToken.value, apiBaseUrl: cfg.apiBaseUrl, mode: cfg.mode };
    }

    const credentials = Buffer.from(`${cfg.clientId}:${cfg.clientSecret}`).toString('base64');
    const resp = await fetchImpl(`${cfg.apiBaseUrl}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
      },
      body: 'grant_type=client_credentials',
    });

    if (!resp.ok) {
      cachedToken = null;
      throw new PayPalServiceError(
        'Unable to authenticate with PayPal payment services right now. Verify merchant credentials.',
        502,
        'PAYPAL_AUTH_FAILED'
      );
    }

    const data = (await resp.json()) as { access_token?: string; expires_in?: number };
    if (!data.access_token) {
      throw new PayPalServiceError(
        'PayPal authentication returned an invalid response.',
        502,
        'PAYPAL_AUTH_INVALID'
      );
    }

    const ttlMs = Math.max(60, Number(data.expires_in || 300) - 60) * 1000;
    cachedToken = {
      value: data.access_token,
      expiresAtMs: Date.now() + ttlMs,
      key: cacheKey,
    };

    return { accessToken: data.access_token, apiBaseUrl: cfg.apiBaseUrl, mode: cfg.mode };
  }

  function extractPayPalErrorReason(payload: unknown): string {
    if (!payload || typeof payload !== 'object') return 'Payment could not be processed by PayPal.';
    const p = payload as {
      name?: string;
      message?: string;
      details?: Array<{ issue?: string; description?: string }>;
      purchase_units?: Array<{
        payments?: {
          captures?: Array<{
            status?: string;
            status_details?: { reason?: string };
          }>;
        };
      }>;
    };
    const issue = p.details?.[0]?.issue;
    if (issue === 'INSTRUMENT_DECLINED') {
      return 'Your payment method was declined. Please try another funding source or card in PayPal.';
    }
    if (issue === 'ORDER_ALREADY_CAPTURED') {
      return 'This payment has already been captured.';
    }
    if (p.details?.[0]?.description) {
      return p.details[0].description;
    }

    const capture = p.purchase_units?.[0]?.payments?.captures?.[0];
    if (capture?.status === 'PENDING') {
      const pendingReason = capture.status_details?.reason;
      if (pendingReason === 'RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION') {
        return 'PayPal placed this payment on hold (PENDING) because the seller account has not enabled automatic acceptance for this currency in Payment Receiving Preferences.';
      }
      return pendingReason
        ? `PayPal placed this payment on pending hold (${pendingReason}). Confirmation will arrive automatically once cleared.`
        : 'PayPal placed this payment on pending hold. Confirmation will arrive automatically once cleared.';
    }

    return p.message || 'PayPal rejected the payment request.';
  }

  async function createOrder(params: {
    input: PaymentCustomerInput;
    ownershipToken: string;
    appOrigin: string;
  }): Promise<{
    paymentReference: string;
    paypalOrderId: string;
    approveUrl: string | null;
    amount: string;
    currency: SupportedCurrency;
    mode: PayPalMode;
  }> {
    const validation = validatePaymentInput(params.input);
    if (!validation.valid || !validation.normalized) {
      throw new PayPalServiceError(
        'Please correct the highlighted payment details.',
        400,
        'VALIDATION_ERROR',
        validation.errors
      );
    }

    const clean = validation.normalized;
    const { accessToken, apiBaseUrl, mode } = await getAccessToken();
    const paymentReference = generatePaymentReference();
    const origin = params.appOrigin.replace(/\/+$/, '');
    const safeDesc = `Chine Digital — ${clean.businessName}: ${clean.projectDetails}`
      .replace(/\s+/g, ' ')
      .slice(0, 127);

    const paypalPayload = {
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: paymentReference,
          custom_id: paymentReference,
          invoice_id: paymentReference,
          description: safeDesc,
          amount: {
            currency_code: clean.currency,
            value: clean.amount,
          },
        },
      ],
      application_context: {
        brand_name: 'CHINE DIGITAL',
        locale: 'en-AU',
        landing_page: 'LOGIN',
        shipping_preference: 'NO_SHIPPING',
        user_action: 'PAY_NOW',
        return_url: `${origin}/make-payment?paypal_return=1&ref=${encodeURIComponent(paymentReference)}`,
        cancel_url: `${origin}/make-payment?paypal_cancel=1&ref=${encodeURIComponent(paymentReference)}`,
      },
    };

    const resp = await fetchImpl(`${apiBaseUrl}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'PayPal-Request-Id': paymentReference,
      },
      body: JSON.stringify(paypalPayload),
    });

    const data = (await resp.json().catch(() => ({}))) as {
      id?: string;
      status?: string;
      links?: Array<{ rel?: string; href?: string }>;
    };

    if (!resp.ok || !data.id) {
      throw new PayPalServiceError(
        extractPayPalErrorReason(data),
        resp.status >= 400 && resp.status < 500 ? 400 : 502,
        'PAYPAL_ORDER_CREATE_FAILED'
      );
    }

    const approveUrl =
      data.links?.find((l) => l.rel === 'approve' || l.rel === 'payer-action')?.href || null;

    const nowIso = new Date().toISOString();
    const record: StoredPaymentTransaction = {
      paymentReference,
      paypalOrderId: data.id,
      paypalTransactionId: null,
      status: 'CREATED',
      amount: clean.amount,
      currency: clean.currency,
      customerName: clean.customerName,
      businessName: clean.businessName,
      businessAddress: clean.businessAddress,
      websiteLink: clean.websiteLink,
      emailAddress: clean.emailAddress,
      phoneNumber: clean.phoneNumber,
      projectDetails: clean.projectDetails,
      ownershipHash: hashOwnershipToken(params.ownershipToken),
      mode,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    await mutateStore((records) => {
      records.push(record);
      return { records, result: undefined };
    });

    return {
      paymentReference,
      paypalOrderId: data.id,
      approveUrl,
      amount: clean.amount,
      currency: clean.currency,
      mode,
    };
  }

  async function captureOrder(params: {
    paypalOrderId: string;
    ownershipToken: string;
  }): Promise<{ receipt: VerifiedPaymentReceipt; alreadyCaptured: boolean }> {
    const orderId = params.paypalOrderId.trim();
    if (!orderId) {
      throw new PayPalServiceError('Missing PayPal order ID.', 400, 'MISSING_ORDER_ID');
    }

    const records = await readStore();
    const existing = records.find((r) => r.paypalOrderId === orderId);
    if (!existing) {
      throw new PayPalServiceError('Payment order record not found.', 404, 'ORDER_NOT_FOUND');
    }

    if (existing.ownershipHash !== hashOwnershipToken(params.ownershipToken)) {
      throw new PayPalServiceError(
        'Order ownership verification failed for this browser session.',
        403,
        'OWNERSHIP_MISMATCH'
      );
    }

    // Prevent duplicate captures cleanly
    if (existing.status === 'COMPLETED' && existing.paypalTransactionId) {
      return { receipt: toPublicReceipt(existing), alreadyCaptured: true };
    }

    if (existing.status === 'CANCELLED') {
      throw new PayPalServiceError(
        'This payment order was cancelled and cannot be captured.',
        409,
        'ORDER_CANCELLED'
      );
    }

    const inflight = activeCaptureLocks.get(orderId);
    if (inflight) {
      const receipt = await inflight;
      return { receipt, alreadyCaptured: true };
    }

    const capturePromise = (async () => {
      const { accessToken, apiBaseUrl } = await getAccessToken();

      const resp = await fetchImpl(`${apiBaseUrl}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'PayPal-Request-Id': `CAP-${existing.paymentReference}`,
        },
      });

      const data = (await resp.json().catch(() => ({}))) as {
        id?: string;
        status?: string;
        payer?: { email_address?: string };
        purchase_units?: Array<{
          payments?: {
            captures?: Array<{
              id?: string;
              status?: string;
              amount?: { currency_code?: string; value?: string };
            }>;
          };
        }>;
      };

      const capture = data.purchase_units?.[0]?.payments?.captures?.[0];
      const captureStatus = capture?.status;
      const orderStatus = data.status;

      if (!resp.ok || orderStatus !== 'COMPLETED' || captureStatus !== 'COMPLETED' || !capture?.id) {
        const reason = extractPayPalErrorReason(data);
        await mutateStore((curr) => {
          const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
          if (idx !== -1 && curr[idx].status !== 'COMPLETED') {
            curr[idx].status = 'FAILED';
            curr[idx].failureReason = reason;
            curr[idx].updatedAt = new Date().toISOString();
          }
          return { records: curr, result: undefined };
        });
        throw new PayPalServiceError(reason, 422, 'PAYPAL_CAPTURE_NOT_COMPLETED');
      }

      // Server-side integrity check: captured amount and currency MUST match created order record
      const capturedValue = Number(capture.amount?.value || 0).toFixed(2);
      const capturedCurrency = String(capture.amount?.currency_code || '').toUpperCase();
      if (capturedValue !== existing.amount || capturedCurrency !== existing.currency) {
        await mutateStore((curr) => {
          const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
          if (idx !== -1 && curr[idx].status !== 'COMPLETED') {
            curr[idx].status = 'FAILED';
            curr[idx].failureReason = 'Captured amount mismatch detected.';
            curr[idx].updatedAt = new Date().toISOString();
          }
          return { records: curr, result: undefined };
        });
        throw new PayPalServiceError(
          'Captured payment amount did not match the authorized order amount.',
          422,
          'AMOUNT_MISMATCH'
        );
      }

      const nowIso = new Date().toISOString();
      const updatedRecord = await mutateStore((curr) => {
        const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
        if (idx === -1) {
          throw new PayPalServiceError('Payment record missing during capture.', 404, 'ORDER_NOT_FOUND');
        }
        curr[idx].status = 'COMPLETED';
        curr[idx].paypalTransactionId = capture.id!;
        curr[idx].payerEmail = data.payer?.email_address;
        curr[idx].capturedAt = nowIso;
        curr[idx].updatedAt = nowIso;
        return { records: curr, result: { ...curr[idx] } };
      });

      await notifyCompletedOnce(updatedRecord);

      return toPublicReceipt(updatedRecord);
    })();

    activeCaptureLocks.set(orderId, capturePromise);
    try {
      const receipt = await capturePromise;
      return { receipt, alreadyCaptured: false };
    } finally {
      activeCaptureLocks.delete(orderId);
    }
  }

  /** Atomically claims and delivers the post-payment notification email once per order. */
  async function notifyCompletedOnce(record: StoredPaymentTransaction): Promise<void> {
    if (!options.onPaymentCompleted) return;
    const claimedRecord = await mutateStore((curr) => {
      const idx = curr.findIndex((r) => r.paypalOrderId === record.paypalOrderId);
      if (idx === -1 || curr[idx].emailNotifiedAt) {
        return { records: curr, result: null };
      }
      curr[idx].emailNotifiedAt = new Date().toISOString();
      return { records: curr, result: { ...curr[idx] } };
    });

    if (!claimedRecord) return;

    try {
      await options.onPaymentCompleted(claimedRecord);
    } catch (err) {
      // Clear the claim on failure so an async webhook retry can still deliver the email.
      await mutateStore((curr) => {
        const idx = curr.findIndex((r) => r.paypalOrderId === claimedRecord.paypalOrderId);
        if (idx !== -1 && curr[idx].emailNotifiedAt === claimedRecord.emailNotifiedAt) {
          delete curr[idx].emailNotifiedAt;
        }
        return { records: curr, result: undefined };
      }).catch(() => undefined);
      console.error(
        '[PayPalMail] Failed to deliver payment confirmation email:',
        err instanceof Error ? err.message : String(err)
      );
    }
  }

  function appendProcessedEvent(record: StoredPaymentTransaction, eventId: string): void {
    if (!eventId) return;
    const prev = Array.isArray(record.processedWebhookEvents)
      ? record.processedWebhookEvents
      : [];
    if (!prev.includes(eventId)) {
      record.processedWebhookEvents = [...prev, eventId].slice(-50);
    }
  }

  function extractWebhookResourceMeta(
    eventType: string,
    resource: Record<string, unknown>
  ): {
    customId: string;
    orderId: string;
    captureId: string;
    capturedValue: string | null;
    capturedCurrency: string | null;
    payerEmail?: string;
    eventTimestamp?: string;
  } {
    const resourceId = typeof resource.id === 'string' ? resource.id.trim() : '';
    const customId =
      typeof resource.custom_id === 'string' && resource.custom_id.trim()
        ? resource.custom_id.trim()
        : typeof resource.invoice_id === 'string'
          ? resource.invoice_id.trim()
          : '';
    const supplementary = resource.supplementary_data as
      | { related_ids?: { order_id?: string; capture_id?: string } }
      | undefined;
    const relatedOrderId =
      typeof supplementary?.related_ids?.order_id === 'string'
        ? supplementary.related_ids.order_id.trim()
        : '';
    const relatedCaptureId =
      typeof supplementary?.related_ids?.capture_id === 'string'
        ? supplementary.related_ids.capture_id.trim()
        : '';

    const purchaseUnits = resource.purchase_units as
      | Array<{ custom_id?: string; invoice_id?: string; payments?: { captures?: Array<{ id?: string }> } }>
      | undefined;
    const orderCaptureId = String(purchaseUnits?.[0]?.payments?.captures?.[0]?.id || '').trim();
    const unitCustomId = String(
      purchaseUnits?.[0]?.custom_id || purchaseUnits?.[0]?.invoice_id || ''
    ).trim();

    let captureLinkId = '';
    if (Array.isArray(resource.links)) {
      for (const link of resource.links as Array<{ rel?: string; href?: string }>) {
        if (link?.rel === 'up' && typeof link.href === 'string') {
          const match = /\/v2\/payments\/captures\/([^/?#]+)/i.exec(link.href);
          if (match?.[1]) {
            captureLinkId = decodeURIComponent(match[1]);
            break;
          }
        }
      }
    }
    const parentPaymentId =
      typeof resource.parent_payment === 'string' ? resource.parent_payment.trim() : '';

    const isOrderEvent = eventType.startsWith('CHECKOUT.ORDER.');
    const isRefundOrReversal =
      eventType === 'PAYMENT.CAPTURE.REFUNDED' || eventType === 'PAYMENT.CAPTURE.REVERSED';

    const orderId = isOrderEvent ? resourceId : relatedOrderId;
    const captureId = isOrderEvent
      ? orderCaptureId
      : isRefundOrReversal
        ? relatedCaptureId || captureLinkId || parentPaymentId
        : resourceId || relatedCaptureId;

    const amountObj = resource.amount as { value?: string; currency_code?: string } | undefined;
    const hasAmount =
      Boolean(amountObj) &&
      amountObj?.value !== undefined &&
      Boolean(String(amountObj?.currency_code || '').trim());
    const parsedValue = Number(amountObj?.value ?? NaN);
    const capturedValue =
      hasAmount && Number.isFinite(parsedValue) ? parsedValue.toFixed(2) : null;
    const capturedCurrency = hasAmount
      ? String(amountObj?.currency_code || '').trim().toUpperCase()
      : null;

    const payerEmail =
      typeof (resource.payer as { email_address?: string } | undefined)?.email_address === 'string'
        ? (resource.payer as { email_address?: string }).email_address
        : undefined;
    const eventTimestamp =
      typeof resource.update_time === 'string'
        ? resource.update_time
        : typeof resource.create_time === 'string'
          ? resource.create_time
          : undefined;

    return {
      customId: customId || unitCustomId,
      orderId,
      captureId,
      capturedValue,
      capturedCurrency,
      payerEmail,
      eventTimestamp,
    };
  }

  /** Verifies a PayPal webhook event cryptographically using PayPal's Verify Webhook Signature API. */
  async function verifyWebhookSignature(params: {
    rawBody: string;
    headers: Partial<PayPalWebhookHeaders>;
  }): Promise<{
    id?: string;
    event_type?: string;
    resource?: Record<string, unknown>;
  }> {
    const cfg = getRuntimeConfig();
    if (!cfg.configured) {
      throw new PayPalServiceError(
        `PayPal Checkout is not configured on the server. Missing environment variable(s): ${cfg.missing.join(', ')}.`,
        503,
        'PAYPAL_NOT_CONFIGURED'
      );
    }
    if (!cfg.webhookId) {
      throw new PayPalServiceError(
        'PayPal webhook verification ID is not configured on the server (missing PAYPAL_WEBHOOK_ID).',
        503,
        'WEBHOOK_NOT_CONFIGURED'
      );
    }

    const authAlgo = String(params.headers.authAlgo || '').trim();
    const certUrl = String(params.headers.certUrl || '').trim();
    const transmissionId = String(params.headers.transmissionId || '').trim();
    const transmissionSig = String(params.headers.transmissionSig || '').trim();
    const transmissionTime = String(params.headers.transmissionTime || '').trim();

    if (!authAlgo || !certUrl || !transmissionId || !transmissionSig || !transmissionTime) {
      throw new PayPalServiceError(
        'Missing required PayPal webhook signature verification headers.',
        400,
        'WEBHOOK_HEADERS_MISSING'
      );
    }

    // Replay protection (ported from Puppypop): enforce valid timestamp within a 5-minute window
    const timestampMs = Date.parse(transmissionTime);
    if (Number.isNaN(timestampMs)) {
      throw new PayPalServiceError(
        'Invalid paypal-transmission-time header format.',
        400,
        'WEBHOOK_TIMESTAMP_INVALID'
      );
    }
    const freshnessWindowMs = 5 * 60 * 1000;
    if (Math.abs(Date.now() - timestampMs) > freshnessWindowMs) {
      throw new PayPalServiceError(
        'Webhook transmission timestamp is outside the 5-minute freshness window.',
        401,
        'WEBHOOK_REPLAY_EXPIRED'
      );
    }

    const trimmedBody = String(params.rawBody || '').trim();
    let parsedEvent: unknown;
    try {
      parsedEvent = trimmedBody ? JSON.parse(trimmedBody) : null;
    } catch {
      parsedEvent = null;
    }
    if (!parsedEvent || typeof parsedEvent !== 'object' || Array.isArray(parsedEvent)) {
      throw new PayPalServiceError(
        'Invalid PayPal webhook JSON payload.',
        400,
        'WEBHOOK_INVALID_JSON'
      );
    }

    const { accessToken, apiBaseUrl } = await getAccessToken();

    // Preserve raw webhook JSON text inside webhook_event to avoid key-reordering mismatches.
    const verifyPayloadJson = `{"auth_algo":${JSON.stringify(authAlgo)},"cert_url":${JSON.stringify(certUrl)},"transmission_id":${JSON.stringify(transmissionId)},"transmission_sig":${JSON.stringify(transmissionSig)},"transmission_time":${JSON.stringify(transmissionTime)},"webhook_id":${JSON.stringify(cfg.webhookId)},"webhook_event":${trimmedBody}}`;

    const resp = await fetchImpl(`${apiBaseUrl}/v1/notifications/verify-webhook-signature`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: verifyPayloadJson,
    });

    if (!resp.ok) {
      throw new PayPalServiceError(
        'Unable to verify PayPal webhook signature with PayPal services.',
        502,
        'WEBHOOK_VERIFICATION_FAILED'
      );
    }

    const verifyData = (await resp.json().catch(() => ({}))) as {
      verification_status?: string;
    };
    if (verifyData.verification_status !== 'SUCCESS') {
      throw new PayPalServiceError(
        'PayPal webhook signature verification failed.',
        401,
        'WEBHOOK_SIGNATURE_INVALID'
      );
    }

    return parsedEvent as {
      id?: string;
      event_type?: string;
      resource?: Record<string, unknown>;
    };
  }

  /** Verifies and processes an incoming PayPal webhook idempotently. */
  async function handleWebhookEvent(params: {
    rawBody: string;
    headers: Partial<PayPalWebhookHeaders>;
  }): Promise<PayPalWebhookResult> {
    const event = await verifyWebhookSignature(params);
    const eventId = String(event.id || '').trim();
    const eventType = String(event.event_type || '').trim();
    if (!eventId || !eventType) {
      throw new PayPalServiceError(
        'Malformed PayPal webhook payload: missing event id or event_type.',
        400,
        'WEBHOOK_MALFORMED'
      );
    }

    const resource =
      event.resource && typeof event.resource === 'object' ? event.resource : {};

    const meta = extractWebhookResourceMeta(eventType, resource);
    const nowIso = new Date().toISOString();
    const buildResult = (
      matchedOrderId: string | null,
      transactionStatus: TransactionStatus | null,
      opts: { duplicate?: boolean; ignored?: boolean } = {}
    ): PayPalWebhookResult => ({
      received: true,
      verified: true,
      eventId,
      eventType,
      matchedOrderId,
      transactionStatus,
      duplicate: Boolean(opts.duplicate),
      ignored: Boolean(opts.ignored),
    });

    const mutation = await mutateStore<{
      result: PayPalWebhookResult;
      completedRecord?: StoredPaymentTransaction;
      error?: PayPalServiceError;
    }>((curr) => {
      const idx = curr.findIndex(
        (r) =>
          (meta.customId && r.paymentReference === meta.customId) ||
          (meta.orderId && r.paypalOrderId === meta.orderId) ||
          (meta.captureId && r.paypalTransactionId === meta.captureId)
      );

      if (idx === -1) {
        return {
          records: curr,
          result: { result: buildResult(meta.orderId || null, null, { ignored: true }) },
        };
      }

      const record = curr[idx];
      if (record.processedWebhookEvents?.includes(eventId)) {
        return {
          records: curr,
          result: {
            result: buildResult(record.paypalOrderId, record.status, { duplicate: true }),
          },
        };
      }

      if (eventType === 'PAYMENT.CAPTURE.COMPLETED') {
        if (
          meta.capturedValue !== null &&
          meta.capturedCurrency !== null &&
          (meta.capturedValue !== record.amount || meta.capturedCurrency !== record.currency)
        ) {
          if (record.status !== 'COMPLETED' && record.status !== 'REFUNDED') {
            record.status = 'FAILED';
            record.failureReason = 'Webhook captured amount mismatch detected.';
            record.updatedAt = nowIso;
          }
          appendProcessedEvent(record, eventId);
          return {
            records: curr,
            result: {
              result: buildResult(record.paypalOrderId, record.status),
              error: new PayPalServiceError(
                'Webhook captured payment amount did not match the authorized order amount.',
                422,
                'AMOUNT_MISMATCH'
              ),
            },
          };
        }

        if (record.status !== 'REFUNDED') {
          record.status = 'COMPLETED';
          delete record.failureReason;
          if (meta.captureId) {
            record.paypalTransactionId = meta.captureId;
          }
          if (meta.payerEmail) {
            record.payerEmail = meta.payerEmail;
          }
          if (!record.capturedAt) {
            record.capturedAt = meta.eventTimestamp || nowIso;
          }
        }
        record.updatedAt = nowIso;
        appendProcessedEvent(record, eventId);

        return {
          records: curr,
          result: {
            result: buildResult(record.paypalOrderId, record.status),
            completedRecord: record.status === 'COMPLETED' ? { ...record } : undefined,
          },
        };
      }

      if (eventType === 'CHECKOUT.ORDER.APPROVED') {
        record.updatedAt = nowIso;
        appendProcessedEvent(record, eventId);
        return {
          records: curr,
          result: { result: buildResult(record.paypalOrderId, record.status) },
        };
      }

      if (
        eventType === 'CHECKOUT.ORDER.VOIDED' ||
        eventType === 'PAYMENT.CAPTURE.DENIED' ||
        eventType === 'PAYMENT.CAPTURE.DECLINED'
      ) {
        if (record.status === 'CREATED' || record.status === 'FAILED') {
          record.status = 'FAILED';
          record.failureReason =
            eventType === 'CHECKOUT.ORDER.VOIDED'
              ? 'PayPal order voided by provider (webhook).'
              : `PayPal capture ${
                  eventType === 'PAYMENT.CAPTURE.DECLINED' ? 'declined' : 'denied'
                } (webhook).`;
        }
        record.updatedAt = nowIso;
        appendProcessedEvent(record, eventId);
        return {
          records: curr,
          result: { result: buildResult(record.paypalOrderId, record.status) },
        };
      }

      if (eventType === 'PAYMENT.CAPTURE.REFUNDED' || eventType === 'PAYMENT.CAPTURE.REVERSED') {
        if (record.status === 'COMPLETED' || record.status === 'CREATED') {
          record.status = 'REFUNDED';
          record.failureReason = `PayPal payment ${
            eventType === 'PAYMENT.CAPTURE.REVERSED' ? 'reversed' : 'refunded'
          } (webhook).`;
        }
        record.updatedAt = nowIso;
        appendProcessedEvent(record, eventId);
        return {
          records: curr,
          result: { result: buildResult(record.paypalOrderId, record.status) },
        };
      }

      appendProcessedEvent(record, eventId);
      return {
        records: curr,
        result: { result: buildResult(record.paypalOrderId, record.status, { ignored: true }) },
      };
    });

    if (mutation.error) {
      throw mutation.error;
    }

    if (mutation.completedRecord) {
      await notifyCompletedOnce(mutation.completedRecord);
    }

    return mutation.result;
  }

  async function markCancelledOrFailed(params: {
    paypalOrderId: string;
    ownershipToken: string;
    status: 'CANCELLED' | 'FAILED';
    reason?: string;
  }): Promise<void> {
    const orderId = params.paypalOrderId.trim();
    if (!orderId) return;
    await mutateStore((curr) => {
      const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
      if (
        idx !== -1 &&
        curr[idx].ownershipHash === hashOwnershipToken(params.ownershipToken) &&
        curr[idx].status === 'CREATED'
      ) {
        curr[idx].status = params.status;
        curr[idx].failureReason = params.reason;
        curr[idx].updatedAt = new Date().toISOString();
      }
      return { records: curr, result: undefined };
    });
  }

  async function getVerifiedTransaction(params: {
    paymentReference: string;
    ownershipToken: string;
  }): Promise<VerifiedPaymentReceipt> {
    const ref = params.paymentReference.trim();
    const records = await readStore();
    const found = records.find((r) => r.paymentReference === ref);
    if (!found) {
      throw new PayPalServiceError('Transaction reference not found.', 404, 'TX_NOT_FOUND');
    }
    if (found.ownershipHash !== hashOwnershipToken(params.ownershipToken)) {
      throw new PayPalServiceError('Not authorized to view this receipt.', 403, 'OWNERSHIP_MISMATCH');
    }
    if (found.status !== 'COMPLETED' || !found.paypalTransactionId) {
      throw new PayPalServiceError(
        'This payment has not completed server-side verification.',
        409,
        'TX_NOT_COMPLETED'
      );
    }
    return toPublicReceipt(found);
  }

  return {
    getRuntimeConfig,
    createOrder,
    captureOrder,
    verifyWebhookSignature,
    handleWebhookEvent,
    markCancelledOrFailed,
    getVerifiedTransaction,
    readStore,
  };
}
