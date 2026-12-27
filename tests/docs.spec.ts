import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { markdownPath, origin } from '../public-routes';

test('guides fit both themes and link to the next topic', async ({ page, isMobile }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  if (isMobile) await header.getByRole('button', { name: 'Navigation menu' }).click();
  await header.getByRole('link', { name: 'Docs', exact: true }).click();
  await expect(page).toHaveURL('/docs/');
  await expect(page.locator('h1')).toHaveText('Sentrune overview');
  await expect(page.getByRole('contentinfo').getByText('Documentation')).toHaveAttribute('href', '/docs/');
  for (const dark of [false, true]) {
    if (dark) await header.getByLabel('Toggle color theme').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', dark ? 'dark' : 'light');
    const fits = await page.evaluate(() => {
      const box = (key: string) => document.querySelector(key)!.getBoundingClientRect();
      return document.documentElement.scrollWidth <= innerWidth &&
        (innerWidth > 780 || box('.guide-rail').bottom <= box('.guide-tools').top);
    });
    expect(fits).toBe(true);
    const audit = await new AxeBuilder({ page }).include('.guides').analyze();
    expect(audit.violations.map((entry) => entry.id)).toEqual([]);
  }
  if (isMobile) await page.locator('.guide-mobile summary').click();
  const nav = page.getByRole('navigation', { name: 'Documentation' });
  await nav.getByText('Getting started').click();
  await expect(page).toHaveURL('/docs/getting-started/');
  await expect(page.locator('a[rel="prev"]')).toHaveAttribute('href', '/docs/');
  await expect(page.locator('a[rel="next"]')).toHaveAttribute('href', '/docs/ai-engineer/');
  if (isMobile) await page.locator('.guide-outline summary').click();
  await page.getByRole('link', { name: 'Run the investigation' }).click();
  await expect(page).toHaveURL(/#run-the-investigation$/);
});

test('guide controls keep their contrast as the theme changes', async ({ page }) => {
  await page.goto('/docs/');
  await page.locator('.guides').evaluate((guides) => {
    // Freeze the first frame so a fast transition cannot finish before Axe samples it.
    document.documentElement.dataset.theme = 'dark';
    for (const animation of guides.getAnimations({ subtree: true })) {
      if (animation instanceof CSSTransition) {
        animation.pause();
        animation.currentTime = 0;
      }
    }
  });
  const audit = await new AxeBuilder({ page }).include('.guides').withRules(['color-contrast']).analyze();
  expect(audit.violations.flatMap((entry) => entry.nodes.map((node) => node.target))).toEqual([]);
});

test('static search stays in the browser and supports keyboard selection and Escape', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto('/docs/');
  const trigger = page.getByRole('button', { name: 'Search docs' });
  await trigger.click();
  const input = page.getByRole('textbox', { name: 'Search documentation' });
  await expect(input).toBeFocused();
  await input.fill('qzxnofind123456');
  await expect(page.getByRole('status')).toContainText('No matches');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Control+k');
  await input.fill('PostgreSQL');
  const hit = page.getByRole('dialog').getByRole('link').first();
  await expect(hit).toHaveAttribute('href', '/docs/databases/');
  await input.press('ArrowDown');
  await expect(hit).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/docs/databases/');
  expect(requests.filter((url) => url.endsWith('/docs/search.json'))).toHaveLength(1);
  expect(requests.some((url) => /qzxnofind|postgresql|chatgpt\.com|claude\.ai/i.test(url))).toBe(false);
});

test('copy, view and AI links share only the public Markdown', async ({ page, context, request }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/docs/recovery/?ref=private#check-what-ran');
  await page.getByRole('button', { name: 'Copy page' }).click();
  await expect(page.getByText('Copied', { exact: true })).toBeVisible();
  const expected = await (await request.get('/docs/recovery.md')).text();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
  const menu = page.locator('.guide-actions summary');
  await menu.click();
  await expect(page.getByText('View Markdown')).toHaveAttribute('href', '/docs/recovery.md');
  for (const service of ['ChatGPT', 'Claude']) {
    const href = await page.getByText('Open in ' + service).getAttribute('href');
    const prompt = new URL(href!).searchParams.get('q');
    expect(prompt).toContain(origin + '/docs/recovery.md');
    expect(prompt).not.toMatch(/private|check-what-ran/);
  }
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(page.getByText('View Markdown')).toBeHidden();
});

test('all sitemap entries have matching Markdown, HTML and discovery links', async ({ context }) => {
  const { request } = context;
  const read = async (path: string) => {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    return response.text();
  };
  const [sitemap, directory, full, guides, allGuides] = await Promise.all(
    ['/sitemap.xml', '/llms.txt', '/llms-full.txt', '/docs/llms.txt', '/docs/llms-full.txt'].map(read)
  );
  const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const htmlByUrl = new Map<string, string>();
  const targets = new Set<string>();
  expect(pages).toContain(origin + '/docs/');
  expect(await read('/.md')).toEqual(await read('/home.md'));
  for (const url of pages) {
    const path = new URL(url).pathname;
    const md = markdownPath(path);
    const [html, direct] = await Promise.all([read(path), request.get(md)]);
    htmlByUrl.set(url, html);
    const text = await direct.text();
    expect(direct.status()).toBe(200);
    expect(direct.headers().link).toBe(`<${url}>; rel="canonical"`);
    expect(text.split('\n')[0]).toMatch(/^# .*Sentrune/);
    expect(html).toContain(`rel="canonical" href="${url}"`);
    expect(html).toContain(`type="text/markdown" href="${origin}${md}"`);
    expect(directory).toContain(`](${origin}${md})`);
    expect(full).toContain(text.trim());
    expect(text).toContain('Source: ' + url + '\n');
    const negotiated = await request.get(path, { headers: { Accept: 'text/markdown' } });
    expect(negotiated.headers()['content-type']).toContain('text/markdown');
    expect(negotiated.headers().link).toBe(direct.headers().link);
    expect(negotiated.headers().vary).toMatch(/\bAccept\b/);
    expect(await negotiated.text()).toEqual(text);
    if (path.startsWith('/docs/')) {
      expect(guides).toContain(`](${origin}${md})`);
      expect(allGuides).toContain(text.trim());
      expect(html).toContain('"@type":"TechArticle"');
      expect(html).toContain('"@type":"BreadcrumbList"');
    } else if (!['/about/', '/changelog/'].includes(path)) {
      expect(text, path).toContain('](https://sentrune.com/docs/');
    }
    for (const [, href] of text.matchAll(/\]\((https:\/\/sentrune\.com\/[^)]+)\)/g))
      targets.add(href);
  }
  for (const href of targets) {
    const [url, fragment] = href.split('#');
    expect(htmlByUrl.has(url), href).toBe(true);
    if (fragment) expect(htmlByUrl.get(url), href).toContain(`id="${fragment}"`);
  }
  expect(directory + full + guides + allGuides).not.toMatch(/\/privacy[./]|\/terms[./]|localhost|TURNSTILE_SECRET|RESEND_API_KEY|web-01|#payments-ops|Approve in demo|<script/i);
  for (const path of ['/privacy.md', '/terms.md', '/docs/pilot.md', '/docs/website-data.md', '/docs/unknown.md']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
