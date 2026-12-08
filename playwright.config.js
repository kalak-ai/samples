import { defineConfig } from '@playwright/test';

// PLAYWRIGHT_CHROMIUM lets a machine that already has a Chromium use it instead of `npx playwright install chromium`.
const executablePath = process.env.PLAYWRIGHT_CHROMIUM || undefined;

export default defineConfig({
  testDir: 'tests/e2e',
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4176',
    launchOptions: { executablePath },
  },
  webServer: {
    command: 'npm start',
    url: 'http://localhost:4176',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
