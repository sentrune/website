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
  const inspect = review.getByRole('button', { name: 'Inspect release' });
  await page.keyboard.press('Shift+Tab');
  await expect(inspect).toBeFocused();
  await page.keyboard.press('Tab');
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

test('Console panels stay in view and return focus when dismissed', async ({ page, isMobile }) => {
  const demo = page.locator('#console');
  const panel = demo.locator('.flyout');
  const controls = ['Conversation history', 'Example questions', 'Try another question'];
  if (isMobile) controls.unshift('Console menu', 'Toggle context');
  for (const name of controls) {
    const opener = demo.getByRole('button', { name, exact: true });
    await opener.click();
    await expect(panel.getByLabel('Close panel')).toBeFocused();
    await expect(panel).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
  }
  await demo.getByLabel('Expand Console').click();
  const history = demo.getByLabel('Conversation history');
  await history.click();
  await panel.getByText('New investigation').click();
  await expect(panel.getByLabel('Close panel')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(history).toBeFocused();
  await expect(page.locator('.console-dialog:modal')).toBeVisible();
});

test('small screens keep the Console menu below the header and demo actions easy to tap', async ({ page }) => {
  for (const [width, height] of [[320, 568], [390, 844], [667, 375]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo(0, 0));
    const panel = page.locator('#console .flyout');
    for (const name of ['Console menu', 'Toggle context']) {
      const opener = page.getByRole('button', { name, exact: true });
      await opener.click();
      await expect(panel).toBeInViewport({ ratio: 0.99 });
      const bounds = await panel.boundingBox();
      const header = await page.locator('header').boundingBox();
      expect(bounds!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
      if (height >= 568) {
        expect(await panel.evaluate(el => el.scrollHeight - el.clientHeight), name).toBe(0);
      }
      await panel.getByLabel('Close panel').click();
      await expect(opener).toBeFocused();
    }
    const short = await page.locator(
      '.diagnostic button, .text-link, .correlation a, .validate button, .foot-grid a, .foot-grid button',
    ).evaluateAll(nodes => nodes.filter(n => n.getBoundingClientRect().height < 40).map(n => n.textContent));
    expect(short).toEqual([]);
  }
});

test('notification previews switch between messaging apps and a webhook', async ({ page }) => {
  const section = page.locator('#notifications');
  const destination = section.getByRole('group', { name: 'Notification destination' });
  const preview = section.locator('.notice-wrap');
  const layout = () => preview.evaluate(el => {
    const button = el.querySelector('.notice button')!.getBoundingClientRect();
    return [button.left, button.top + window.scrollY].map(Math.round);
  });
  await page.evaluate(() => document.fonts.ready);
  const initial = await layout();
  for (const label of ['Slack', 'Telegram', 'Feishu / Lark', 'DingTalk', 'WeCom', 'Webhook']) {
    const choice = destination.getByRole('button', { name: label });
    await choice.click();
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
    await expect(preview.locator('.notice-top')).toContainText(label);
    expect(await layout(), label).toEqual(initial);
    await expect(preview).toContainText('620 jobs');
    await expect(preview.locator('.phone-status')).toHaveCount(label === 'Webhook' ? 0 : 1);
    if (label === 'Webhook') {
      await expect(preview).toContainText('POST /alerts');
      await expect(preview).toContainText('Illustrative webhook summary');
    }
  }
  await section.getByRole('button', { name: 'View evidence' }).click();
  await expect(section.getByText('09:13')).toBeVisible();
  const expanded = await layout();
  const slack = destination.getByRole('button', { name: 'Slack' });
  await slack.focus();
  await page.keyboard.press('Enter');
  await expect(slack).toBeFocused();
  await expect(slack).toHaveAttribute('aria-pressed', 'true');
  await expect(preview.locator('.notice-top')).toContainText('Slack');
  expect(await layout()).toEqual(expanded);
  await expect(section.getByText('09:13')).toBeVisible();
  await section.getByRole('button', { name: 'Hide evidence' }).click();
  await expect(section.getByText('09:13')).toBeHidden();
});
