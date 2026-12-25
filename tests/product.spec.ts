import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('navigation closes on Escape and links across pages', async ({ page }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  const menu = header.getByRole('button', {
    name: /^(Product|Navigation menu)$/,
  });
  await menu.click();
  const overview = header.getByRole('link', { name: /Product overview/ });
  await expect(overview).toHaveAttribute('href', '/product/');
  await overview.focus();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await overview.click();
  await page.getByRole('link', { name: 'Meet AI Engineer' }).click();
  await expect(page).toHaveURL(/\/ai-engineer\/$/);
  await page.getByRole('button', { name: 'Guided pilot FAQ' }).click();
  await expect(page.getByRole('dialog')).toContainText('invitation');
  await page.keyboard.press('Escape');
  await header.getByRole('link', { name: 'Sentrune' }).click();
  await expect(page).toHaveURL(/:\d+\/$/);
});

test('follow the workspace from incident to trace and isolated repair', async ({
  page,
}) => {
  await page.goto('/product/');
  const demo = page.locator('#console');
  await demo.getByRole('button', { name: /Elevated checkout latency/ }).click();
  await demo.getByRole('button', { name: 'View trace' }).click();
  await expect(demo).toContainText('Pool wait');
  await demo.getByRole('button', { name: 'Inspect release' }).click();
  await demo.getByRole('button', { name: 'Compare repair' }).click();
  await demo.getByRole('button', { name: 'Simulate validation' }).click();
  await expect(demo).toContainText('Deployment not authorized');
});

test('connect database context with a configured workspace skill', async ({
  page,
}) => {
  await page.goto('/product/');
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  const demo = page.locator('#console');
  const menu = demo.getByRole('button', { name: 'Console menu' });
  if (await menu.isVisible()) await menu.click();
  await demo.getByRole('button', { name: 'Extensions' }).click();
  await demo.getByRole('button', { name: 'Skill' }).click();
  await demo.getByRole('button', { name: 'Check limits' }).click();
  await expect(demo).toContainText('20 spare connections');
  const context = page.locator('#discovery');
  await context.getByRole('button', { name: /Database intelligence/ }).click();
  await expect(context).toContainText('98 / 100');
  await context.getByRole('button', { name: /Runbooks/ }).click();
  await expect(context).toContainText('20 reserved');
});

test('the platform map leads to working product experiences', async ({
  page,
}) => {
  await page.goto('/product/');
  await page.getByRole('link', { name: 'Explore the platform' }).click();
  const map = page.locator('#platform');
  await expect(map.getByRole('link')).toHaveCount(8);
  await map.getByRole('link', { name: /Proactive operations/ }).click();
  await expect(page).toHaveURL(/\/proactive-operations\/$/);
});

test('maintenance guidance follows the selected host', async ({ page }) => {
  await page.goto('/ai-engineer/#maintenance');
  const demo = page.locator('#maintenance');
  await expect(demo).toContainText('Synthetic data');
  await expect(demo).toContainText('Drain traffic');
  await demo.getByRole('button', { name: /db-01/ }).click();
  await expect(demo).toContainText('active migration');
  await demo.getByRole('button', { name: /worker-01/ }).click();
  await expect(demo).toContainText('queue is empty');
  await expect(demo).not.toContainText('active migration');
});

test('inspect a specialist finding and ask a follow-up', async ({ page }) => {
  await page.goto('/ai-engineer/');
  const art = page.locator('.stations');
  await expect(art.locator('.bot-head')).toHaveCount(4);
  expect(
    await art.evaluate((svg) => {
      const frame = svg.getBoundingClientRect();
      return [...svg.querySelectorAll('.bot-head')].every((head) => {
        const box = head.getBoundingClientRect();
        return (
          box.width > 0 &&
          box.left >= frame.left &&
          box.right <= frame.right &&
          box.top >= frame.top &&
          box.bottom <= frame.bottom
        );
      });
    }),
  ).toBe(true);
  const demo = page.locator('#questions');
  await demo.getByRole('button', { name: /blocking orders/ }).click();
  await demo.getByRole('button', { name: /PostgreSQL locks/ }).click();
  await expect(demo).toContainText('AccessExclusiveLock');
  await demo.getByRole('button', { name: /cancel/ }).click();
  await expect(demo).toContainText('migration owner');
  await demo.getByRole('button', { name: /disk space/ }).click();
  await expect(demo).not.toContainText('AccessExclusiveLock');
  await expect(demo).toContainText('/var/log/nginx');
});

test('proactive investigation separates authorization, execution and verification', async ({
  page,
}) => {
  await page.goto('/ai-engineer/');
  const flow = page.locator('#proactive');
  await expect(flow).toContainText('Awaiting approval');
  for (const action of [
    'Simulate approval',
    'Simulate restart',
    'Check recovery',
  ]) {
    await flow.getByRole('button', { name: action }).click();
  }
  await expect(flow).toContainText('Recovery verified');
  await flow.getByRole('button', { name: 'Reset demo' }).click();
  await expect(flow).toContainText('Awaiting approval');
});
