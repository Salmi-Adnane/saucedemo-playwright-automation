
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
  }

  // Verify Products Page
  async isProductsPageDisplayed() {
    return await this.pageTitle.textContent() === 'Products';
  }

  // Get Products Count
  async getProductsCount() {
    return await this.productsList.count();
  }

  // Sort Products
  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  // Add Product to Cart
  async addProduct(product) {
    await this.page.locator(`[data-test="add-to-cart-${product}"]`).click();
  }

  // Remove Product from Cart
  async removeProduct(product) {
    await this.page.locator(`[data-test="remove-${product}"]`).click();
  }

  // Open Shopping Cart
  async openCart() {
    await this.cartLink.click();
  }

  // Get Cart Badge Count
  async getCartBadgeCount() {
    if (await this.cartBadge.isVisible()) {
      return await this.cartBadge.textContent();
    }
    return '0';
  }

  // Open Side Menu
  async openMenu() {
    await this.menuButton.click();
  }
}

module.exports = ProductsPage;
