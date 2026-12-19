# ShopSphere – End-to-End QA Automation Framework

A comprehensive end-to-end test automation framework built using **Playwright and TypeScript**, designed to validate essential e-commerce application workflows.

## Project Overview

ShopSphere is a QA automation project covering functional, regression, boundary, and end-to-end testing scenarios for an e-commerce application.

The framework follows the Page Object Model (POM) design pattern to improve maintainability, reusability, and readability.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- HTML Reporting
- JSON Reporting

## Application Under Test

Automation Exercise  
https://automationexercise.com/

## Test Coverage

The framework covers 12 functional modules:

1. Registration
2. Login & Authentication
3. Products
4. Shopping Cart
5. Checkout & Order Placement
6. Contact Us
7. Subscription
8. Product Categories & Brands
9. Product Reviews
10. Recommended Items
11. Scroll & Navigation
12. Invoice Download

Additional coverage includes end-to-end shopping journey validation and positive, negative, and boundary test scenarios.

## Framework Architecture

- `pages/` – Page Object Model classes.
- `tests/` – Test specifications organized by module.
- `test-data/` – Test data files.
- `fixtures/` – Shared test fixtures.
- `utils/` – Reusable utilities.
- `scripts/` – Custom reporting generator.
- `playwright-report/` – Playwright HTML reports.
- `pulse-report/` – ShopSphere custom dashboard.
- `test-results/` – Execution results and test artifacts.

## Browser Coverage

- Chromium
- Firefox

WebKit is currently excluded from the configured regression suite.

## Installation

Clone the repository:

```bash
git clone <https://github.com/GundaPrashanth-G/shopsphere-playwright-automation>
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium firefox
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run Chromium:

```bash
npx playwright test --project=chromium
```

Run Firefox:

```bash
npx playwright test --project=firefox
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Reporting

Generate the Playwright HTML report:

```bash
npx playwright show-report
```

Generate the custom ShopSphere Pulse Report:

```bash
node scripts/generate-pulse-report.js
```

The custom dashboard provides execution statistics, test distribution, browser results, and failure analysis.

## Project Highlights

- Page Object Model architecture.
- Reusable page classes and test utilities.
- Modular test organization.
- Positive, negative, and boundary testing.
- End-to-end shopping journey validation.
- Chromium and Firefox regression coverage.
- HTML and JSON execution reports.
- Custom interactive Pulse Report dashboard.

## Author

Prashanth Gunda

QA Automation | Playwright | TypeScript