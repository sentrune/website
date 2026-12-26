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
  await expect(page).toHaveURL(/\/product\/$/);
  const demo = page.locator('#console');
  await expect(demo.getByText('Synthetic data', { exact: true })).toBeVisible();
  const menu = demo.getByRole('button', { name: 'Console menu' });
  if (await menu.isVisible()) await menu.click();
  await demo
    .getByRole('button', { name: 'Infrastructure', exact: true })
    .click();
  await expect(demo.getByText('web-01', { exact: true }).first()).toBeVisible();
});

test('early access stays closed on a static host without the Worker', async ({ page }) => {
  await page
    .locator('main')
    .getByRole('button', { name: 'Request early access' })
    .first()
    .click();
  const form = page.getByRole('dialog', { name: /request/i });
  await expect(form.getByRole('status')).toContainText('currently unavailable');
  await expect(form.locator('input, textarea')).toHaveCount(0);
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

test('sample recommendations follow the named scenario and reject unknown topics', async ({ page }) => {
  const demo = page.locator('#console');
  const input = demo.getByRole('textbox');
  const ask = async (text: string) => {
    await input.fill(text);
    await input.press('Enter');
  };
  for (const [question, answer] of [
    ['How do I fix disk usage?', 'rotation timer'],
    ['What do you recommend for PostgreSQL connection issues?', 'pool limit'],
    ['How do I fix the application worker backlog?', 'queue drains'],
    ['What should I do next?', 'queue drains'],
    ['Fix checkout API latency', 'pool limit'],
    ['Next steps for disk usage?', 'rotation timer'],
  ]) {
    await ask(question);
    await expect(demo.locator('.flyout')).toContainText(answer);
    await demo.getByLabel('Close panel').click();
  }
  for (const question of [
    'Fix my printer',
    'What next?',
    'Recommend a hosting plan',
  ]) {
    await ask(question);
    await expect(demo.locator('.flyout')).toContainText('sample answers');
    await demo.getByLabel('Close panel').click();
  }
  await ask('What is using disk space?');
  await expect(demo).toContainText('/var/log/nginx');
  await ask('How do I fix it?');
  await expect(demo.locator('.flyout')).toContainText('rotation timer');
});

test('homepage connects the demos to product tours and qualifies approvals', async ({ page }) => {
  const main = page.locator('main');
  for (const route of [
    'product', 'ai-engineer', 'infrastructure', 'applications', 'integrations',
    'proactive-operations', 'source-releases', 'extensibility', 'security', 'solutions',
  ]) {
    await expect(main.locator(`a[href="/${route}/"]`)).toBeVisible();
  }
  await expect(main.locator('#notifications')).toContainText('configured applications');
  await expect(main.locator('#authority')).toContainText('Consequential changes require human approval');
  await main.locator('a[href="/security/"]').click();
  await expect(page.locator('main')).toContainText('low-risk operations');
});

test('the proposed fix fits the Console and opens the matching release patch', async ({ page }) => {
  const demo = page.locator('#console');
  const trigger = demo.getByRole('button', { name: 'Review proposed fix' });
  await trigger.click();
  const review = demo.getByRole('dialog', { name: 'Proposed fix' });
  await expect(review).toContainText('No changes made');
  await expect(review.getByLabel('Close panel')).toBeFocused();
  const fits = await review.evaluate((panel) => {
    const heading = panel.querySelector('h3')!.getBoundingClientRect();
    const copy = panel.querySelector('p')!.getBoundingClientRect();
    return panel.scrollWidth <= panel.clientWidth && copy.top >= heading.bottom &&
      copy.width > panel.clientWidth * 0.75;
  });
  expect(fits).toBe(true);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await review.getByRole('button', { name: 'Inspect release' }).click();
  await expect(demo.getByRole('button', { name: 'Proposed patch' })).toHaveAttribute('aria-pressed', 'true');
  await expect(demo).toContainText('No Git writes');
});

test('notification previews switch between messaging apps and a webhook', async ({ page }) => {
  const section = page.locator('#notifications');
  const destination = section.getByRole('group', { name: 'Notification destination' });
  for (const label of ['Slack', 'Telegram', 'Feishu / Lark', 'DingTalk', 'WeCom', 'Webhook']) {
    const choice = destination.getByRole('button', { name: label });
    await choice.click();
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
    const preview = section.locator('.notice-wrap');
    await expect(preview).toContainText(label);
    await expect(preview).toContainText('620 jobs');
    await expect(preview.locator('.phone-status')).toHaveCount(label === 'Webhook' ? 0 : 1);
    if (label === 'Webhook') await expect(preview).toContainText('POST /alerts');
  }
  await destination.getByRole('button', { name: 'Slack' }).click();
  await section.getByRole('button', { name: 'View evidence' }).click();
  await expect(section.getByText('09:13')).toBeVisible();
  await section.getByRole('button', { name: 'Hide evidence' }).click();
  await expect(section.getByText('09:13')).toBeHidden();
});
