class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator("main h1");
    this.addToCartButton = page.locator('//button[text()="Add to Cart"]');
  }

  variant(name) {
    return this.page.locator(`//button[contains(., "${name}")]`);
  }

  async addToCart(variantName) {
    await this.variant(variantName).click();
    const response = this.page.waitForResponse("**/api/cart/items");
    await this.addToCartButton.click();
    await response;
  }
}

module.exports = ProductPage;
