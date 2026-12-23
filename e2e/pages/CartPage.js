class CartPage {
  constructor(page) {
    this.page = page;
    this.itemNames = page.locator("h3");
    this.increaseButton = page.locator('//button[text()="+"]');
    this.total = page.locator('//span[text()="Total"]/following-sibling::span');
    this.cashOnDelivery = page.locator('//button[text()="Cash on Delivery"]');
    this.placeOrderButton = page.locator('//button[text()="Place Order"]');
  }

  async goto() {
    await this.page.goto("/cart");
  }
}

module.exports = CartPage;
