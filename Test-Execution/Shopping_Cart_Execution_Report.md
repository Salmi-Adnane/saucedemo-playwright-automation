# Shopping Cart Module – Test Execution Report

## Project Information
- Project: SauceDemo – Playwright Automation Testing
- Module: Shopping Cart
- Automation Tool: Playwright
- Programming Language: JavaScript
- Browser: Chromium
- Execution Mode: Sequential (--workers=1)

## Test Execution Results

| Test ID | Test Scenario | Status |
|---|---|---|
| TC_CART_001 | Verify Shopping Cart Page | PASSED |
| TC_CART_002 | Verify Product in Shopping Cart | PASSED |
| TC_CART_003 | Verify Product Quantity | PASSED |
| TC_CART_004 | Verify Product Price | PASSED |
| TC_CART_005 | Remove Product from Shopping Cart | PASSED |
| TC_CART_006 | Continue Shopping Navigation | PASSED |
| TC_CART_007 | Verify Cart Badge After Adding Product | PASSED |
| TC_CART_008 | Verify Cart Badge After Removing Product | PASSED |
| TC_CART_009 | Add Multiple Products to Shopping Cart | PASSED |
| TC_CART_010 | Verify Checkout Button Visibility | PASSED |

## Execution Summary

- Total Tests: 10
- Passed: 10
- Failed: 0
- Pass Rate: 100%

## Execution Command

```bash
npx playwright test tests/cart.spec.js --project=chromium --workers=1