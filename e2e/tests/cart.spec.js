const { test, expect } = require("../fixtures");

// Reuses the saved user session, so no login is needed
test.use({ storageState: ".auth/user.json" });

test.describe("Cart", { tag: "@regression" }, () => {
  test("TC-10 user can add a product to the cart", async ({ shopPage, productPage, cartPage }) => {
    await shopPage.goto();
    await shopPage.openProduct("Naruto Comic");
    await expect(productPage.title).toHaveText("Naruto Comic");
    await expect(productPage.variant("V2")).toBeDisabled();
    await productPage.addToCart("V1");

    await cartPage.goto();
    await expect(cartPage.itemNames).toHaveText(["Naruto Comic"]);
    // 15 for the comic + 5 shipping
    await expect(cartPage.total).toHaveText("20 $");

    await cartPage.increaseButton.click();
    await expect(cartPage.total).toHaveText("35 $");

    await expect(cartPage.placeOrderButton).toBeHidden();
    await cartPage.cashOnDelivery.click();
    await expect(cartPage.placeOrderButton).toBeEnabled();
  });
});
