import { expect, test, type Page } from '@playwright/test';
import { pilot } from '../worker';

async function openPilot(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/api/pilot/config', (route) =>
    route.fulfill({ json: { siteKey: 'local-example' } }),
  );
  await page.route('https://challenges.cloudflare.com/**', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: `window.turnstile = {
      render(el, options) {
        el.innerHTML = '<button type="button">Verify sample</button>';
        el.firstChild.onclick = () => options.callback('local-token');
        return 'sample';
      },
      reset() {}, remove() {}
    };`,
    }),
  );
  await page.goto('/');
  const trigger = page
    .locator('main')
    .getByRole('button', { name: 'Request early access' })
    .first();
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', {
    name: /Request early access|Enquiry submitted/,
  });
  await expect(
    dialog.getByRole('link', { name: 'privacy notice' }),
  ).toHaveAttribute('href', '/privacy/');
  await expect(
    dialog.getByRole('button', { name: 'Submit enquiry' }),
  ).toBeDisabled();
  await dialog.getByRole('button', { name: 'Verify sample' }).click();
  await dialog.getByLabel('Full name').fill('Alex Smith');
  await dialog.getByLabel('Work email').fill('alex@example.com');
  await dialog.getByLabel('Company').fill('Example');
  return {
    dialog,
    trigger,
    submit: dialog.getByRole('button', { name: 'Submit enquiry' }),
  };
}

test('keyboard submission waits for the Worker receipt and blocks duplicates', async ({
  page,
}) => {
  let posts = 0;
  let release!: () => void;
  const hold = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/api/pilot', async (route) => {
    posts++;
    const request = new Request('https://sentrune.com/api/pilot', {
      method: route.request().method(),
      body: route.request().postData(),
      headers: {
        Origin: 'https://sentrune.com',
        'CF-Connecting-IP': '192.0.2.1',
        'Content-Type': route.request().headers()['content-type'],
      },
    });
    const response = await pilot(
      request,
      {
        ASSETS: {
          fetch: async () =>
            new Response('<article data-pilot-notice="approved">', {
              headers: { 'Content-Type': 'text/html' },
            }),
        },
        PILOT_LIMIT: { limit: async () => ({ success: true }) },
        SITE_CONTENT: { get: async (key: string) => key === 'pilot' ? 'open' : null },
        PILOT_APPROVED: 'true',
        TURNSTILE_SITE_KEY: 'local-example',
        TURNSTILE_SECRET: 'local-example',
        RESEND_API_KEY: 'local-example',
      },
      async (input) => {
        if (String(input).endsWith('/siteverify'))
          return Response.json({
            success: true,
            action: 'pilot',
            hostname: 'sentrune.com',
          });
        await hold;
        return Response.json({ id: 'local-receipt' });
      },
    );
    await route.fulfill({
      status: response.status,
      json: await response.json(),
    });
  });
  const { dialog, submit, trigger } = await openPilot(page);
  const opened = page.waitForEvent('popup');
  await dialog.getByRole('link', { name: 'Privacy Notice' }).click();
  const privacy = await opened;
  await expect(privacy).toHaveURL('/privacy/');
  await expect(privacy.locator('h1')).toContainText('Privacy Notice');
  await privacy.close();
  await expect(dialog.getByLabel('Work email')).toHaveValue('alex@example.com');
  await expect(dialog.getByRole('checkbox')).not.toBeChecked();
  await submit.click();
  await expect(dialog.getByRole('checkbox')).toBeFocused();
  await page.keyboard.press('Space');
  await dialog.getByLabel('Company').fill('   ');
  await submit.click();
  await expect(dialog.getByRole('alert')).toBeFocused();
  expect(posts).toBe(0);
  await dialog.getByLabel('Company').fill('Example');
  await submit.focus();
  await page.keyboard.press('Enter');
  await expect(
    dialog.getByRole('button', { name: 'Submitting…' }),
  ).toBeDisabled();
  await dialog.locator('form').dispatchEvent('submit');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/accepted for delivery/)).toHaveCount(0);
  release();
  await expect(dialog.getByRole('status')).toContainText(
    'accepted for delivery',
  );
  await expect(dialog.getByRole('status')).toBeFocused();
  expect(posts).toBe(1);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('error feedback is focused and retains details for a verified retry', async ({
  page,
}) => {
  const responses = [
    { status: 403, json: { accepted: false } },
    { status: 503, json: { accepted: false } },
    { status: 502, json: { accepted: false } },
    { status: 202, json: {} },
    { status: 429, json: { accepted: false } },
  ];
  await page.route('**/api/pilot', (route) =>
    route.fulfill(responses.shift()!),
  );
  await page.addInitScript(() =>
    localStorage.setItem('sentrune-theme', 'dark'),
  );
  const { dialog, submit } = await openPilot(page);
  await dialog.getByRole('checkbox').check();
  for (const error of [
    /verify again/,
    /try again later/,
    /confirm submission/,
    /confirm submission/,
    /Too many attempts/,
  ]) {
    await submit.click();
    await expect(dialog.getByRole('alert')).toContainText(error);
    await expect(dialog.getByRole('alert')).toBeFocused();
    await expect(dialog.getByLabel('Work email')).toHaveValue(
      'alex@example.com',
    );
    await expect(submit).toBeDisabled();
    await dialog.getByRole('button', { name: 'Verify sample' }).click();
  }
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
});
