import { expect, test } from '@playwright/test';

const pages = [
  ['/privacy/', 'Privacy Notice'],
  ['/terms/', 'Website Terms of Use'],
] as const;

test.describe('static legal disclosures', () => {
  test.use({ javaScriptEnabled: false });
  test('both legal drafts are readable from the footer without JavaScript', async ({
    page,
    request,
  }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByText('Demo privacy')).toHaveCount(0);
    for (const [path, heading] of pages) {
      const url = 'https://sentrune.com' + path;
      expect(sitemap).not.toContain('<loc>' + url + '</loc>');
      const link = footer.locator(`a[href="${path}"]`);
      await link.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(path);
      await expect(page.locator('h1')).toContainText(heading);
      await expect(page).toHaveTitle(heading + ' (Draft) | Sentrune');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        url,
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        url,
      );
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        /noindex/,
      );
      const article = page.getByRole('article');
      await expect(article.getByText('Draft', { exact: true })).toBeVisible();
      await expect(article).not.toContainText(
        /owner review|legal review|sentrune-theme|Worker|idempotency/i,
      );
      const other = path === '/privacy/' ? '/terms/' : '/privacy/';
      await expect(article.locator('a[href^="/"]')).toHaveAttribute(
        'href',
        other,
      );
      await expect(
        page
          .getByRole('article')
          .getByRole('link', { name: 'hello@sentrune.com' }),
      ).toHaveAttribute('href', 'mailto:hello@sentrune.com');
    }
  });
});

test('legal pages share the theme, fit the viewport and keep intake closed', async ({
  page,
}) => {
  const challenges: string[] = [];
  await page.route('https://challenges.cloudflare.com/**', (route) => {
    challenges.push(route.request().url());
    return route.abort();
  });
  await page.goto('/terms/');
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await page
    .getByRole('article')
    .getByRole('link', { name: 'Privacy Notice' })
    .click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('article')).toHaveAttribute(
    'data-pilot-notice',
    'draft',
  );
  await expect(page.locator('article')).toContainText(
    'submissions are currently disabled',
  );
  await page
    .getByRole('banner')
    .getByRole('button', { name: 'Request early access' })
    .click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('status')).toContainText(
    'currently unavailable',
  );
  await expect(dialog.locator('form')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  expect(challenges).toEqual([]);
  for (const [path] of pages) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
