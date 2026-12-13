import { defineConfig, devices } from "@playwright/test";

/**
 * E2E runs against the production setup: the static export (`out/`, build it
 * first with `npm run build`) served by the Cloudflare Worker via `wrangler dev`,
 * with an isolated local D1 database.
 */
const PORT = 8787;
const STATE = ".wrangler/e2e";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? "github" : "list",
  timeout: 30_000,

  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /pages\.spec\.ts/ },
  ],

  webServer: {
    command:
      `rm -rf ${STATE} && npx wrangler d1 migrations apply nanachimi-bookings --local --persist-to ${STATE} ` +
      `&& npx wrangler dev --port ${PORT} --persist-to ${STATE} --var RATE_LIMIT_PER_HOUR:1000 --var CANCEL_SECRET:e2e-secret`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
