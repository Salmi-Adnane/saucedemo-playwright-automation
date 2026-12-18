
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const NavigationPage = require('../pages/NavigationPage');

test('TC_POM_001 - Verify Page Object Model Classes', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const navigationPage = new NavigationPage(page);

  expect(loginPage).toBeDefined();
  expect(productsPage).toBeDefined();
  expect(cartPage).toBeDefined();
  expect(checkoutPage).toBeDefined();
  expect(navigationPage).toBeDefined();
});

test('TC_POM_002 - Verify Login Page Navigation', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.loginButton).toBeVisible();
});

test('TC_POM_003 - Verify Login Using Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory.html/);
});
