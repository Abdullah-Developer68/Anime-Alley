const { test, expect } = require("../fixtures");

test.use({ storageState: ".auth/admin.json" });

test.describe("Admin coupons", { tag: "@regression" }, () => {
  test("TC-11 admin can create and delete a coupon", async ({ couponsPage }) => {
    await couponsPage.goto();
    await couponsPage.create("UI10", "10", "2030-01-01");
    await expect(couponsPage.row("UI10")).toContainText("10%");

    await couponsPage.delete("UI10");
    await expect(couponsPage.row("UI10")).toBeHidden();
  });
});
