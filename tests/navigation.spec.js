
const { test, expect } = require('@playwright/test');
const { feature, story } = require('allure-js-commons');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const NavigationPage = require('../pages/NavigationPage');

test.describe('Navigation Tests - Page Object Model', () => {
  let loginPage;
  let productsPage;
  let navigationPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    navigationPage = new NavigationPage(page);

    await feature('Navigation');
    await story('Menu Navigation');

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('TC_NAV_001 - Verify Menu Button Visibility', async () => {
    await expect(navigationPage.menuButton).toBeVisible();
  });

  test('TC_NAV_002 - Verify Opening Side Menu', async ({ page }) => {
    await navigationPage.openMenu();
    await expect(navigationPage.logoutLink).toBeVisible();

    await page.screenshot({
      path: 'Test-Execution/Evidence/Navigation/navigation-menu.png',
      fullPage: true,
    });
  });

  test('TC_NAV_003 - Verify Closing Side Menu', async () => {
    await navigationPage.openMenu();
    await navigationPage.closeMenu();
    await expect(navigationPage.logoutLink).toBeHidden();
  });

  test('TC_NAV_004 - Verify All Items Navigation', async ({ page }) => {
    await navigationPage.openMenu();
    await navigationPage.goToAllItems();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(navigationPage.productsPageTitle).toHaveText('Products');
  });

  test('TC_NAV_005 - Verify About Link Destination', async () => {
    await navigationPage.openMenu();

    await expect(navigationPage.aboutLink).toBeVisible();
    await expect(navigationPage.aboutLink)
      .toHaveAttribute('href', /saucelabs\.com/);
  });

  test('TC_NAV_006 - Verify Logout Navigation', async ({ page }) => {
    await navigationPage.openMenu();
    await navigationPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(navigationPage.loginButton).toBeVisible();
  });

  test('TC_NAV_007 - Verify Reset App State Clears Cart Badge', async () => {
    await productsPage.addProduct('sauce-labs-backpack');

    await expect(productsPage.cartBadge).toHaveText('1');

    await navigationPage.openMenu();
    await navigationPage.resetAppState();

    await expect(productsPage.cartBadge).toBeHidden();
  });

  test('TC_NAV_008 - Verify Menu Reopens After Closing', async () => {
    await navigationPage.openMenu();
    await navigationPage.closeMenu();
    await navigationPage.openMenu();

    await expect(navigationPage.logoutLink).toBeVisible();
  });

  test('TC_NAV_009 - Verify Logout After Adding Product', async ({ page }) => {
    await productsPage.addProduct('sauce-labs-backpack');

    await navigationPage.openMenu();
    await navigationPage.logout();

    await expect(navigationPage.loginButton).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC_NAV_010 - Verify Navigation Menu Links Visibility', async () => {
    await navigationPage.openMenu();

    await expect(navigationPage.allItemsLink).toBeVisible();
    await expect(navigationPage.aboutLink).toBeVisible();
    await expect(navigationPage.logoutLink).toBeVisible();
    await expect(navigationPage.resetAppStateLink).toBeVisible();
  });
});
