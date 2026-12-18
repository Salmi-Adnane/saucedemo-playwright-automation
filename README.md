# SauceDemo – Playwright Automation Testing

## Project Overview

This project demonstrates practical skills in **Web UI Automation Testing** using Playwright and JavaScript.

The objective is to automate functional test scenarios for the SauceDemo e-commerce application, covering the main user journeys from login to order completion.

## Tools & Technologies

- **Automation Framework:** Playwright
- **Programming Language:** JavaScript
- **Runtime Environment:** Node.js
- **Browser:** Chromium
- **Version Control:** Git & GitHub
- **CI/CD:** GitHub Actions

## Project Structure

```text
SauceDemo_Playwright_Automation/
│
├── tests/
│   ├── example.spec.js
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
│
├── Test-Cases/
│   ├── Login_Test_Cases.md
│   ├── Products_Test_Cases.md
│   ├── Shopping_Cart_Test_Cases.md
│   └── Checkout_Test_Cases.md
│
├── Test-Execution/
│   ├── Login_Execution_Report.md
│   ├── Products_Execution_Report.md
│   ├── Shopping_Cart_Execution_Report.md
│   └── Checkout_Execution_Report.md
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Test Coverage

The project covers four main functional modules:

| Module | Test Cases | Passed | Failed | Pass Rate |
|---|---:|---:|---:|---:|
| Login | 10 | 10 | 0 | 100% |
| Products | 10 | 10 | 0 | 100% |
| Shopping Cart | 10 | 10 | 0 | 100% |
| Checkout | 10 | 10 | 0 | 100% |
| **Total** | **40** | **40** | **0** | **100%** |

### Functional Testing Scenarios

**1. Login Module**
- Valid and invalid login credentials
- Locked-out user validation
- Empty field validation
- Case sensitivity validation

**2. Products Module**
- Products page verification
- Products count validation
- Sorting by name and price
- Add and remove products
- Product details verification

**3. Shopping Cart Module**
- Cart page verification
- Product details and quantity
- Product price validation
- Add and remove products
- Cart badge validation
- Navigation and checkout button verification

**4. Checkout Module**
- Checkout information page
- First name, last name and postal code validation
- Checkout overview verification
- Product details and price validation
- Item total calculation
- Cancel checkout navigation
- Order completion verification

## Test Execution

Run all tests on Chromium sequentially:

```bash
npx playwright test --project=chromium --workers=1
```

Run individual test modules:

```bash
npx playwright test tests/login.spec.js --project=chromium --workers=1

npx playwright test tests/products.spec.js --project=chromium --workers=1

npx playwright test tests/cart.spec.js --project=chromium --workers=1

npx playwright test tests/checkout.spec.js --project=chromium --workers=1
```

Generate and open the HTML test report:

```bash
npx playwright show-report
```

## Test Results

- **Functional Test Cases:** 40
- **Passed:** 40
- **Failed:** 0
- **Functional Pass Rate:** 100%
- **Browser:** Chromium
- **Execution Mode:** Sequential (1 Worker)

The two generated Playwright example tests are additional to the 40 functional test cases.

## Project Status

| Module | Status |
|---|---|
| Login | Completed |
| Products | Completed |
| Shopping Cart | Completed |
| Checkout | Completed |

## Author

**Adnane Salmi**

GitHub: https://github.com/Salmi-Adnane

LinkedIn: https://www.linkedin.com/in/salmi-adnane/

---

*This project is part of my QA Automation learning journey and demonstrates practical experience in functional UI automation, test case design, test execution and test documentation using Playwright and JavaScript.*