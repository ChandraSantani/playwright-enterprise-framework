import { defineConfig, devices } from '@playwright/test';
import { ENV } from './env.config';

export default defineConfig({
  testDir: '../tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['html', { open: 'never', outputFolder: '../playwright-report' }],
    ['list'],
    ['json', { outputFile: '../test-results/results.json' }],
  ],
  use: {
    baseURL: ENV.uiBaseUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 15000,
  },
  projects: [
    {
      name: 'chromium-ui',
      testDir: '../tests/ui',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'firefox-ui',
      testDir: '../tests/ui',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit-ui',
      testDir: '../tests/ui',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'api-tests',
      testDir: '../tests/api',
      use: {
        baseURL: ENV.apiBaseUrl,
      },
    },
    {
      name: 'hybrid-tests',
      testDir: '../tests/hybrid',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
  outputDir: '../test-results',
});
