import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Remove "platform" suffix (-win32.png or -linux.png) from screenshot files in visual tests */
  /* so they run smoothly on GitHub Actions CI (linux). Example: saucedemo-visual.spec.ts */
  snapshotPathTemplate: '{testDir}/{testFilePath}-snapshots/{arg}-{projectName}{ext}',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    // video: 'retain-on-failure',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    // API Testing project
    // Headless REST API & Zod schema contract tests (no browser context needed)
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        extraHTTPHeaders: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      },
    },

    {
      name: 'api-seeded chromium',
      testDir: './tests/api-seeded',
      use: { ...devices['Desktop Chrome'] },
    },

    // Setup project (only runs saucedemo.auth.setup.ts)
    {
      name: 'saucedemo setup',
      testMatch: /saucedemo\.auth\.setup\.ts/,
    },
    // Authenticated project, Chrome: 
    // Targets ONLY tests/authenticated, runs setup first
    {
      name: 'authenticated chromium',
      testDir: './tests/authenticated',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['saucedemo setup'],
    },
    // Public project, Chrome: 
    // Targets ONLY tests/public, no setup dependency, starts logged out
    {
      name: 'public chromium',
      testMatch: [
        '**/saucedemo/**/*.spec.ts',
        '**/expand-testing-notes/**/*.spec.ts',
        '**/shopify/**/*.spec.ts',
      ],
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    // Public project, Firefox
    // Targets ONLY tests/public, no setup dependency, starts logged out
    {
      name: 'public firefox',
      testMatch: [
        '**/saucedemo/**/*.spec.ts',
        '**/expand-testing-notes/**/*.spec.ts',
        '**/shopify/**/*.spec.ts',
      ],
      use: {
        ...devices['Desktop Firefox'] },
    },
    // Public project, Safari
    // Targets ONLY tests/public, no setup dependency, starts logged out
    {
      name: 'public webkit',
      testMatch: [
        '**/saucedemo/**/*.spec.ts',
        '**/expand-testing-notes/**/*.spec.ts',
        '**/shopify/**/*.spec.ts',
      ],
      use: { 
        ...devices['Desktop Safari'] 
      },
    },

    // ******************************
    // Test against mobile viewports 
    // ******************************
    // Authenticated project, Mobile Safari: 
    // Targets ONLY tests/authenticated, runs setup first
    {
      name: 'Authenticated Mobile Safari',
      testDir: './tests/authenticated',
      use: {
        ...devices['iPhone 15'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['saucedemo setup'],
    },
    // Public project, Mobile Chrome
    // Targets ONLY tests/public, no setup dependency, starts logged out
    {
      name: 'Public Mobile Chrome',
      testMatch: [
        '**/saucedemo/**/*.spec.ts',
        '**/expand-testing-notes/**/*.spec.ts',
      ],
      use: { ...devices['Pixel 7'] },
    },
    // Public project, Mobile Safari
    // Targets ONLY tests/public, no setup dependency, starts logged out
    {
      name: 'Public Mobile Safari',
      testMatch: [
        '**/saucedemo/**/*.spec.ts',
        '**/expand-testing-notes/**/*.spec.ts',
      ],
      use: { ...devices['iPhone 15'] },
    },


    // {
    //   name: 'chromium',
    //  testIgnore: /.*\/api\/.*/, // Skip API tests in browser projects
    //   use: { ...devices['Desktop Chrome'] },
    // },

    // {
    //   name: 'firefox',
    //  testIgnore: /.*\/api\/.*/, // Skip API tests in browser projects
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //  testIgnore: /.*\/api\/.*/, // Skip API tests in browser projects
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
