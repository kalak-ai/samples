import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  use: {
    baseURL: "http://localhost:4101",
    // Set PLAYWRIGHT_CHROMIUM_PATH to use a Chromium that is already installed.
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined },
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:4101",
    reuseExistingServer: true,
  },
});
