import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

for (const path of [
  '/product/',
  '/ai-engineer/',
  '/infrastructure/',
  '/applications/',
  '/proactive-operations/',
  '/integrations/',
  '/source-releases/',
  '/extensibility/',
  '/security/',
  '/solutions/',
  '/about/',
  '/changelog/',
]) {
  test(`${path} has a static heading and canonical sharing URL`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://sentrune.com${path}`,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      `https://sentrune.com${path}`,
    );
  });
}

test('the static homepage exposes consistent search and sharing metadata', async ({
  page,
}) => {
  await page.goto('/');
  const title = 'Sentrune — AI SRE & Autonomous AI Infrastructure Engineer';
  const description =
    'Sentrune is an AI SRE for Linux. Continuously monitor configured applications and services, investigate likely causes and verify recovery after approved changes.';
  const url = 'https://sentrune.com/';
  await expect(page).toHaveTitle(title);
  await expect(page.locator('h1')).toHaveText(
    'Your autonomous AI infrastructure engineer.',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    url,
  );
  await expect(page.locator('meta[name="keywords"]')).toHaveCount(0);
  for (const [key, value] of Object.entries({
    description,
    'og:type': 'website',
    'og:site_name': 'Sentrune',
    'og:url': url,
    'og:title': title,
    'og:description': description,
    'og:image': `${url}sentrune-social.png`,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': `${url}sentrune-social.png`,
  })) {
    const attribute = key.startsWith('og:') ? 'property' : 'name';
    await expect(page.locator(`meta[${attribute}="${key}"]`)).toHaveAttribute(
      'content',
      value,
    );
  }
});

test('engineering coverage and approval limits are visible without running demos', async ({
  page,
}) => {
  await page.goto('/integrations/');
  const ecosystem = page.locator('#ecosystem');
  for (const signal of ['Loki', 'Kubernetes', 'exporters', 'Kafka', 'RabbitMQ'])
    await expect(
      ecosystem.getByText(signal, { exact: false }).first(),
    ).toBeVisible();

  await page.goto('/source-releases/');
  const path = page.locator('#lifecycle');
  await expect(path.getByRole('listitem')).toHaveCount(5);
  await expect(path.getByText(/Two reviewers approve/)).toBeVisible();
  await expect(path.getByText(/Dispatch is off by default/)).toBeVisible();
  await expect(path.getByText(/rollback needs fresh approval/)).toBeVisible();

  await page.goto('/extensibility/');
  for (const label of [
    'Edge plugins',
    'MCP servers',
    'Knowledge & runbooks',
    'Check again at 10:45.',
  ])
    await expect(page.getByRole('heading', { name: label })).toBeVisible();
  await expect(
    page.locator('#tools').getByText(/human authorization/),
  ).toBeVisible();
});

test('website, software and guide structured data describe the same product', async ({ page }) => {
  const root = 'https://sentrune.com/';
  async function schema(path: string) {
    await page.goto(path);
    const entries = await page.locator('script[type="application/ld+json"]').allTextContents();
    return entries.map((entry) => JSON.parse(entry));
  }
  const [site] = await schema('/');
  const [product] = await schema('/product/');
  expect(site['@type']).toBe('WebSite');
  expect(product['@type']).toBe('SoftwareApplication');
  expect(product.url).toBe(root + 'product/');
  expect(product['@id']).toBe(site.about['@id']);
  expect(product.publisher['@id']).toBe(root + '#organization');
  expect(product.publisher).toEqual(site.publisher);
  expect(product.featureList).toContain('Continuous monitoring of configured services');

  for (const path of ['docs/', 'docs/recovery/']) {
    const entries = await schema('/' + path);
    const article = entries.find((item) => item['@type'] === 'TechArticle');
    const trail = entries.find((item) => item['@type'] === 'BreadcrumbList');
    expect(article.mainEntityOfPage).toBe(root + path);
    expect(article.isPartOf.isPartOf['@id']).toBe(site['@id']);
    expect(article.about['@id']).toBe(product['@id']);
    expect(article.publisher).toEqual(site.publisher);
    const urls = [...new Set([root, root + 'docs/', root + path])];
    expect(trail.itemListElement).toEqual(urls.map((item, index) => ({
      '@type': 'ListItem', name: expect.any(String), position: index + 1, item,
    })));
  }
});

test('robots allows search crawlers and advertises the canonical sitemap', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/User-Agent: \*\s+Allow: \/\s/i);
  expect(robots).toContain('Sitemap: https://sentrune.com/sitemap.xml');
});
