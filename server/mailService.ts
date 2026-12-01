import dotenv from 'dotenv';
import nodemailer, { type SendMailOptions, type Transporter } from 'nodemailer';

dotenv.config({ override: false });

export const TITAN_SMTP_HOST = 'smtp.titan.email';
export const DEFAULT_TITAN_PORT = 465;
export const DEFAULT_MAIL_TO = ['chinedigital@gmail.com', 'admin@chinedigital.com.au'] as const;
export const DEFAULT_MAIL_CC = ['chinedigitalbishal@gmail.com'] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9+\s().-]{6,40}$/;

export interface MailTransportLike {
  sendMail(options: SendMailOptions): Promise<{
    messageId?: string;
    accepted?: unknown[];
    rejected?: unknown[];
  }>;
  verify?(): Promise<unknown>;
}

export interface MailServiceOptions {
  provider?: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpSecure?: boolean;
  smtpUser?: string;
  smtpPass?: string;
  from?: string;
  to?: string[];
  cc?: string[];
  transport?: MailTransportLike;
}

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  service: string;
  subject?: string;
  message: string;
  source: string;
}

export interface PaymentEmailInput {
  paymentReference: string;
  paypalOrderId: string;
  transactionId: string;
  mode: 'sandbox' | 'live';
  amount: string;
  currency: string;
  customerName: string;
  businessName: string;
  businessAddress: string;
  websiteLink?: string;
  emailAddress: string;
  phoneNumber: string;
  payerEmail?: string;
  projectDetails: string;
  paidAtIso: string;
}

export interface MailRuntimeConfig {
  configured: boolean;
  provider: string;
  host: string;
  port: number;
  secure: boolean;
  fromConfigured: boolean;
  toCount: number;
  ccCount: number;
  missing: string[];
}

export class MailServiceError extends Error {
  status: number;
  code: string;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status = 400,
    code = 'MAIL_ERROR',
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = 'MailServiceError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

function containsControlChars(value: string): boolean {
  return /[\r\n\0]/.test(value);
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function parseRecipientList(
  raw: string | undefined,
  fallback: readonly string[]
): string[] {
  if (!raw || !raw.trim()) {
    return [...fallback];
  }
  const items = raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
  for (const address of items) {
    if (containsControlChars(address) || !EMAIL_REGEX.test(address)) {
      throw new MailServiceError(
        `Invalid recipient email address configured: ${address}`,
        500,
        'MAIL_CONFIG_INVALID'
      );
    }
  }
  return items;
}

function normalizeProvider(rawProvider: string | undefined): string {
  const normalized = (rawProvider || 'titan').trim().toLowerCase();
  if (normalized === 'titen') return 'titan';
  return normalized || 'titan';
}

export function resolveMailConfig(options: MailServiceOptions = {}) {
  const provider = normalizeProvider(options.provider ?? process.env.SMTP_PROVIDER);
  const envHost = (options.smtpHost ?? process.env.SMTP_HOST ?? '').trim();
  const host = envHost || (provider === 'titan' ? TITAN_SMTP_HOST : '');

  const rawPort = options.smtpPort ?? (process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : DEFAULT_TITAN_PORT);
  const port = Number.isInteger(rawPort) && rawPort >= 1 && rawPort <= 65535 ? rawPort : DEFAULT_TITAN_PORT;

  const rawSecure = options.smtpSecure ?? process.env.SMTP_SECURE;
  const secure =
    typeof rawSecure === 'boolean'
      ? rawSecure
      : typeof rawSecure === 'string' && rawSecure.trim() !== ''
        ? rawSecure.trim().toLowerCase() === 'true'
        : port === 465;

  const user = (options.smtpUser ?? process.env.SMTP_USER ?? '').trim();
  const pass = options.smtpPass ?? process.env.SMTP_PASS ?? '';
  const fromRaw = (options.from ?? process.env.MAIL_FROM ?? (user ? `Chine Digital <${user}>` : '')).trim();
  const from = sanitizeHeader(fromRaw);

  const to = options.to ? [...options.to] : parseRecipientList(process.env.MAIL_TO, DEFAULT_MAIL_TO);
  const cc = options.cc ? [...options.cc] : parseRecipientList(process.env.MAIL_CC, DEFAULT_MAIL_CC);

  const missing: string[] = [];
  if (!host) missing.push('SMTP_HOST');
  if (!user) missing.push('SMTP_USER');
  if (!pass) missing.push('SMTP_PASS');
  if (to.length === 0) missing.push('MAIL_TO');

  return {
    provider,
    host,
    port,
    secure,
    user,
    pass,
    from,
    to,
    cc,
    missing,
    configured: missing.length === 0,
  };
}

export function validateEnquiryInput(raw: Record<string, unknown>): {
  valid: boolean;
  data?: EnquiryInput;
  fieldErrors: Record<string, string>;
} {
  const fieldErrors: Record<string, string> = {};

  const nameRaw = typeof raw.name === 'string' ? raw.name.trim() : '';
  const emailRaw = typeof raw.email === 'string' ? raw.email.trim() : '';
  const phoneRaw = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const serviceRaw =
    typeof raw.service === 'string' && raw.service.trim()
      ? raw.service.trim()
      : 'General Website Enquiry';
  const subjectRaw = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const messageRaw = typeof raw.message === 'string' ? raw.message.trim() : '';
  const sourceRaw =
    typeof raw.source === 'string' && raw.source.trim()
      ? raw.source.trim().slice(0, 64)
      : 'website';

  if (!nameRaw || nameRaw.length < 2 || nameRaw.length > 120) {
    fieldErrors.name = 'Please enter your name (2–120 characters).';
  } else if (containsControlChars(nameRaw)) {
    fieldErrors.name = 'Name contains invalid characters.';
  }

  if (!emailRaw || emailRaw.length > 160 || !EMAIL_REGEX.test(emailRaw) || containsControlChars(emailRaw)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (phoneRaw) {
    if (containsControlChars(phoneRaw) || !PHONE_REGEX.test(phoneRaw)) {
      fieldErrors.phone = 'Please enter a valid phone number.';
    }
  }

  if (containsControlChars(serviceRaw) || serviceRaw.length > 120) {
    fieldErrors.service = 'Invalid service selection.';
  }

  if (subjectRaw && (containsControlChars(subjectRaw) || subjectRaw.length > 180)) {
    fieldErrors.subject = 'Subject must be a single line under 180 characters.';
  }

  if (!messageRaw || messageRaw.length < 5 || messageRaw.length > 5000) {
    fieldErrors.message = 'Please enter your enquiry message (5–5000 characters).';
  }

  if (containsControlChars(sourceRaw)) {
    fieldErrors.source = 'Invalid submission source.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    fieldErrors: {},
    data: {
      name: sanitizeHeader(nameRaw),
      email: sanitizeHeader(emailRaw),
      phone: sanitizeHeader(phoneRaw),
      service: sanitizeHeader(serviceRaw),
      ...(subjectRaw ? { subject: sanitizeHeader(subjectRaw) } : {}),
      message: messageRaw,
      source: sanitizeHeader(sourceRaw),
    },
  };
}

export function formatEnquiryMessage(enquiry: EnquiryInput, submittedAtIso: string) {
  const subject = enquiry.subject || `[Chine Digital Enquiry] ${enquiry.service} — ${enquiry.name}`;

  const textLines = [
    'New Website Enquiry — Chine Digital',
    '====================================',
    `Submitted At: ${submittedAtIso}`,
    `Source:       ${enquiry.source}`,
    `Name:         ${enquiry.name}`,
    `Email:        ${enquiry.email}`,
    `Phone:        ${enquiry.phone || 'Not provided'}`,
    `Service:      ${enquiry.service}`,
    '',
    'Message:',
    enquiry.message,
  ];

  const html = `
<div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
  <div style="background: #070b14; color: #ffffff; padding: 20px 24px;">
    <h2 style="margin: 0; font-size: 18px; letter-spacing: 0.02em;">New Website Enquiry — Chine Digital</h2>
    <p style="margin: 6px 0 0; font-size: 12px; color: #94a3b8;">Source: ${escapeHtml(enquiry.source)} · ${escapeHtml(submittedAtIso)}</p>
  </div>
  <div style="padding: 24px; background: #ffffff;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 8px 0; color: #475569; width: 120px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.name)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(enquiry.email)}">${escapeHtml(enquiry.email)}</a></td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Phone</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.phone || 'Not provided')}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Service</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.service)}</td></tr>
    </table>
    <div style="margin-top: 18px; padding: 14px 16px; background: #f8fafc; border-left: 3px solid #0866ff; border-radius: 6px;">
      <div style="font-size: 12px; font-weight: bold; color: #475569; text-transform: uppercase; margin-bottom: 6px;">Message</div>
      <div style="white-space: pre-wrap; font-size: 14px; line-height: 1.55;">${escapeHtml(enquiry.message)}</div>
    </div>
  </div>
</div>`.trim();

  return {
    subject,
    text: textLines.join('\n'),
    html,
  };
}

export function formatPaymentNotification(payment: PaymentEmailInput) {
  const modeLabel = payment.mode === 'live' ? 'LIVE' : 'SANDBOX';
  const subject = sanitizeHeader(
    `[Chine Digital Payment · ${modeLabel}] ${payment.currency} ${payment.amount} — ${payment.businessName}`
  );

  const textLines = [
    `Verified PayPal Payment Received (${modeLabel}) — Chine Digital`,
    '====================================================',
    `Payment Reference:  ${payment.paymentReference}`,
    `PayPal Order ID:    ${payment.paypalOrderId}`,
    `PayPal Txn ID:      ${payment.transactionId}`,
    `Amount Paid:        ${payment.currency} ${payment.amount}`,
    `Paid At (UTC):      ${payment.paidAtIso}`,
    '',
    'Customer & Business Details:',
    `Customer Name:      ${payment.customerName}`,
    `Business Name:      ${payment.businessName}`,
    `Business Address:   ${payment.businessAddress}`,
    `Website:            ${payment.websiteLink || 'Not provided'}`,
    `Customer Email:     ${payment.emailAddress}`,
    `PayPal Payer Email: ${payment.payerEmail || 'Same / not provided'}`,
    `Phone Number:       ${payment.phoneNumber}`,
    '',
    'Project Details:',
    payment.projectDetails,
  ];

  const html = `
<div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
  <div style="background: #070b14; color: #ffffff; padding: 20px 24px;">
    <div style="font-size: 11px; letter-spacing: 0.08em; color: #38bdf8; text-transform: uppercase; font-weight: bold;">PayPal Capture Verified · ${escapeHtml(modeLabel)}</div>
    <h2 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(payment.currency)} ${escapeHtml(payment.amount)} Received</h2>
    <p style="margin: 6px 0 0; font-size: 12px; color: #94a3b8;">Ref: ${escapeHtml(payment.paymentReference)} · ${escapeHtml(payment.paidAtIso)}</p>
  </div>
  <div style="padding: 24px; background: #ffffff;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 7px 0; color: #475569; width: 155px;"><strong>PayPal Txn ID</strong></td><td style="padding: 7px 0; font-family: monospace;">${escapeHtml(payment.transactionId)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>PayPal Order ID</strong></td><td style="padding: 7px 0; font-family: monospace;">${escapeHtml(payment.paypalOrderId)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Customer Name</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.customerName)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Business Name</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.businessName)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Business Address</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.businessAddress)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Website</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.websiteLink || 'Not provided')}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Email Address</strong></td><td style="padding: 7px 0;"><a href="mailto:${escapeHtml(payment.emailAddress)}">${escapeHtml(payment.emailAddress)}</a></td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>PayPal Payer Email</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.payerEmail || 'Same / not provided')}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Phone Number</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.phoneNumber)}</td></tr>
    </table>
    <div style="margin-top: 18px; padding: 14px 16px; background: #f8fafc; border-left: 3px solid #0866ff; border-radius: 6px;">
      <div style="font-size: 12px; font-weight: bold; color: #475569; text-transform: uppercase; margin-bottom: 6px;">Project Details</div>
      <div style="white-space: pre-wrap; font-size: 14px; line-height: 1.55;">${escapeHtml(payment.projectDetails)}</div>
    </div>
  </div>
</div>`.trim();

  return {
    subject,
    text: textLines.join('\n'),
    html,
  };
}

export function createMailService(options: MailServiceOptions = {}) {
  let cachedTransport: MailTransportLike | null = options.transport || null;

  function getTransport(): MailTransportLike {
    if (cachedTransport) return cachedTransport;
    const cfg = resolveMailConfig(options);
    if (!cfg.configured) {
      throw new MailServiceError(
        `Mail backend is not configured. Missing environment variables: ${cfg.missing.join(', ')}`,
        503,
        'MAIL_NOT_CONFIGURED'
      );
    }

    const transporter: Transporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      auth: {
        user: cfg.user,
        pass: cfg.pass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    cachedTransport = transporter;
    return cachedTransport;
  }

  function getRuntimeConfig(): MailRuntimeConfig {
    const cfg = resolveMailConfig(options);
    return {
      configured: cfg.configured,
      provider: cfg.provider,
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      fromConfigured: Boolean(cfg.from),
      toCount: cfg.to.length,
      ccCount: cfg.cc.length,
      missing: cfg.missing,
    };
  }

  async function verifyConnection(): Promise<boolean> {
    const transport = getTransport();
    if (typeof transport.verify !== 'function') return true;
    await transport.verify();
    return true;
  }

  async function dispatchMessage(
    payload: { replyTo?: string; subject: string; text: string; html: string },
    context: 'enquiry' | 'payment'
  ) {
    const cfg = resolveMailConfig(options);
    if (!cfg.configured) {
      throw new MailServiceError(
        'Email service is temporarily unavailable because SMTP credentials are missing.',
        503,
        'MAIL_NOT_CONFIGURED'
      );
    }

    const transport = getTransport();
    try {
      const info = await transport.sendMail({
        from: cfg.from || cfg.user,
        to: cfg.to,
        cc: cfg.cc.length > 0 ? cfg.cc : undefined,
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      });

      return {
        ok: true,
        messageId: info.messageId || null,
        accepted: Array.isArray(info.accepted) ? info.accepted.length : cfg.to.length + cfg.cc.length,
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'SMTP delivery failed';
      console.error(`[MailBackend] Failed to dispatch ${context} email via SMTP:`, message);
      throw new MailServiceError(
        'Unable to deliver email at this moment. Please try again or contact us by phone.',
        502,
        'SMTP_SEND_FAILED'
      );
    }
  }

  async function sendEnquiry(rawBody: Record<string, unknown>) {
    const validation = validateEnquiryInput(rawBody);
    if (!validation.valid || !validation.data) {
      const firstError = Object.values(validation.fieldErrors)[0] || 'Invalid enquiry details.';
      throw new MailServiceError(firstError, 400, 'VALIDATION_ERROR', validation.fieldErrors);
    }

    const formatted = formatEnquiryMessage(validation.data, new Date().toISOString());
    return dispatchMessage(
      {
        replyTo: validation.data.email,
        subject: formatted.subject,
        text: formatted.text,
        html: formatted.html,
      },
      'enquiry'
    );
  }

  async function sendPaymentNotification(payment: PaymentEmailInput) {
    const formatted = formatPaymentNotification(payment);
    const replyTo = EMAIL_REGEX.test(payment.emailAddress)
      ? sanitizeHeader(payment.emailAddress)
      : undefined;
    return dispatchMessage(
      {
        replyTo,
        subject: formatted.subject,
        text: formatted.text,
        html: formatted.html,
      },
      'payment'
    );
  }

  return {
    getRuntimeConfig,
    verifyConnection,
    sendEnquiry,
    sendPaymentNotification,
  };
}
