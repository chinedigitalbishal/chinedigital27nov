export interface MailConfigResponse {
  configured: boolean;
  provider: string;
  csrfToken: string;
}

export interface EnquirySubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  subject?: string;
  message: string;
  source?: string;
  companyFax?: string;
}

export interface MailSendResponse {
  ok: boolean;
  messageId: string | null;
  accepted: number;
}

export class MailApiError extends Error {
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
    this.name = 'MailApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

let csrfCache = '';

export async function fetchMailConfig(): Promise<MailConfigResponse> {
  const res = await fetch('/api/mail/config', {
    credentials: 'same-origin',
    cache: 'no-store',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new MailApiError(
      data?.error || 'Unable to load mail service configuration.',
      res.status,
      data?.code || 'MAIL_CONFIG_ERROR'
    );
  }
  if (typeof data.csrfToken === 'string') {
    csrfCache = data.csrfToken;
  }
  return data as MailConfigResponse;
}

async function ensureMailCsrfToken(forceRefresh = false): Promise<string> {
  if (csrfCache && !forceRefresh) return csrfCache;
  const cfg = await fetchMailConfig();
  csrfCache = cfg.csrfToken;
  return csrfCache;
}

export async function sendEnquiryMail(
  payload: EnquirySubmissionPayload
): Promise<MailSendResponse> {
  const postMail = async (token: string) => {
    const res = await fetch('/api/mail/send', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': token,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return { res, data };
  };

  let token = await ensureMailCsrfToken(false);
  let { res, data } = await postMail(token);

  if (res.status === 403 && data?.code === 'CSRF_INVALID') {
    token = await ensureMailCsrfToken(true);
    ({ res, data } = await postMail(token));
  }

  if (!res.ok) {
    throw new MailApiError(
      data?.error || 'Could not send your enquiry right now. Please try again.',
      res.status,
      data?.code || 'MAIL_SEND_ERROR',
      data?.fieldErrors
    );
  }

  return data as MailSendResponse;
}
