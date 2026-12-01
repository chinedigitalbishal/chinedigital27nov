import crypto from 'node:crypto';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import { createMailService } from './mailService.ts';
import {
  createPayPalService,
  PayPalServiceError,
  PayPalServiceOptions,
  SUPPORTED_CURRENCIES,
} from './paypalService.ts';

export interface PayPalRouterOptions extends PayPalServiceOptions {
  disableEmailNotification?: boolean;
}

dotenv.config({ override: false });

const OWNERSHIP_COOKIE = 'cd_pay_owner';
const CSRF_COOKIE = 'cd_pay_csrf';

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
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

function appendCookie(res: Response, cookieLine: string) {
  const prev = res.getHeader('Set-Cookie');
  if (!prev) {
    res.setHeader('Set-Cookie', [cookieLine]);
  } else if (Array.isArray(prev)) {
    res.setHeader('Set-Cookie', [...prev, cookieLine]);
  } else {
    res.setHeader('Set-Cookie', [String(prev), cookieLine]);
  }
}

function isSecureRequest(req: Request): boolean {
  return (
    req.secure ||
    req.headers['x-forwarded-proto'] === 'https' ||
    (process.env.PAYPAL_MODE || '').toLowerCase() === 'live'
  );
}

function buildCookieString(
  name: string,
  value: string,
  options: { httpOnly: boolean; maxAgeSec: number; secure: boolean }
): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${options.maxAgeSec}`,
  ];
  if (options.httpOnly) parts.push('HttpOnly');
  if (options.secure) parts.push('Secure');
  return parts.join('; ');
}

function resolveRequestOrigin(req: Request): string {
  const originHeader = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  if (/^https?:\/\/[^/]+$/i.test(originHeader)) {
    return originHeader;
  }
  const host = (typeof req.headers['x-forwarded-host'] === 'string'
    ? req.headers['x-forwarded-host']
    : req.headers.host) || 'localhost:3000';
  const proto =
    typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim()
      : 'http';
  return `${proto}://${host}`;
}

export function createPayPalRouter(options: PayPalRouterOptions = {}) {
  const router = express.Router();
  const mailService =
    !options.onPaymentCompleted && !options.disableEmailNotification
      ? createMailService()
      : null;

  const service = createPayPalService({
    ...options,
    onPaymentCompleted:
      options.onPaymentCompleted ??
      (mailService
        ? async (record) => {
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
              paidAtIso: record.capturedAt || record.updatedAt,
            });
          }
        : undefined),
  });

  function createRateLimitMiddleware(maxPerMin: number, errorMessage: string) {
    const rateBuckets = new Map<string, { count: number; resetAt: number }>();
    return (req: Request, res: Response, next: NextFunction) => {
      const ip = req.ip || req.socket.remoteAddress || 'unknown';
      const now = Date.now();
      let bucket = rateBuckets.get(ip);
      if (!bucket || now > bucket.resetAt) {
        bucket = { count: 0, resetAt: now + 60_000 };
        rateBuckets.set(ip, bucket);
      }
      bucket.count += 1;
      if (bucket.count > maxPerMin) {
        res.status(429).json({
          error: errorMessage,
          code: 'RATE_LIMITED',
        });
        return;
      }
      next();
    };
  }

  // Simple sliding-window rate limiter per client IP on payment mutations
  const rateLimit = createRateLimitMiddleware(
    25,
    'Too many payment requests. Please wait a minute and try again.'
  );
  const webhookRateLimit = createRateLimitMiddleware(
    120,
    'Too many webhook deliveries. Please slow down.'
  );

  // Mount /webhook BEFORE express.json() so raw JSON text is preserved for PayPal signature verification.
  // Exempt from CSRF because authenticity is verified via PayPal cryptographic signature headers.
  router.post(
    '/webhook',
    webhookRateLimit,
    express.text({ type: ['application/json', 'application/*+json'], limit: '256kb' }),
    async (req: Request, res: Response) => {
      try {
        const rawBody = typeof req.body === 'string' ? req.body : '';
        const result = await service.handleWebhookEvent({
          rawBody,
          headers: {
            authAlgo: req.get('paypal-auth-algo') || '',
            certUrl: req.get('paypal-cert-url') || '',
            transmissionId: req.get('paypal-transmission-id') || '',
            transmissionSig: req.get('paypal-transmission-sig') || '',
            transmissionTime: req.get('paypal-transmission-time') || '',
          },
        });
        res.status(200).json(result);
      } catch (err) {
        if (err instanceof PayPalServiceError) {
          res.status(err.statusCode).json({
            error: err.message,
            code: err.code,
          });
          return;
        }
        res.status(500).json({
          error: 'Unable to process PayPal webhook.',
          code: 'WEBHOOK_INTERNAL_ERROR',
        });
      }
    }
  );

  // Validate CSRF token cookie against request header for state-changing requests
  const verifyCsrf = (req: Request, res: Response, next: NextFunction) => {
    const cookies = parseCookies(req);
    const cookieToken = cookies[CSRF_COOKIE];
    const headerToken = req.get('x-csrf-token');
    if (!cookieToken || !headerToken || cookieToken !== headerToken) {
      res.status(403).json({
        error: 'Security token expired or missing. Please refresh the page and try again.',
        code: 'CSRF_INVALID',
      });
      return;
    }
    next();
  };

  router.use(express.json({ limit: '64kb' }));

  // Ensure every visitor gets an HttpOnly ownership token & CSRF token
  const ensureSessionCookies = (req: Request, res: Response) => {
    const cookies = parseCookies(req);
    const secure = isSecureRequest(req);
    let ownershipToken = cookies[OWNERSHIP_COOKIE];
    let csrfToken = cookies[CSRF_COOKIE];

    if (!ownershipToken || ownershipToken.length < 24) {
      ownershipToken = crypto.randomBytes(24).toString('hex');
      appendCookie(
        res,
        buildCookieString(OWNERSHIP_COOKIE, ownershipToken, {
          httpOnly: true,
          maxAgeSec: 60 * 60 * 24,
          secure,
        })
      );
    }

    if (!csrfToken || csrfToken.length < 24) {
      csrfToken = crypto.randomBytes(24).toString('hex');
      appendCookie(
        res,
        buildCookieString(CSRF_COOKIE, csrfToken, {
          httpOnly: true,
          maxAgeSec: 60 * 60 * 24,
          secure,
        })
      );
    }

    return { ownershipToken, csrfToken };
  };

  router.get('/config', (req: Request, res: Response) => {
    const cfg = service.getRuntimeConfig();
    const { csrfToken } = ensureSessionCookies(req, res);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: cfg.configured,
      webhookConfigured: cfg.webhookConfigured,
      mode: cfg.mode,
      clientId: cfg.clientId,
      defaultCurrency: 'AUD',
      currencies: SUPPORTED_CURRENCIES,
      missing: cfg.missing,
      csrfToken,
    });
  });

  router.post('/orders', rateLimit, verifyCsrf, async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      if (typeof body.companyFax === 'string' && body.companyFax.trim().length > 0) {
        res.status(400).json({ error: 'Invalid form submission.', code: 'SPAM_REJECTED' });
        return;
      }

      const { ownershipToken } = ensureSessionCookies(req, res);
      const requestOrigin = resolveRequestOrigin(req);
      const isLocalOrTunnelOrigin =
        /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\]|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)[^/]*$/i.test(
          requestOrigin
        ) ||
        /^https:\/\/[^/]+\.(?:trycloudflare\.com|ngrok-free\.app|ngrok-free\.dev|ngrok\.app|ngrok\.io)(?::\d+)?$/i.test(
          requestOrigin
        );
      const appOrigin =
        !isLocalOrTunnelOrigin &&
        process.env.APP_URL &&
        /^https?:\/\//i.test(process.env.APP_URL) &&
        process.env.APP_URL !== 'MY_APP_URL'
          ? process.env.APP_URL
          : requestOrigin;

      const order = await service.createOrder({
        input: {
          customerName: String(body.customerName ?? ''),
          businessName: String(body.businessName ?? ''),
          businessAddress: String(body.businessAddress ?? ''),
          websiteLink: body.websiteLink ? String(body.websiteLink) : '',
          emailAddress: String(body.emailAddress ?? ''),
          phoneNumber: String(body.phoneNumber ?? ''),
          projectDetails: String(body.projectDetails ?? ''),
          amount: body.amount as string | number,
          currency: body.currency ? String(body.currency) : 'AUD',
        },
        ownershipToken,
        appOrigin,
      });

      res.status(201).json(order);
    } catch (err) {
      if (err instanceof PayPalServiceError) {
        res.status(err.statusCode).json({
          error: err.message,
          code: err.code,
          fieldErrors: err.fieldErrors,
        });
        return;
      }
      res.status(500).json({
        error: 'Unable to initiate PayPal Checkout right now. Please try again shortly.',
        code: 'INTERNAL_ERROR',
      });
    }
  });

  router.post('/orders/:orderId/capture', rateLimit, verifyCsrf, async (req: Request, res: Response) => {
    try {
      const cookies = parseCookies(req);
      const ownershipToken = cookies[OWNERSHIP_COOKIE] || '';
      if (!ownershipToken) {
        res.status(403).json({
          error: 'Order ownership session cookie missing or expired.',
          code: 'OWNERSHIP_MISMATCH',
        });
        return;
      }

      const rawOrderId = req.params.orderId;
      const orderId = Array.isArray(rawOrderId) ? rawOrderId[0] : rawOrderId;
      const captureResult = await service.captureOrder({
        paypalOrderId: String(orderId || ''),
        ownershipToken,
      });

      res.json(captureResult);
    } catch (err) {
      if (err instanceof PayPalServiceError) {
        res.status(err.statusCode).json({
          error: err.message,
          code: err.code,
        });
        return;
      }
      res.status(500).json({
        error: 'Unable to verify PayPal capture. Please contact support before retrying.',
        code: 'CAPTURE_INTERNAL_ERROR',
      });
    }
  });

  router.post('/orders/:orderId/cancel', rateLimit, verifyCsrf, async (req: Request, res: Response) => {
    try {
      const cookies = parseCookies(req);
      const ownershipToken = cookies[OWNERSHIP_COOKIE] || '';
      const rawOrderId = req.params.orderId;
      const orderId = Array.isArray(rawOrderId) ? rawOrderId[0] : rawOrderId;
      const body = (req.body || {}) as { status?: string; reason?: string };
      const status = body.status === 'FAILED' ? 'FAILED' : 'CANCELLED';

      if (ownershipToken && orderId) {
        await service.markCancelledOrFailed({
          paypalOrderId: String(orderId),
          ownershipToken,
          status,
          reason: typeof body.reason === 'string' ? body.reason.slice(0, 240) : undefined,
        });
      }
      res.json({ ok: true, status });
    } catch {
      res.status(500).json({ error: 'Failed to update payment status.' });
    }
  });

  router.get('/transactions/:reference', async (req: Request, res: Response) => {
    try {
      const cookies = parseCookies(req);
      const ownershipToken = cookies[OWNERSHIP_COOKIE] || '';
      if (!ownershipToken) {
        res.status(403).json({
          error: 'Payment session verification missing.',
          code: 'OWNERSHIP_MISMATCH',
        });
        return;
      }

      const rawRef = req.params.reference;
      const reference = Array.isArray(rawRef) ? rawRef[0] : rawRef;
      const receipt = await service.getVerifiedTransaction({
        paymentReference: String(reference || ''),
        ownershipToken,
      });
      res.setHeader('Cache-Control', 'no-store');
      res.json({ receipt });
    } catch (err) {
      if (err instanceof PayPalServiceError) {
        res.status(err.statusCode).json({ error: err.message, code: err.code });
        return;
      }
      res.status(500).json({ error: 'Unable to load payment receipt.' });
    }
  });

  return router;
}
