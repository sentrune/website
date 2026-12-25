import { expect, test } from '@playwright/test';

const routes = ['/integrations/', '/source-releases/', '/extensibility/'];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('follow the same checkout incident across metrics, logs and traces', async ({
  page,
}) => {
  await page.goto(routes[0]);
  const demo = page.locator('#correlation');
  await expect(demo).toContainText('Synthetic data');
  await expect(demo).toContainText('1,600 ms');
  await demo.getByRole('button', { name: /13:58/ }).click();
  await expect(demo).toContainText('v2.4.0');
  await expect(demo).not.toContainText('1,600 ms');
  await demo.getByRole('button', { name: /14:03/ }).click();
  await expect(demo).toContainText('v2.4.1');
  await demo.getByRole('button', { name: /14:08/ }).click();
  const traces = page.locator('#traces');
  await expect(traces).toContainText('89%');
  await traces.getByRole('button', { name: 'Before release' }).click();
  await expect(traces).toContainText('7%');
  await demo.getByRole('link', { name: /Inspect the release/ }).click();
  await expect(page).toHaveURL(/\/source-releases\/$/);
});

test('compare Git history and validate a review-only proposal in isolation', async ({
  page,
}) => {
  await page.goto(routes[1]);
  const history = page.locator('#history');
  await expect(history).toContainText('Synthetic data');
  await history.getByRole('button', { name: /Receipt copy/ }).click();
  await expect(history).toContainText('receipt.ts');
  await history.getByRole('button', { name: /Pool limit/ }).click();
  await expect(history).toContainText('src/db.ts');
  const demo = page.locator('#repair');
  await demo.getByRole('button', { name: 'Simulate validation' }).click();
  await expect(demo).toContainText('Checks passed');
  await demo.getByRole('button', { name: '9 replicas' }).click();
  await expect(demo).not.toContainText('Checks passed');
  await demo.getByRole('button', { name: 'Simulate validation' }).click();
  await expect(demo).toContainText('Over budget');
  await expect(demo).toContainText('No Git writes');
});

test('two approvals leave deployment disabled in the candidate preview', async ({
  page,
}) => {
  await page.goto(routes[1]);
  const demo = page.locator('#candidate');
  await expect(demo).toContainText('Synthetic data');
  await demo.getByRole('button', { name: 'Simulate first approval' }).click();
  await expect(demo).toContainText('1 of 2');
  await demo.getByRole('button', { name: 'Simulate second approval' }).click();
  await expect(demo).toContainText('Dispatch disabled');
  await demo.getByRole('button', { name: 'Reset approvals' }).click();
  await expect(demo).toContainText('0 of 2');
});

test('runbook and MCP evidence independently change the recommendation', async ({
  page,
}) => {
  await page.goto(routes[2]);
  const demo = page.locator('#workbench');
  await expect(demo).toContainText('Synthetic data');
  const recommendation = demo.locator('[aria-live]');
  const runbook = demo.getByRole('button', { name: /Runbook/ });
  const lookup = demo.getByRole('button', { name: /MCP lookup/ });
  await expect(recommendation).toContainText('Check the maintenance schedule');
  await runbook.click();
  await expect(recommendation).toContainText('15 minutes');
  await lookup.click();
  await expect(recommendation).toContainText('10:45');
  await runbook.click();
  await expect(recommendation).toContainText('10:30');
  await expect(recommendation).not.toContainText('10:45');
  await lookup.click();
  await expect(recommendation).toContainText('Check the maintenance schedule');
  const assistants = page.locator('#assistants');
  await assistants.getByRole('button', { name: 'Database reviewer' }).click();
  await expect(assistants).toContainText('42 connections free');
  await assistants.getByRole('button', { name: 'On-call engineer' }).click();
  await expect(assistants).toContainText('HTTP 503');
});

test('reach the engineering pages through the platform map, menu and footer', async ({
  page,
}) => {
  await page.goto('/product/');
  const header = page.getByRole('banner');
  await header
    .getByRole('button', { name: /^(Product|Navigation menu)$/ })
    .click();
  for (const path of routes) {
    const selector = `a[href="${path}"]`;
    await expect(page.locator('#platform').locator(selector)).toHaveCount(1);
    await expect(page.locator('footer').locator(selector)).toHaveCount(1);
    await expect(
      header.locator('.dropdown, .mobile-nav').locator(selector),
    ).toBeVisible();
  }
});

test('an example skill compares a second queue sample with the original', async ({
  page,
}) => {
  await page.goto(routes[2]);
  const demo = page.locator('#tools');
  await expect(demo).toContainText('Synthetic data');
  await demo.getByRole('button', { name: 'Run example skill' }).click();
  await expect(demo).toContainText('180 waiting');
  await expect(demo).toContainText('Keep monitoring');
  await demo.getByRole('button', { name: 'Reset check' }).click();
  await expect(demo).not.toContainText('Keep monitoring');
});
