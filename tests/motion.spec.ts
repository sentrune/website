import { expect, test } from '@playwright/test';

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(`motion preference: ${reducedMotion}`, () => {
    test.use({ reducedMotion });

    test('pilot FAQ supports keyboard navigation and returns focus on dismissal', async ({ page }) => {
      await page.goto('/');
      const opener = page.getByRole('button', { name: 'Guided pilot FAQ' });
      await opener.focus();
      await page.keyboard.press('Enter');

      const dialog = page.getByRole('dialog', { name: 'Guided pilot FAQ' });
      await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
      await expect(dialog).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'dialog-in');
      const first = dialog.getByRole('button', { name: 'Who can participate?' });
      const second = dialog.getByRole('button', { name: 'What can we explore?' });
      const firstAnswer = dialog.locator('#pilot-answer-0');
      const secondAnswer = dialog.locator('#pilot-answer-1');
      await expect(first).toHaveAttribute('aria-expanded', 'true');
      await expect(firstAnswer).toBeVisible();
      await expect(secondAnswer).toBeHidden();

      await page.keyboard.press('Tab');
      await expect(first).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(second).toBeFocused();
      await page.keyboard.press('Space');
      await expect(first).toHaveAttribute('aria-expanded', 'false');
      await expect(firstAnswer).toHaveAttribute('inert', '');
      await expect(firstAnswer).toBeHidden();
      await expect(second).toHaveAttribute('aria-expanded', 'true');
      await expect(secondAnswer).toBeVisible();
      await page.keyboard.press('Enter');
      await expect(second).toHaveAttribute('aria-expanded', 'false');
      await expect(secondAnswer).toBeHidden();

      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(opener).toBeFocused();
    });

    test('demo disclosures share keyboard behavior and respect motion settings', async ({ page }) => {
      for (const [path, id] of [
        ['/', 'console-evidence-0'],
        ['/product/', 'layer-1'],
        ['/ai-engineer/', 'question-evidence-0'],
        ['/applications/', 'workload-evidence'],
        ['/proactive-operations/', 'delivery-evidence'],
      ]) {
        await page.goto(path);
        const trigger = page.locator(`button[aria-controls="${id}"]`);
        const panel = page.locator(`#${id}`);
        await expect(panel).toBeHidden();
        await trigger.press('Enter');
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        await expect(panel).toBeVisible();
        await expect(panel).toHaveCSS('transition-duration',
          reducedMotion === 'reduce' ? '0s' : '0.2s, 0.15s, 0s');
        // The product inspector always has one selected layer.
        if (path === '/product/') await page.locator('[aria-controls="layer-0"]').press('Space');
        else await trigger.press('Space');
        await expect(panel).toHaveAttribute('inert', '');
        await expect(panel).toBeHidden();
      }
    });

    test('switching cards keeps controls in place and focus on the selection', async ({ page }) => {
      await page.goto('/applications/');
      await page.evaluate(() => document.fonts.ready);
      const tabs = page.getByRole('group', { name: 'Choose an application' });
      const positions = () => tabs.getByRole('button').evaluateAll(buttons =>
        buttons.map(button => [button.getBoundingClientRect().left, button.clientWidth]));
      const initial = await positions();
      const python = tabs.getByRole('button', { name: 'Python' });
      await python.press('Enter');
      await expect(python).toHaveAttribute('aria-pressed', 'true');
      await expect(python).toBeFocused();
      expect(await positions()).toEqual(initial);

      await page.goto('/security/');
      const option = page.getByRole('button', { name: 'After expiry' });
      await option.press('Enter');
      await expect(option).toBeFocused();
      const result = page.locator('#approvals [role="status"] > div');
      await expect(result).toContainText('Window closed');
      await expect(result).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'enter');
    });

    test('Docs menus support keyboard dismissal and the same motion preference', async ({ page, isMobile }) => {
      await page.goto('/docs/getting-started/');
      const options = page.locator('.guide-actions summary');
      await options.press('Enter');
      const menu = page.locator('.guide-actions details > div');
      await expect(menu).toBeVisible();
      await expect(menu).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'enter');
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(options).toBeFocused();
      if (isMobile) {
        const summary = page.locator('.guide-outline summary');
        const link = page.locator('.guide-outline a').first();
        await summary.press('Space');
        await expect(link).toBeVisible();
        await expect(summary.locator('.lucide-chevron-down')).toHaveCSS('transition-duration',
          reducedMotion === 'reduce' ? '0s' : '0.18s');
        await summary.press('Enter');
        await expect(link).toBeHidden();
      }
    });

    test('notification evidence expands and collapses with the selected motion preference', async ({ page }) => {
      await page.goto('/');
      const preview = page.locator('#notifications');
      const evidence = preview.locator('#notice-evidence');
      await expect(evidence).toBeHidden();
      await preview.getByRole('button', { name: 'View evidence' }).click();
      await expect(evidence).toBeVisible();
      await expect(evidence).toHaveCSS('transition-duration', reducedMotion === 'reduce' ? '0s' : '0.2s, 0.15s, 0s');
      await expect(evidence.getByText('Redis health check passed')).toBeVisible();

      const collapse = preview.getByRole('button', { name: 'Hide evidence' });
      await collapse.click();
      await expect(evidence).toHaveAttribute('inert', '');
      await expect(evidence).toBeHidden();
    });
  });
}
