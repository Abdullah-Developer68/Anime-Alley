const { test } = require("../fixtures");

// Starting point used by the Playwright AI agents
test("seed", async ({ page }) => {
  await page.goto("/shop");
});
