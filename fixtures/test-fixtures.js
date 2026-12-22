
const { test: base, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const test = base.extend({

  // Fixture 1: Login Page
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await use(loginPage);
  },

  // Fixture 2: Logged-in Page
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await use(page);
  },

  // Fixture 3: Logged-out Page
  loggedOutPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    const menuButton = page.locator('#react-burger-menu-btn');
    const logoutLink = page.locator('[data-test="logout-sidebar-link"]');

    await menuButton.waitFor({ state: 'visible' });
    await menuButton.click();

    await logoutLink.waitFor({ state: 'visible' });
    await logoutLink.click();

    await page.waitForURL('https://www.saucedemo.com/');

    await use(page);
  },

  // Fixture 4: Login with Different Users
  userPage: async ({ page }, use, testInfo) => {
    const loginPage = new LoginPage(page);

    const username = testInfo.project.use.username || 'standard_user';
    const password = 'secret_sauce';

    await loginPage.navigate();
    await loginPage.login(username, password);

    await use({
      page,
      username,
    });
  },

});

module.exports = { test, expect };
