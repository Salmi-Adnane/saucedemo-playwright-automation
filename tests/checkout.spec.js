const { test, expect } = require('@playwright/test');

test('TC_CHECKOUT_001 - Verify Checkout Information Page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Click Checkout
  await page.locator('[data-test="checkout"]').click();

  // Verify Checkout Information page
  await expect(page).toHaveURL(/checkout-step-one.html/);
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
});
test('TC_CHECKOUT_002 - Verify First Name Validation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product and open cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();

  // Open Checkout
  await page.locator('[data-test="checkout"]').click();

  // Leave First Name empty
  await page.locator('[data-test="lastName"]').fill('Salmi');
  await page.locator('[data-test="postalCode"]').fill('90000');

  // Continue
  await page.locator('[data-test="continue"]').click();

  // Verify validation error
  await expect(page.locator('[data-test="error"]'))
    .toContainText('First Name is required');
});
test('TC_CHECKOUT_003 - Verify Last Name Validation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product and open cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();

  // Open Checkout
  await page.locator('[data-test="checkout"]').click();

  // Leave Last Name empty
  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="postalCode"]').fill('90000');

  // Continue
  await page.locator('[data-test="continue"]').click();

  // Verify validation error
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Last Name is required');
});
test('TC_CHECKOUT_004 - Verify Postal Code Validation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product and open cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();

  // Open Checkout
  await page.locator('[data-test="checkout"]').click();

  // Leave Postal Code empty
  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="lastName"]').fill('Salmi');

  // Continue
  await page.locator('[data-test="continue"]').click();

  // Verify validation error
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Postal Code is required');
});

// TC_CHECKOUT_005 - Verify Checkout Overview Page
test('TC_CHECKOUT_005 - Verify Checkout Overview Page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="lastName"]').fill('Salmi');
  await page.locator('[data-test="postalCode"]').fill('90000');
  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/checkout-step-two.html/);
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');
});

// TC_CHECKOUT_006 - Verify Product Details in Overview
test('TC_CHECKOUT_006 - Verify Product Details in Overview', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="lastName"]').fill('Salmi');
  await page.locator('[data-test="postalCode"]').fill('90000');
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('.cart_item .inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.cart_item .cart_quantity')).toHaveText('1');
  await expect(page.locator('.cart_item .inventory_item_price')).toHaveText('$29.99');
});

// TC_CHECKOUT_007 - Verify Item Total Calculation
test('TC_CHECKOUT_007 - Verify Item Total Calculation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="lastName"]').fill('Salmi');
  await page.locator('[data-test="postalCode"]').fill('90000');
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('.summary_subtotal_label')).toHaveText('Item total: $29.99');
});

// TC_CHECKOUT_008 - Verify Cancel Checkout Navigation
test('TC_CHECKOUT_008 - Verify Cancel Checkout Navigation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="lastName"]').fill('Salmi');
  await page.locator('[data-test="postalCode"]').fill('90000');
  await page.locator('[data-test="continue"]').click();

  await page.locator('[data-test="cancel"]').click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});

// TC_CHECKOUT_009 - Verify Finish Button Visibility
test('TC_CHECKOUT_009 - Verify Finish Button Visibility', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="lastName"]').fill('Salmi');
  await page.locator('[data-test="postalCode"]').fill('90000');
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="finish"]')).toBeVisible();
});

// TC_CHECKOUT_010 - Verify Order Completion
test('TC_CHECKOUT_010 - Verify Order Completion', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Adnane');
  await page.locator('[data-test="lastName"]').fill('Salmi');
  await page.locator('[data-test="postalCode"]').fill('90000');
  await page.locator('[data-test="continue"]').click();

  await page.locator('[data-test="finish"]').click();

  await expect(page).toHaveURL(/checkout-complete.html/);
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});
