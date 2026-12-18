# SauceDemo – Playwright Automation Testing

## Project Overview

This project demonstrates practical skills in **Web UI Automation Testing** using Playwright and JavaScript on the SauceDemo demo e-commerce application.

The objective is to automate functional test scenarios, validate application behavior, verify user interactions, and document test execution results.

## Tools & Technologies

- Playwright Test
- JavaScript
- Node.js
- Chromium
- Git & GitHub
- GitHub Actions
- Visual Studio Code

## Project Structure

```text
SauceDemo_Playwright_Automation/
│
├── tests/
│   ├── example.spec.js
│   ├── login.spec.js
│   ├── products.spec.js
│   └── cart.spec.js
│
├── Test-Cases/
│   ├── Login_Test_Cases.md
│   ├── Products_Test_Cases.md
│   └── Shopping_Cart_Test_Cases.md
│
├── Test-Execution/
│   ├── Login_Execution_Report.md
│   ├── Products_Execution_Report.md
│   └── Shopping_Cart_Execution_Report.md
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

### 1. Login Module

- 10 automated test cases
- Valid and invalid login scenarios
- Locked-out user validation
- Empty fields validation
- Case sensitivity validation

**Execution Result:** 10 Passed / 10 – 100%

### 2. Products Module

- 10 automated test cases
- Products page validation
- Products count verification
- Sorting by product name
- Sorting by price
- Add and remove products
- Product details validation

**Execution Result:** 10 Passed / 10 – 100%

### 3. Shopping Cart Module

- 10 automated test cases
- Shopping cart page validation
- Product name, quantity, and price verification
- Remove products from cart
- Continue Shopping navigation
- Cart badge validation
- Multiple products validation
- Checkout button visibility

**Execution Result:** 10 Passed / 10 – 100%

### 4. Playwright Example Tests

- 2 additional Playwright example tests.

**Execution Result:** 2 Passed / 2 – 100%

## Overall Test Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 32 |
| Passed | 32 |
| Failed | 0 |
| Pass Rate | 100% |
| Browser | Chromium |
| Workers | 1 |
| Execution Time | 32 seconds |

## How to Run Tests

Install project dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test --project=chromium --workers=1
```

Run Login tests:

```bash
npx playwright test tests/login.spec.js --project=chromium --workers=1
```

Run Products tests:

```bash
npx playwright test tests/products.spec.js --project=chromium --workers=1
```

Run Shopping Cart tests:

```bash
npx playwright test tests/cart.spec.js --project=chromium --workers=1
```

Generate and display the HTML report:

```bash
npx playwright show-report
```

## Test Execution Report

All 32 automated tests passed successfully in Chromium.

- 32 Passed
- 0 Failed
- 100% Pass Rate

## Author

**Adnane Salmi**

- GitHub: https://github.com/Salmi-Adnane
- LinkedIn: https://www.linkedin.com/in/salmi-adnane/
