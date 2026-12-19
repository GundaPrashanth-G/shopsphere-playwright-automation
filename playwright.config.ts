import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Location of all our test files.
  testDir: './tests',

  // Execute independent tests in parallel.
  fullyParallel: true,

  // Prevent accidental test.only usage in CI.
  forbidOnly: !!process.env.CI,

  // Retry failed tests twice in CI.
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers.
  workers: process.env.CI ? 1 : 2,

  // Maximum execution time for one test.
  timeout: 60000,

  // Maximum waiting time for assertions.
  expect: {
    timeout: 10000,
  },

  // Generate both standard HTML and JSON reports.
reporter: [
  [
    'html',
    {
      outputFolder: 'playwright-report',
      open: 'never',
    },
  ],

  [
    'json',
    {
      outputFile: 'test-results/results.json',
    },
  ],
],

  // Common settings for all browsers.
  use: {

    // Application Under Test URL.
    baseURL: 'https://www.automationexercise.com',

    // Capture screenshots when tests fail.
    screenshot: 'only-on-failure',

    // Save execution traces when tests fail.
    trace: 'retain-on-failure',

  },

  // Browser configurations.
  projects: [

    {
      // Execute tests in Chromium.
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      // Execute tests in Firefox.
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

  ],

  // WebKit is excluded because of the compatibility
  // issues we previously encountered on your laptop.

  // webServer is not required because our application
  // is hosted externally, not running on localhost.

});