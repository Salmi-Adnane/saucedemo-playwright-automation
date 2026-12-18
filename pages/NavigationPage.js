
class NavigationPage {
  constructor(page) {
    this.page = page;

    // Navigation Elements
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');

    this.allItemsLink = page.locator('[data-test="inventory-sidebar-link"]');
    this.aboutLink = page.locator('[data-test="about-sidebar-link"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppStateLink = page.locator('[data-test="reset-sidebar-link"]');

    this.cartBadge = page.locator('.shopping_cart_badge');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.productsPageTitle = page.locator('.title');
  }

  // Open Side Menu
  async openMenu() {
    await this.menuButton.click();
  }

  // Close Side Menu
  async closeMenu() {
    await this.closeMenuButton.click();
  }

  // Navigate to All Items
  async goToAllItems() {
    await this.allItemsLink.click();
  }

  // Navigate to About
  async goToAbout() {
    await this.aboutLink.click();
  }

  // Logout
  async logout() {
    await this.logoutLink.click();
  }

  // Reset Application State
  async resetAppState() {
    await this.resetAppStateLink.click();
  }

  // Check Cart Badge
  async isCartBadgeVisible() {
    return await this.cartBadge.isVisible();
  }

  // Verify Login Button
  async isLoginButtonVisible() {
    return await this.loginButton.isVisible();
  }
}

module.exports = NavigationPage;
