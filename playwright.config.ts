import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:3185',
    trace: 'retain-on-failure',
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
    },
  },
  webServer: {
    command: 'node --experimental-strip-types scripts/preview.mjs',
    env: { HOST: '127.0.0.1', PORT: '3185' },
    url: 'http://127.0.0.1:3185',
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', testIgnore: 'pilot-worker.spec.ts', use: { ...devices['Pixel 7'] } },
  ],
});
