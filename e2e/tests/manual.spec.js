const { test, expect } = require("../fixtures");

// Manually written test to compare with the AI-generated script
test("TC-17 search and open a product", { tag: "@regression" }, async ({ page, shopPage, productPage }) => {
  await shopPage.goto();
  await shopPage.search("Pokemon");
  await expect(shopPage.productNames).toHaveText(["Pokemon Comic"]);

  await shopPage.openProduct("Pokemon Comic");
  await expect(productPage.title).toHaveText("Pokemon Comic");
  await expect(page.locator('//p[text()="Unit Price"]/following-sibling::p')).toHaveText("$10");
});
