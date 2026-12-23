
const { test, expect } = require('@playwright/test');
const { feature, story } = require('allure-js-commons');
const LoginPage = require('../pages/LoginPage');

test.describe('Login Tests - Page Object Model', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    await feature('Authentication');
    await story('Login');

    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC_LOGIN_001 - Valid Login', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    await page.screenshot({
      path: 'Test-Execution/Evidence/Login/login-success.png',
      fullPage: true,
    });
  });

  test('TC_LOGIN_002 - Locked Out User', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorMessage)
      .toContainText('Sorry, this user has been locked out');
  });

  test('TC_LOGIN_003 - Invalid Username', async () => {
    await loginPage.login('wrong_user', 'secret_sauce');

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });

  test('TC_LOGIN_004 - Invalid Password', async () => {
    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });

  test('TC_LOGIN_005 - Invalid Username and Password', async () => {
    await loginPage.login('wrong_user', 'wrong_password');

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });

  test('TC_LOGIN_006 - Empty Username', async () => {
    await loginPage.login('', 'secret_sauce');

    await expect(loginPage.errorMessage)
      .toContainText('Username is required');
  });

  test('TC_LOGIN_007 - Empty Password', async () => {
    await loginPage.login('standard_user', '');

    await expect(loginPage.errorMessage)
      .toContainText('Password is required');
  });

  test('TC_LOGIN_008 - Empty Username and Password', async () => {
    await loginPage.login('', '');

    await expect(loginPage.errorMessage)
      .toContainText('Username is required');
  });

  test('TC_LOGIN_009 - Uppercase Username', async () => {
    await loginPage.login('STANDARD_USER', 'secret_sauce');

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });

  test('TC_LOGIN_010 - Uppercase Password', async () => {
    await loginPage.login('standard_user', 'SECRET_SAUCE');

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');
  });
});
