const { test, expect } = require("../fixtures");

// These tests describe the correct behaviour. test.fail() marks them as known defects.
test.describe("Known defects", { tag: "@defect" }, () => {
  test("DEF-01 product link opens in a new browser", async ({ page, adminApi, productPage }) => {
    test.fail();
    const response = await adminApi.get(
      `/api/products?productConstraints=${JSON.stringify({ category: "comics", page: 1 })}`,
    );
    const [product] = (await response.json()).currPageProducts;

    await page.goto(`/shop/:${product._id}`);
    await expect(productPage.title).toHaveText(product.name);
  });

  test("DEF-02 deleting a coupon with a bad ID returns 400", async ({ adminApi }) => {
    test.fail();
    const response = await adminApi.delete("/api/coupons/wrong-id");
    expect(response.status()).toBe(400);
  });
});
