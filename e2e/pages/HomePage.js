class HomePage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator("main h1");
    this.shopNowLink = page.locator('(//a[contains(., "Shop Now")])[1]');
    this.loginButton = page.locator('nav a[href="/login"]');
    this.profileMenu = page.locator('button[aria-label="User Profile Menu"]');
    this.logoutButton = page.locator('//button[contains(., "Logout")]');
  }

  async goto() {
    await this.page.goto("/");
  }

  async openShop() {
    await this.shopNowLink.click();
    await this.page.waitForURL("/shop");
  }

  async logout() {
    await this.profileMenu.click();
    await this.logoutButton.click();
    await this.page.waitForURL("/login");
  }
}

module.exports = HomePage;
