
# Products Module – Test Execution Report

## 1. Project Information

| Field | Details |
|---|---|
| Project Name | SauceDemo Playwright Automation |
| Application | SauceDemo |
| Test Module | Products |
| Testing Type | Automated Functional Testing |
| Framework | Playwright Test |
| Programming Language | JavaScript |
| Browser | Chromium |
| Execution Mode | Sequential (1 Worker) |

## 2. Test Execution Results

| Test Case ID | Test Scenario | Status |
|---|---|---|
| TC_PRODUCTS_001 | Verify Products Page | PASSED |
| TC_PRODUCTS_002 | Verify Products Count | PASSED |
| TC_PRODUCTS_003 | Sort Products by Name A to Z | PASSED |
| TC_PRODUCTS_004 | Sort Products by Name Z to A | PASSED |
| TC_PRODUCTS_005 | Sort Products by Price Low to High | PASSED |
| TC_PRODUCTS_006 | Sort Products by Price High to Low | PASSED |
| TC_PRODUCTS_007 | Add Product to Cart | PASSED |
| TC_PRODUCTS_008 | Remove Product from Cart | PASSED |
| TC_PRODUCTS_009 | Add Two Products to Cart | PASSED |
| TC_PRODUCTS_010 | Open Product Details | PASSED |

## 3. Execution Summary

| Metric | Result |
|---|---:|
| Total Tests | 10 |
| Passed | 10 |
| Failed | 0 |
| Skipped | 0 |
| Pass Rate | 100% |

## 4. Execution Command

```bash
npx playwright test tests/products.spec.js --project=chromium --workers=1
```

## 5. Conclusion

The Products module automation testing was completed successfully.

All 10 test cases passed with a 100% pass rate.

The tests validated product visibility, product count, sorting options, shopping cart operations, and product details navigation.

No defects were identified during the final successful execution.
