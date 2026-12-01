# Playwright Automation Testing

## Project Overview
This project contains automated UI tests for the login functionality of a web application using Playwright.

The purpose of this project is to practice software testing concepts and verify that the login functionality works as expected.

## Technologies Used
- JavaScript
- Playwright
- Node.js

## Test Scenarios

The project includes three test scenarios:

1. **Valid Login:** Verify that a user can log in with valid credentials.
2. **Invalid Password:** Verify that an error message appears when an incorrect password is entered.
3. **Empty Login Fields:** Verify that the application displays an error when the login fields are empty.

## Cross-Browser Testing
All test scenarios are executed across three browsers:

- Chromium
- Firefox
- WebKit

## Test Results
- Total test executions: 9
- Passed: 9
- Failed: 0

All tests passed successfully.

## How to Run the Tests

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

View the HTML report:

```bash
npx playwright show-report
```