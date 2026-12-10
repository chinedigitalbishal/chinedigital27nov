// server.ts
import dotenv4 from "dotenv";
import express3 from "express";
import path2 from "node:path";

// server/paypalRouter.ts
import crypto2 from "node:crypto";
import dotenv2 from "dotenv";
import express from "express";

// server/mailService.ts
import dotenv from "dotenv";
import nodemailer from "nodemailer";
dotenv.config({ override: false });
var TITAN_SMTP_HOST = "smtp.titan.email";
var DEFAULT_TITAN_PORT = 465;
var DEFAULT_MAIL_TO = ["chinedigital@gmail.com", "admin@chinedigital.com.au"];
var DEFAULT_MAIL_CC = ["chinedigitalbishal@gmail.com"];
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var PHONE_REGEX = /^[0-9+\s().-]{6,40}$/;
var MailServiceError = class extends Error {
  constructor(message, status = 400, code = "MAIL_ERROR", fieldErrors) {
    super(message);
    this.name = "MailServiceError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
};
function containsControlChars(value) {
  return /[\r\n\0]/.test(value);
}
function sanitizeHeader(value) {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function parseRecipientList(raw, fallback) {
  if (!raw || !raw.trim()) {
    return [...fallback];
  }
  const items = raw.split(",").map((entry) => entry.trim()).filter(Boolean);
  for (const address of items) {
    if (containsControlChars(address) || !EMAIL_REGEX.test(address)) {
      throw new MailServiceError(
        `Invalid recipient email address configured: ${address}`,
        500,
        "MAIL_CONFIG_INVALID"
      );
    }
  }
  return items;
}
function normalizeProvider(rawProvider) {
  const normalized = (rawProvider || "titan").trim().toLowerCase();
  if (normalized === "titen") return "titan";
  return normalized || "titan";
}
function resolveMailConfig(options = {}) {
  const provider = normalizeProvider(options.provider ?? process.env.SMTP_PROVIDER);
  const envHost = (options.smtpHost ?? process.env.SMTP_HOST ?? "").trim();
  const host = envHost || (provider === "titan" ? TITAN_SMTP_HOST : "");
  const rawPort = options.smtpPort ?? (process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : DEFAULT_TITAN_PORT);
  const port2 = Number.isInteger(rawPort) && rawPort >= 1 && rawPort <= 65535 ? rawPort : DEFAULT_TITAN_PORT;
  const rawSecure = options.smtpSecure ?? process.env.SMTP_SECURE;
  const secure = typeof rawSecure === "boolean" ? rawSecure : typeof rawSecure === "string" && rawSecure.trim() !== "" ? rawSecure.trim().toLowerCase() === "true" : port2 === 465;
  const user = (options.smtpUser ?? process.env.SMTP_USER ?? "").trim();
  const pass = options.smtpPass ?? process.env.SMTP_PASS ?? "";
  const fromRaw = (options.from ?? process.env.MAIL_FROM ?? (user ? `Chine Digital <${user}>` : "")).trim();
  const from = sanitizeHeader(fromRaw);
  const to = options.to ? [...options.to] : parseRecipientList(process.env.MAIL_TO, DEFAULT_MAIL_TO);
  const cc = options.cc ? [...options.cc] : parseRecipientList(process.env.MAIL_CC, DEFAULT_MAIL_CC);
  const missing = [];
  if (!host) missing.push("SMTP_HOST");
  if (!user) missing.push("SMTP_USER");
  if (!pass) missing.push("SMTP_PASS");
  if (to.length === 0) missing.push("MAIL_TO");
  return {
    provider,
    host,
    port: port2,
    secure,
    user,
    pass,
    from,
    to,
    cc,
    missing,
    configured: missing.length === 0
  };
}
function validateEnquiryInput(raw) {
  const fieldErrors = {};
  const nameRaw = typeof raw.name === "string" ? raw.name.trim() : "";
  const emailRaw = typeof raw.email === "string" ? raw.email.trim() : "";
  const phoneRaw = typeof raw.phone === "string" ? raw.phone.trim() : "";
  const serviceRaw = typeof raw.service === "string" && raw.service.trim() ? raw.service.trim() : "General Website Enquiry";
  const subjectRaw = typeof raw.subject === "string" ? raw.subject.trim() : "";
  const messageRaw = typeof raw.message === "string" ? raw.message.trim() : "";
  const sourceRaw = typeof raw.source === "string" && raw.source.trim() ? raw.source.trim().slice(0, 64) : "website";
  if (!nameRaw || nameRaw.length < 2 || nameRaw.length > 120) {
    fieldErrors.name = "Please enter your name (2\u2013120 characters).";
  } else if (containsControlChars(nameRaw)) {
    fieldErrors.name = "Name contains invalid characters.";
  }
  if (!emailRaw || emailRaw.length > 160 || !EMAIL_REGEX.test(emailRaw) || containsControlChars(emailRaw)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (phoneRaw) {
    if (containsControlChars(phoneRaw) || !PHONE_REGEX.test(phoneRaw)) {
      fieldErrors.phone = "Please enter a valid phone number.";
    }
  }
  if (containsControlChars(serviceRaw) || serviceRaw.length > 120) {
    fieldErrors.service = "Invalid service selection.";
  }
  if (subjectRaw && (containsControlChars(subjectRaw) || subjectRaw.length > 180)) {
    fieldErrors.subject = "Subject must be a single line under 180 characters.";
  }
  if (!messageRaw || messageRaw.length < 5 || messageRaw.length > 5e3) {
    fieldErrors.message = "Please enter your enquiry message (5\u20135000 characters).";
  }
  if (containsControlChars(sourceRaw)) {
    fieldErrors.source = "Invalid submission source.";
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
      ...subjectRaw ? { subject: sanitizeHeader(subjectRaw) } : {},
      message: messageRaw,
      source: sanitizeHeader(sourceRaw)
    }
  };
}
function formatEnquiryMessage(enquiry, submittedAtIso) {
  const subject = enquiry.subject || `[Chine Digital Enquiry] ${enquiry.service} \u2014 ${enquiry.name}`;
  const textLines = [
    "New Website Enquiry \u2014 Chine Digital",
    "====================================",
    `Submitted At: ${submittedAtIso}`,
    `Source:       ${enquiry.source}`,
    `Name:         ${enquiry.name}`,
    `Email:        ${enquiry.email}`,
    `Phone:        ${enquiry.phone || "Not provided"}`,
    `Service:      ${enquiry.service}`,
    "",
    "Message:",
    enquiry.message
  ];
  const html = `
<div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
  <div style="background: #070b14; color: #ffffff; padding: 20px 24px;">
    <h2 style="margin: 0; font-size: 18px; letter-spacing: 0.02em;">New Website Enquiry \u2014 Chine Digital</h2>
    <p style="margin: 6px 0 0; font-size: 12px; color: #94a3b8;">Source: ${escapeHtml(enquiry.source)} \xB7 ${escapeHtml(submittedAtIso)}</p>
  </div>
  <div style="padding: 24px; background: #ffffff;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 8px 0; color: #475569; width: 120px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.name)}</td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(enquiry.email)}">${escapeHtml(enquiry.email)}</a></td></tr>
      <tr><td style="padding: 8px 0; color: #475569;"><strong>Phone</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.phone || "Not provided")}</td></tr>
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
    text: textLines.join("\n"),
    html
  };
}
function formatPaymentNotification(payment) {
  const modeLabel = payment.mode === "live" ? "LIVE" : "SANDBOX";
  const subject = sanitizeHeader(
    `[Chine Digital Payment \xB7 ${modeLabel}] ${payment.currency} ${payment.amount} \u2014 ${payment.businessName}`
  );
  const textLines = [
    `Verified PayPal Payment Received (${modeLabel}) \u2014 Chine Digital`,
    "====================================================",
    `Payment Reference:  ${payment.paymentReference}`,
    `PayPal Order ID:    ${payment.paypalOrderId}`,
    `PayPal Txn ID:      ${payment.transactionId}`,
    `Amount Paid:        ${payment.currency} ${payment.amount}`,
    `Paid At (UTC):      ${payment.paidAtIso}`,
    "",
    "Customer & Business Details:",
    `Customer Name:      ${payment.customerName}`,
    `Business Name:      ${payment.businessName}`,
    `Business Address:   ${payment.businessAddress}`,
    `Website:            ${payment.websiteLink || "Not provided"}`,
    `Customer Email:     ${payment.emailAddress}`,
    `PayPal Payer Email: ${payment.payerEmail || "Same / not provided"}`,
    `Phone Number:       ${payment.phoneNumber}`,
    "",
    "Project Details:",
    payment.projectDetails
  ];
  const html = `
<div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
  <div style="background: #070b14; color: #ffffff; padding: 20px 24px;">
    <div style="font-size: 11px; letter-spacing: 0.08em; color: #38bdf8; text-transform: uppercase; font-weight: bold;">PayPal Capture Verified \xB7 ${escapeHtml(modeLabel)}</div>
    <h2 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(payment.currency)} ${escapeHtml(payment.amount)} Received</h2>
    <p style="margin: 6px 0 0; font-size: 12px; color: #94a3b8;">Ref: ${escapeHtml(payment.paymentReference)} \xB7 ${escapeHtml(payment.paidAtIso)}</p>
  </div>
  <div style="padding: 24px; background: #ffffff;">
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 7px 0; color: #475569; width: 155px;"><strong>PayPal Txn ID</strong></td><td style="padding: 7px 0; font-family: monospace;">${escapeHtml(payment.transactionId)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>PayPal Order ID</strong></td><td style="padding: 7px 0; font-family: monospace;">${escapeHtml(payment.paypalOrderId)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Customer Name</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.customerName)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Business Name</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.businessName)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Business Address</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.businessAddress)}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Website</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.websiteLink || "Not provided")}</td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>Email Address</strong></td><td style="padding: 7px 0;"><a href="mailto:${escapeHtml(payment.emailAddress)}">${escapeHtml(payment.emailAddress)}</a></td></tr>
      <tr><td style="padding: 7px 0; color: #475569;"><strong>PayPal Payer Email</strong></td><td style="padding: 7px 0;">${escapeHtml(payment.payerEmail || "Same / not provided")}</td></tr>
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
    text: textLines.join("\n"),
    html
  };
}
function createMailService(options = {}) {
  let cachedTransport = options.transport || null;
  function getTransport() {
    if (cachedTransport) return cachedTransport;
    const cfg = resolveMailConfig(options);
    if (!cfg.configured) {
      throw new MailServiceError(
        `Mail backend is not configured. Missing environment variables: ${cfg.missing.join(", ")}`,
        503,
        "MAIL_NOT_CONFIGURED"
      );
    }
    const transporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      auth: {
        user: cfg.user,
        pass: cfg.pass
      },
      connectionTimeout: 1e4,
      greetingTimeout: 1e4,
      socketTimeout: 15e3
    });
    cachedTransport = transporter;
    return cachedTransport;
  }
  function getRuntimeConfig() {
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
      missing: cfg.missing
    };
  }
  async function verifyConnection() {
    const transport = getTransport();
    if (typeof transport.verify !== "function") return true;
    await transport.verify();
    return true;
  }
  async function dispatchMessage(payload, context) {
    const cfg = resolveMailConfig(options);
    if (!cfg.configured) {
      throw new MailServiceError(
        "Email service is temporarily unavailable because SMTP credentials are missing.",
        503,
        "MAIL_NOT_CONFIGURED"
      );
    }
    const transport = getTransport();
    try {
      const info = await transport.sendMail({
        from: cfg.from || cfg.user,
        to: cfg.to,
        cc: cfg.cc.length > 0 ? cfg.cc : void 0,
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html
      });
      return {
        ok: true,
        messageId: info.messageId || null,
        accepted: Array.isArray(info.accepted) ? info.accepted.length : cfg.to.length + cfg.cc.length
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : "SMTP delivery failed";
      console.error(`[MailBackend] Failed to dispatch ${context} email via SMTP:`, message);
      throw new MailServiceError(
        "Unable to deliver email at this moment. Please try again or contact us by phone.",
        502,
        "SMTP_SEND_FAILED"
      );
    }
  }
  async function sendEnquiry(rawBody) {
    const validation = validateEnquiryInput(rawBody);
    if (!validation.valid || !validation.data) {
      const firstError = Object.values(validation.fieldErrors)[0] || "Invalid enquiry details.";
      throw new MailServiceError(firstError, 400, "VALIDATION_ERROR", validation.fieldErrors);
    }
    const formatted = formatEnquiryMessage(validation.data, (/* @__PURE__ */ new Date()).toISOString());
    return dispatchMessage(
      {
        replyTo: validation.data.email,
        subject: formatted.subject,
        text: formatted.text,
        html: formatted.html
      },
      "enquiry"
    );
  }
  async function sendPaymentNotification(payment) {
    const formatted = formatPaymentNotification(payment);
    const replyTo = EMAIL_REGEX.test(payment.emailAddress) ? sanitizeHeader(payment.emailAddress) : void 0;
    return dispatchMessage(
      {
        replyTo,
        subject: formatted.subject,
        text: formatted.text,
        html: formatted.html
      },
      "payment"
    );
  }
  return {
    getRuntimeConfig,
    verifyConnection,
    sendEnquiry,
    sendPaymentNotification
  };
}

// server/paypalService.ts
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
var SUPPORTED_CURRENCIES = [
  { code: "AUD", label: "AUD \u2013 Australian Dollar", symbol: "A$" },
  { code: "USD", label: "USD \u2013 US Dollar", symbol: "US$" },
  { code: "NZD", label: "NZD \u2013 New Zealand Dollar", symbol: "NZ$" },
  { code: "GBP", label: "GBP \u2013 British Pound", symbol: "\xA3" },
  { code: "EUR", label: "EUR \u2013 Euro", symbol: "\u20AC" },
  { code: "SGD", label: "SGD \u2013 Singapore Dollar", symbol: "S$" },
  { code: "CAD", label: "CAD \u2013 Canadian Dollar", symbol: "CA$" }
];
var PayPalServiceError = class extends Error {
  constructor(message, statusCode = 400, code = "PAYMENT_ERROR", fieldErrors) {
    super(message);
    this.name = "PayPalServiceError";
    this.statusCode = statusCode;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
};
var EMAIL_REGEX2 = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var AU_OR_INTL_PHONE_REGEX = /^(?:\+?61\s?(?:\(?0?\)?)?[23478]\d{8}|0[23478]\d{8}|1[38]00\d{6}|13\d{4}|\+[1-9]\d{6,14})$/;
function normalizePhoneForValidation(raw) {
  return raw.replace(/[\s\-().]/g, "");
}
function validatePaymentInput(input) {
  const errors = {};
  const customerName = String(input.customerName || "").trim();
  const businessName = String(input.businessName || "").trim();
  const businessAddress = String(input.businessAddress || "").trim();
  const websiteRaw = String(input.websiteLink || "").trim();
  const emailAddress = String(input.emailAddress || "").trim();
  const phoneNumber = String(input.phoneNumber || "").trim();
  const projectDetails = String(input.projectDetails || "").trim();
  if (customerName.length < 2 || customerName.length > 120) {
    errors.customerName = "Please enter a valid customer name (2\u2013120 characters).";
  }
  if (businessName.length < 2 || businessName.length > 160) {
    errors.businessName = "Please enter a valid business name (2\u2013160 characters).";
  }
  if (businessAddress.length < 5 || businessAddress.length > 400) {
    errors.businessAddress = "Please enter your complete business address.";
  }
  let websiteLink = "";
  if (websiteRaw) {
    const candidateUrl = /^https?:\/\//i.test(websiteRaw) ? websiteRaw : `https://${websiteRaw}`;
    try {
      const parsed = new URL(candidateUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        errors.websiteLink = "Please enter a valid HTTP or HTTPS website URL.";
      } else {
        websiteLink = parsed.toString();
      }
    } catch {
      errors.websiteLink = "Please enter a valid website URL (e.g. https://example.com.au).";
    }
  }
  if (!EMAIL_REGEX2.test(emailAddress) || emailAddress.length > 160) {
    errors.emailAddress = "Please enter a valid email address.";
  }
  const compactPhone = normalizePhoneForValidation(phoneNumber);
  if (!AU_OR_INTL_PHONE_REGEX.test(compactPhone)) {
    errors.phoneNumber = "Please enter a valid Australian phone number (e.g. 0485 921 955 or (07) 5500 1234).";
  }
  if (projectDetails.length < 5 || projectDetails.length > 2e3) {
    errors.projectDetails = "Please describe your project, services or payment purpose.";
  }
  const rawCurrency = String(input.currency || "AUD").trim().toUpperCase();
  const currencySupported = SUPPORTED_CURRENCIES.some((c) => c.code === rawCurrency);
  const currency = currencySupported ? rawCurrency : "AUD";
  if (!currencySupported) {
    errors.currency = "Unsupported payment currency selected.";
  }
  const rawAmountStr = String(input.amount ?? "").trim();
  const numericAmount = Number(rawAmountStr);
  if (!/^\d+(?:\.\d{1,2})?$/.test(rawAmountStr) || !Number.isFinite(numericAmount) || numericAmount <= 0 || numericAmount > 25e4) {
    errors.amount = "Enter a valid positive payment amount up to two decimal places (max $250,000.00).";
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
      currency
    }
  };
}
function hashOwnershipToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
function generatePaymentReference(now = /* @__PURE__ */ new Date()) {
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(now.getUTCDate()).padStart(2, "0");
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `CD-PAY-${yyyy}${mm}${dd}-${suffix}`;
}
function toPublicReceipt(record) {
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
    mode: record.mode
  };
}
function createPayPalService(options = {}) {
  const fetchImpl = options.fetchFn || globalThis.fetch;
  const storageFile = options.storageFile || path.resolve(process.cwd(), "data", "paypal-transactions.json");
  let cachedToken = null;
  let storageQueue = Promise.resolve();
  const activeCaptureLocks = /* @__PURE__ */ new Map();
  function getRuntimeConfig() {
    const clientId = (options.clientId ?? process.env.PAYPAL_CLIENT_ID ?? "").trim();
    const clientSecret = (options.clientSecret ?? process.env.PAYPAL_CLIENT_SECRET ?? "").trim();
    const webhookId = (options.webhookId ?? process.env.PAYPAL_WEBHOOK_ID ?? "").trim();
    const rawMode = (options.mode ?? process.env.PAYPAL_MODE ?? "sandbox").trim().toLowerCase();
    const mode = rawMode === "live" ? "live" : "sandbox";
    const apiBaseUrl = options.apiBaseUrl || (mode === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com");
    const missing = [];
    if (!clientId) missing.push("PAYPAL_CLIENT_ID");
    if (!clientSecret) missing.push("PAYPAL_CLIENT_SECRET");
    return {
      configured: Boolean(clientId && clientSecret),
      webhookConfigured: Boolean(webhookId),
      webhookId,
      clientId,
      clientSecret,
      mode,
      apiBaseUrl,
      missing
    };
  }
  async function readStore() {
    try {
      const raw = await fs.readFile(storageFile, "utf8");
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      if (err?.code === "ENOENT") {
        return [];
      }
      throw err;
    }
  }
  async function writeStore(records) {
    await fs.mkdir(path.dirname(storageFile), { recursive: true });
    const tmpFile = `${storageFile}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(records, null, 2), "utf8");
    await fs.rename(tmpFile, storageFile);
  }
  function mutateStore(mutator) {
    const next = storageQueue.then(async () => {
      const current = await readStore();
      const { records, result } = await mutator(current);
      await writeStore(records);
      return result;
    });
    storageQueue = next.catch(() => void 0);
    return next;
  }
  async function getAccessToken() {
    const cfg = getRuntimeConfig();
    if (!cfg.configured) {
      throw new PayPalServiceError(
        `PayPal Checkout is not configured on the server. Missing environment variable(s): ${cfg.missing.join(", ")}.`,
        503,
        "PAYPAL_NOT_CONFIGURED"
      );
    }
    const cacheKey = `${cfg.mode}:${cfg.clientId}:${cfg.apiBaseUrl}`;
    if (cachedToken && cachedToken.key === cacheKey && Date.now() < cachedToken.expiresAtMs) {
      return { accessToken: cachedToken.value, apiBaseUrl: cfg.apiBaseUrl, mode: cfg.mode };
    }
    const credentials = Buffer.from(`${cfg.clientId}:${cfg.clientSecret}`).toString("base64");
    const resp = await fetchImpl(`${cfg.apiBaseUrl}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json"
      },
      body: "grant_type=client_credentials"
    });
    if (!resp.ok) {
      cachedToken = null;
      throw new PayPalServiceError(
        "Unable to authenticate with PayPal payment services right now. Verify merchant credentials.",
        502,
        "PAYPAL_AUTH_FAILED"
      );
    }
    const data = await resp.json();
    if (!data.access_token) {
      throw new PayPalServiceError(
        "PayPal authentication returned an invalid response.",
        502,
        "PAYPAL_AUTH_INVALID"
      );
    }
    const ttlMs = Math.max(60, Number(data.expires_in || 300) - 60) * 1e3;
    cachedToken = {
      value: data.access_token,
      expiresAtMs: Date.now() + ttlMs,
      key: cacheKey
    };
    return { accessToken: data.access_token, apiBaseUrl: cfg.apiBaseUrl, mode: cfg.mode };
  }
  function extractPayPalErrorReason(payload) {
    if (!payload || typeof payload !== "object") return "Payment could not be processed by PayPal.";
    const p = payload;
    const issue = p.details?.[0]?.issue;
    if (issue === "INSTRUMENT_DECLINED") {
      return "Your payment method was declined. Please try another funding source or card in PayPal.";
    }
    if (issue === "ORDER_ALREADY_CAPTURED") {
      return "This payment has already been captured.";
    }
    if (p.details?.[0]?.description) {
      return p.details[0].description;
    }
    const capture = p.purchase_units?.[0]?.payments?.captures?.[0];
    if (capture?.status === "PENDING") {
      const pendingReason = capture.status_details?.reason;
      if (pendingReason === "RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION") {
        return "PayPal placed this payment on hold (PENDING) because the seller account has not enabled automatic acceptance for this currency in Payment Receiving Preferences.";
      }
      return pendingReason ? `PayPal placed this payment on pending hold (${pendingReason}). Confirmation will arrive automatically once cleared.` : "PayPal placed this payment on pending hold. Confirmation will arrive automatically once cleared.";
    }
    return p.message || "PayPal rejected the payment request.";
  }
  async function createOrder(params) {
    const validation = validatePaymentInput(params.input);
    if (!validation.valid || !validation.normalized) {
      throw new PayPalServiceError(
        "Please correct the highlighted payment details.",
        400,
        "VALIDATION_ERROR",
        validation.errors
      );
    }
    const clean = validation.normalized;
    const { accessToken, apiBaseUrl, mode } = await getAccessToken();
    const paymentReference = generatePaymentReference();
    const origin = params.appOrigin.replace(/\/+$/, "");
    const safeDesc = `Chine Digital \u2014 ${clean.businessName}: ${clean.projectDetails}`.replace(/\s+/g, " ").slice(0, 127);
    const paypalPayload = {
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: paymentReference,
          custom_id: paymentReference,
          invoice_id: paymentReference,
          description: safeDesc,
          amount: {
            currency_code: clean.currency,
            value: clean.amount
          }
        }
      ],
      application_context: {
        brand_name: "CHINE DIGITAL",
        locale: "en-AU",
        landing_page: "LOGIN",
        shipping_preference: "NO_SHIPPING",
        user_action: "PAY_NOW",
        return_url: `${origin}/make-payment?paypal_return=1&ref=${encodeURIComponent(paymentReference)}`,
        cancel_url: `${origin}/make-payment?paypal_cancel=1&ref=${encodeURIComponent(paymentReference)}`
      }
    };
    const resp = await fetchImpl(`${apiBaseUrl}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "PayPal-Request-Id": paymentReference
      },
      body: JSON.stringify(paypalPayload)
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.id) {
      throw new PayPalServiceError(
        extractPayPalErrorReason(data),
        resp.status >= 400 && resp.status < 500 ? 400 : 502,
        "PAYPAL_ORDER_CREATE_FAILED"
      );
    }
    const approveUrl = data.links?.find((l) => l.rel === "approve" || l.rel === "payer-action")?.href || null;
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      paymentReference,
      paypalOrderId: data.id,
      paypalTransactionId: null,
      status: "CREATED",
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
      updatedAt: nowIso
    };
    await mutateStore((records) => {
      records.push(record);
      return { records, result: void 0 };
    });
    return {
      paymentReference,
      paypalOrderId: data.id,
      approveUrl,
      amount: clean.amount,
      currency: clean.currency,
      mode
    };
  }
  async function captureOrder(params) {
    const orderId = params.paypalOrderId.trim();
    if (!orderId) {
      throw new PayPalServiceError("Missing PayPal order ID.", 400, "MISSING_ORDER_ID");
    }
    const records = await readStore();
    const existing = records.find((r) => r.paypalOrderId === orderId);
    if (!existing) {
      throw new PayPalServiceError("Payment order record not found.", 404, "ORDER_NOT_FOUND");
    }
    if (existing.ownershipHash !== hashOwnershipToken(params.ownershipToken)) {
      throw new PayPalServiceError(
        "Order ownership verification failed for this browser session.",
        403,
        "OWNERSHIP_MISMATCH"
      );
    }
    if (existing.status === "COMPLETED" && existing.paypalTransactionId) {
      return { receipt: toPublicReceipt(existing), alreadyCaptured: true };
    }
    if (existing.status === "CANCELLED") {
      throw new PayPalServiceError(
        "This payment order was cancelled and cannot be captured.",
        409,
        "ORDER_CANCELLED"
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
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          Accept: "application/json",
          "PayPal-Request-Id": `CAP-${existing.paymentReference}`
        }
      });
      const data = await resp.json().catch(() => ({}));
      const capture = data.purchase_units?.[0]?.payments?.captures?.[0];
      const captureStatus = capture?.status;
      const orderStatus = data.status;
      if (!resp.ok || orderStatus !== "COMPLETED" || captureStatus !== "COMPLETED" || !capture?.id) {
        const reason = extractPayPalErrorReason(data);
        await mutateStore((curr) => {
          const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
          if (idx !== -1 && curr[idx].status !== "COMPLETED") {
            curr[idx].status = "FAILED";
            curr[idx].failureReason = reason;
            curr[idx].updatedAt = (/* @__PURE__ */ new Date()).toISOString();
          }
          return { records: curr, result: void 0 };
        });
        throw new PayPalServiceError(reason, 422, "PAYPAL_CAPTURE_NOT_COMPLETED");
      }
      const capturedValue = Number(capture.amount?.value || 0).toFixed(2);
      const capturedCurrency = String(capture.amount?.currency_code || "").toUpperCase();
      if (capturedValue !== existing.amount || capturedCurrency !== existing.currency) {
        await mutateStore((curr) => {
          const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
          if (idx !== -1 && curr[idx].status !== "COMPLETED") {
            curr[idx].status = "FAILED";
            curr[idx].failureReason = "Captured amount mismatch detected.";
            curr[idx].updatedAt = (/* @__PURE__ */ new Date()).toISOString();
          }
          return { records: curr, result: void 0 };
        });
        throw new PayPalServiceError(
          "Captured payment amount did not match the authorized order amount.",
          422,
          "AMOUNT_MISMATCH"
        );
      }
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      const updatedRecord = await mutateStore((curr) => {
        const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
        if (idx === -1) {
          throw new PayPalServiceError("Payment record missing during capture.", 404, "ORDER_NOT_FOUND");
        }
        curr[idx].status = "COMPLETED";
        curr[idx].paypalTransactionId = capture.id;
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
  async function notifyCompletedOnce(record) {
    if (!options.onPaymentCompleted) return;
    const claimedRecord = await mutateStore((curr) => {
      const idx = curr.findIndex((r) => r.paypalOrderId === record.paypalOrderId);
      if (idx === -1 || curr[idx].emailNotifiedAt) {
        return { records: curr, result: null };
      }
      curr[idx].emailNotifiedAt = (/* @__PURE__ */ new Date()).toISOString();
      return { records: curr, result: { ...curr[idx] } };
    });
    if (!claimedRecord) return;
    try {
      await options.onPaymentCompleted(claimedRecord);
    } catch (err) {
      await mutateStore((curr) => {
        const idx = curr.findIndex((r) => r.paypalOrderId === claimedRecord.paypalOrderId);
        if (idx !== -1 && curr[idx].emailNotifiedAt === claimedRecord.emailNotifiedAt) {
          delete curr[idx].emailNotifiedAt;
        }
        return { records: curr, result: void 0 };
      }).catch(() => void 0);
      console.error(
        "[PayPalMail] Failed to deliver payment confirmation email:",
        err instanceof Error ? err.message : String(err)
      );
    }
  }
  function appendProcessedEvent(record, eventId) {
    if (!eventId) return;
    const prev = Array.isArray(record.processedWebhookEvents) ? record.processedWebhookEvents : [];
    if (!prev.includes(eventId)) {
      record.processedWebhookEvents = [...prev, eventId].slice(-50);
    }
  }
  function extractWebhookResourceMeta(eventType, resource) {
    const resourceId = typeof resource.id === "string" ? resource.id.trim() : "";
    const customId = typeof resource.custom_id === "string" && resource.custom_id.trim() ? resource.custom_id.trim() : typeof resource.invoice_id === "string" ? resource.invoice_id.trim() : "";
    const supplementary = resource.supplementary_data;
    const relatedOrderId = typeof supplementary?.related_ids?.order_id === "string" ? supplementary.related_ids.order_id.trim() : "";
    const relatedCaptureId = typeof supplementary?.related_ids?.capture_id === "string" ? supplementary.related_ids.capture_id.trim() : "";
    const purchaseUnits = resource.purchase_units;
    const orderCaptureId = String(purchaseUnits?.[0]?.payments?.captures?.[0]?.id || "").trim();
    const unitCustomId = String(
      purchaseUnits?.[0]?.custom_id || purchaseUnits?.[0]?.invoice_id || ""
    ).trim();
    let captureLinkId = "";
    if (Array.isArray(resource.links)) {
      for (const link of resource.links) {
        if (link?.rel === "up" && typeof link.href === "string") {
          const match = /\/v2\/payments\/captures\/([^/?#]+)/i.exec(link.href);
          if (match?.[1]) {
            captureLinkId = decodeURIComponent(match[1]);
            break;
          }
        }
      }
    }
    const parentPaymentId = typeof resource.parent_payment === "string" ? resource.parent_payment.trim() : "";
    const isOrderEvent = eventType.startsWith("CHECKOUT.ORDER.");
    const isRefundOrReversal = eventType === "PAYMENT.CAPTURE.REFUNDED" || eventType === "PAYMENT.CAPTURE.REVERSED";
    const orderId = isOrderEvent ? resourceId : relatedOrderId;
    const captureId = isOrderEvent ? orderCaptureId : isRefundOrReversal ? relatedCaptureId || captureLinkId || parentPaymentId : resourceId || relatedCaptureId;
    const amountObj = resource.amount;
    const hasAmount = Boolean(amountObj) && amountObj?.value !== void 0 && Boolean(String(amountObj?.currency_code || "").trim());
    const parsedValue = Number(amountObj?.value ?? NaN);
    const capturedValue = hasAmount && Number.isFinite(parsedValue) ? parsedValue.toFixed(2) : null;
    const capturedCurrency = hasAmount ? String(amountObj?.currency_code || "").trim().toUpperCase() : null;
    const payerEmail = typeof resource.payer?.email_address === "string" ? resource.payer.email_address : void 0;
    const eventTimestamp = typeof resource.update_time === "string" ? resource.update_time : typeof resource.create_time === "string" ? resource.create_time : void 0;
    return {
      customId: customId || unitCustomId,
      orderId,
      captureId,
      capturedValue,
      capturedCurrency,
      payerEmail,
      eventTimestamp
    };
  }
  async function verifyWebhookSignature(params) {
    const cfg = getRuntimeConfig();
    if (!cfg.configured) {
      throw new PayPalServiceError(
        `PayPal Checkout is not configured on the server. Missing environment variable(s): ${cfg.missing.join(", ")}.`,
        503,
        "PAYPAL_NOT_CONFIGURED"
      );
    }
    if (!cfg.webhookId) {
      throw new PayPalServiceError(
        "PayPal webhook verification ID is not configured on the server (missing PAYPAL_WEBHOOK_ID).",
        503,
        "WEBHOOK_NOT_CONFIGURED"
      );
    }
    const authAlgo = String(params.headers.authAlgo || "").trim();
    const certUrl = String(params.headers.certUrl || "").trim();
    const transmissionId = String(params.headers.transmissionId || "").trim();
    const transmissionSig = String(params.headers.transmissionSig || "").trim();
    const transmissionTime = String(params.headers.transmissionTime || "").trim();
    if (!authAlgo || !certUrl || !transmissionId || !transmissionSig || !transmissionTime) {
      throw new PayPalServiceError(
        "Missing required PayPal webhook signature verification headers.",
        400,
        "WEBHOOK_HEADERS_MISSING"
      );
    }
    const timestampMs = Date.parse(transmissionTime);
    if (Number.isNaN(timestampMs)) {
      throw new PayPalServiceError(
        "Invalid paypal-transmission-time header format.",
        400,
        "WEBHOOK_TIMESTAMP_INVALID"
      );
    }
    const freshnessWindowMs = 5 * 60 * 1e3;
    if (Math.abs(Date.now() - timestampMs) > freshnessWindowMs) {
      throw new PayPalServiceError(
        "Webhook transmission timestamp is outside the 5-minute freshness window.",
        401,
        "WEBHOOK_REPLAY_EXPIRED"
      );
    }
    const trimmedBody = String(params.rawBody || "").trim();
    let parsedEvent;
    try {
      parsedEvent = trimmedBody ? JSON.parse(trimmedBody) : null;
    } catch {
      parsedEvent = null;
    }
    if (!parsedEvent || typeof parsedEvent !== "object" || Array.isArray(parsedEvent)) {
      throw new PayPalServiceError(
        "Invalid PayPal webhook JSON payload.",
        400,
        "WEBHOOK_INVALID_JSON"
      );
    }
    const { accessToken, apiBaseUrl } = await getAccessToken();
    const verifyPayloadJson = `{"auth_algo":${JSON.stringify(authAlgo)},"cert_url":${JSON.stringify(certUrl)},"transmission_id":${JSON.stringify(transmissionId)},"transmission_sig":${JSON.stringify(transmissionSig)},"transmission_time":${JSON.stringify(transmissionTime)},"webhook_id":${JSON.stringify(cfg.webhookId)},"webhook_event":${trimmedBody}}`;
    const resp = await fetchImpl(`${apiBaseUrl}/v1/notifications/verify-webhook-signature`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: verifyPayloadJson
    });
    if (!resp.ok) {
      throw new PayPalServiceError(
        "Unable to verify PayPal webhook signature with PayPal services.",
        502,
        "WEBHOOK_VERIFICATION_FAILED"
      );
    }
    const verifyData = await resp.json().catch(() => ({}));
    if (verifyData.verification_status !== "SUCCESS") {
      throw new PayPalServiceError(
        "PayPal webhook signature verification failed.",
        401,
        "WEBHOOK_SIGNATURE_INVALID"
      );
    }
    return parsedEvent;
  }
  async function handleWebhookEvent(params) {
    const event = await verifyWebhookSignature(params);
    const eventId = String(event.id || "").trim();
    const eventType = String(event.event_type || "").trim();
    if (!eventId || !eventType) {
      throw new PayPalServiceError(
        "Malformed PayPal webhook payload: missing event id or event_type.",
        400,
        "WEBHOOK_MALFORMED"
      );
    }
    const resource = event.resource && typeof event.resource === "object" ? event.resource : {};
    const meta = extractWebhookResourceMeta(eventType, resource);
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const buildResult = (matchedOrderId, transactionStatus, opts = {}) => ({
      received: true,
      verified: true,
      eventId,
      eventType,
      matchedOrderId,
      transactionStatus,
      duplicate: Boolean(opts.duplicate),
      ignored: Boolean(opts.ignored)
    });
    const mutation = await mutateStore((curr) => {
      const idx = curr.findIndex(
        (r) => meta.customId && r.paymentReference === meta.customId || meta.orderId && r.paypalOrderId === meta.orderId || meta.captureId && r.paypalTransactionId === meta.captureId
      );
      if (idx === -1) {
        return {
          records: curr,
          result: { result: buildResult(meta.orderId || null, null, { ignored: true }) }
        };
      }
      const record = curr[idx];
      if (record.processedWebhookEvents?.includes(eventId)) {
        return {
          records: curr,
          result: {
            result: buildResult(record.paypalOrderId, record.status, { duplicate: true })
          }
        };
      }
      if (eventType === "PAYMENT.CAPTURE.COMPLETED") {
        if (meta.capturedValue !== null && meta.capturedCurrency !== null && (meta.capturedValue !== record.amount || meta.capturedCurrency !== record.currency)) {
          if (record.status !== "COMPLETED" && record.status !== "REFUNDED") {
            record.status = "FAILED";
            record.failureReason = "Webhook captured amount mismatch detected.";
            record.updatedAt = nowIso;
          }
          appendProcessedEvent(record, eventId);
          return {
            records: curr,
            result: {
              result: buildResult(record.paypalOrderId, record.status),
              error: new PayPalServiceError(
                "Webhook captured payment amount did not match the authorized order amount.",
                422,
                "AMOUNT_MISMATCH"
              )
            }
          };
        }
        if (record.status !== "REFUNDED") {
          record.status = "COMPLETED";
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
            completedRecord: record.status === "COMPLETED" ? { ...record } : void 0
          }
        };
      }
      if (eventType === "CHECKOUT.ORDER.APPROVED") {
        record.updatedAt = nowIso;
        appendProcessedEvent(record, eventId);
        return {
          records: curr,
          result: { result: buildResult(record.paypalOrderId, record.status) }
        };
      }
      if (eventType === "CHECKOUT.ORDER.VOIDED" || eventType === "PAYMENT.CAPTURE.DENIED" || eventType === "PAYMENT.CAPTURE.DECLINED") {
        if (record.status === "CREATED" || record.status === "FAILED") {
          record.status = "FAILED";
          record.failureReason = eventType === "CHECKOUT.ORDER.VOIDED" ? "PayPal order voided by provider (webhook)." : `PayPal capture ${eventType === "PAYMENT.CAPTURE.DECLINED" ? "declined" : "denied"} (webhook).`;
        }
        record.updatedAt = nowIso;
        appendProcessedEvent(record, eventId);
        return {
          records: curr,
          result: { result: buildResult(record.paypalOrderId, record.status) }
        };
      }
      if (eventType === "PAYMENT.CAPTURE.REFUNDED" || eventType === "PAYMENT.CAPTURE.REVERSED") {
        if (record.status === "COMPLETED" || record.status === "CREATED") {
          record.status = "REFUNDED";
          record.failureReason = `PayPal payment ${eventType === "PAYMENT.CAPTURE.REVERSED" ? "reversed" : "refunded"} (webhook).`;
        }
        record.updatedAt = nowIso;
        appendProcessedEvent(record, eventId);
        return {
          records: curr,
          result: { result: buildResult(record.paypalOrderId, record.status) }
        };
      }
      appendProcessedEvent(record, eventId);
      return {
        records: curr,
        result: { result: buildResult(record.paypalOrderId, record.status, { ignored: true }) }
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
  async function markCancelledOrFailed(params) {
    const orderId = params.paypalOrderId.trim();
    if (!orderId) return;
    await mutateStore((curr) => {
      const idx = curr.findIndex((r) => r.paypalOrderId === orderId);
      if (idx !== -1 && curr[idx].ownershipHash === hashOwnershipToken(params.ownershipToken) && curr[idx].status === "CREATED") {
        curr[idx].status = params.status;
        curr[idx].failureReason = params.reason;
        curr[idx].updatedAt = (/* @__PURE__ */ new Date()).toISOString();
      }
      return { records: curr, result: void 0 };
    });
  }
  async function getVerifiedTransaction(params) {
    const ref = params.paymentReference.trim();
    const records = await readStore();
    const found = records.find((r) => r.paymentReference === ref);
    if (!found) {
      throw new PayPalServiceError("Transaction reference not found.", 404, "TX_NOT_FOUND");
    }
    if (found.ownershipHash !== hashOwnershipToken(params.ownershipToken)) {
      throw new PayPalServiceError("Not authorized to view this receipt.", 403, "OWNERSHIP_MISMATCH");
    }
    if (found.status !== "COMPLETED" || !found.paypalTransactionId) {
      throw new PayPalServiceError(
        "This payment has not completed server-side verification.",
        409,
        "TX_NOT_COMPLETED"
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
    readStore
  };
}

// server/paypalRouter.ts
dotenv2.config({ override: false });
var OWNERSHIP_COOKIE = "cd_pay_owner";
var CSRF_COOKIE = "cd_pay_csrf";
function parseCookies(req) {
  const header = req.headers.cookie;
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}
function appendCookie(res, cookieLine) {
  const prev = res.getHeader("Set-Cookie");
  if (!prev) {
    res.setHeader("Set-Cookie", [cookieLine]);
  } else if (Array.isArray(prev)) {
    res.setHeader("Set-Cookie", [...prev, cookieLine]);
  } else {
    res.setHeader("Set-Cookie", [String(prev), cookieLine]);
  }
}
function isSecureRequest(req) {
  return req.secure || req.headers["x-forwarded-proto"] === "https" || (process.env.PAYPAL_MODE || "").toLowerCase() === "live";
}
function buildCookieString(name, value, options) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    "SameSite=Lax",
    `Max-Age=${options.maxAgeSec}`
  ];
  if (options.httpOnly) parts.push("HttpOnly");
  if (options.secure) parts.push("Secure");
  return parts.join("; ");
}
function resolveRequestOrigin(req) {
  const originHeader = typeof req.headers.origin === "string" ? req.headers.origin : "";
  if (/^https?:\/\/[^/]+$/i.test(originHeader)) {
    return originHeader;
  }
  const host = (typeof req.headers["x-forwarded-host"] === "string" ? req.headers["x-forwarded-host"] : req.headers.host) || "localhost:3000";
  const proto = typeof req.headers["x-forwarded-proto"] === "string" ? req.headers["x-forwarded-proto"].split(",")[0].trim() : "http";
  return `${proto}://${host}`;
}
function createPayPalRouter(options = {}) {
  const router = express.Router();
  const mailService = !options.onPaymentCompleted && !options.disableEmailNotification ? createMailService() : null;
  const service = createPayPalService({
    ...options,
    onPaymentCompleted: options.onPaymentCompleted ?? (mailService ? async (record) => {
      if (!mailService.getRuntimeConfig().configured) return;
      await mailService.sendPaymentNotification({
        paymentReference: record.paymentReference,
        paypalOrderId: record.paypalOrderId,
        transactionId: record.paypalTransactionId || record.paypalOrderId,
        mode: record.mode,
        amount: record.amount,
        currency: record.currency,
        customerName: record.customerName,
        businessName: record.businessName,
        businessAddress: record.businessAddress,
        websiteLink: record.websiteLink,
        emailAddress: record.emailAddress,
        phoneNumber: record.phoneNumber,
        payerEmail: record.payerEmail,
        projectDetails: record.projectDetails,
        paidAtIso: record.capturedAt || record.updatedAt
      });
    } : void 0)
  });
  function createRateLimitMiddleware(maxPerMin, errorMessage) {
    const rateBuckets = /* @__PURE__ */ new Map();
    return (req, res, next) => {
      const ip = req.ip || req.socket.remoteAddress || "unknown";
      const now = Date.now();
      let bucket = rateBuckets.get(ip);
      if (!bucket || now > bucket.resetAt) {
        bucket = { count: 0, resetAt: now + 6e4 };
        rateBuckets.set(ip, bucket);
      }
      bucket.count += 1;
      if (bucket.count > maxPerMin) {
        res.status(429).json({
          error: errorMessage,
          code: "RATE_LIMITED"
        });
        return;
      }
      next();
    };
  }
  const rateLimit = createRateLimitMiddleware(
    25,
    "Too many payment requests. Please wait a minute and try again."
  );
  const webhookRateLimit = createRateLimitMiddleware(
    120,
    "Too many webhook deliveries. Please slow down."
  );
  router.post(
    "/webhook",
    webhookRateLimit,
    express.text({ type: ["application/json", "application/*+json"], limit: "256kb" }),
    async (req, res) => {
      try {
        const rawBody = typeof req.body === "string" ? req.body : "";
        const result = await service.handleWebhookEvent({
          rawBody,
          headers: {
            authAlgo: req.get("paypal-auth-algo") || "",
            certUrl: req.get("paypal-cert-url") || "",
            transmissionId: req.get("paypal-transmission-id") || "",
            transmissionSig: req.get("paypal-transmission-sig") || "",
            transmissionTime: req.get("paypal-transmission-time") || ""
          }
        });
        res.status(200).json(result);
      } catch (err) {
        if (err instanceof PayPalServiceError) {
          res.status(err.statusCode).json({
            error: err.message,
            code: err.code
          });
          return;
        }
        res.status(500).json({
          error: "Unable to process PayPal webhook.",
          code: "WEBHOOK_INTERNAL_ERROR"
        });
      }
    }
  );
  const verifyCsrf = (req, res, next) => {
    const cookies = parseCookies(req);
    const cookieToken = cookies[CSRF_COOKIE];
    const headerToken = req.get("x-csrf-token");
    if (!cookieToken || !headerToken || cookieToken !== headerToken) {
      res.status(403).json({
        error: "Security token expired or missing. Please refresh the page and try again.",
        code: "CSRF_INVALID"
      });
      return;
    }
    next();
  };
  router.use(express.json({ limit: "64kb" }));
  const ensureSessionCookies = (req, res) => {
    const cookies = parseCookies(req);
    const secure = isSecureRequest(req);
    let ownershipToken = cookies[OWNERSHIP_COOKIE];
    let csrfToken = cookies[CSRF_COOKIE];
    if (!ownershipToken || ownershipToken.length < 24) {
      ownershipToken = crypto2.randomBytes(24).toString("hex");
      appendCookie(
        res,
        buildCookieString(OWNERSHIP_COOKIE, ownershipToken, {
          httpOnly: true,
          maxAgeSec: 60 * 60 * 24,
          secure
        })
      );
    }
    if (!csrfToken || csrfToken.length < 24) {
      csrfToken = crypto2.randomBytes(24).toString("hex");
      appendCookie(
        res,
        buildCookieString(CSRF_COOKIE, csrfToken, {
          httpOnly: true,
          maxAgeSec: 60 * 60 * 24,
          secure
        })
      );
    }
    return { ownershipToken, csrfToken };
  };
  router.get("/config", (req, res) => {
    const cfg = service.getRuntimeConfig();
    const { csrfToken } = ensureSessionCookies(req, res);
    res.setHeader("Cache-Control", "no-store");
    res.json({
      configured: cfg.configured,
      webhookConfigured: cfg.webhookConfigured,
      mode: cfg.mode,
      clientId: cfg.clientId,
      defaultCurrency: "AUD",
      currencies: SUPPORTED_CURRENCIES,
      missing: cfg.missing,
      csrfToken
    });
  });
  router.post("/orders", rateLimit, verifyCsrf, async (req, res) => {
    try {
      const body = req.body || {};
      if (typeof body.companyFax === "string" && body.companyFax.trim().length > 0) {
        res.status(400).json({ error: "Invalid form submission.", code: "SPAM_REJECTED" });
        return;
      }
      const { ownershipToken } = ensureSessionCookies(req, res);
      const requestOrigin = resolveRequestOrigin(req);
      const isLocalOrTunnelOrigin = /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\]|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)[^/]*$/i.test(
        requestOrigin
      ) || /^https:\/\/[^/]+\.(?:trycloudflare\.com|ngrok-free\.app|ngrok-free\.dev|ngrok\.app|ngrok\.io)(?::\d+)?$/i.test(
        requestOrigin
      );
      const appOrigin = !isLocalOrTunnelOrigin && process.env.APP_URL && /^https?:\/\//i.test(process.env.APP_URL) && process.env.APP_URL !== "MY_APP_URL" ? process.env.APP_URL : requestOrigin;
      const order = await service.createOrder({
        input: {
          customerName: String(body.customerName ?? ""),
          businessName: String(body.businessName ?? ""),
          businessAddress: String(body.businessAddress ?? ""),
          websiteLink: body.websiteLink ? String(body.websiteLink) : "",
          emailAddress: String(body.emailAddress ?? ""),
          phoneNumber: String(body.phoneNumber ?? ""),
          projectDetails: String(body.projectDetails ?? ""),
          amount: body.amount,
          currency: body.currency ? String(body.currency) : "AUD"
        },
        ownershipToken,
        appOrigin
      });
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof PayPalServiceError) {
        res.status(err.statusCode).json({
          error: err.message,
          code: err.code,
          fieldErrors: err.fieldErrors
        });
        return;
      }
      res.status(500).json({
        error: "Unable to initiate PayPal Checkout right now. Please try again shortly.",
        code: "INTERNAL_ERROR"
      });
    }
  });
  router.post("/orders/:orderId/capture", rateLimit, verifyCsrf, async (req, res) => {
    try {
      const cookies = parseCookies(req);
      const ownershipToken = cookies[OWNERSHIP_COOKIE] || "";
      if (!ownershipToken) {
        res.status(403).json({
          error: "Order ownership session cookie missing or expired.",
          code: "OWNERSHIP_MISMATCH"
        });
        return;
      }
      const rawOrderId = req.params.orderId;
      const orderId = Array.isArray(rawOrderId) ? rawOrderId[0] : rawOrderId;
      const captureResult = await service.captureOrder({
        paypalOrderId: String(orderId || ""),
        ownershipToken
      });
      res.json(captureResult);
    } catch (err) {
      if (err instanceof PayPalServiceError) {
        res.status(err.statusCode).json({
          error: err.message,
          code: err.code
        });
        return;
      }
      res.status(500).json({
        error: "Unable to verify PayPal capture. Please contact support before retrying.",
        code: "CAPTURE_INTERNAL_ERROR"
      });
    }
  });
  router.post("/orders/:orderId/cancel", rateLimit, verifyCsrf, async (req, res) => {
    try {
      const cookies = parseCookies(req);
      const ownershipToken = cookies[OWNERSHIP_COOKIE] || "";
      const rawOrderId = req.params.orderId;
      const orderId = Array.isArray(rawOrderId) ? rawOrderId[0] : rawOrderId;
      const body = req.body || {};
      const status = body.status === "FAILED" ? "FAILED" : "CANCELLED";
      if (ownershipToken && orderId) {
        await service.markCancelledOrFailed({
          paypalOrderId: String(orderId),
          ownershipToken,
          status,
          reason: typeof body.reason === "string" ? body.reason.slice(0, 240) : void 0
        });
      }
      res.json({ ok: true, status });
    } catch {
      res.status(500).json({ error: "Failed to update payment status." });
    }
  });
  router.get("/transactions/:reference", async (req, res) => {
    try {
      const cookies = parseCookies(req);
      const ownershipToken = cookies[OWNERSHIP_COOKIE] || "";
      if (!ownershipToken) {
        res.status(403).json({
          error: "Payment session verification missing.",
          code: "OWNERSHIP_MISMATCH"
        });
        return;
      }
      const rawRef = req.params.reference;
      const reference = Array.isArray(rawRef) ? rawRef[0] : rawRef;
      const receipt = await service.getVerifiedTransaction({
        paymentReference: String(reference || ""),
        ownershipToken
      });
      res.setHeader("Cache-Control", "no-store");
      res.json({ receipt });
    } catch (err) {
      if (err instanceof PayPalServiceError) {
        res.status(err.statusCode).json({ error: err.message, code: err.code });
        return;
      }
      res.status(500).json({ error: "Unable to load payment receipt." });
    }
  });
  return router;
}

// server/mailRouter.ts
import crypto3 from "node:crypto";
import dotenv3 from "dotenv";
import express2 from "express";
dotenv3.config({ override: false });
var MAIL_CSRF_COOKIE = "cd_mail_csrf";
function parseCookies2(req) {
  const header = req.headers.cookie;
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}
function buildCookieString2(name, value, options) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    "SameSite=Lax",
    "HttpOnly",
    `Max-Age=${options.maxAgeSec}`
  ];
  if (options.secure) parts.push("Secure");
  return parts.join("; ");
}
function appendCookie2(res, cookieLine) {
  const prev = res.getHeader("Set-Cookie");
  if (!prev) {
    res.setHeader("Set-Cookie", [cookieLine]);
  } else if (Array.isArray(prev)) {
    res.setHeader("Set-Cookie", [...prev, cookieLine]);
  } else {
    res.setHeader("Set-Cookie", [String(prev), cookieLine]);
  }
}
function isSecureRequest2(req) {
  return req.secure || req.headers["x-forwarded-proto"] === "https" || process.env.NODE_ENV === "production";
}
function createMailRouter(options = {}) {
  const router = express2.Router();
  const service = createMailService(options);
  const rateBuckets = /* @__PURE__ */ new Map();
  const rateLimit = (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    let bucket = rateBuckets.get(ip);
    if (!bucket || now > bucket.resetAt) {
      bucket = { count: 0, resetAt: now + 6e4 };
      rateBuckets.set(ip, bucket);
    }
    bucket.count += 1;
    if (bucket.count > 10) {
      res.status(429).json({
        error: "Too many enquiries sent. Please wait a minute and try again.",
        code: "RATE_LIMITED"
      });
      return;
    }
    next();
  };
  const verifyCsrf = (req, res, next) => {
    const cookies = parseCookies2(req);
    const cookieToken = cookies[MAIL_CSRF_COOKIE];
    const headerToken = req.get("x-csrf-token");
    if (!cookieToken || !headerToken || cookieToken !== headerToken) {
      res.status(403).json({
        error: "Security token expired or missing. Please refresh the page and try again.",
        code: "CSRF_INVALID"
      });
      return;
    }
    next();
  };
  router.use(express2.json({ limit: "32kb" }));
  const ensureCsrfCookie = (req, res) => {
    const cookies = parseCookies2(req);
    let token = cookies[MAIL_CSRF_COOKIE];
    if (!token || token.length < 24) {
      token = crypto3.randomBytes(24).toString("hex");
      appendCookie2(
        res,
        buildCookieString2(MAIL_CSRF_COOKIE, token, {
          maxAgeSec: 60 * 60 * 24,
          secure: isSecureRequest2(req)
        })
      );
    }
    return token;
  };
  router.get("/config", (req, res) => {
    const cfg = service.getRuntimeConfig();
    const csrfToken = ensureCsrfCookie(req, res);
    res.setHeader("Cache-Control", "no-store");
    res.json({
      configured: cfg.configured,
      provider: cfg.provider,
      csrfToken
    });
  });
  const handleSend = async (req, res) => {
    try {
      const body = req.body || {};
      if (typeof body.companyFax === "string" && body.companyFax.trim().length > 0) {
        res.status(400).json({ error: "Invalid form submission.", code: "SPAM_REJECTED" });
        return;
      }
      const result = await service.sendEnquiry(body);
      res.setHeader("Cache-Control", "no-store");
      res.status(200).json(result);
    } catch (err) {
      if (err instanceof MailServiceError) {
        res.status(err.status).json({
          error: err.message,
          code: err.code,
          fieldErrors: err.fieldErrors
        });
        return;
      }
      console.error("[MailRouter] Unexpected mail route error:", err);
      res.status(500).json({
        error: "Unexpected error while sending enquiry.",
        code: "MAIL_INTERNAL_ERROR"
      });
    }
  };
  router.post("/send", rateLimit, verifyCsrf, handleSend);
  router.post("/contact", rateLimit, verifyCsrf, handleSend);
  return router;
}

// server.ts
dotenv4.config({ override: false });
var app = express3();
var port = Number(process.env.PORT || 3e3);
var distDir = path2.resolve(import.meta.dirname, "dist");
app.set("trust proxy", 1);
app.use("/api/paypal", createPayPalRouter());
app.use("/api/mail", createMailRouter());
app.get("/sitemap.xml", (req, res, next) => {
  if (req.query.download === "1") {
    res.download(path2.join(distDir, "sitemap.xml"), "sitemap.xml");
    return;
  }
  next();
});
app.use(
  express3.static(distDir, {
    index: false,
    maxAge: "7d"
  })
);
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    next();
    return;
  }
  res.sendFile(path2.join(distDir, "index.html"));
});
app.listen(port, "0.0.0.0", () => {
  console.log(`Chine Digital server running on http://0.0.0.0:${port}`);
});
