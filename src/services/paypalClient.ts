export type SupportedCurrency = 'AUD' | 'USD' | 'NZD' | 'GBP' | 'EUR' | 'SGD' | 'CAD';

export interface CurrencyOption {
  code: SupportedCurrency;
  label: string;
  symbol: string;
}

export interface PayPalConfigResponse {
  configured: boolean;
  webhookConfigured?: boolean;
  mode: 'sandbox' | 'live';
  clientId: string;
  defaultCurrency: SupportedCurrency;
  currencies: CurrencyOption[];
  missing: string[];
  csrfToken: string;
}

export interface PaymentFormValues {
  customerName: string;
  businessName: string;
  businessAddress: string;
  websiteLink: string;
  emailAddress: string;
  phoneNumber: string;
  projectDetails: string;
  amount: string;
  currency: SupportedCurrency;
  companyFax?: string; // Spam honeypot (must stay blank)
}

export interface VerifiedPaymentReceipt {
  paymentReference: string;
  paypalOrderId: string;
  transactionId: string;
  transactionDate: string;
  status: 'CREATED' | 'COMPLETED' | 'CANCELLED' | 'FAILED' | 'REFUNDED';
  amount: string;
  currency: SupportedCurrency;
  customerName: string;
  businessName: string;
  emailAddress: string;
  projectDetails: string;
  mode: 'sandbox' | 'live';
}

export class PaymentApiError extends Error {
  status: number;
  code: string;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status = 400,
    code = 'PAYMENT_ERROR',
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

const DRAFT_STORAGE_KEY = 'cd_payment_draft_v1';
const FAILURE_INFO_KEY = 'cd_payment_failure_v1';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const AU_OR_INTL_PHONE_REGEX =
  /^(?:\+?61\s?(?:\(?0?\)?)?[23478]\d{8}|0[23478]\d{8}|1[38]00\d{6}|13\d{4}|\+[1-9]\d{6,14})$/;

export const DEFAULT_CURRENCIES: CurrencyOption[] = [
  { code: 'AUD', label: 'AUD – Australian Dollar', symbol: 'A$' },
  { code: 'USD', label: 'USD – US Dollar', symbol: 'US$' },
  { code: 'NZD', label: 'NZD – New Zealand Dollar', symbol: 'NZ$' },
  { code: 'GBP', label: 'GBP – British Pound', symbol: '£' },
  { code: 'EUR', label: 'EUR – Euro', symbol: '€' },
  { code: 'SGD', label: 'SGD – Singapore Dollar', symbol: 'S$' },
  { code: 'CAD', label: 'CAD – Canadian Dollar', symbol: 'CA$' },
];

export function formatCurrencyAmount(amount: string | number, currency: SupportedCurrency): string {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return '$0.00';
  try {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  } catch {
    return `$${num.toFixed(2)} ${currency}`;
  }
}

export function validatePaymentFormClient(values: PaymentFormValues): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }
  if (values.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business name.';
  }
  if (values.businessAddress.trim().length < 5) {
    errors.businessAddress = 'Please enter your full business address.';
  }
  if (values.websiteLink.trim()) {
    const candidate = /^https?:\/\//i.test(values.websiteLink.trim())
      ? values.websiteLink.trim()
      : `https://${values.websiteLink.trim()}`;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.websiteLink = 'Please enter a valid HTTP or HTTPS website URL.';
      }
    } catch {
      errors.websiteLink = 'Please enter a valid website URL (e.g. https://chinedigital.com.au).';
    }
  }
  if (!EMAIL_REGEX.test(values.emailAddress.trim())) {
    errors.emailAddress = 'Please enter a valid email address.';
  }

  const compactPhone = values.phoneNumber.replace(/[\s\-().]/g, '');
  if (!AU_OR_INTL_PHONE_REGEX.test(compactPhone)) {
    errors.phoneNumber =
      'Please enter a valid Australian phone number (e.g. 0485 921 955 or (07) 5500 1234).';
  }

  if (values.projectDetails.trim().length < 5) {
    errors.projectDetails = 'Please describe your project, services or payment purpose.';
  }

  const rawAmt = values.amount.trim();
  const numAmt = Number(rawAmt);
  if (
    !/^\d+(?:\.\d{1,2})?$/.test(rawAmt) ||
    !Number.isFinite(numAmt) ||
    numAmt <= 0 ||
    numAmt > 250000
  ) {
    errors.amount = 'Enter a valid payment amount greater than $0.00 (max $250,000.00).';
  }

  return errors;
}

export function savePaymentDraft(values: PaymentFormValues): void {
  try {
    const { companyFax: _ignoredHoneypot, ...safeDraft } = values;
    sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(safeDraft));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadPaymentDraft(): Partial<PaymentFormValues> | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<PaymentFormValues>) : null;
  } catch {
    return null;
  }
}

export function savePaymentFailure(info: { reason: string; code?: string; reference?: string }): void {
  try {
    sessionStorage.setItem(FAILURE_INFO_KEY, JSON.stringify(info));
  } catch {
    // Ignore storage errors
  }
}

export function loadPaymentFailure(): { reason: string; code?: string; reference?: string } | null {
  try {
    const raw = sessionStorage.getItem(FAILURE_INFO_KEY);
    return raw ? (JSON.parse(raw) as { reason: string; code?: string; reference?: string }) : null;
  } catch {
    return null;
  }
}

let csrfCache = '';

async function ensureCsrfToken(): Promise<string> {
  if (csrfCache) return csrfCache;
  const cfg = await fetchPayPalConfig();
  csrfCache = cfg.csrfToken;
  return csrfCache;
}

export async function fetchPayPalConfig(): Promise<PayPalConfigResponse> {
  const res = await fetch('/api/paypal/config', {
    credentials: 'same-origin',
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) {
    throw new PaymentApiError(data?.error || 'Unable to load payment configuration.', res.status);
  }
  if (data.csrfToken) csrfCache = data.csrfToken;
  return data as PayPalConfigResponse;
}

export async function createPayPalOrder(
  values: PaymentFormValues,
  csrfTokenOverride?: string
): Promise<{
  paymentReference: string;
  paypalOrderId: string;
  approveUrl: string | null;
  amount: string;
  currency: SupportedCurrency;
  mode: 'sandbox' | 'live';
}> {
  const token = csrfTokenOverride || (await ensureCsrfToken());
  const res = await fetch('/api/paypal/orders', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': token,
    },
    body: JSON.stringify(values),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new PaymentApiError(
      data?.error || 'Could not create PayPal order.',
      res.status,
      data?.code || 'ORDER_CREATE_ERROR',
      data?.fieldErrors
    );
  }
  return data;
}

export async function capturePayPalOrder(
  paypalOrderId: string,
  csrfTokenOverride?: string
): Promise<{ receipt: VerifiedPaymentReceipt; alreadyCaptured: boolean }> {
  const token = csrfTokenOverride || (await ensureCsrfToken());
  const res = await fetch(`/api/paypal/orders/${encodeURIComponent(paypalOrderId)}/capture`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': token,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new PaymentApiError(
      data?.error || 'Payment capture could not be verified.',
      res.status,
      data?.code || 'CAPTURE_FAILED'
    );
  }
  return data;
}

export async function reportPayPalCancelOrFailure(
  paypalOrderId: string,
  status: 'CANCELLED' | 'FAILED',
  reason?: string,
  csrfTokenOverride?: string
): Promise<void> {
  if (!paypalOrderId) return;
  try {
    const token = csrfTokenOverride || (await ensureCsrfToken());
    await fetch(`/api/paypal/orders/${encodeURIComponent(paypalOrderId)}/cancel`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': token,
      },
      body: JSON.stringify({ status, reason }),
    });
  } catch {
    // Non-blocking audit update
  }
}

export async function fetchVerifiedReceipt(paymentReference: string): Promise<VerifiedPaymentReceipt> {
  const res = await fetch(
    `/api/paypal/transactions/${encodeURIComponent(paymentReference)}`,
    {
      credentials: 'same-origin',
      cache: 'no-store',
    }
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.receipt) {
    throw new PaymentApiError(
      data?.error || 'Verified payment confirmation not found.',
      res.status,
      data?.code || 'TX_NOT_FOUND'
    );
  }
  return data.receipt as VerifiedPaymentReceipt;
}

let sdkLoadKey = '';
let sdkLoadPromise: Promise<unknown> | null = null;

export function loadPayPalJsSdk(
  clientId: string,
  currency: SupportedCurrency,
  mode: 'sandbox' | 'live' = 'live'
): Promise<unknown> {
  if (typeof window === 'undefined' || !clientId) {
    return Promise.reject(new Error('PayPal Client ID unavailable'));
  }
  const key = `${clientId}:${currency}:${mode}`;
  const w = window as unknown as { paypal?: unknown };
  if (sdkLoadKey === key && w.paypal) {
    return Promise.resolve(w.paypal);
  }
  if (sdkLoadKey === key && sdkLoadPromise) {
    return sdkLoadPromise;
  }

  // Remove stale SDK script if currency, client, or mode changed
  document.querySelectorAll('script[data-chine-paypal-sdk="1"]').forEach((el) => el.remove());
  sdkLoadKey = key;

  sdkLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const sandboxBuyerParam = mode === 'sandbox' ? '&buyer-country=AU' : '';
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=${encodeURIComponent(currency)}&locale=en_AU${sandboxBuyerParam}&intent=capture&components=buttons&enable-funding=paylater,card`;
    script.async = true;
    script.dataset.chinePaypalSdk = '1';
    script.onload = () => {
      const paypalObj = (window as unknown as { paypal?: unknown }).paypal;
      if (paypalObj) resolve(paypalObj);
      else reject(new Error('PayPal SDK loaded without window.paypal'));
    };
    script.onerror = () => reject(new Error('Failed to load official PayPal JavaScript SDK.'));
    document.head.appendChild(script);
  });

  return sdkLoadPromise;
}
