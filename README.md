# SauceDemo Playwright Automation

An end-to-end QA Automation portfolio project built with **Playwright Test**, **JavaScript**, and modern automation testing practices.

The project combines automated functional UI testing and REST API testing to validate key e-commerce workflows using the [SauceDemo](https://www.saucedemo.com/) application and [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API.

## Project Overview

This project demonstrates practical skills in test automation, test architecture, API validation, and continuous integration.

### Key Highlights

- 50 functional UI test cases.
- 10 automated REST API tests.
- 5 functional test modules.
- Page Object Model (POM) architecture.
- 5 reusable Page Object classes.
- Custom Playwright fixtures.
- Multi-user testing.
- Cross-browser testing configuration.
- Parallel test execution.
- Test tagging and filtering.
- Retry mechanism.
- HTML test reporting.
- GitHub Actions CI/CD integration.

## Technologies & Tools

- Playwright Test
- JavaScript
- Node.js
- REST API Testing
- JSON
- Page Object Model (POM)
- Custom Fixtures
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
│   │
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
- Login scenarios with different user accounts.
- Playwright example tests.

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

- standard_user
- locked_out_user
- problem_user
- performance_glitch_user

### Parallel Execution

Tests can run simultaneously using multiple workers to improve execution efficiency.

### Test Filtering & Retry

- Smoke and regression test tagging.
- Test selection using `--grep`.
- Exclusion using `--grep-invert`.
- Retry configuration for CI environments.

## Test Execution Results

### Latest Combined Execution

Command:

```bash
npx playwright test --project=api --project=chromium --workers=4
```

| Metric | Result |
|---|---:|
| Total Tests | 86 |
| Passed | 83 |
| Skipped | 3 |
| Failed | 0 |
| Execution Time | 33.9 seconds |
| Workers | 4 |

**Execution Status: Successful – 0 Failed Tests.**

### API Test Execution

```bash
npx playwright test --project=api --workers=1
```

**Result: 10 Passed / 10 Tests.**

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
npx playwright test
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
- Improve JavaScript and Playwright knowledge.
- Understand parallel execution and CI/CD workflows.
- Build a professional QA Automation portfolio.

## Author

**Adnane Salmi**

- GitHub: https://github.com/Salmi-Adnane
- LinkedIn: https://www.linkedin.com/in/salmi-adnane/

---

*Developed for educational and professional portfolio purposes using SauceDemo and JSONPlaceholder.*