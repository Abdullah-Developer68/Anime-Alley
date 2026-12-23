const { test, expect } = require("../fixtures");
const searches = require("../data/searches.json");

test.describe("Shop", () => {
  test("TC-04 guest can open the shop from home", { tag: "@smoke" }, async ({ homePage, shopPage }) => {
    await homePage.goto();
    await expect(homePage.heading).toHaveText("Anime Alley");

    await homePage.openShop();
    await expect(shopPage.productNames).toHaveCount(3);
  });

  // Data-driven: one test per row in the JSON file
  for (const { search, product } of searches)
    test(`TC-05 search for ${search}`, { tag: "@smoke" }, async ({ shopPage }) => {
      await shopPage.goto();
      await shopPage.search(search);
      await expect(shopPage.productNames).toHaveText([product]);
    });

  test("TC-06 sort by lowest price", { tag: "@regression" }, async ({ shopPage }) => {
    await shopPage.goto();
    await shopPage.sort("price-low");
    await expect(shopPage.productNames).toHaveText(["Pokemon Comic", "Naruto Comic", "Dragon Ball Comic"]);
  });

  test("TC-07 filters open from the icon on mobile", { tag: "@responsive" }, async ({ shopPage }) => {
    await shopPage.goto();
    await expect(shopPage.searchInput).not.toBeInViewport();

    await shopPage.filterIcon.click();
    await expect(shopPage.searchInput).toBeInViewport();
  });
});
