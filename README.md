# SauceDemo Playwright Automation

Automated functional testing project for the [SauceDemo](https://www.saucedemo.com/) web application using **Playwright Test**, **JavaScript**, and the **Page Object Model (POM)** design pattern.

## Project Overview

This project automates key e-commerce workflows to validate application functionality, user interactions, and navigation.

**Key Highlights:**
- 50 functional automated test cases.
- 5 test modules.
- Page Object Model (POM) architecture.
- 5 reusable Page Object classes.
- Cross-browser testing configuration.
- GitHub Actions integration.
- Automated HTML test reports.

## Technologies & Tools

- Playwright Test
- JavaScript
- Node.js
- Page Object Model (POM)
- Git & GitHub
- GitHub Actions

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
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   ├── navigation.spec.js
│   ├── pom.spec.js
│   └── example.spec.js
│
├── Test-Cases/
│
├── Test-Execution/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.js
├── package.json
└── README.md
```

## Automated Test Coverage

| Module | Test Cases |
|---|---:|
| Login | 10 |
| Products | 10 |
| Shopping Cart | 10 |
| Checkout | 10 |
| Navigation | 10 |
| **Total Functional Tests** | **50** |

### Additional Tests

- 3 Page Object Model validation tests.
- 2 Playwright example tests.

## Test Execution Results

**Latest full test execution:**

| Metric | Result |
|---|---:|
| Total Tests | 55 |
| Passed | 55 |
| Failed | 0 |
| Pass Rate | 100% |
| Execution Time | 52.0 seconds |

**Status: All tests passed successfully.**

## Page Object Model Architecture

The project uses the Page Object Model design pattern to improve test maintainability, readability, and reusability.

Each page class encapsulates:
- Page locators.
- User interactions.
- Reusable page methods.

Implemented Page Objects:
- LoginPage
- ProductsPage
- CartPage
- CheckoutPage
- NavigationPage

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

### 5. Run all tests

```bash
npx playwright test
```

### 6. Run tests on Chromium

```bash
npx playwright test --project=chromium
```

### 7. Run tests with one worker

```bash
npx playwright test --project=chromium --workers=1
```

### 8. Open the HTML report

```bash
npx playwright show-report
```

## Project Objectives

- Practice automated functional testing.
- Apply Page Object Model architecture.
- Improve JavaScript and Playwright skills.
- Validate critical e-commerce workflows.
- Build a practical QA Automation portfolio.

## Author

**Adnane Salmi**

GitHub: https://github.com/Salmi-Adnane

LinkedIn: https://www.linkedin.com/in/salmi-adnane/

---

*This project was developed for educational and portfolio purposes using the SauceDemo demo application.*