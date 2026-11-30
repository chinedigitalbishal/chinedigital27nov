import crypto from 'node:crypto';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import {
  createMailService,
  MailServiceError,
  type MailServiceOptions,
} from './mailService.ts';

dotenv.config({ override: false });

const MAIL_CSRF_COOKIE = 'cd_mail_csrf';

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

function buildCookieString(
  name: string,
  value: string,
  options: { maxAgeSec: number; secure: boolean }
): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'SameSite=Lax',
    'HttpOnly',
    `Max-Age=${options.maxAgeSec}`,
  ];
  if (options.secure) parts.push('Secure');
  return parts.join('; ');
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
    process.env.NODE_ENV === 'production'
  );
}

export function createMailRouter(options: MailServiceOptions = {}) {
  const router = express.Router();
  const service = createMailService(options);

  const rateBuckets = new Map<string, { count: number; resetAt: number }>();
  const rateLimit = (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    let bucket = rateBuckets.get(ip);
    if (!bucket || now > bucket.resetAt) {
      bucket = { count: 0, resetAt: now + 60_000 };
      rateBuckets.set(ip, bucket);
    }
    bucket.count += 1;
    if (bucket.count > 10) {
      res.status(429).json({
        error: 'Too many enquiries sent. Please wait a minute and try again.',
        code: 'RATE_LIMITED',
      });
      return;
    }
    next();
  };

  const verifyCsrf = (req: Request, res: Response, next: NextFunction) => {
    const cookies = parseCookies(req);
    const cookieToken = cookies[MAIL_CSRF_COOKIE];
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

  router.use(express.json({ limit: '32kb' }));

  const ensureCsrfCookie = (req: Request, res: Response): string => {
    const cookies = parseCookies(req);
    let token = cookies[MAIL_CSRF_COOKIE];
    if (!token || token.length < 24) {
      token = crypto.randomBytes(24).toString('hex');
      appendCookie(
        res,
        buildCookieString(MAIL_CSRF_COOKIE, token, {
          maxAgeSec: 60 * 60 * 24,
          secure: isSecureRequest(req),
        })
      );
    }
    return token;
  };

  router.get('/config', (req: Request, res: Response) => {
    const cfg = service.getRuntimeConfig();
    const csrfToken = ensureCsrfCookie(req, res);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: cfg.configured,
      provider: cfg.provider,
      csrfToken,
    });
  });

  const handleSend = async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      if (typeof body.companyFax === 'string' && body.companyFax.trim().length > 0) {
        res.status(400).json({ error: 'Invalid form submission.', code: 'SPAM_REJECTED' });
        return;
      }

      const result = await service.sendEnquiry(body);
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json(result);
    } catch (err) {
      if (err instanceof MailServiceError) {
        res.status(err.status).json({
          error: err.message,
          code: err.code,
          fieldErrors: err.fieldErrors,
        });
        return;
      }
      console.error('[MailRouter] Unexpected mail route error:', err);
      res.status(500).json({
        error: 'Unexpected error while sending enquiry.',
        code: 'MAIL_INTERNAL_ERROR',
      });
    }
  };

  router.post('/send', rateLimit, verifyCsrf, handleSend);
  router.post('/contact', rateLimit, verifyCsrf, handleSend);

  return router;
}
