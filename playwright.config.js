import { defineConfig } from '@playwright/test';

// PLAYWRIGHT_CHROMIUM lets a machine that already has a Chromium use it instead of `npx playwright install chromium`.
const executablePath = process.env.PLAYWRIGHT_CHROMIUM || undefined;

export default defineConfig({
  testDir: 'tests/e2e',
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000',
    launchOptions: { executablePath },
  },
  webServer: [
    {
      // The outside sign-in provider, the content system and the staging API.
      command: 'npm run stand-ins',
      url: 'http://localhost:3020/content-types',
      reuseExistingServer: !process.env.CI,
      timeout: 30_000,
    },
    {
      command: 'npm run build && npm start',
      url: 'http://localhost:3000',
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
  ],
});
