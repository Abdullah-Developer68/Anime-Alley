class CouponsPage {
  constructor(page) {
    this.page = page;
    this.newCouponButton = page.locator('button[title="New coupon"]');
    this.code = page.locator('form input[type="text"]');
    this.discount = page.locator('form input[type="number"]');
    this.expiryDate = page.locator('form input[type="date"]');
    this.createButton = page.locator('//button[text()="Create"]');
    this.confirmInput = page.locator('input[placeholder="CONFIRM"]');
    this.confirmDeleteButton = page.locator('//button[text()="Delete coupon"]');
  }

  async goto() {
    await this.page.goto("/dashboard/coupons");
  }

  row(code) {
    return this.page.locator("tbody tr").filter({ hasText: code });
  }

  async create(code, discount, expiryDate) {
    await this.newCouponButton.click();
    await this.code.fill(code);
    await this.discount.fill(discount);
    await this.expiryDate.fill(expiryDate);
    await this.createButton.click();
  }

  async delete(code) {
    await this.row(code).locator('button[title="Delete"]').click();
    await this.confirmInput.fill("CONFIRM");
    await this.confirmDeleteButton.click();
  }
}

module.exports = CouponsPage;
