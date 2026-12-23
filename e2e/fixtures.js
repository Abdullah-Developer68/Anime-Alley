const { test: base, expect } = require("@playwright/test");
const LoginPage = require("./pages/LoginPage");
const HomePage = require("./pages/HomePage");
const ShopPage = require("./pages/ShopPage");
const ProductPage = require("./pages/ProductPage");
const CartPage = require("./pages/CartPage");
const CouponsPage = require("./pages/CouponsPage");

// Reads the login token saved by auth.setup.js
const getAdminToken = () => {
  const session = require("./.auth/admin.json");
  return session.origins[0].localStorage.find((item) => item.name === "authToken").value;
};

const test = base.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  shopPage: async ({ page }, use) => use(new ShopPage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  couponsPage: async ({ page }, use) => use(new CouponsPage(page)),

  // API client that is already logged in as admin
  adminApi: [
    async ({ playwright }, use) => {
      const api = await playwright.request.newContext({
        baseURL: "http://localhost:3000",
        extraHTTPHeaders: { Authorization: `Bearer ${getAdminToken()}` },
      });
      await use(api);
      await api.dispose();
    },
    { scope: "worker" },
  ],
});

module.exports = { test, expect };
