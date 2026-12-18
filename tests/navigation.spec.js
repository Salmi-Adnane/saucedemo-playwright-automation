
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com/';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

async function login(page) {
  await page.goto(BASE_URL);
  await page.locator('[data-test="username"]').fill(USERNAME);
  await page.locator('[data-test="password"]').fill(PASSWORD);
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory.html/);
}

test('TC_NAV_001 - Verify Menu Button Visibility', async ({ page }) => {
  await login(page);
  await expect(page.locator('#react-burger-menu-btn')).toBeVisible();
});

test('TC_NAV_002 - Verify Opening Side Menu', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
});

test('TC_NAV_003 - Verify Closing Side Menu', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#react-burger-cross-btn').click();
  await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeHidden();
});

test('TC_NAV_004 - Verify All Items Navigation', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="inventory-sidebar-link"]').click();
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('TC_NAV_005 - Verify About Link Destination', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  const aboutLink = page.locator('[data-test="about-sidebar-link"]');
  await expect(aboutLink).toBeVisible();
  await expect(aboutLink).toHaveAttribute('href', /saucelabs\.com/);
});

test('TC_NAV_006 - Verify Logout Navigation', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await expect(page).toHaveURL(BASE_URL);
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});

test('TC_NAV_007 - Verify Reset App State Clears Cart Badge', async ({ page }) => {
  await login(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="reset-sidebar-link"]').click();

  await expect(page.locator('.shopping_cart_badge')).toBeHidden();
});

test('TC_NAV_008 - Verify Menu Reopens After Closing', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#react-burger-cross-btn').click();
  await page.locator('#react-burger-menu-btn').click();

  await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
});

test('TC_NAV_009 - Verify Logout After Adding Product', async ({ page }) => {
  await login(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();

  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  await expect(page).toHaveURL(BASE_URL);
});

test('TC_NAV_010 - Verify Navigation Menu Links Visibility', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();

  await expect(page.locator('[data-test="inventory-sidebar-link"]')).toBeVisible();
  await expect(page.locator('[data-test="about-sidebar-link"]')).toBeVisible();
  await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
  await expect(page.locator('[data-test="reset-sidebar-link"]')).toBeVisible();
});
