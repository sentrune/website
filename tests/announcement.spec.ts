import { expect, test } from '@playwright/test';

test('announcement supports both themes, keyboard dismissal and replacement', async ({ page }) => {
  const item = {
    id: 'pilot-workflows',
    enabled: true,
    message: 'Explore the engineering workflows in our guided pilots.',
    linkText: 'Read the changelog',
    link: '/changelog/',
  };
  await page.route('**/api/announcements', (route) => route.fulfill({ json: item }));
  await page.goto('/');
  const banner = page.getByRole('complementary', { name: 'Announcement' });
  await expect(banner).toContainText(item.message);
  await expect(banner.getByRole('link')).toHaveAttribute('href', '/changelog/');
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await banner.getByRole('button').focus();
  await page.keyboard.press('Enter');
  await expect(banner).toHaveCount(0);
  await expect(page.locator('header .brand')).toBeFocused();
  const loaded = page.waitForResponse('**/api/announcements');
  await page.goto('/about/');
  await loaded;
  await expect(banner).toHaveCount(0);
  item.id = 'next';
  await page.reload();
  await expect(banner).toBeVisible();
});

test('announcement expires in an open tab and renders text literally', async ({ page }) => {
  await page.clock.install({ time: new Date('2030-01-01T00:00:00Z') });
  await page.route('**/api/announcements', (route) => route.fulfill({ json: {
    enabled: true, id: 'short', message: '<strong>Update</strong>',
    startsAt: '2029-12-31T23:59:00Z', expiresAt: '2030-01-01T00:01:00Z',
  } }));
  await page.goto('/product/');
  const banner = page.locator('.announcement');
  await expect(banner).toHaveText('<strong>Update</strong>');
  await page.clock.fastForward(61000);
  await expect(banner).toHaveCount(0);
});

test('paused pilot explains availability without loading the form or challenge', async ({ page }) => {
  let challenges = 0;
  await page.route('https://challenges.cloudflare.com/**', (route) => {
    challenges++;
    return route.abort();
  });
  await page.route('**/api/pilot/config', (route) =>
    route.fulfill({ json: { siteKey: null, paused: true } }),
  );
  await page.goto('/');
  await page.getByRole('banner').getByRole('button', { name: 'Request early access' }).click();
  const dialog = page.getByRole('dialog', { name: 'Request early access' });
  await expect(dialog.getByRole('status')).toContainText('paused new enquiries');
  await expect(dialog.locator('form')).toHaveCount(0);
  expect(challenges).toBe(0);
});
