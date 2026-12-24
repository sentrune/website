import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('the static homepage exposes consistent search and sharing metadata', async ({
  page,
}) => {
  await page.goto('/');
  const title = 'Sentrune — AI SRE & Autonomous Infrastructure Engineer';
  const description =
    'Sentrune is an AI SRE platform for Linux infrastructure. Investigate application issues, identify likely root causes and resolve problems with human-approved changes.';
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
