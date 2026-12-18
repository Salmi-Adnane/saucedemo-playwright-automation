
# SauceDemo – Playwright Automation Testing

## Project Overview

This project demonstrates practical skills in **Web UI Automation Testing** using Playwright and JavaScript.

The objective is to automate and validate the main functionalities of the SauceDemo web application through positive and negative test scenarios.

**Application Under Test:** https://www.saucedemo.com/

## Technologies & Tools

- Playwright
- JavaScript
- Node.js
- Chromium
- Visual Studio Code
- Git & GitHub
- GitHub Actions

## Project Structure

```text
SauceDemo_Playwright_Automation/
│
├── tests/
│   ├── example.spec.js
│   ├── login.spec.js
│   └── products.spec.js
│
├── Test-Cases/
│   ├── Login_Test_Cases.md
│   └── Products_Test_Cases.md
│
├── Test-Execution/
│   ├── Login_Execution_Report.md
│   └── Products_Execution_Report.md
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.js
├── package.json
├── .gitignore
└── README.md
```

## Automated Test Coverage

### 1. Login Module

The Login module includes 10 automated test cases:

1. Valid Login
2. Locked Out User
3. Invalid Username
4. Invalid Password
5. Invalid Username and Password
6. Empty Username
7. Empty Password
8. Empty Username and Password
9. Uppercase Username
10. Uppercase Password

**Execution Results:**

| Metric | Result |
|---|---:|
| Total Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |

### 2. Products Module

The Products module includes 10 automated test cases:

1. Verify Products Page
2. Verify Products Count
3. Sort Products by Name A to Z
4. Sort Products by Name Z to A
5. Sort Products by Price Low to High
6. Sort Products by Price High to Low
7. Add Product to Cart
8. Remove Product from Cart
9. Add Two Products to Cart
10. Open Product Details

**Execution Results:**

| Metric | Result |
|---|---:|
| Total Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |

## Overall Test Execution Results

| Metric | Result |
|---|---:|
| Total Test Cases | 20 |
| Passed | 20 |
| Failed | 0 |
| Overall Pass Rate | 100% |

## How to Run the Tests

Install dependencies:

```bash
npm install
```

Run Login tests:

```bash
npx playwright test tests/login.spec.js --project=chromium
```

Run Products tests:

```bash
npx playwright test tests/products.spec.js --project=chromium --workers=1
```

Run all tests:

```bash
npx playwright test --project=chromium --workers=1
```

Open the HTML report:

```bash
npx playwright show-report
```

## Test Documentation

### Login Module
- [Login Test Cases](Test-Cases/Login_Test_Cases.md)
- [Login Execution Report](Test-Execution/Login_Execution_Report.md)

### Products Module
- [Products Test Cases](Test-Cases/Products_Test_Cases.md)
- [Products Execution Report](Test-Execution/Products_Execution_Report.md)

## Author

**Adnane Salmi**

GitHub: https://github.com/Salmi-Adnane

LinkedIn: https://www.linkedin.com/in/salmi-adnane/

---

This project is part of my practical journey in Software Testing, Functional QA, and Test Automation using Playwright and JavaScript.
