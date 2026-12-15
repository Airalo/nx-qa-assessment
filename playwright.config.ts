import { defineConfig, devices } from "@playwright/test";

import { envConfig } from "./src/env.config";

export default defineConfig({
  reporter: [["list"], ["html", { open: "never" }]],
  testDir: "./tests",
  use: {
    headless: envConfig.HEADLESS,
    trace: "on",
    ...devices["Desktop Chrome"],
  },
  workers: 1,
});
