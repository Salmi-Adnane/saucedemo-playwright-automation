
class ProductsPage {
  constructor(page) {
    this.page = page;

    // Page Elements
    this.pageTitle = page.locator('.title');
    this.productsList = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');

    // Product Details
    this.productDetails = page.locator('div.inventory_details');
    this.productDetailsName = page.locator('.inventory_details_name');
  }

  // Verify Products Page
  async isProductsPageDisplayed() {
    await this.pageTitle.waitFor({ state: 'visible' });
    return (await this.pageTitle.textContent())?.trim() === 'Products';
  }

  // Get Products Count
  async getProductsCount() {
    await this.productsList.first().waitFor({ state: 'visible' });
    return await this.productsList.count();
  }

  // Sort Products
  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  // Get Product Names
  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  // Get Product Prices
  async getProductPrices() {
    return await this.productPrices.allTextContents();
  }

  // Add Product to Cart
  async addProduct(product) {
    await this.page.locator(`[data-test="add-to-cart-${product}"]`).click();

    await this.page
      .locator(`[data-test="remove-${product}"]`)
      .waitFor({ state: 'visible' });
  }

  // Remove Product from Products Page
  async removeProduct(product) {
    await this.page.locator(`[data-test="remove-${product}"]`).click();
  }

  // Verify Remove Button
  async isProductRemoveButtonVisible(product) {
    return await this.page
      .locator(`[data-test="remove-${product}"]`)
      .isVisible();
  }

  // Verify Add Button
  async isProductAddButtonVisible(product) {
    return await this.page
      .locator(`[data-test="add-to-cart-${product}"]`)
      .isVisible();
  }

  // Open Product Details
  async openProductDetails(productId) {
    await this.page.locator(`[data-test="${productId}"]`).click();
    await this.productDetails.waitFor({ state: 'visible' });
  }

  // Open Shopping Cart
  async openCart() {
    await this.cartLink.waitFor({ state: 'visible' });
    await this.cartLink.click();

    await this.page.waitForURL('**/cart.html');

    await this.page
      .locator('.title')
      .filter({ hasText: 'Your Cart' })
      .waitFor({ state: 'visible', timeout: 15000 });
  }

  // Get Cart Badge Count
  async getCartBadgeCount() {
    if (await this.cartBadge.isVisible()) {
      return await this.cartBadge.textContent();
    }
    return '0';
  }

  // Open Menu
  async openMenu() {
    await this.menuButton.click();
  }
}

module.exports = ProductsPage;
