/**
 * Contact form backend for frantiseklachman.com.
 *
 * POST /api/contact (multipart or urlencoded form):
 *   name, email, message, lang ("cs" | "en"), website (honeypot, must stay empty),
 *   cf-turnstile-response (added by the Turnstile widget)
 *
 * Flow: check origin -> honeypot -> validate -> verify Turnstile -> store in D1 -> email hello@.
 * The message is stored before the email is sent, so a failed email never loses a message.
 */

/** Shape of the Cloudflare Email Service send binding (only the fields used here). */
interface EmailBinding {
  send(message: {
    to: string | string[];
    from: string;
    subject: string;
    text?: string;
    html?: string;
    replyTo?: string;
  }): Promise<{ messageId: string }>;
}

export interface Env {
  DB: D1Database;
  EMAIL: EmailBinding;
  /** Secret. Use Cloudflare's test secret 1x0000000000000000000000000000000AA for local development. */
  TURNSTILE_SECRET_KEY?: string;
  NOTIFY_TO: string;
  NOTIFY_FROM: string;
  /** Comma-separated list of origins allowed to post to this endpoint. */
  ALLOWED_ORIGINS: string;
}

type Lang = 'cs' | 'en';

const MAX_BODY_BYTES = 20_000;
const LIMITS = { name: 100, email: 200, message: 5000 } as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== '/api/contact') {
      return jsonResponse({ ok: false, error: 'not_found' }, 404);
    }
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
    }

    // Browsers send Origin on form posts. Anything from another site is refused.
    const origin = request.headers.get('Origin');
    const allowedOrigins = env.ALLOWED_ORIGINS.split(',').map((item) => item.trim());
    if (origin && !allowedOrigins.includes(origin)) {
      return jsonResponse({ ok: false, error: 'forbidden' }, 403);
    }

    if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'too_large' }, 413);
    }

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return jsonResponse({ ok: false, error: 'bad_request' }, 400);
    }

    const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
    const lang: Lang = field(form, 'lang') === 'en' ? 'en' : 'cs';
    const reply = (ok: boolean, status: number, error?: string): Response =>
      respond({ wantsJson, lang, origin: url.origin, ok, status, error });

    // Honeypot: real visitors never see this field. Pretend success so bots do not adapt.
    if (field(form, 'website') !== '') {
      return reply(true, 200);
    }

    const name = field(form, 'name');
    const email = field(form, 'email');
    const message = field(form, 'message');

    if (
      !name ||
      !message ||
      !EMAIL_PATTERN.test(email) ||
      name.length > LIMITS.name ||
      email.length > LIMITS.email ||
      message.length > LIMITS.message
    ) {
      return reply(false, 422, 'invalid');
    }

    // Fail closed: without the secret the endpoint refuses everything instead of being open.
    if (!env.TURNSTILE_SECRET_KEY) {
      console.error('TURNSTILE_SECRET_KEY is not set');
      return reply(false, 500, 'not_configured');
    }

    const verdict = await verifyTurnstile(
      field(form, 'cf-turnstile-response'),
      env.TURNSTILE_SECRET_KEY,
      request.headers.get('CF-Connecting-IP'),
    );
    if (verdict === 'unavailable') {
      return reply(false, 503, 'verification_unavailable');
    }
    if (verdict === 'failed') {
      return reply(false, 400, 'verification_failed');
    }

    let id: number;
    try {
      const row = await env.DB.prepare(
        'INSERT INTO messages (lang, name, email, message) VALUES (?1, ?2, ?3, ?4) RETURNING id',
      )
        .bind(lang, name, email, message)
        .first<{ id: number }>();
      if (!row) throw new Error('insert returned no row');
      id = row.id;
    } catch (error) {
      console.error('Could not store message', error);
      return reply(false, 500, 'storage_failed');
    }

    try {
      await env.EMAIL.send({
        to: env.NOTIFY_TO,
        from: env.NOTIFY_FROM,
        replyTo: email,
        subject: `Nová zpráva z webu: ${oneLine(name)}`,
        text: [
          `Jméno: ${name}`,
          `E-mail: ${email}`,
          `Jazyk: ${lang}`,
          `Číslo zprávy v databázi: ${id}`,
          '',
          message,
        ].join('\n'),
      });
      await env.DB.prepare('UPDATE messages SET emailed = 1 WHERE id = ?1').bind(id).run();
    } catch (error) {
      // The message is safe in D1 (emailed = 0). The visitor still gets a success answer.
      console.error('Could not send notification email', error);
    }

    return reply(true, 200);
  },
} satisfies ExportedHandler<Env>;

/** Reads a text field from the form; files and missing fields become an empty string. */
function field(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

/** Makes a value safe to use in an email subject. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').slice(0, 80);
}

type Verdict = 'passed' | 'failed' | 'unavailable';

async function verifyTurnstile(
  token: string,
  secret: string,
  ip: string | null,
): Promise<Verdict> {
  if (!token) return 'failed';

  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);

  try {
    const response = await fetch(TURNSTILE_URL, { method: 'POST', body });
    if (!response.ok) return 'unavailable';
    const result = (await response.json()) as { success?: boolean };
    return result.success === true ? 'passed' : 'failed';
  } catch (error) {
    console.error('Turnstile verification request failed', error);
    return 'unavailable';
  }
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

/**
 * JavaScript form (Accept: application/json) gets JSON.
 * A plain form post without JavaScript gets redirected back to the contact section.
 */
function respond(options: {
  wantsJson: boolean;
  lang: Lang;
  origin: string;
  ok: boolean;
  status: number;
  error?: string;
}): Response {
  const { wantsJson, lang, origin, ok, status, error } = options;

  if (wantsJson) {
    return jsonResponse(ok ? { ok: true } : { ok: false, error }, status);
  }

  const home = lang === 'en' ? '/en/' : '/';
  const flag = ok ? 'sent=1' : 'error=1';
  return Response.redirect(`${origin}${home}?${flag}#kontakt`, 303);
}
