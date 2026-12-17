
# SauceDemo – Playwright Automation Testing

## Project Overview

This project demonstrates practical skills in **Web UI Automation Testing** using Playwright and JavaScript.

The objective is to automate the Login functionality of the SauceDemo web application and validate positive and negative login scenarios.

**Application Under Test:** https://www.saucedemo.com/

## Technologies & Tools

- Playwright
- JavaScript
- Node.js
- Chromium
- Visual Studio Code

## Project Structure

```text
SauceDemo_Playwright_Automation/
│
├── tests/
│   ├── example.spec.js
│   └── login.spec.js
│
├── Test-Cases/
│   └── Login_Test_Cases.md
│
├── Test-Execution/
│   └── Login_Execution_Report.md
│
├── playwright.config.js
├── package.json
└── README.md
```

## Automated Test Coverage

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

## Test Execution Results

| Metric | Result |
|---|---:|
| Total Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |

## How to Run the Tests

Install dependencies:

```bash
npm install
```

Run Login tests using Chromium:

```bash
npx playwright test tests/login.spec.js --project=chromium
```

Open the HTML report:

```bash
npx playwright show-report
```

## Test Documentation

- [Login Test Cases](Test-Cases/Login_Test_Cases.md)
- [Login Execution Report](Test-Execution/Login_Execution_Report.md)

## Author

**Adnane Salmi**

GitHub: https://github.com/Salmi-Adnane

LinkedIn: https://www.linkedin.com/in/salmi-adnane/

---

This project is part of my practical journey in Software Testing, Functional QA, and Test Automation.
