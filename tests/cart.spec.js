
const { test, expect } = require('@playwright/test');
const { feature, story } = require('allure-js-commons');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

test.describe('Shopping Cart Tests - Page Object Model', () => {
  let loginPage;
  let productsPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await feature('Shopping Cart');
    await story('Cart');

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('TC_CART_001 - Verify Shopping Cart Page', async ({ page }) => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    await expect(page).toHaveURL(/cart.html/);
    expect(await cartPage.isCartPageDisplayed()).toBe(true);

    await page.screenshot({
      path: 'Test-Execution/Evidence/Shopping-Cart/shopping-cart-page.png',
      fullPage: true,
    });
  });

  test('TC_CART_002 - Verify Product Name in Cart', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    expect(await cartPage.getProductName()).toBe('Sauce Labs Backpack');
  });

  test('TC_CART_003 - Verify Product Quantity', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    expect(await cartPage.getProductQuantity()).toBe('1');
  });

  test('TC_CART_004 - Verify Product Price', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    expect(await cartPage.getProductPrice()).toBe('$29.99');
  });

  test('TC_CART_005 - Remove Product from Cart', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    await cartPage.removeProduct('sauce-labs-backpack');

    expect(await cartPage.getCartItemsCount()).toBe(0);
  });

  test('TC_CART_006 - Continue Shopping', async ({ page }) => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC_CART_007 - Verify Cart Badge', async () => {
    await productsPage.addProduct('sauce-labs-backpack');

    expect(await productsPage.getCartBadgeCount()).toBe('1');
  });

  test('TC_CART_008 - Remove Product and Verify Cart Badge', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    await cartPage.removeProduct('sauce-labs-backpack');

    expect(await productsPage.getCartBadgeCount()).toBe('0');
  });

  test('TC_CART_009 - Verify Multiple Products in Cart', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.addProduct('sauce-labs-bike-light');
    await productsPage.openCart();

    expect(await cartPage.getCartItemsCount()).toBe(2);
    expect(await productsPage.getCartBadgeCount()).toBe('2');
  });

  test('TC_CART_010 - Verify Checkout Button', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();

    expect(await cartPage.isCheckoutButtonVisible()).toBe(true);
  });
});
