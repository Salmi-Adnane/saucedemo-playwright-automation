
// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['html'],
    ['allure-playwright'],
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [

    // Standard User
    {
      name: 'chromium',
  testIgnore: '**/api-tests/**',
  use: {
    ...devices['Desktop Chrome'],
    username: 'standard_user',
      },
    },

    // Locked Out User
    {
      name: 'locked-out-user',
      testIgnore: '**/api-tests/**',
      use: {
        ...devices['Desktop Chrome'],
        username: 'locked_out_user',
      },
    },

    // Problem User
    {
      name: 'problem-user',
      testIgnore: '**/api-tests/**',
      use: {
        ...devices['Desktop Chrome'],
        username: 'problem_user',
      },
    },

    // Performance Glitch User
    {
      name: 'performance-user',
      testIgnore: '**/api-tests/**',
      use: {
        ...devices['Desktop Chrome'],
        username: 'performance_glitch_user',
      },
    },

    // Firefox
    {
      name: 'firefox',
      testIgnore: '**/api-tests/**',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    // WebKit
    {
      name: 'webkit',
      testIgnore: '**/api-tests/**',
      use: {
        ...devices['Desktop Safari'],
      },
    },

    // API Testing
    {
      name: 'api',
      testMatch: '**/*.api.spec.js',
    },

  ],
});
