
const { test, expect } = require('@playwright/test');

test('TC_PRODUCTS_001 - Verify Products Page', async ({ page }) => {
  // Open SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Verify Products page
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('TC_PRODUCTS_002 - Verify Products Count', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Verify that 6 products are displayed
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});

test('TC_PRODUCTS_003 - Sort Products by Name A to Z', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Select Name A to Z sorting
  await page.locator('[data-test="product-sort-container"]').selectOption('az');

  // Get product names
  const productNames = await page.locator('.inventory_item_name').allTextContents();

  // Verify alphabetical order
  const sortedNames = [...productNames].sort((a, b) => a.localeCompare(b));

  expect(productNames).toEqual(sortedNames);
});

test('TC_PRODUCTS_004 - Sort Products by Name Z to A', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Select Name Z to A sorting
  await page.locator('[data-test="product-sort-container"]').selectOption('za');

  // Get product names
  const productNames = await page.locator('.inventory_item_name').allTextContents();

  // Verify reverse alphabetical order
  const sortedNames = [...productNames].sort((a, b) => b.localeCompare(a));

  expect(productNames).toEqual(sortedNames);
});

test('TC_PRODUCTS_005 - Sort Products by Price Low to High', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Select Price Low to High sorting
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // Get product prices
  const priceTexts = await page.locator('.inventory_item_price').allTextContents();
  const prices = priceTexts.map(price => Number(price.replace('$', '')));

  // Verify ascending price order
  const sortedPrices = [...prices].sort((a, b) => a - b);

  expect(prices).toEqual(sortedPrices);
});

test('TC_PRODUCTS_006 - Sort Products by Price High to Low', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Select Price High to Low sorting
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

  // Get product prices
  const priceTexts = await page.locator('.inventory_item_price').allTextContents();
  const prices = priceTexts.map(price => Number(price.replace('$', '')));

  // Verify descending price order
  const sortedPrices = [...prices].sort((a, b) => b - a);

  expect(prices).toEqual(sortedPrices);
});

test('TC_PRODUCTS_007 - Add Product to Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add first product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Verify cart badge
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Verify button changes to Remove
  await expect(
    page.locator('[data-test="remove-sauce-labs-backpack"]')
  ).toBeVisible();
});

test('TC_PRODUCTS_008 - Remove Product from Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Remove product from cart
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  // Verify cart badge is removed
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

  // Verify button changes back to Add to cart
  await expect(
    page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
  ).toBeVisible();
});

test('TC_PRODUCTS_009 - Add Two Products to Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add two products
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  // Verify cart badge shows 2
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

test('TC_PRODUCTS_010 - Open Product Details', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Click on the first product name
  await page.locator('[data-test="item-4-title-link"]').click();

  // Verify product details page
  await expect(page.locator('div.inventory_details')).toBeVisible();
  await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
});
