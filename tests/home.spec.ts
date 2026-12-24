import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
});

test('explore connected workload evidence and release review', async ({
  page,
}) => {
  const demo = page.locator('#console');
  const click = async (name: string) =>
    demo.getByRole('button', { name, exact: true }).click();
  await click('Expand Console');
  const go = async (name: string) => {
    if (await demo.getByLabel('Console menu').isVisible())
      await click('Console menu');
    await click(name);
  };
  await go('Overview');
  await click('What changed today?');
  await expect(demo).toContainText('Two production changes');
  await go('Infrastructure');
  await click('Inspect db-01');
  await expect(demo).toContainText('PostgreSQL 16');
  await go('Applications');
  await click('Inspect order-worker');
  await expect(demo).toContainText('Redis');
  await go('Observability');
  await click('Traces');
  await expect(demo).toContainText('1.6 s');
  await click('Inspect release');
  await click('Proposed patch');
  await click('Simulate validation');
  await expect(demo).toContainText('No Git writes');
  await page.keyboard.press('Escape');
  await expect(demo.getByLabel('Expand Console')).toBeVisible();
});

test('check a stalled recovery and use a configured tool', async ({ page }) => {
  await page.getByRole('button', { name: 'Run lookup' }).click();
  await expect(page.locator('#extend')).toContainText('#payments-ops');
  await page.getByRole('button', { name: 'Approve in demo' }).click();
  await page.getByRole('button', { name: 'Queue still growing' }).click();
  await page.getByRole('button', { name: 'Verify recovery' }).click();
  await expect(page.getByText('Recovery not verified')).toBeVisible();
});

test('explore the console and change sections', async ({ page }) => {
  await page.getByRole('link', { name: 'Explore the product' }).click();
  const demo = page.locator('#console');
  await expect(demo.getByText('Synthetic data', { exact: true })).toBeVisible();
  const menu = demo.getByRole('button', { name: 'Console menu' });
  if (await menu.isVisible()) await menu.click();
  await demo
    .getByRole('button', { name: 'Infrastructure', exact: true })
    .click();
  await expect(demo.getByText('web-01', { exact: true }).first()).toBeVisible();
});

test('early access is a private local preview', async ({ page }) => {
  await page
    .locator('main')
    .getByRole('button', { name: 'Request early access' })
    .first()
    .click();
  const form = page.getByRole('dialog');
  await form.getByLabel('Work email').fill('sheila@example.com');
  await form.getByLabel('Company').fill('Example');
  await form.getByRole('button', { name: 'Preview request' }).click();
  await expect(form.getByText(/nothing was sent/i)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(form).toBeHidden();
});

test('scope, execution and recovery stay distinct', async ({ page }) => {
  await page.getByRole('button', { name: 'Approve in demo' }).click();
  await expect(page.getByText('Recovery pending')).toBeVisible();
  await page.getByRole('button', { name: 'Verify recovery' }).click();
  await expect(page.getByText('Recovery verified')).toBeVisible();
});

test('specialists, discovery, evidence and isolated checks', async ({
  page,
}) => {
  await expect(page.locator('.lineup')).toHaveCSS('display', 'flex');
  await page.getByRole('button', { name: 'Networking', exact: true }).click();
  await expect(page.locator('.finding')).toContainText('8081');
  await page.getByRole('button', { name: 'Connect demo host' }).click();
  await expect(page.getByText('Edge connected')).toBeVisible();
  await page.getByRole('button', { name: 'Tempo', exact: true }).click();
  await expect(page.locator('.trace')).toContainText('1.6 seconds');
  await page.getByRole('button', { name: 'Simulate validation' }).click();
  await expect(page.getByText(/No Git writes/)).toBeVisible();
});

test('local questions, history and theme', async ({ page }) => {
  const demo = page.locator('#console');
  const input = demo.getByRole('textbox');
  await input.fill('What is on disk?');
  await input.press('Enter');
  await expect(demo).toContainText('/var/log/nginx');
  await demo.getByRole('button', { name: 'Conversation history' }).click();
  await demo.getByRole('button', { name: /Why is the checkout/ }).click();
  await expect(demo).toContainText('PostgreSQL connection saturation');
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
