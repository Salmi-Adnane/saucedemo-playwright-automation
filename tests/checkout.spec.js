
const { test, expect } = require('@playwright/test');
const { feature, story } = require('allure-js-commons');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('Checkout Tests - Page Object Model', () => {
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await feature('Checkout');
    await story('Order Processing');

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test('TC_CHECKOUT_001 - Verify Checkout Information Page', async ({ page }) => {
    await expect(page).toHaveURL(/checkout-step-one.html/);
    await expect(checkoutPage.pageTitle)
      .toHaveText('Checkout: Your Information');
  });

  test('TC_CHECKOUT_002 - Verify First Name Validation', async () => {
    await checkoutPage.fillCustomerInformation('', 'Salmi', '90000');
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');
  });

  test('TC_CHECKOUT_003 - Verify Last Name Validation', async () => {
    await checkoutPage.fillCustomerInformation('Adnane', '', '90000');

    await checkoutPage.continueButton.click();

    await expect(checkoutPage.errorMessage)
      .toContainText('Last Name is required');
  });

  test('TC_CHECKOUT_004 - Verify Postal Code Validation', async () => {
    await checkoutPage.fillCustomerInformation('Adnane', 'Salmi', '');
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.errorMessage)
      .toContainText('Postal Code is required');
  });

  test('TC_CHECKOUT_005 - Verify Checkout Overview Page', async ({ page }) => {
    await checkoutPage.fillCustomerInformation('Adnane', 'Salmi', '90000');
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');

    await page.screenshot({
      path: 'Test-Execution/Evidence/Checkout/checkout-overview.png',
      fullPage: true,
    });
  });

  test('TC_CHECKOUT_006 - Verify Product Details in Overview', async () => {
    await checkoutPage.fillCustomerInformation('Adnane', 'Salmi', '90000');
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.page.locator('.cart_item .inventory_item_name'))
      .toHaveText('Sauce Labs Backpack');

    await expect(checkoutPage.page.locator('.cart_item .cart_quantity'))
      .toHaveText('1');

    await expect(checkoutPage.page.locator('.cart_item .inventory_item_price'))
      .toHaveText('$29.99');
  });

  test('TC_CHECKOUT_007 - Verify Item Total Calculation', async () => {
    await checkoutPage.fillCustomerInformation('Adnane', 'Salmi', '90000');
    await checkoutPage.continueToOverview();

    expect(await checkoutPage.getItemTotal()).toBe('Item total: $29.99');
  });

  test('TC_CHECKOUT_008 - Verify Cancel Checkout Navigation', async ({ page }) => {
    await checkoutPage.fillCustomerInformation('Adnane', 'Salmi', '90000');
    await checkoutPage.continueToOverview();

    await checkoutPage.cancelCheckout();

    await expect(page).toHaveURL(/(inventory|cart)\.html/);
    await expect(page.locator('.title')).toHaveText(
      /^(Products|Your Cart)$/
    );
  });

  test('TC_CHECKOUT_009 - Verify Finish Button Visibility', async () => {
    await checkoutPage.fillCustomerInformation('Adnane', 'Salmi', '90000');
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.finishButton).toBeVisible();
  });

  test('TC_CHECKOUT_010 - Verify Order Completion', async ({ page }) => {
    await checkoutPage.fillCustomerInformation('Adnane', 'Salmi', '90000');
    await checkoutPage.continueToOverview();

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete.html/);
    expect(await checkoutPage.getCompletionMessage())
      .toBe('Thank you for your order!');
  });
});
