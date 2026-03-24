# Saucedemo Playwright Automation Framework

A professional test automation framework built with Playwright and JavaScript.

## Framework Structure
- **Page Object Model** — Separate classes for each page
- **Custom Fixtures** — Reusable login across all tests
- **API Testing** — REST API tests using Playwright request
- **Test Data Management** — Centralized JSON test data
- **Environment Config** — Dynamic baseURL management

## Tech Stack
- Playwright
- JavaScript
- Node.js

## Test Coverage
- Login Tests (valid, invalid, locked user)
- Products Tests (add to cart, navigation)
- Checkout Tests (end to end purchase flow)
- API Tests (GET, POST, DELETE)

## How To Run

### Install dependencies
npm install
npx playwright install

### Run all tests
npx playwright test

### Run specific test file
npx playwright test login.spec.js

### Run with headed browser
npx playwright test --headed

### View HTML report
npx playwright show-report

### Run on different environment
BASE_URL=https://staging.example.com npx playwright test