import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { markdownPath, origin, publicRoutes } from '../public-routes';
import worker from '../worker';

function asset(path: string, accept = 'text/markdown', method = 'GET') {
  return worker.fetch(new Request(origin + path, { method, headers: { accept } }), {
    PILOT_LIMIT: { limit: async () => ({ success: false }) },
    ASSETS: {
      async fetch(request) {
        const url = new URL(request.url);
        return new Response(url.pathname + url.search, {
          status: url.pathname.startsWith('/docs/missing') ? 404 : 200,
          headers: { 'Content-Type': 'text/html', Vary: 'Accept-Encoding' },
        });
      },
    },
  });
}

test('Worker negotiates only public pages, preserving other cache variants', async () => {
  const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
  const patterns = config.assets.run_worker_first;
  expect(patterns).toContain('/docs/*');
  expect(patterns).toContain('/*.md');
  for (const route of publicRoutes) expect(patterns).toContain(route);

  for (const page of [...publicRoutes, '/docs/', '/docs/getting-started/']) {
    const response = await asset(page + '?source=guide', 'text/html;q=0.4, TEXT/MARKDOWN;q=0.8');
    expect(response.headers.get('content-type')).toBe('text/markdown; charset=utf-8');
    expect(response.headers.get('vary')).toBe('Accept-Encoding, Accept');
    expect(response.headers.get('link')).toBe(`<${origin}${page}>; rel="canonical"`);
    expect(await response.text()).toBe(markdownPath(page) + '?source=guide');
  }
  for (const accept of ['*/*', 'text/html', 'text/plain', 'text/markdown;q=0', 'text/markdown;q=0.5, text/html']) {
    const response = await asset('/product/', accept);
    expect(response.headers.get('content-type')).toBe('text/html');
    expect(response.headers.get('vary')).toBe('Accept-Encoding, Accept');
    expect(await response.text()).toBe('/product/');
  }
});

test('Worker supports direct Markdown and HEAD without converting unrelated requests or errors', async () => {
  for (const [path, canonical] of [
    ['/.md', '/'], ['/home.md', '/'], ['/product.md', '/product/'],
    ['/docs.md', '/docs/'], ['/docs/getting-started.md', '/docs/getting-started/'],
  ]) {
    const response = await asset(path, 'text/html');
    expect(response.headers.get('content-type')).toContain('text/markdown');
    expect(response.headers.get('link')).toBe(`<${origin}${canonical}>; rel="canonical"`);
    expect(await response.text()).toBe(path === '/.md' ? '/home.md' : path);
  }
  const head = await asset('/docs/getting-started', 'text/markdown', 'HEAD');
  expect(head.headers.get('content-type')).toContain('text/markdown');
  expect(head.headers.get('link')).toBe(`<${origin}/docs/getting-started/>; rel="canonical"`);
  expect(await head.text()).toBe('');
  const missing = await asset('/docs/missing/');
  expect(missing.status).toBe(404);
  expect(missing.headers.has('link')).toBe(false);
  expect(missing.headers.get('content-type')).toBe('text/html');
  for (const path of ['/privacy/', '/terms/', '/docs/search.json', '/docs/llms.txt', '/unknown/', '/_next/static/file.js']) {
    const response = await asset(path);
    expect(response.headers.get('vary')).toBe('Accept-Encoding');
    expect(await response.text()).toBe(path);
  }
  expect(await (await asset('/product/', 'text/markdown', 'POST')).text()).toBe('/product/');
});
