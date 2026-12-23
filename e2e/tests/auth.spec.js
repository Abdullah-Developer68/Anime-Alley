const { test, expect } = require("../fixtures");
const invalidLogins = require("../data/invalidLogins.json");

test.describe("Authentication", { tag: "@regression" }, () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  // Data-driven: one test per row in the JSON file
  for (const { title, email, password, error } of invalidLogins)
    test(`TC-01 login fails with ${title}`, async ({ loginPage }) => {
      await loginPage.login(email, password);
      await expect(loginPage.error).toHaveText(error);
    });

  test("TC-02 user can log in and log out", async ({ loginPage, homePage }) => {
    await loginPage.loginAsDemo("User");
    await expect(homePage.loginButton).toBeHidden();

    await homePage.logout();
    await expect(homePage.loginButton).toBeVisible();
  });

  test("TC-03 guest is sent from cart to login", async ({ page, cartPage }) => {
    await cartPage.goto();
    await expect(page).toHaveURL("/login");
  });
});
