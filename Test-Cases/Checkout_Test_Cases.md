
# 🧪 Checkout Module – Test Cases

## 1. Project Information

- **Project:** SauceDemo – Playwright Automation Testing
- **Module:** Checkout
- **Application:** https://www.saucedemo.com/
- **Testing Type:** Functional UI Automation Testing
- **Framework:** Playwright
- **Language:** JavaScript
- **Browser:** Chromium

## 2. Test Cases

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| TC_CHECKOUT_001 | Verify Checkout Information Page | Checkout information page is displayed |
| TC_CHECKOUT_002 | Verify First Name Validation | First Name required error is displayed |
| TC_CHECKOUT_003 | Verify Last Name Validation | Last Name required error is displayed |
| TC_CHECKOUT_004 | Verify Postal Code Validation | Postal Code required error is displayed |
| TC_CHECKOUT_005 | Verify Checkout Overview Page | Checkout overview page is displayed |
| TC_CHECKOUT_006 | Verify Product Details in Overview | Product name, quantity and price are correct |
| TC_CHECKOUT_007 | Verify Item Total Calculation | Item total is displayed correctly |
| TC_CHECKOUT_008 | Verify Cancel Checkout Navigation | User returns to Products page |
| TC_CHECKOUT_009 | Verify Finish Button Visibility | Finish button is visible |
| TC_CHECKOUT_010 | Verify Order Completion | Order confirmation message is displayed |

## 3. Test Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |

## 4. Execution Command

```bash
npx playwright test tests/checkout.spec.js --project=chromium --workers=1
```

## 5. Conclusion

All 10 Checkout test cases were executed successfully using Playwright and JavaScript.

The Checkout module achieved a 100% pass rate with no failed test cases.
