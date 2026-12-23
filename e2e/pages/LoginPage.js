class LoginPage {
  constructor(page) {
    this.page = page;
    // CSS selectors
    this.email = page.locator("#login-email");
    this.password = page.locator("#login-password");
    this.submitButton = page.locator('button[type="submit"]');
    this.error = page.locator('form p[role="alert"]');
  }

  async goto() {
    await this.page.goto("/login");
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }

  // role is "Admin" or "User"
  async loginAsDemo(role) {
    // XPath selector
    await this.page.locator(`//button[contains(., "Demo ${role}")]`).click();
    await this.page.waitForURL("/");
  }
}

module.exports = LoginPage;
