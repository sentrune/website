import { expect, test } from '@playwright/test';

test('a restart approval is limited to its host and window', async ({
  page,
}) => {
  await page.goto('/security/');
  const demo = page.locator('#approvals');
  const result = demo.getByRole('status');
  await expect(result).toContainText('Host outside scope');
  await demo.getByRole('button', { name: 'As approved' }).click();
  await expect(result).toContainText('Within scope');
  await expect(result).toContainText('local policy');
  await demo.getByRole('button', { name: 'After expiry' }).click();
  await expect(result).toContainText('Window closed');
  await expect(page.locator('#verification')).toContainText(
    'Recovery unverified',
  );
});

test('billing evidence distinguishes blocked workers from recovery', async ({
  page,
}) => {
  await page.goto('/solutions/');
  const billing = page.locator('#billing');
  await expect(billing).toContainText('All six workers');
  await billing.getByRole('button', { name: 'Before migration' }).click();
  await expect(billing.getByRole('status')).toContainText(
    'Invoices are flowing',
  );
  await billing.getByRole('button', { name: 'After migration' }).click();
  await expect(billing.getByRole('status')).toContainText(
    'Processing has resumed',
  );
  await page.getByRole('link', { name: 'Review access controls' }).click();
  await expect(page).toHaveURL(/\/security\/$/);
});

test('shared navigation identifies child pages and keeps notifications within operations', async ({
  page,
}) => {
  await page.goto('/applications/');
  const banner = page.getByRole('banner');
  const menu = banner.getByRole('button', {
    name: /^(Product|Navigation menu)$/,
  });
  if (
    await banner
      .getByRole('button', { name: 'Product', exact: true })
      .isVisible()
  )
    await expect(menu).toHaveAttribute('aria-current', 'true');
  await menu.click();
  await expect(banner.locator('a[aria-current="page"]')).toHaveAttribute(
    'href',
    '/applications/',
  );
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  const footer = page.getByRole('contentinfo');
  await expect(
    footer.getByRole('link', { name: 'Notifications' }),
  ).toHaveAttribute('href', '/proactive-operations/#notifications');
  await footer.getByRole('link', { name: 'Solutions' }).click();
  await expect(page).toHaveURL(/\/solutions\/$/);
  if (await banner.getByRole('button', { name: 'Navigation menu' }).isVisible())
    await menu.click();
  await expect(banner.getByRole('link', { name: 'Solutions' })).toHaveAttribute(
    'aria-current',
    'page',
  );
});

test('Company links to About and Changelog', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByText('Company', { exact: true })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'Changelog' })).toHaveAttribute(
    'href', '/changelog/',
  );
  await footer.getByRole('link', { name: 'About Sentrune' }).click();
  await expect(page).toHaveURL('/about/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toContainText(
    'An engineer for every service',
  );
  await expect(main).toContainText('invitation-only');
  await expect(
    main.getByRole('link', { name: 'hello@sentrune.com' }),
  ).toHaveAttribute('href', 'mailto:hello@sentrune.com');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>https://sentrune.com/about/</loc>');
  expect(sitemap).toContain('<loc>https://sentrune.com/changelog/</loc>');
  await main.getByRole('link', { name: 'Explore the billing example' }).click();
  await expect(page).toHaveURL('/solutions/#billing');
  await expect(page.locator('#billing')).toBeVisible();
});

test('Changelog publishes guided pilot updates without release dates', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Changelog' }).click();
  await expect(page).toHaveURL('/changelog/');
  await expect(page).toHaveTitle('Changelog | Sentrune');
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  const main = page.getByRole('main');
  await expect(main).not.toContainText('Draft');
  await expect(main.getByRole('heading', { level: 2 })).toHaveText([
    'Context-aware AI engineering',
    'Proactive monitoring and investigation',
    'Governed remediation and recovery verification',
  ]);
  await expect(main).toContainText('invitation-only guided pilots');
  await expect(main.getByRole('article')).toHaveCount(3);
  await expect(main.locator('time')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(page.viewportSize()!.width);
});
