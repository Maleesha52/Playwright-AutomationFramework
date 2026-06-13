import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config({ path: `.env.${process.env.NODE_ENV || 'qa'}` });
dotenv.config();

export default defineConfig({
  // Directory where tests live
  testDir: './tests',

  // File pattern for test files
  testMatch: '**/*.spec.ts',

  // Global test timeout
  timeout: 30_000,

  // Expect assertion timeout
  expect: { timeout: 10_000 },

  // Number of retries on failure
  retries: process.env.CI ? 2 : 0,

  // Parallel workers
  workers: process.env.CI ? 4 : 2,

  // Fully parallel by default
  fullyParallel: true,

  // Fail the build if you accidentally left test.only in source
  forbidOnly: !!process.env.CI,

  // Reporters
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  use: {
    // Base URL — loaded from .env
    baseURL: process.env.BASE_URL || 'https://example.com',

    // Browser settings
    headless: process.env.HEADLESS !== 'false',
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,

    // Artifacts on failure
    screenshot: 'only-on-failure',
    video:      'retain-on-failure',
    trace:      'on-first-retry',

    // Timeouts
    navigationTimeout: 30_000,
    actionTimeout:     15_000,

    // Locale
    locale:     'en-US',
    timezoneId: 'Asia/Colombo',
  },

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],

  // Artifacts output folder
  outputDir: 'test-results/',
});
