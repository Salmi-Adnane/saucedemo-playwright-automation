
const { test, expect } = require('@playwright/test');

test('TC_CART_001 - Verify Shopping Cart Page', async ({ page }) => {
  // Open SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add a product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open shopping cart
  await page.locator('.shopping_cart_link').click();

  // Verify shopping cart page
  await expect(page).toHaveURL(/cart.html/);
  await expect(page.locator('.title')).toHaveText('Your Cart');
});

test('TC_CART_002 - Verify Product in Shopping Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Verify product name
  await expect(page.locator('.cart_item .inventory_item_name'))
  .toHaveText('Sauce Labs Backpack');

  // Verify product quantity
  await expect(page.locator('.cart_quantity'))
    .toHaveText('1');
});
test('TC_CART_003 - Verify Product Quantity in Shopping Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Verify product quantity
  await expect(page.locator('.cart_quantity')).toHaveText('1');
});
test('TC_CART_004 - Verify Product Price in Shopping Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Verify product price
  await expect(page.locator('.cart_item .inventory_item_price'))
    .toHaveText('$29.99');
});
test('TC_CART_005 - Remove Product from Shopping Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Remove product
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  // Verify cart is empty
  await expect(page.locator('.cart_item')).toHaveCount(0);
});
test('TC_CART_006 - Continue Shopping Navigation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Click Continue Shopping
  await page.locator('[data-test="continue-shopping"]').click();

  // Verify navigation to Products page
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});
test('TC_CART_007 - Verify Cart Badge After Adding Product', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Verify cart badge
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
test('TC_CART_008 - Verify Cart Badge After Removing Product', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Remove product from cart
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  // Verify cart badge is no longer visible
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});
test('TC_CART_009 - Add Multiple Products to Shopping Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add two products
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Verify cart contains two products
  await expect(page.locator('.cart_item')).toHaveCount(2);
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});
test('TC_CART_010 - Verify Checkout Button Visibility', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Verify Checkout button is visible
  await expect(page.locator('[data-test="checkout"]')).toBeVisible();
});