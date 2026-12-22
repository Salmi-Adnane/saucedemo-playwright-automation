# SauceDemo Playwright Automation

An end-to-end QA Automation portfolio project built with **Playwright Test**, **JavaScript**, and modern software testing practices.

The project combines automated functional UI testing and REST API testing to validate key e-commerce workflows using the [SauceDemo](https://www.saucedemo.com/) application and [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API.

It demonstrates maintainable test architecture, cross-browser testing, multi-user scenarios, reusable fixtures, API validation, CI/CD integration, and professional test reporting with Allure.

## Project Overview

### Key Highlights

- 50 functional UI test cases.
- 10 automated REST API tests.
- 5 functional test modules.
- Page Object Model (POM) architecture.
- 5 reusable Page Object classes.
- Custom Playwright fixtures.
- Multi-user testing.
- Cross-browser testing with Chromium, Firefox, and WebKit.
- API testing with Playwright APIRequest.
- Parallel test execution.
- Test tagging and filtering.
- Retry mechanism for CI environments.
- HTML reporting.
- Allure reporting integration.
- GitHub Actions CI/CD integration.

## Technologies & Tools

- Playwright Test
- JavaScript
- Node.js
- REST API Testing
- JSON
- Page Object Model (POM)
- Custom Fixtures
- Allure Reports
- Git & GitHub
- GitHub Actions
- JSONPlaceholder API

## Project Structure

```text
SauceDemo_Playwright_Automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── config/
│   └── api.config.js
│
├── fixtures/
│   └── test-fixtures.js
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   └── NavigationPage.js
│
├── tests/
│   ├── api-tests/
│   │   ├── posts.api.spec.js
│   │   └── README.md
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   ├── navigation.spec.js
│   ├── custom-fixture.spec.js
│   ├── pom.spec.js
│   └── example.spec.js
│
├── Test-Cases/
├── Test-Execution/
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Automated Test Coverage

### 1. Functional UI Testing

| Module | Test Cases |
|---|---:|
| Login | 10 |
| Products | 10 |
| Shopping Cart | 10 |
| Checkout | 10 |
| Navigation | 10 |
| **Total Functional Tests** | **50** |

### 2. API Testing

Automated REST API tests using Playwright's APIRequest fixture and JSONPlaceholder.

| Test ID | Method | Endpoint | Description |
|---|---|---|---|
| TC_API_001 | GET | `/posts` | Retrieve all posts |
| TC_API_002 | GET | `/posts/1` | Retrieve a single post |
| TC_API_003 | POST | `/posts` | Create a post |
| TC_API_004 | DELETE | `/posts/1` | Delete a post |
| TC_API_005 | PUT | `/posts/1` | Update a post |
| TC_API_006 | PATCH | `/posts/1` | Partially update a post |
| TC_API_007 | GET | `/posts/9999` | Validate 404 response |
| TC_API_008 | GET | `/posts?userId=1` | Filter posts by user ID |
| TC_API_009 | GET | `/posts/1` | Validate response headers |
| TC_API_010 | POST | `/posts` | Validate response structure |

**API Base URL:** `https://jsonplaceholder.typicode.com`

### 3. Additional Automation Tests

- Page Object Model validation.
- Custom fixture validation.
- Multi-user login scenarios.
- Playwright example tests.
- Cross-browser execution.

## Test Evidence & Screenshots

The project includes visual evidence captured automatically during successful Playwright test execution for all five functional testing modules.

### 1. Login

**Test Case:** TC_LOGIN_001 – Valid Login

![Login Success](Test-Execution/Evidence/Login/login-success.png)

### 2. Products

**Test Case:** TC_PRODUCTS_001 – Verify Products Page

![Products Page](Test-Execution/Evidence/Products/products-page.png)

### 3. Shopping Cart

**Test Case:** TC_CART_001 – Verify Shopping Cart Page

![Shopping Cart](Test-Execution/Evidence/Shopping-Cart/shopping-cart-page.png)

### 4. Checkout

**Test Case:** TC_CHECKOUT_005 – Verify Checkout Overview Page

![Checkout Overview](Test-Execution/Evidence/Checkout/checkout-overview.png)

### 5. Navigation

**Test Case:** TC_NAV_002 – Verify Opening Side Menu

![Navigation Menu](Test-Execution/Evidence/Navigation/navigation-menu.png)

These screenshots provide visual evidence of successful execution and complement the detailed test execution reports.

## Advanced Playwright Features

### Page Object Model (POM)

Five reusable page classes encapsulate locators and user interactions:

- LoginPage
- ProductsPage
- CartPage
- CheckoutPage
- NavigationPage

### Custom Fixtures

Reusable fixtures designed to simplify test setup and execution:

- `loginPage`
- `loggedInPage`
- `loggedOutPage`
- `userPage`

### Multi-User Testing

Test execution with different SauceDemo accounts:

- `standard_user`
- `locked_out_user`
- `problem_user`
- `performance_glitch_user`

### Cross-Browser Testing

The project is configured with multiple Playwright browser projects:

- Chromium
- Firefox
- WebKit

Additional projects cover different SauceDemo user accounts and API testing.

### Parallel Execution

Tests can run simultaneously using multiple workers to improve execution efficiency.

### Test Filtering & Retry

- Smoke and regression test tagging.
- Test selection using `--grep`.
- Test exclusion using `--grep-invert`.
- Retry configuration for CI environments.

## Test Reporting

### HTML Report

Playwright HTML Reporter provides a detailed view of test execution results.

Generate and open the report:

```bash
npx playwright show-report
```

### Allure Reporting

Allure is integrated with Playwright to provide enhanced test reporting and execution analysis.

Available commands:

Generate the Allure report:

```bash
npm run allure:generate
```

Open the generated report:

```bash
npm run allure:open
```

Serve the Allure results locally:

```bash
npm run allure:serve
```

Generated Allure report directories are excluded from Git tracking through `.gitignore`.

## Latest Full Test Execution

**Execution Command:**

```bash
npx playwright test --workers=1
```

| Metric | Result |
|---|---:|
| Passed | 448 |
| Skipped | 18 |
| Failed | 0 |
| Total Executions | 466 |
| Workers | 1 |
| Execution Time | 16.5 minutes |

**Execution Status: Successful – 0 Failed Tests.**

The results represent the latest full configured test execution across the project.

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Salmi-Adnane/saucedemo-playwright-automation.git
```

### 2. Navigate to the project folder

```bash
cd saucedemo-playwright-automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

### 5. Run all configured tests

```bash
npx playwright test --workers=1
```

### 6. Run functional UI tests on Chromium

```bash
npx playwright test --project=chromium
```

### 7. Run API tests

```bash
npx playwright test --project=api
```

### 8. Run UI and API tests together

```bash
npx playwright test --project=api --project=chromium --workers=4
```

### 9. Open the HTML report

```bash
npx playwright show-report
```

### 10. Generate the Allure report

```bash
npm run allure:generate
```

### 11. Open the Allure report

```bash
npm run allure:open
```

## Continuous Integration (CI/CD)

GitHub Actions is configured to execute Playwright tests automatically when code is pushed or pull requests are created.

The workflow includes:

- Repository checkout.
- Node.js setup.
- Dependency installation.
- Playwright browser installation.
- Automated test execution.
- HTML report artifact upload.

## Project Objectives

- Develop practical QA Automation skills.
- Apply maintainable automation architecture.
- Automate functional and API test scenarios.
- Practice reusable fixtures and multi-user testing.
- Validate application behavior across multiple browsers.
- Improve JavaScript and Playwright knowledge.
- Understand parallel execution and CI/CD workflows.
- Implement professional test reporting with Allure.
- Build a professional QA Automation portfolio.

## Author

**Adnane Salmi**

- GitHub: https://github.com/Salmi-Adnane
- LinkedIn: https://www.linkedin.com/in/Salmi-Adnane/

---

*Developed for educational and professional portfolio purposes using SauceDemo and JSONPlaceholder.*