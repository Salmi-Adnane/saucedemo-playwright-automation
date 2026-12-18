
# Products Module – Test Cases

## 1. Project Information

| Field | Details |
|---|---|
| Project | SauceDemo Playwright Automation |
| Module | Products |
| Application | SauceDemo |
| Testing Type | Functional Testing |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Browser | Chromium |

## 2. Test Cases

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| TC_PRODUCTS_001 | Verify Products Page | Products page is displayed successfully. |
| TC_PRODUCTS_002 | Verify Products Count | Six products are displayed. |
| TC_PRODUCTS_003 | Sort Products by Name A to Z | Products are sorted alphabetically from A to Z. |
| TC_PRODUCTS_004 | Sort Products by Name Z to A | Products are sorted alphabetically from Z to A. |
| TC_PRODUCTS_005 | Sort Products by Price Low to High | Products are sorted from lowest to highest price. |
| TC_PRODUCTS_006 | Sort Products by Price High to Low | Products are sorted from highest to lowest price. |
| TC_PRODUCTS_007 | Add Product to Cart | Product is added and cart badge displays 1. |
| TC_PRODUCTS_008 | Remove Product from Cart | Product is removed and cart badge disappears. |
| TC_PRODUCTS_009 | Add Two Products to Cart | Cart badge displays 2. |
| TC_PRODUCTS_010 | Open Product Details | Product details page is displayed correctly. |

## 3. Test Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |

## 4. Test Environment

- Application: https://www.saucedemo.com/
- Automation Framework: Playwright Test
- Language: JavaScript
- Browser: Chromium
- Execution Mode: Sequential (1 Worker)

## 5. Conclusion

All 10 automated test cases in the Products module passed successfully.

The testing covered product visibility, product count, sorting functionality, cart operations, and product details navigation.
