// spec: specs/shop-plan.md
// seed: tests/seed.spec.js

const { test, expect } = require("../../fixtures");

test.describe("Shop", () => {
  test("Search and open a product", async ({ page, shopPage, productPage }) => {
    const searchButton = page.locator('button:has(img[alt="search"])');

    await shopPage.goto();

    // 1. Type "Pokemon" in the "Search products..." box.
    await shopPage.searchInput.fill("Pokemon");
    await expect(searchButton).toBeEnabled();

    // 2. Click the search button.
    await searchButton.click();
    await expect(shopPage.productNames).toHaveText(["Pokemon Comic"]);

    // 3. Click the "Pokemon Comic" product.
    await shopPage.openProduct("Pokemon Comic");
    await expect(productPage.title).toHaveText("Pokemon Comic");
    await expect(page.getByText("$10")).toBeVisible();
  });
});
