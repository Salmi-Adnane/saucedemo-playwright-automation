
# Login – Automated Test Cases

## Project Information

| Field | Details |
|---|---|
| Project | SauceDemo Playwright Automation |
| Module | Login |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Browser | Chromium |
| Total Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |

## Test Cases

| Test Case ID | Test Scenario | Test Data | Expected Result |
|---|---|---|---|
| TC_LOGIN_001 | Valid Login | standard_user / secret_sauce | User is redirected to Products page |
| TC_LOGIN_002 | Locked Out User | locked_out_user / secret_sauce | Locked out error is displayed |
| TC_LOGIN_003 | Invalid Username | wrong_user / secret_sauce | Invalid credentials error is displayed |
| TC_LOGIN_004 | Invalid Password | standard_user / wrong_password | Invalid credentials error is displayed |
| TC_LOGIN_005 | Invalid Username and Password | wrong_user / wrong_password | Invalid credentials error is displayed |
| TC_LOGIN_006 | Empty Username | Empty / secret_sauce | Username required error is displayed |
| TC_LOGIN_007 | Empty Password | standard_user / Empty | Password required error is displayed |
| TC_LOGIN_008 | Empty Username and Password | Empty / Empty | Username required error is displayed |
| TC_LOGIN_009 | Uppercase Username | STANDARD_USER / secret_sauce | Login is rejected |
| TC_LOGIN_010 | Uppercase Password | standard_user / SECRET_SAUCE | Login is rejected |

## Execution Summary

All 10 login test cases were executed successfully using Playwright with Chromium.

- Total: 10
- Passed: 10
- Failed: 0
- Pass Rate: 100%

**Note:** These results represent the actual execution results obtained during this project.
