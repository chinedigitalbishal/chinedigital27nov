import dotenv from 'dotenv';
import { PAYPAL_WEBHOOK_EVENT_TYPES, PayPalMode } from './paypalService.ts';

dotenv.config({ override: false });

interface PayPalWebhookRecord {
  id: string;
  url: string;
  event_types?: Array<{
    name?: string;
    description?: string;
    status?: string;
    resource_versions?: string[];
  }>;
  links?: Array<{
    href?: string;
    rel?: string;
    method?: string;
  }>;
}

function getCliConfig() {
  const clientId = (process.env.PAYPAL_CLIENT_ID || '').trim();
  const clientSecret = (process.env.PAYPAL_CLIENT_SECRET || '').trim();
  const rawMode = (process.env.PAYPAL_MODE || 'sandbox').trim().toLowerCase();
  const mode: PayPalMode = rawMode === 'live' ? 'live' : 'sandbox';
  const apiBaseUrl =
    mode === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

  if (!clientId || !clientSecret) {
    throw new Error(
      'Missing PAYPAL_CLIENT_ID or PAYPAL_CLIENT_SECRET in environment (.env).'
    );
  }

  return { clientId, clientSecret, mode, apiBaseUrl };
}

async function fetchAccessToken(cfg: ReturnType<typeof getCliConfig>): Promise<string> {
  const credentials = Buffer.from(`${cfg.clientId}:${cfg.clientSecret}`).toString('base64');
  const resp = await fetch(`${cfg.apiBaseUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body: 'grant_type=client_credentials',
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`PayPal OAuth failed (${resp.status}): ${errText}`);
  }

  const data = (await resp.json()) as { access_token?: string };
  if (!data.access_token) {
    throw new Error('PayPal OAuth response missing access_token.');
  }
  return data.access_token;
}

async function listWebhooks(
  apiBaseUrl: string,
  accessToken: string
): Promise<{ webhooks: PayPalWebhookRecord[] }> {
  const resp = await fetch(`${apiBaseUrl}/v1/notifications/webhooks`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'application/json',
    },
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Failed to list PayPal webhooks (${resp.status}): ${errText}`);
  }
  return (await resp.json()) as { webhooks: PayPalWebhookRecord[] };
}

function resolveTargetUrl(argv: string[]): string {
  const urlFlag = argv.find((arg) => arg.startsWith('--url='));
  const positionalUrl = argv.find((arg) => /^https?:\/\//i.test(arg));
  const rawEnvUrl = (process.env.PAYPAL_WEBHOOK_URL || '').trim();
  const appUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  const resolved =
    (urlFlag ? urlFlag.slice('--url='.length).trim() : '') ||
    positionalUrl ||
    rawEnvUrl ||
    (appUrl ? `${appUrl}/api/paypal/webhook` : '');

  if (!resolved) {
    throw new Error(
      'Missing webhook URL. Pass --url=https://your-domain/api/paypal/webhook or set PAYPAL_WEBHOOK_URL / APP_URL.'
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(resolved);
  } catch {
    throw new Error(`Invalid webhook URL: ${resolved}`);
  }

  if (parsed.protocol !== 'https:' || (parsed.port && parsed.port !== '443')) {
    throw new Error(
      `PayPal only allows HTTPS webhooks on port 443 (got "${resolved}"). Omit ":3000" and use your HTTPS domain or tunnel URL.`
    );
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host.startsWith('127.') ||
    host === '::1' ||
    host === '[::1]' ||
    host.startsWith('192.168.') ||
    host.startsWith('10.')
  ) {
    throw new Error(
      `PayPal cannot deliver webhooks to local/LAN addresses ("${resolved}"). Use a public HTTPS domain or HTTPS tunnel.`
    );
  }

  return parsed.toString();
}

async function main() {
  const argv = process.argv.slice(2);
  const cfg = getCliConfig();
  const accessToken = await fetchAccessToken(cfg);
  const listOnly = argv.includes('--list');

  const existingList = await listWebhooks(cfg.apiBaseUrl, accessToken);
  if (listOnly) {
    console.log(JSON.stringify(existingList, null, 2));
    return;
  }

  const targetUrl = resolveTargetUrl(argv);
  const matching = (existingList.webhooks || []).find(
    (hook) => hook.url.replace(/\/+$/, '') === targetUrl.replace(/\/+$/, '')
  );

  if (matching) {
    if (argv.includes('--sync')) {
      const patchResp = await fetch(
        `${cfg.apiBaseUrl}/v1/notifications/webhooks/${encodeURIComponent(matching.id)}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify([
            {
              op: 'replace',
              path: '/event_types',
              value: PAYPAL_WEBHOOK_EVENT_TYPES.map((name) => ({ name })),
            },
          ]),
        }
      );
      const updated = await patchResp.json().catch(() => ({}));
      if (!patchResp.ok) {
        throw new Error(
          `PayPal webhook update failed (${patchResp.status}): ${JSON.stringify(updated)}`
        );
      }
      console.log(
        JSON.stringify(
          {
            action: 'UPDATED',
            mode: cfg.mode,
            webhook: updated,
          },
          null,
          2
        )
      );
      return;
    }

    console.log(
      JSON.stringify(
        {
          action: 'ALREADY_REGISTERED',
          mode: cfg.mode,
          webhook: matching,
        },
        null,
        2
      )
    );
    return;
  }

  const createResp = await fetch(`${cfg.apiBaseUrl}/v1/notifications/webhooks`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      url: targetUrl,
      event_types: PAYPAL_WEBHOOK_EVENT_TYPES.map((name) => ({ name })),
    }),
  });

  const payload = await createResp.json().catch(() => ({}));
  if (!createResp.ok) {
    throw new Error(
      `PayPal webhook registration failed (${createResp.status}): ${JSON.stringify(payload)}`
    );
  }

  console.log(
    JSON.stringify(
      {
        action: 'CREATED',
        mode: cfg.mode,
        webhook: payload,
      },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
