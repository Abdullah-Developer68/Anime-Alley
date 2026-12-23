const { test, expect } = require("../fixtures");

test("TC-16 login page looks the same", { tag: "@visual" }, async ({ page, loginPage }) => {
  await loginPage.goto();
  await expect(loginPage.email).toBeVisible();
  await expect(page).toHaveScreenshot("login.png");
});
