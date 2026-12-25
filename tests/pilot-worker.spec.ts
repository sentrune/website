import { test, expect } from '@playwright/test';
import worker, { pilot } from '../worker';

const origin = 'https://sentrune.com';
const url = origin + '/api/pilot';
const payload = {
  name: 'Alex Smith',
  company: 'Example',
  email: 'alex@example.com',
  role: '',
  servers: '',
  goal: 'Explore health checks.\nReview application performance.',
  acknowledged: true,
  token: 'sample',
};
const headers = {
  Origin: origin,
  'Content-Type': 'application/json',
  'CF-Connecting-IP': '192.0.2.1',
};
function post(overrides = {}, extraHeaders = {}) {
  return new Request(url, {
    method: 'POST',
    headers: { ...headers, ...extraHeaders },
    body: JSON.stringify({ ...payload, ...overrides }),
  });
}
const env = {
  ASSETS: {
    fetch: async (request: Request) =>
      new Response('<article data-pilot-notice="approved">', {
        status: request.url === origin + '/privacy/' ? 200 : 404,
        headers: { 'Content-Type': 'text/html' },
      }),
  },
  PILOT_APPROVED: 'true',
  TURNSTILE_SITE_KEY: 'public-example',
  TURNSTILE_SECRET: 'example-only',
  RESEND_API_KEY: 'example-only',
  PILOT_LIMIT: { limit: async () => ({ success: true }) },
};
const verified = { success: true, hostname: 'sentrune.com', action: 'pilot' };
const config = new Request(url + '/config');

test('intake needs launch approval, bindings and an approved HTML notice', async () => {
  for (const missing of [
    { PILOT_APPROVED: undefined },
    { RESEND_API_KEY: '' },
    { TURNSTILE_SECRET: '' },
    { TURNSTILE_SITE_KEY: '' },
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    {
      ASSETS: {
        fetch: async () => new Response('data-pilot-notice="approved"'),
      },
    },
    ...['<article data-pilot-notice="draft">', '<html></html>'].map((html) => ({
      ASSETS: {
        fetch: async () =>
          new Response(html, { headers: { 'Content-Type': 'text/html' } }),
      },
    })),
  ]) {
    const closed = { ...env, ...missing };
    expect(await (await worker.fetch(config, closed)).json()).toEqual({
      siteKey: null,
    });
    expect((await pilot(post(), closed, mocked)).status).toBe(503);
  }
  const response = await worker.fetch(config, env);
  expect(await response.json()).toEqual({ siteKey: 'public-example' });
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(
    (await worker.fetch(new Request(origin + '/missing/'), env)).status,
  ).toBe(404);
});

const mocked: typeof fetch = async () => {
  throw new Error('Unexpected provider call');
};

test('the real draft closes both endpoints even with all bindings supplied', async ({
  request,
}) => {
  const page = await request.get('/privacy/');
  expect(page.status()).toBe(200);
  const html = await page.text();
  expect(html).toContain('data-pilot-notice="draft"');
  const draft = {
    ...env,
    ASSETS: {
      fetch: async () =>
        new Response(html, { headers: { 'Content-Type': 'text/html' } }),
    },
  };
  const calls: string[] = [];
  expect(await (await worker.fetch(config, draft)).json()).toEqual({
    siteKey: null,
  });
  const response = await pilot(post(), draft, async (input) => {
    calls.push(String(input));
    return Response.json(verified);
  });
  expect(response.status).toBe(503);
  expect(calls).toEqual([]);
});

test('restricts method, origin, JSON, request size and field schema', async () => {
  const checks: [Request, number][] = [
    [new Request(url), 405],
    [new Request(url + '?test=1'), 403],
    [new Request('https://preview.example/api/pilot/config'), 403],
    [post({}, { Origin: 'https://other.example' }), 403],
    [post({}, { Origin: 'https://www.sentrune.com' }), 403],
    [post({}, { Origin: '' }), 403],
    [post({}, { 'Content-Type': 'text/plain' }), 415],
    [post({ goal: 'x'.repeat(13000) }), 413],
    [post({}, { 'Content-Length': '14000' }), 413],
    [new Request(url, { method: 'POST', headers, body: '{' }), 400],
  ];
  for (const [request, status] of checks)
    expect((await pilot(request, env, mocked)).status).toBe(status);
  for (const fields of [
    { name: '  ' },
    { company: null },
    { email: 'invalid' },
    { acknowledged: false },
    { acknowledged: 'true' },
    { servers: '-1' },
    { servers: '12345678' },
    { goal: 'x'.repeat(1001) },
    { goal: 'password: sample' },
    { goal: '2026-11-20T11:12:13 example entry' },
    { token: '' },
    { role: 'a\r\nb' },
    { email: 'alex@example.com\nBcc: invalid' },
    { to: 'someone@example.com' },
  ])
    expect((await pilot(post(fields), env, mocked)).status).toBe(400);
});

test('rate limiting and bot verification fail closed before email', async () => {
  let key = '';
  const limited = {
    ...env,
    PILOT_LIMIT: {
      limit: async (input: { key: string }) => {
        key = input.key;
        return { success: false };
      },
    },
  };
  expect((await pilot(post(), limited, mocked)).status).toBe(429);
  expect(key).toBe(headers['CF-Connecting-IP']);
  for (const failure of [
    { success: false, 'error-codes': ['timeout-or-duplicate'] },
    { success: false, 'error-codes': ['invalid-input-response'] },
    { action: 'different' },
    { hostname: 'preview.example' },
  ]) {
    const calls: string[] = [];
    const response = await pilot(post(), env, async (input) => {
      calls.push(String(input));
      return Response.json({ ...verified, ...failure });
    });
    expect(response.status).toBe(403);
    expect(calls).toEqual([
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    ]);
  }
});

test('verification service failures stay private and prevent delivery', async () => {
  for (const result of [
    Response.json({ success: false, 'error-codes': ['invalid-input-secret'] }),
    Response.json({ success: false, 'error-codes': ['internal-error'] }),
    Response.json({}, { status: 503 }),
    new Response('bad response'),
  ]) {
    const calls: string[] = [];
    const response = await pilot(post(), env, async (input) => {
      calls.push(String(input));
      return result;
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ accepted: false });
    expect(calls).toEqual([
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    ]);
  }
});

test('fixed recipient, plain text and stable provider deduplication across retries', async () => {
  const deliveries = new Map<string, Record<string, unknown>>();
  const send: typeof fetch = async (input, init) => {
    const body = JSON.parse(String(init?.body));
    if (String(input).endsWith('/siteverify')) {
      expect(body).toEqual({
        secret: env.TURNSTILE_SECRET,
        response: expect.stringMatching(/^(first|retry|sample)$/),
      });
      return Response.json(verified);
    }
    const key = new Headers(init?.headers).get('Idempotency-Key')!;
    if (!deliveries.has(key))
      deliveries.set(key, { url: String(input), ...body });
    return Response.json({ id: 'synthetic-receipt' });
  };
  for (const token of ['first', 'retry']) {
    const result = await pilot(post({ token }), env, send);
    expect(result.status).toBe(202);
    expect(await result.json()).toEqual({ accepted: true });
  }
  expect(deliveries.size).toBe(1);
  const [[key, message]] = [...deliveries];
  expect(key).toMatch(/^pilot\/[0-9a-f]{64}$/);
  expect(message).toEqual({
    url: 'https://api.resend.com/emails',
    from: 'Sentrune Pilots <pilot@notify.sentrune.com>',
    to: ['hello@sentrune.com'],
    subject: 'Guided pilot enquiry',
    text: expect.stringContaining(payload.goal),
  });
  expect(message.text).toContain(payload.email);
  expect(message.text).toContain('Privacy notice acknowledged: yes');
  expect(message.text).not.toContain(headers['CF-Connecting-IP']);
  expect(message.text).not.toContain('first');
  await pilot(post({ servers: '20' }), env, send);
  expect(deliveries.size).toBe(2);
});

test('missing receipt, provider failure and transport errors never confirm submission', async () => {
  for (const result of [
    Response.json({}),
    Response.json({ id: '  ' }),
    new Response('unreadable'),
    Response.json({ id: 'bad' }, { status: 503 }),
    null,
  ]) {
    const response = await pilot(post(), env, async (input) => {
      if (String(input).endsWith('/siteverify')) return Response.json(verified);
      if (!result) throw new Error('network failure');
      return result;
    });
    expect(response.status).toBeGreaterThanOrEqual(500);
    expect(await response.json()).toEqual({ accepted: false });
  }
});
