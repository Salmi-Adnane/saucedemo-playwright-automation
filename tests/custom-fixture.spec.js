const { test, expect } = require('../fixtures/test-fixtures');

test('TC_FIXTURE_001 - Verify Automatic Login', async ({ loggedInPage }) => {
  await expect(loggedInPage).toHaveURL(/inventory.html/);

  await expect(loggedInPage.locator('.title')).toHaveText('Products');

  await expect(loggedInPage.locator('.inventory_item')).toHaveCount(6);
});
test('TC_FIXTURE_002 - Verify Add Product to Cart', async ({ loggedInPage }) => {
  await loggedInPage.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(loggedInPage.locator('.shopping_cart_badge')).toHaveText('1');
});
test('TC_FIXTURE_003 - Verify Remove Product from Cart', async ({ loggedInPage }) => {
  await loggedInPage.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(loggedInPage.locator('.shopping_cart_badge')).toHaveText('1');

  await loggedInPage.locator('[data-test="remove-sauce-labs-backpack"]').click();

  await expect(loggedInPage.locator('.shopping_cart_badge')).toBeHidden();
});
test('TC_FIXTURE_004 - Verify Cart Is Empty Before Each Test', async ({ loggedInPage }) => {
  await expect(loggedInPage.locator('.shopping_cart_badge')).toBeHidden();
});
test('TC_FIXTURE_005 - Verify Cart Functionality @regression', async ({ loggedInPage }) => {
  await expect(loggedInPage).toHaveURL(/inventory.html/);

  await expect(loggedInPage.locator('.title')).toHaveText('Products');

  await expect(loggedInPage.locator('.inventory_item')).toHaveCount(6);
});
test('TC_FIXTURE_006 - Verify Login Page Without Automatic Login', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();

  await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/');
});
test('TC_FIXTURE_007 - Verify Automatic Logout', async ({ loggedOutPage }) => {
  await expect(loggedOutPage).toHaveURL('https://www.saucedemo.com/');
  await expect(loggedOutPage.locator('[data-test="login-button"]')).toBeVisible();
  await expect(loggedOutPage.locator('[data-test="username"]')).toBeVisible();
  await expect(loggedOutPage.locator('[data-test="password"]')).toBeVisible();
});
test('TC_FIXTURE_008 - Verify Standard User Login @smoke', async ({ userPage }) => {

  test.skip(userPage.username !== 'standard_user');

  await expect(userPage.page).toHaveURL(/inventory.html/);

  await expect(userPage.page.locator('.title')).toHaveText('Products');

  await expect(userPage.page.locator('.inventory_item')).toHaveCount(6);

  expect(userPage.username).toBe('standard_user');

});
test('TC_FIXTURE_009 - Verify Locked Out User', async ({ userPage }) => {

  test.skip(userPage.username !== 'locked_out_user');

  await expect(userPage.page.locator('[data-test="error"]')).toBeVisible();

  await expect(userPage.page.locator('[data-test="error"]'))
    .toContainText('Sorry, this user has been locked out');

});
test('TC_FIXTURE_010 - Verify Problem User Login', async ({ userPage }) => {

  test.skip(userPage.username !== 'problem_user');

  await expect(userPage.page).toHaveURL(/inventory.html/);

  await expect(userPage.page.locator('.title')).toHaveText('Products');

  expect(userPage.username).toBe('problem_user');

});
test('TC_FIXTURE_011 - Verify Performance Glitch User Login', async ({ userPage }) => {

  test.skip(userPage.username !== 'performance_glitch_user');

  await expect(userPage.page).toHaveURL(/inventory.html/);

  await expect(userPage.page.locator('.title')).toHaveText('Products', {
  timeout: 15000,
});

  expect(userPage.username).toBe('performance_glitch_user');

});