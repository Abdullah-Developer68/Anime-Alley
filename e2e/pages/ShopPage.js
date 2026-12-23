class ShopPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('input[placeholder="Search products..."]');
    this.sortBy = page.locator('select[name="sortBy"]');
    this.applyButton = page.locator('//button[contains(., "Apply Filters")]');
    this.filterIcon = page.locator('img[alt="filter"]:visible');
    this.productNames = page.locator('a[href^="/shop/"] h3');
    this.emptyMessage = page.locator('//p[text()="No products found"]');
  }

  async goto() {
    await this.page.goto("/shop");
  }

  // Waits for the server reply, so the test never reads old products
  async applyFilters() {
    const response = this.page.waitForResponse("**/api/products?*");
    await this.applyButton.click();
    await response;
  }

  async search(text) {
    await this.searchInput.fill(text);
    await this.applyFilters();
  }

  async sort(option) {
    await this.sortBy.selectOption(option);
    await this.applyFilters();
  }

  async openProduct(name) {
    await this.productNames.filter({ hasText: name }).click();
  }
}

module.exports = ShopPage;
