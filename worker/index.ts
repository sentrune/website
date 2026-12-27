import { activeAnnouncement, announcementPath } from '../announcement';
import { markdownCanonicalLink, origin, representation } from '../public-routes';
import { endpoint, limits, notice, validate, type Details } from '../pilot';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  PILOT_LIMIT: { limit(input: { key: string }): Promise<{ success: boolean }> };
  SITE_CONTENT?: { get(key: string): Promise<string | null> };
  PILOT_APPROVED?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET?: string;
  RESEND_API_KEY?: string;
}

const maxBytes = 12 * 1024;
const reply = (status: number, data: object = { accepted: false }) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

async function announcement(request: Request, env: Env) {
  if (request.method !== 'GET')
    return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  if (new URL(request.url).search) return reply(400);
  try {
    const raw = await env.SITE_CONTENT?.get('announcement');
    const item = raw && raw.length <= 4096 ? activeAnnouncement(JSON.parse(raw)) : null;
    return Response.json(item, {
      headers: { 'Cache-Control': 'private, max-age=60' },
    });
  } catch {
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  }
}

async function pilotAvailability(env: Env) {
  if (!(await noticeApproved(env))) return 'closed';
  try {
    const state = await env.SITE_CONTENT?.get('pilot');
    return state === 'open' || state === 'paused' ? state : 'closed';
  } catch {
    return 'closed';
  }
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return undefined;
  const buffer = new Uint8Array(maxBytes);
  let offset = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (offset + value.length > maxBytes) {
      void reader.cancel();
      return null;
    }
    buffer.set(value, offset);
    offset += value.length;
  }
  return (
    JSON.parse(
      new TextDecoder('utf-8', { fatal: true }).decode(
        buffer.subarray(0, offset),
      ),
    ) ?? undefined
  );
}

async function noticeApproved(env: Env) {
  try {
    // Only the reviewed static notice may carry this marker. A draft also returns 200.
    const response = await env.ASSETS.fetch(new Request(origin + notice));
    return (
      response.status === 200 &&
      response.headers.get('Content-Type')?.startsWith('text/html') &&
      (await response.text()).includes('data-pilot-notice="approved"')
    );
  } catch {
    return false;
  }
}

export async function pilot(request: Request, env: Env, send = fetch) {
  const url = new URL(request.url);
  if (url.origin !== origin || url.search) return reply(403);
  const enabled =
    env.PILOT_APPROVED === 'true' &&
    env.PILOT_LIMIT &&
    env.RESEND_API_KEY &&
    env.TURNSTILE_SECRET &&
    env.TURNSTILE_SITE_KEY;
  if (url.pathname === endpoint + '/config' && request.method === 'GET') {
    const state = enabled ? await pilotAvailability(env) : 'closed';
    if (state === 'paused') return reply(200, { siteKey: null, paused: true });
    return reply(200, { siteKey: state === 'open' ? env.TURNSTILE_SITE_KEY : null });
  }
  if (url.pathname !== endpoint) return reply(404);
  if (request.method !== 'POST')
    return new Response(null, {
      status: 405,
      headers: { Allow: 'POST', 'Cache-Control': 'no-store' },
    });
  if (!enabled) return reply(503);
  if (request.headers.get('Origin') !== origin) return reply(403);
  if (
    !/^application\/json(?:;\s*charset=utf-8)?$/i.test(
      request.headers.get('content-type') || '',
    )
  )
    return reply(415);
  if (Number(request.headers.get('content-length')) > maxBytes)
    return reply(413);
  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return reply(403);

  try {
    if (!(await env.PILOT_LIMIT.limit({ key: ip })).success) return reply(429);
    if ((await pilotAvailability(env)) !== 'open') return reply(503);
    const body = await readBody(request).catch(() => undefined);
    if (body === null) return reply(413);
    if (!body || typeof body !== 'object' || Array.isArray(body))
      return reply(400);
    const fields = Object.keys(limits) as (keyof Details)[];
    if (
      Object.keys(body).length !== fields.length + 2 ||
      fields.some((key) => typeof body[key] !== 'string') ||
      typeof body.token !== 'string' ||
      !body.token ||
      body.token.length > 2048 ||
      validate(body, body.acknowledged === true)
    )
      return reply(400);

    const check = await send(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        redirect: 'error',
        signal: AbortSignal.timeout(5000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET,
          response: body.token,
        }),
      },
    );
    if (!check.ok) return reply(503);
    const verification = await check.json();
    if (verification.success !== true) {
      // Service and configuration errors cannot be fixed by repeating a challenge.
      const errors = verification['error-codes'];
      const retryChallenge =
        Array.isArray(errors) &&
        errors.length > 0 &&
        errors.every(
          (code) =>
            code === 'invalid-input-response' ||
            code === 'timeout-or-duplicate',
        );
      return reply(retryChallenge ? 403 : 503);
    }
    if (
      verification.hostname !== url.hostname ||
      verification.action !== 'pilot'
    )
      return reply(403);

    // User input is confined to the plain-text body, never headers or recipients.
    const text = [
      'Guided pilot enquiry',
      'Name: ' + body.name.trim(),
      'Work email: ' + body.email.trim(),
      'Company: ' + body.company.trim(),
      'Role: ' + body.role.trim(),
      'Approximate Linux servers: ' + body.servers,
      'Privacy notice acknowledged: yes',
      '',
      'Intended use:',
      body.goal.trim().replace(/\r\n/g, '\n'),
    ].join('\n');
    // Stable across retries and fresh Turnstile tokens. No local submission store.
    const digest = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(text),
    );
    const key = Array.from(new Uint8Array(digest), (n) =>
      n.toString(16).padStart(2, '0'),
    ).join('');
    const result = await send('https://api.resend.com/emails', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'pilot/' + key,
      },
      body: JSON.stringify({
        from: 'Sentrune Pilots <pilot@notify.sentrune.com>',
        to: ['hello@sentrune.com'],
        subject: 'Guided pilot enquiry',
        text,
      }),
    });
    if (!result.ok) return reply(502);
    const receipt = await result.json();
    if (typeof receipt.id !== 'string' || !receipt.id.trim()) return reply(502);
    return reply(202, { accepted: true });
  } catch {
    // Never log request bodies, credentials or provider responses.
    return reply(503);
  }
}

async function asset(request: Request, env: Env) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);
  const { path, vary } = representation(request);
  const url = new URL(request.url);
  url.pathname = path;
  const response = await env.ASSETS.fetch(new Request(url, request));
  const markdown = path.endsWith('.md') && response.ok;
  if (!vary && !markdown) return response;

  const headers = new Headers(response.headers);
  if (vary && !headers.get('Vary')?.split(',').some((name) => /^(accept|\*)$/i.test(name.trim())))
    headers.append('Vary', 'Accept');
  if (markdown) {
    const canonical = markdownCanonicalLink(path);
    if (canonical) headers.append('Link', canonical);
    headers.set('Content-Type', 'text/markdown; charset=utf-8');
    headers.set('X-Content-Type-Options', 'nosniff');
  }
  return new Response(request.method === 'HEAD' ? null : response.body, {
    status: response.status, statusText: response.statusText, headers,
  });
}

export default {
  fetch(request: Request, env: Env) {
    const path = new URL(request.url).pathname;
    if (path === announcementPath) return announcement(request, env);
    if (path === endpoint || path.startsWith(endpoint + '/'))
      return pilot(request, env);
    return asset(request, env);
  },
};
