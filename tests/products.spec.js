const { test, expect } = require('@playwright/test');
const { feature, story } = require('allure-js-commons');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');

test.describe('Products Tests - Page Object Model', () => {
  let loginPage;
  let productsPage;

  test.beforeEach(async ({ page }) => {
    await feature('Product Management');
    await story('Products');

    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('TC_PRODUCTS_001 - Verify Products Page', async ({ page }) => {
    expect(await productsPage.isProductsPageDisplayed()).toBe(true);

    await page.screenshot({
      path: 'Test-Execution/Evidence/Products/products-page.png',
      fullPage: true,
    });
  });

  test('TC_PRODUCTS_002 - Verify Products Count', async () => {
    expect(await productsPage.getProductsCount()).toBe(6);
  });

  test('TC_PRODUCTS_003 - Sort Products by Name A to Z', async () => {
    await productsPage.sortProducts('az');

    const productNames = await productsPage.getProductNames();
    const sortedNames = [...productNames].sort((a, b) => a.localeCompare(b));

    expect(productNames).toEqual(sortedNames);
  });

  test('TC_PRODUCTS_004 - Sort Products by Name Z to A', async () => {
    await productsPage.sortProducts('za');

    const productNames = await productsPage.getProductNames();
    const sortedNames = [...productNames].sort((a, b) => b.localeCompare(a));

    expect(productNames).toEqual(sortedNames);
  });

  test('TC_PRODUCTS_005 - Sort Products by Price Low to High', async () => {
    await productsPage.sortProducts('lohi');

    const priceTexts = await productsPage.getProductPrices();
    const prices = priceTexts.map(price => Number(price.replace('$', '')));
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
  });

  test('TC_PRODUCTS_006 - Sort Products by Price High to Low', async () => {
    await productsPage.sortProducts('hilo');

    const priceTexts = await productsPage.getProductPrices();
    const prices = priceTexts.map(price => Number(price.replace('$', '')));
    const sortedPrices = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(sortedPrices);
  });

  test('TC_PRODUCTS_007 - Add Product to Cart', async () => {
    await productsPage.addProduct('sauce-labs-backpack');

    expect(
      await productsPage.getCartBadgeCount()
    ).toBe('1');

    expect(
      await productsPage.isProductRemoveButtonVisible('sauce-labs-backpack')
    ).toBe(true);
  });

  test('TC_PRODUCTS_008 - Remove Product from Cart', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.removeProduct('sauce-labs-backpack');

    expect(
      await productsPage.getCartBadgeCount()
    ).toBe('0');

    expect(
      await productsPage.isProductAddButtonVisible('sauce-labs-backpack')
    ).toBe(true);
  });

  test('TC_PRODUCTS_009 - Add Two Products to Cart', async () => {
    await productsPage.addProduct('sauce-labs-backpack');
    await productsPage.addProduct('sauce-labs-bike-light');

    expect(
      await productsPage.getCartBadgeCount()
    ).toBe('2');
  });

  test('TC_PRODUCTS_010 - Open Product Details', async () => {
    await productsPage.openProductDetails('item-4-title-link');

    expect(
      await productsPage.productDetails.isVisible()
    ).toBe(true);

    await expect(productsPage.productDetailsName)
      .toHaveText('Sauce Labs Backpack');
  });
});