const { test, expect } = require("../fixtures");

const PRODUCTS_API = "**/api/products?*";

test.describe("Mocked products API", { tag: "@regression" }, () => {
  test("TC-08 shop shows a mocked product", async ({ page, shopPage }) => {
    const product = { _id: "1", name: "Mock Comic", category: "comics", price: 5, image: "" };
    await page.route(PRODUCTS_API, (route) =>
      route.fulfill({ json: { success: true, totalPages: 1, currPageProducts: [product] } }),
    );

    await shopPage.goto();
    await expect(shopPage.productNames).toHaveText(["Mock Comic"]);
  });

  test("TC-09 shop shows a message when the API fails", async ({ page, shopPage }) => {
    await page.route(PRODUCTS_API, (route) => route.fulfill({ status: 500 }));

    await shopPage.goto();
    await expect(shopPage.emptyMessage).toBeVisible();
  });
});
