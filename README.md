# SauceDemo – Playwright Automation Testing Portfolio

## Project Overview

This project is a Web UI Automation Testing portfolio developed using **Playwright Test and JavaScript**.

It focuses on automating functional test scenarios for the SauceDemo e-commerce application across five key modules:

- Login
- Products
- Shopping Cart
- Checkout
- Navigation

The project also introduces the **Page Object Model (POM)** design pattern to improve code reusability, maintainability, and test organization.

## Application Under Test

- Application: https://www.saucedemo.com/
- Test Account: `standard_user`
- Password: `secret_sauce`

## Tools & Technologies

- **Automation Framework:** Playwright Test
- **Programming Language:** JavaScript
- **Runtime Environment:** Node.js
- **Browser:** Chromium
- **Design Pattern:** Page Object Model (POM)
- **Version Control:** Git & GitHub
- **CI/CD:** GitHub Actions
- **Reporting:** Playwright HTML Report

## Project Structure

```text
SauceDemo_Playwright_Automation/
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   └── NavigationPage.js
│
├── tests/
│   ├── example.spec.js
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   ├── navigation.spec.js
│   └── pom.spec.js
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

## Functional Test Coverage

The project contains 50 functional automated test cases distributed across five modules.

| Module | Test Cases | Passed | Failed |
|---|---:|---:|---:|
| Login | 10 | 10 | 0 |
| Products | 10 | 10 | 0 |
| Shopping Cart | 10 | 10 | 0 |
| Checkout | 10 | 10 | 0 |
| Navigation | 10 | 10 | 0 |
| **Total** | **50** | **50** | **0** |

### 1. Login Module

- Valid login
- Locked-out user validation
- Invalid username and password
- Empty credentials validation
- Case sensitivity validation

### 2. Products Module

- Products page verification
- Products count validation
- Sorting by name and price
- Add and remove products
- Product details navigation

### 3. Shopping Cart Module

- Shopping cart page verification
- Product name, price, and quantity validation
- Add and remove products
- Cart badge validation
- Continue shopping navigation
- Multiple products validation

### 4. Checkout Module

- Checkout information page
- First name, last name, and postal code validation
- Checkout overview verification
- Product details and price calculation
- Cancel checkout
- Order completion

### 5. Navigation Module

- Menu button visibility
- Opening and closing the side menu
- All Items navigation
- About link destination
- Logout functionality
- Reset App State
- Menu reopening
- Navigation links visibility

## Page Object Model (POM)

The project introduces the **Page Object Model** design pattern to separate page elements and reusable actions from test scripts.

Implemented Page Objects:

| Page Object | Responsibility |
|---|---|
| LoginPage.js | Login elements and authentication actions |
| ProductsPage.js | Product listing, sorting, and cart actions |
| CartPage.js | Shopping cart elements and operations |
| CheckoutPage.js | Customer information and checkout operations |
| NavigationPage.js | Side menu and navigation actions |

### Benefits of POM

- Improved code reusability
- Better test maintainability
- Centralized page locators
- Reduced code duplication
- Clear separation between test logic and page interactions

### POM Validation

A dedicated test file `pom.spec.js` validates the Page Object classes and login integration.

- POM validation tests: 3
- Passed: 3
- Failed: 0

**Note:** The existing functional test suites are still separate from the POM validation tests. Migration of all functional tests to the POM structure is a future improvement.

## Test Execution

Run all tests:

```bash
npx playwright test --project=chromium --workers=1
```

Run a specific functional module:

```bash
npx playwright test tests/login.spec.js --project=chromium --workers=1

npx playwright test tests/products.spec.js --project=chromium --workers=1

npx playwright test tests/cart.spec.js --project=chromium --workers=1

npx playwright test tests/checkout.spec.js --project=chromium --workers=1

npx playwright test tests/navigation.spec.js --project=chromium --workers=1
```

Run POM validation tests:

```bash
npx playwright test tests/pom.spec.js --project=chromium --workers=1
```

Open the HTML test report:

```bash
npx playwright show-report
```

## Verified Test Execution Results

### Functional Test Suites

- Total Functional Test Cases: 50
- Passed: 50
- Failed: 0
- Pass Rate: 100%

### Full Functional and Example Test Suite

- Total Tests: 52
- Passed: 52
- Failed: 0
- Execution Time: 44.7 seconds
- Browser: Chromium

### POM Validation Suite

- Total Tests: 3
- Passed: 3
- Failed: 0
- Execution Time: 6.1 seconds

*The 52-test full suite and the 3-test POM validation suite were verified separately.*

## Project Status

| Component | Status |
|---|---|
| Login Automation | Completed |
| Products Automation | Completed |
| Shopping Cart Automation | Completed |
| Checkout Automation | Completed |
| Navigation Automation | Completed |
| Page Object Model Structure | Implemented |
| POM Validation | Passed |
| GitHub Actions Workflow | Configured |

## Key Skills Demonstrated

- Web UI Automation Testing
- Playwright Test Framework
- JavaScript
- Page Object Model (POM)
- Functional Testing
- Test Case Design
- Test Execution
- Assertions and Locators
- UI Validation
- Test Documentation
- Git & GitHub
- Automated Test Reporting

## Author

**Adnane Salmi**

- GitHub: https://github.com/Salmi-Adnane
- LinkedIn: https://www.linkedin.com/in/salmi-adnane/

## Disclaimer

This project is developed for educational and portfolio purposes using the publicly available SauceDemo demo application.

---

*Part of my QA Automation learning journey, demonstrating hands-on practice in functional testing, UI automation, test design, execution, documentation, and maintainable automation architecture.*