# SauceDemo – Playwright Automation Testing Portfolio

## Project Overview

This project is a Web UI Automation Testing portfolio developed using **Playwright Test and JavaScript**.

It focuses on automating functional test scenarios for the SauceDemo e-commerce application, covering five key application modules: Login, Products, Shopping Cart, Checkout, and Navigation.

The project demonstrates practical skills in test automation, test case design, test execution, assertions, and test documentation.

## Tools & Technologies

- **Automation Framework:** Playwright Test
- **Programming Language:** JavaScript
- **Runtime Environment:** Node.js
- **Browser:** Chromium
- **Version Control:** Git & GitHub
- **CI/CD:** GitHub Actions
- **Reporting:** Playwright HTML Report

## Project Structure

```text
SauceDemo_Playwright_Automation/
│
├── tests/
│   ├── example.spec.js
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   └── navigation.spec.js
│
├── Test-Cases/
│   ├── Login_Test_Cases.md
│   ├── Products_Test_Cases.md
│   ├── Shopping_Cart_Test_Cases.md
│   ├── Checkout_Test_Cases.md
│   └── Navigation_Test_Cases.md
│
├── Test-Execution/
│   ├── Login_Execution_Report.md
│   ├── Products_Execution_Report.md
│   ├── Shopping_Cart_Execution_Report.md
│   ├── Checkout_Execution_Report.md
│   └── Navigation_Execution_Report.md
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

The project includes 50 functional automated test cases distributed across five modules.

| Module | Test Cases | Passed | Failed |
|---|---:|---:|---:|
| Login | 10 | 10 | 0 |
| Products | 10 | 10 | 0 |
| Shopping Cart | 10 | 10 | 0 |
| Checkout | 10 | 10 | 0 |
| Navigation | 10 | 10 | 0 |
| **Total** | **50** | **50** | **0** |

Two additional Playwright example tests are also included in the project.

## Automated Test Scenarios

### 1. Login
- Valid login
- Locked-out user
- Invalid credentials
- Empty username and password
- Case sensitivity validation

### 2. Products
- Products page verification
- Products count
- Sorting by name and price
- Add and remove products
- Product details navigation

### 3. Shopping Cart
- Shopping cart page verification
- Product details and quantity
- Product price validation
- Add and remove products
- Cart badge validation
- Continue shopping navigation

### 4. Checkout
- Checkout information page
- First name, last name, and postal code validation
- Checkout overview
- Product details and price calculation
- Cancel checkout
- Order completion

### 5. Navigation
- Menu button visibility
- Opening and closing the side menu
- All Items navigation
- About link destination
- Logout functionality
- Reset App State
- Menu reopening
- Navigation links visibility

## Test Execution

Run all tests using Chromium with a single worker:

```bash
npx playwright test --project=chromium --workers=1
```

Run a specific test module:

```bash
npx playwright test tests/login.spec.js --project=chromium --workers=1
npx playwright test tests/products.spec.js --project=chromium --workers=1
npx playwright test tests/cart.spec.js --project=chromium --workers=1
npx playwright test tests/checkout.spec.js --project=chromium --workers=1
npx playwright test tests/navigation.spec.js --project=chromium --workers=1
```

Generate and open the HTML test report:

```bash
npx playwright show-report
```

## Test Execution Results

### Functional Test Results

- Total Functional Test Cases: **50**
- Passed: **50**
- Failed: **0**
- Pass Rate: **100%**

### Full Test Suite

The full test execution includes 50 functional test cases and 2 additional Playwright example tests.

- Total Tests: **52**
- Passed: **52**
- Failed: **0**
- Execution Time: **31.1 seconds**
- Browser: Chromium

**Final Result: 52 Passed – 0 Failed.**

## Key Skills Demonstrated

- Web UI Automation Testing
- Playwright Test Framework
- JavaScript
- Functional Testing
- Test Case Design
- Test Execution
- Assertions and Locators
- UI Validation
- Test Documentation
- Git & GitHub
- Automated Test Reporting

## Project Status

| Module | Status |
|---|---|
| Login | Completed |
| Products | Completed |
| Shopping Cart | Completed |
| Checkout | Completed |
| Navigation | Completed |

## Author

**Adnane Salmi**

- GitHub: [Salmi-Adnane](https://github.com/Salmi-Adnane)
- LinkedIn: [Adnane Salmi](https://www.linkedin.com/in/salmi-adnane/)

## Disclaimer

This project is developed for educational and portfolio purposes using the publicly available SauceDemo demo application.

---

*Part of my QA Automation learning journey, demonstrating hands-on practice in automated functional testing, test design, execution, and documentation.*