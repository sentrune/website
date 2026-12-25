import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('enroll an example host and investigate a discovered service', async ({
  page,
}) => {
  await page.goto('/infrastructure/');
  const main = page.locator('main');
  await main.getByRole('button', { name: 'Create enrollment' }).click();
  await expect(main).toContainText('Single-use');
  await main.getByRole('button', { name: 'Simulate installation' }).click();
  await expect(main).toContainText('Edge connected');
  await main.getByRole('link', { name: 'Inspect services' }).click();
  await main.getByRole('button', { name: /worker-01/ }).click();
  await main.getByRole('button', { name: 'Run diagnostic' }).click();
  await expect(main).toContainText('Redis timeout');
  await main.getByRole('button', { name: /db-01/ }).click();
  await expect(main).not.toContainText('Redis timeout');
});

test('compare workload evidence and database coverage', async ({ page }) => {
  await page.goto('/applications/');
  const main = page.locator('main');
  await expect(main.locator('h1')).toHaveText('Where did the time go?');
  for (const [name, evidence] of [
    ['PHP', 'PHP-FPM'],
    ['Java', 'JVM'],
    ['Go', 'deadline'],
    ['Python', 'order-worker'],
    ['Node.js', 'checkout-api'],
  ]) {
    await main.getByRole('button', { name, exact: true }).click();
    await expect(page.locator('#workloads')).toContainText(evidence);
  }
  const db = page.locator('#databases');
  await expect(db).toContainText('AccessExclusiveLock');
  await db.getByRole('button', { name: 'MySQL' }).click();
  await expect(db).toContainText('Exporter');
  await db.getByRole('button', { name: 'Redis' }).click();
  await expect(db).toContainText('evictions');
});

test('review background findings and check a restart independently', async ({
  page,
}) => {
  await page.goto('/proactive-operations/');
  const main = page.locator('main');
  await main.getByRole('button', { name: /Error burst/ }).click();
  await expect(main.locator('.shift-source')).toContainText('Review only');
  await main.getByRole('button', { name: /Service check/ }).click();
  await main.getByRole('link', { name: 'Review proposal' }).click();
  for (const name of ['Simulate approval', 'Simulate restart'])
    await main.getByRole('button', { name }).click();
  await expect(main).toContainText('Recovery pending');
  await main.getByRole('button', { name: 'Still failing' }).click();
  await main.getByRole('button', { name: 'Verify recovery' }).click();
  await expect(main).toContainText('Recovery not verified');
  await main.getByRole('button', { name: 'Reset demo' }).click();
  await expect(main).toContainText('Awaiting approval');
});
