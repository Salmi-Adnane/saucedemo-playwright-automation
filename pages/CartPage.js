
class CartPage {
  constructor(page) {
    this.page = page;

    // Page Elements
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.productNames = page.locator('.cart_item .inventory_item_name');
    this.productPrices = page.locator('.cart_item .inventory_item_price');
    this.productQuantities = page.locator('.cart_quantity');

    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  // Verify Shopping Cart Page
  async isCartPageDisplayed() {
    return await this.pageTitle.textContent() === 'Your Cart';
  }

  // Get Cart Items Count
  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  // Get Product Name
  async getProductName(index = 0) {
    return await this.productNames.nth(index).textContent();
  }

  // Get Product Price
  async getProductPrice(index = 0) {
    return await this.productPrices.nth(index).textContent();
  }

  // Get Product Quantity
  async getProductQuantity(index = 0) {
    return await this.productQuantities.nth(index).textContent();
  }

  // Continue Shopping
  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  // Proceed to Checkout
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;
