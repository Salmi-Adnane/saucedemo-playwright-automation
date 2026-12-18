
class LoginPage {
  constructor(page) {
    this.page = page;

    // Page URL
    this.url = 'https://www.saucedemo.com/';

    // Page Elements
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // Navigate to Login Page
  async navigate() {
    await this.page.goto(this.url);
  }

  // Enter Username
  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  // Enter Password
  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  // Click Login Button
  async clickLogin() {
    await this.loginButton.click();
  }

  // Complete Login Process
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // Get Error Message
  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}

module.exports = LoginPage;
