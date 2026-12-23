# SauceDemo Playwright Automation

An end-to-end QA Automation portfolio project built with **Playwright Test**, **JavaScript**, and modern software testing practices.

This project combines automated functional UI testing and REST API testing to validate key e-commerce workflows using the [SauceDemo](https://www.saucedemo.com/) application and [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API.

It demonstrates practical knowledge of test automation architecture, Page Object Model (POM), reusable fixtures, multi-user scenarios, cross-browser testing, API validation, code quality checks, CI/CD integration, and professional test reporting.

---

## Project Overview

### Key Highlights

- 50 functional UI test cases.
- 10 automated REST API test cases.
- 5 functional testing modules.
- Page Object Model (POM) architecture.
- 5 reusable Page Object classes.
- Custom Playwright fixtures.
- Multi-user testing scenarios.
- Cross-browser testing with Chromium, Firefox, and WebKit.
- REST API testing with Playwright APIRequest.
- Parallel test execution.
- Test tagging and filtering.
- Retry mechanism for CI environments.
- ESLint code quality checks.
- Playwright HTML reporting.
- Allure reporting integration.
- GitHub Actions CI/CD integration.

## Technologies & Tools

| Category | Technologies |
|---|---|
| Automation Framework | Playwright Test |
| Programming Language | JavaScript |
| Runtime Environment | Node.js |
| UI Testing | Functional & End-to-End Testing |
| API Testing | REST API, JSON |
| Design Pattern | Page Object Model (POM) |
| Test Architecture | Custom Fixtures |
| Code Quality | ESLint |
| Browsers | Chromium, Firefox, WebKit |
| Reporting | HTML Reporter, Allure |
| Version Control | Git, GitHub |
| CI/CD | GitHub Actions |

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
├── eslint.config.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Automated Test Coverage

### 1. Functional UI Testing

The UI automation suite covers five major functional modules.

| Module | Test Cases |
|---|---:|
| Login | 10 |
| Products | 10 |
| Shopping Cart | 10 |
| Checkout | 10 |
| Navigation | 10 |
| **Total** | **50** |

### 2. REST API Testing

Automated API tests using Playwright's APIRequest fixture and JSONPlaceholder.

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

### 3. Additional Automation Scenarios

- Page Object Model validation.
- Custom fixture validation.
- Multi-user login scenarios.
- Reusable test setup and teardown.
- Cross-browser test execution.
- Test selection and filtering.

### 4. Test Coverage & Quality Metrics

The project demonstrates test coverage through:

- Functional coverage of five main application modules.
- REST API endpoint and response validation.
- Multiple user account scenarios.
- Cross-browser test execution.
- Automated execution results and reporting.

**Code Coverage:** A code coverage percentage has not yet been measured. The project currently focuses on functional test coverage and execution quality metrics.

## Test Evidence & Screenshots

The repository includes visual evidence for the five main functional testing modules.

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

These screenshots complement the test execution documentation and provide visual context for the tested application workflows.

## Advanced Playwright Features

### Page Object Model (POM)

The project uses five reusable Page Object classes to separate page interactions and locators from test logic:

- `LoginPage`
- `ProductsPage`
- `CartPage`
- `CheckoutPage`
- `NavigationPage`

This architecture improves maintainability, reusability, and test organization.

### Custom Fixtures

Custom fixtures provide reusable test setup and simplify test execution:

- `loginPage`
- `loggedInPage`
- `loggedOutPage`
- `userPage`

### Multi-User Testing

The project includes scenarios using different SauceDemo accounts:

- `standard_user`
- `locked_out_user`
- `problem_user`
- `performance_glitch_user`

### Cross-Browser Testing

The project is configured to execute tests across:

- Chromium
- Firefox
- WebKit

Additional Playwright projects cover different user scenarios and API testing.

### Parallel Execution

Playwright workers allow tests to execute concurrently, reducing overall execution time.

### Test Filtering & Retry

The configuration supports:

- Smoke and regression test tagging.
- Test selection using `--grep`.
- Test exclusion using `--grep-invert`.
- Automatic retries in CI environments.

### Code Quality with ESLint

ESLint is integrated into the project to identify potential code quality issues and enforce consistent coding standards.

The configuration includes:

- Unused variable warnings.
- Undefined variable detection.
- Consistent semicolon usage.
- Single-quote conventions.

Run ESLint locally:

```bash
npm run lint
```

## Test Reporting

### Playwright HTML Report

Playwright HTML Reporter provides a detailed overview of test execution, including passed, failed, and skipped tests.

Generate and open the report:

```bash
npx playwright show-report
```

### Allure Reporting

Allure is integrated with Playwright to provide enhanced test reporting and execution analysis.

Generate the Allure report:

```bash
npm run allure:generate
```

Open the generated report:

```bash
npm run allure:open
```

Serve the report locally:

```bash
npm run allure:serve
```

Generated Allure report directories are excluded from Git tracking through `.gitignore`.

## Latest Full Test Execution

**Execution Command:**

```bash
npx playwright test
```

**Latest full execution results:**

| Metric | Result |
|---|---:|
| Passed | 387 |
| Skipped | 18 |
| Failed | 0 |
| **Total Executions** | **405** |
| Execution Time | 7.2 minutes |

**Execution Status: Successful – 0 Failed Tests.**

The results represent the latest full configured test execution across the project's Playwright projects.

### Individual Test Execution Results

The following results come from separate individual project runs.

| Test Suite | Passed | Skipped | Failed |
|---|---:|---:|---:|
| Chromium | 63 | 3 | 0 |
| Firefox | 61 | 3 | 0 |
| WebKit | 60 | 3 | 0 |
| API | 10 | 0 | 0 |

*Note: Individual project runs and the latest full configured execution are separate runs. Their results should not be added together.*

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Salmi-Adnane/saucedemo-playwright-automation.git
```

### 2. Navigate to the project directory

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
npx playwright test
```

### 6. Run UI tests on Chromium

```bash
npx playwright test --project=chromium
```

### 7. Run API tests

```bash
npm run test:api
```

### 8. Run UI and API tests together

```bash
npx playwright test --project=api --project=chromium --workers=4
```

### 9. Run ESLint

```bash
npm run lint
```

### 10. Open the HTML report

```bash
npx playwright show-report
```

### 11. Generate the Allure report

```bash
npm run allure:generate
```

### 12. Open the Allure report

```bash
npm run allure:open
```

## Continuous Integration (CI/CD)

GitHub Actions is configured to execute automated quality checks and Playwright tests automatically when code is pushed or pull requests are created.

The workflow includes:

- Repository checkout.
- Node.js environment setup.
- Dependency installation using `npm ci`.
- ESLint code quality checks using `npm run lint`.
- Playwright browser installation.
- Automated Playwright test execution.
- HTML report artifact upload.

This integration demonstrates the use of automated testing and code quality validation within a CI/CD workflow.

## Project Objectives

- Develop practical QA Automation skills.
- Apply maintainable test automation architecture.
- Automate functional UI and REST API scenarios.
- Practice Page Object Model and reusable fixtures.
- Validate application behavior across multiple browsers.
- Improve JavaScript and Playwright knowledge.
- Understand parallel execution and CI/CD workflows.
- Apply static code analysis with ESLint.
- Implement professional test reporting with Allure.
- Build a practical QA Automation portfolio.

## Author

**Adnane Salmi**

- GitHub: https://github.com/Salmi-Adnane
- LinkedIn: https://www.linkedin.com/in/Salmi-Adnane/

---

*Developed for educational and professional portfolio purposes using SauceDemo and JSONPlaceholder.*
