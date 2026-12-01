import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import express from 'express';
import type { SendMailOptions } from 'nodemailer';
import {
  createMailService,
  DEFAULT_MAIL_CC,
  DEFAULT_MAIL_TO,
  DEFAULT_TITAN_PORT,
  MailServiceError,
  parseRecipientList,
  resolveMailConfig,
  TITAN_SMTP_HOST,
  validateEnquiryInput,
  type MailTransportLike,
} from '../server/mailService.ts';
import { createMailRouter } from '../server/mailRouter.ts';

function withTemporaryEnv(overrides: Record<string, string | undefined>, fn: () => void) {
  const previous = new Map<string, string | undefined>();
  for (const [key, val] of Object.entries(overrides)) {
    previous.set(key, process.env[key]);
    if (val === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = val;
    }
  }
  try {
    fn();
  } finally {
    for (const [key, val] of previous.entries()) {
      if (val === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = val;
      }
    }
  }
}

async function withServer(app: express.Express, fn: (baseUrl: string) => Promise<void>) {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve());
  });
  const address = server.address();
  if (!address || typeof address === 'string') {
    server.close();
    throw new Error('Failed to bind ephemeral port for mail tests');
  }
  try {
    await fn(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  }
}

test('resolveMailConfig defaults to Titan SMTP and exact agency recipients', () => {
  withTemporaryEnv(
    {
      SMTP_PROVIDER: 'titen',
      SMTP_HOST: undefined,
      SMTP_PORT: undefined,
      SMTP_SECURE: undefined,
      SMTP_USER: 'mail@chinedigital.com',
      SMTP_PASS: 'app-secret-value',
      MAIL_FROM: undefined,
      MAIL_TO: undefined,
      MAIL_CC: undefined,
    },
    () => {
      const cfg = resolveMailConfig();
      assert.equal(cfg.provider, 'titan');
      assert.equal(cfg.host, TITAN_SMTP_HOST);
      assert.equal(cfg.port, DEFAULT_TITAN_PORT);
      assert.equal(cfg.secure, true);
      assert.equal(cfg.from, 'Chine Digital <mail@chinedigital.com>');
      assert.deepEqual(cfg.to, [...DEFAULT_MAIL_TO]);
      assert.deepEqual(cfg.cc, [...DEFAULT_MAIL_CC]);
      assert.equal(cfg.configured, true);
    }
  );
});

test('parseRecipientList parses CSV addresses and rejects header injection', () => {
  assert.deepEqual(
    parseRecipientList('a@example.com, b@example.com', ['fallback@example.com']),
    ['a@example.com', 'b@example.com']
  );
  assert.throws(
    () => parseRecipientList('a@example.com\r\nBcc:evil@example.com', []),
    MailServiceError
  );
  assert.throws(() => parseRecipientList('not-an-email', []), MailServiceError);
});

test('validateEnquiryInput rejects missing fields, bad email/phone, and CRLF injection', () => {
  const bad = validateEnquiryInput({
    name: 'A',
    email: 'invalid-email',
    phone: 'abc-invalid',
    message: 'hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.fieldErrors.name);
  assert.ok(bad.fieldErrors.email);
  assert.ok(bad.fieldErrors.phone);
  assert.ok(bad.fieldErrors.message);

  const injection = validateEnquiryInput({
    name: 'Jane\r\nBcc: attacker@evil.test',
    email: 'jane@example.com',
    phone: '+61 400 123 456',
    message: 'Need a corporate website overhaul.',
  });
  assert.equal(injection.valid, false);
  assert.ok(injection.fieldErrors.name);

  const ok = validateEnquiryInput({
    name: '  Jane Smith ',
    email: 'jane@example.com',
    phone: '0485 921 955',
    service: 'AI Solutions',
    message: 'Looking to automate customer support workflows.',
    source: 'contact-page',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.data?.name, 'Jane Smith');
  assert.equal(ok.data?.source, 'contact-page');
});

test('sendEnquiry sends To + CC, sets Reply-To, and escapes HTML in message body', async () => {
  const sentMessages: SendMailOptions[] = [];
  const fakeTransport: MailTransportLike = {
    async sendMail(options) {
      sentMessages.push(options);
      return {
        messageId: '<test-msg-1@smtp.titan.email>',
        accepted: ['chinedigital@gmail.com', 'admin@chinedigital.com.au', 'chinedigitalbishal@gmail.com'],
      };
    },
  };

  const service = createMailService({
    provider: 'titan',
    smtpHost: 'smtp.titan.email',
    smtpPort: 465,
    smtpSecure: true,
    smtpUser: 'mail@chinedigital.com',
    smtpPass: 'unit-test-pass',
    from: 'Chine Digital <mail@chinedigital.com>',
    to: ['chinedigital@gmail.com', 'admin@chinedigital.com.au'],
    cc: ['chinedigitalbishal@gmail.com'],
    transport: fakeTransport,
  });

  const res = await service.sendEnquiry({
    name: 'Alex <CEO>',
    email: 'alex@client.com.au',
    phone: '0412 345 678',
    service: 'Website Design & Development',
    message: 'Hello <script>alert(1)</script> & team!',
    source: 'quote-modal',
  });

  assert.equal(res.ok, true);
  assert.equal(res.messageId, '<test-msg-1@smtp.titan.email>');
  assert.equal(res.accepted, 3);
  assert.equal(sentMessages.length, 1);

  const sent = sentMessages[0];
  assert.equal(sent.from, 'Chine Digital <mail@chinedigital.com>');
  assert.deepEqual(sent.to, ['chinedigital@gmail.com', 'admin@chinedigital.com.au']);
  assert.deepEqual(sent.cc, ['chinedigitalbishal@gmail.com']);
  assert.equal(sent.replyTo, 'alex@client.com.au');
  assert.ok(typeof sent.html === 'string' && !sent.html.includes('<script>'));
  assert.ok(sent.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(sent.html.includes('Alex &lt;CEO&gt;'));
});

test('sendEnquiry fails closed with 503 when unconfigured and 502 on SMTP failure', async () => {
  await new Promise<void>((resolve, reject) => {
    withTemporaryEnv(
      {
        SMTP_HOST: undefined,
        SMTP_USER: undefined,
        SMTP_PASS: undefined,
      },
      () => {
        const unconfigured = createMailService({
          smtpHost: 'smtp.titan.email',
          smtpUser: '',
          smtpPass: '',
        });
        unconfigured
          .sendEnquiry({
            name: 'Valid Name',
            email: 'valid@example.com',
            message: 'Testing unconfigured mail backend.',
          })
          .then(() => reject(new Error('Expected MAIL_NOT_CONFIGURED')))
          .catch((err: unknown) => {
            assert.ok(err instanceof MailServiceError);
            assert.equal(err.status, 503);
            assert.equal(err.code, 'MAIL_NOT_CONFIGURED');
            resolve();
          });
      }
    );
  });

  const failing = createMailService({
    smtpHost: 'smtp.titan.email',
    smtpUser: 'mail@chinedigital.com',
    smtpPass: 'unit-test-pass',
    transport: {
      async sendMail() {
        throw new Error('535 5.7.8 Authentication failed');
      },
    },
  });

  await assert.rejects(
    () =>
      failing.sendEnquiry({
        name: 'Valid Name',
        email: 'valid@example.com',
        message: 'Testing SMTP error handling.',
      }),
    (err: unknown) => {
      assert.ok(err instanceof MailServiceError);
      assert.equal(err.status, 502);
      assert.equal(err.code, 'SMTP_SEND_FAILED');
      assert.ok(!err.message.includes('535'));
      return true;
    }
  );
});

test('mailRouter issues CSRF cookie, enforces CSRF & honeypot, dispatches mail, and rate limits', async () => {
  const sent: SendMailOptions[] = [];
  const app = express();
  app.use(
    '/api/mail',
    createMailRouter({
      provider: 'titan',
      smtpHost: 'smtp.titan.email',
      smtpPort: 465,
      smtpSecure: true,
      smtpUser: 'mail@chinedigital.com',
      smtpPass: 'unit-test-pass',
      from: 'Chine Digital <mail@chinedigital.com>',
      to: ['chinedigital@gmail.com', 'admin@chinedigital.com.au'],
      cc: ['chinedigitalbishal@gmail.com'],
      transport: {
        async sendMail(options) {
          sent.push(options);
          return {
            messageId: `<msg-${sent.length}@smtp.titan.email>`,
            accepted: ['chinedigital@gmail.com', 'admin@chinedigital.com.au', 'chinedigitalbishal@gmail.com'],
          };
        },
      },
    })
  );

  await withServer(app, async (baseUrl) => {
    // 1. Fetch CSRF config
    const cfgRes = await fetch(`${baseUrl}/api/mail/config`);
    assert.equal(cfgRes.status, 200);
    const setCookie = cfgRes.headers.get('set-cookie') || '';
    assert.ok(setCookie.includes('cd_mail_csrf='));
    assert.ok(setCookie.includes('HttpOnly'));
    const cfgJson = (await cfgRes.json()) as {
      configured: boolean;
      provider: string;
      csrfToken: string;
      smtpPass?: string;
    };
    assert.equal(cfgJson.configured, true);
    assert.equal(cfgJson.provider, 'titan');
    assert.ok(cfgJson.csrfToken.length >= 24);
    assert.equal(cfgJson.smtpPass, undefined);

    const cookieHeader = setCookie.split(';')[0];

    // 2. Reject missing CSRF header
    const noCsrfRes = await fetch(`${baseUrl}/api/mail/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'No CSRF',
        email: 'nocsrf@example.com',
        message: 'Should fail CSRF verification.',
      }),
    });
    assert.equal(noCsrfRes.status, 403);
    const noCsrfJson = (await noCsrfRes.json()) as { code: string };
    assert.equal(noCsrfJson.code, 'CSRF_INVALID');

    // 3. Reject honeypot spam
    const spamRes = await fetch(`${baseUrl}/api/mail/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
        'x-csrf-token': cfgJson.csrfToken,
      },
      body: JSON.stringify({
        name: 'Bot User',
        email: 'bot@example.com',
        message: 'Automated spam submission.',
        companyFax: '999-999-9999',
      }),
    });
    assert.equal(spamRes.status, 400);
    const spamJson = (await spamRes.json()) as { code: string };
    assert.equal(spamJson.code, 'SPAM_REJECTED');
    assert.equal(sent.length, 0);

    // 4. Dispatch valid enquiry via /send and /contact alias
    const sendRes = await fetch(`${baseUrl}/api/mail/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
        'x-csrf-token': cfgJson.csrfToken,
      },
      body: JSON.stringify({
        name: 'Priya Nair',
        email: 'priya@acme.com.au',
        phone: '+61 485 921 955',
        service: 'Custom Software',
        message: 'We need an internal booking portal built next quarter.',
        source: 'contact-page',
      }),
    });
    assert.equal(sendRes.status, 200);
    const sendJson = (await sendRes.json()) as { ok: boolean; accepted: number };
    assert.equal(sendJson.ok, true);
    assert.equal(sendJson.accepted, 3);
    assert.equal(sent.length, 1);

    const contactRes = await fetch(`${baseUrl}/api/mail/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
        'x-csrf-token': cfgJson.csrfToken,
      },
      body: JSON.stringify({
        name: 'Sam Patel',
        email: 'sam@acme.com.au',
        message: 'Consultation request from home page form.',
        source: 'home-quick-brief',
      }),
    });
    assert.equal(contactRes.status, 200);
    assert.equal(sent.length, 2);

    // 5. Rate limiter kicks in after 10 POST requests per minute (we already sent 3: spam + 2 valid)
    let limitedStatus = 0;
    let limitedCode = '';
    for (let i = 0; i < 8; i++) {
      const r = await fetch(`${baseUrl}/api/mail/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: cookieHeader,
          'x-csrf-token': cfgJson.csrfToken,
        },
        body: JSON.stringify({
          name: 'Rate Test',
          email: 'rate@example.com',
          message: 'Testing rate limiter bucket threshold.',
        }),
      });
      if (r.status === 429) {
        limitedStatus = r.status;
        limitedCode = ((await r.json()) as { code: string }).code;
        break;
      }
    }
    assert.equal(limitedStatus, 429);
    assert.equal(limitedCode, 'RATE_LIMITED');
  });
});

test('sendPaymentNotification delivers full projectDetails, amount, and escapes HTML', async () => {
  const sent: SendMailOptions[] = [];
  const svc = createMailService({
    provider: 'titan',
    smtpHost: 'smtp.titan.email',
    smtpPort: 465,
    smtpSecure: true,
    smtpUser: 'mail@chinedigital.com',
    smtpPass: 'unit-test-pass',
    from: 'Chine Digital <mail@chinedigital.com>',
    to: ['chinedigital@gmail.com', 'admin@chinedigital.com.au'],
    cc: ['chinedigitalbishal@gmail.com'],
    transport: {
      async sendMail(opts) {
        sent.push(opts);
        return { messageId: '<pay-mail-1@smtp.titan.email>', accepted: ['a', 'b', 'c'] };
      },
    },
  });

  const longProjectDetails =
    'Custom Laravel + React portal with <script>alert(1)</script> multi-warehouse inventory & ongoing SEO support.';

  const res = await svc.sendPaymentNotification({
    paymentReference: 'CD-PAY-20261201-ABC123',
    paypalOrderId: 'PP-ORDER-999',
    transactionId: 'TXN-888',
    mode: 'sandbox',
    amount: '1450.50',
    currency: 'AUD',
    customerName: 'Jordan Lee',
    businessName: 'Pacific Marine & Co',
    businessAddress: '10 Surfers Paradise Blvd, QLD 4217',
    websiteLink: 'https://pacificmarine.com.au',
    emailAddress: 'jordan@pacificmarine.com.au',
    phoneNumber: '0485 921 955',
    payerEmail: 'payer@paypal.test',
    projectDetails: longProjectDetails,
    paidAtIso: '2026-12-01T05:00:00.000Z',
  });

  assert.equal(res.ok, true);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].to, ['chinedigital@gmail.com', 'admin@chinedigital.com.au']);
  assert.deepEqual(sent[0].cc, ['chinedigitalbishal@gmail.com']);
  assert.equal(sent[0].replyTo, 'jordan@pacificmarine.com.au');
  assert.match(String(sent[0].subject), /AUD 1450\.50/);
  assert.ok(String(sent[0].text).includes(longProjectDetails));
  assert.ok(!String(sent[0].html).includes('<script>'));
  assert.ok(String(sent[0].html).includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(String(sent[0].html).includes('TXN-888'));
});
