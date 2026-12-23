const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  reporter: [["list"], ["html", { open: "never" }]],
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.02 } },
  use: {
    baseURL: "http://localhost:5173",
    // Evidence for the report
    screenshot: "on",
    video: "on",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "setup", testMatch: "auth.setup.js" },
    {
      name: "chromium",
      use: devices["Desktop Chrome"],
      grepInvert: /@responsive/,
      dependencies: ["setup"],
    },
    // Other browsers run only the smoke tests
    { name: "firefox", use: devices["Desktop Firefox"], grep: /@smoke/ },
    { name: "webkit", use: devices["Desktop Safari"], grep: /@smoke/ },
    { name: "mobile", use: devices["Pixel 7"], grep: /@responsive/ },
  ],
  // Never reuses a running server, because that one may use the real database
  webServer: [
    { command: "node server.js", url: "http://localhost:3000", stderr: "ignore", timeout: 120000 },
    { command: "npm run dev --prefix ../client", url: "http://localhost:5173" },
  ],
});
