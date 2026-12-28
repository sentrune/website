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
