import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'gancho.spec.mjs',
  workers: 1,
  timeout: 120_000,
  expect: { timeout: 20_000 },
  use: {
    baseURL: 'http://127.0.0.1:8010',
    ignoreHTTPSErrors: true,
    channel: 'chrome',
  },
});
