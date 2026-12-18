
# 🧪 Checkout Module – Test Execution Report

## 1. Execution Information

- **Project:** SauceDemo – Playwright Automation Testing
- **Module:** Checkout
- **Framework:** Playwright
- **Programming Language:** JavaScript
- **Browser:** Chromium
- **Execution Mode:** Sequential (1 Worker)
- **Execution Date:** December 2026

## 2. Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |
| Execution Time | 13.9 seconds |

## 3. Test Execution Results

| Test Case ID | Test Scenario | Status |
|---|---|---|
| TC_CHECKOUT_001 | Verify Checkout Information Page | PASSED |
| TC_CHECKOUT_002 | Verify First Name Validation | PASSED |
| TC_CHECKOUT_003 | Verify Last Name Validation | PASSED |
| TC_CHECKOUT_004 | Verify Postal Code Validation | PASSED |
| TC_CHECKOUT_005 | Verify Checkout Overview Page | PASSED |
| TC_CHECKOUT_006 | Verify Product Details in Overview | PASSED |
| TC_CHECKOUT_007 | Verify Item Total Calculation | PASSED |
| TC_CHECKOUT_008 | Verify Cancel Checkout Navigation | PASSED |
| TC_CHECKOUT_009 | Verify Finish Button Visibility | PASSED |
| TC_CHECKOUT_010 | Verify Order Completion | PASSED |

## 4. Execution Command

```bash
npx playwright test tests/checkout.spec.js --project=chromium --workers=1
```

## 5. Final Result

**Status: PASSED**

All 10 Checkout test cases passed successfully.

- No failed test cases.
- All checkout validations worked as expected.
- Product information and item total were verified.
- Order completion was successfully validated.

**Overall Pass Rate: 100%**
