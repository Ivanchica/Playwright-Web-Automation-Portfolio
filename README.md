# 🎭 Playwright Automation Project
[![Playwright Tests (Docker)](https://github.com/Ivanchica/Playwright-Web-Automation-Portfolio/actions/workflows/playwright.yml/badge.svg?branch=main&event=push)](https://github.com/Ivanchica/Playwright-Web-Automation-Portfolio/actions/workflows/playwright.yml)

Personal QA automation portfolio built with **Playwright** and **TypeScript**. It covers basic UI flows, cross-browser/mobile checks, API, visual regression and hybrid tests.

## 🐛 Defect Tracking & Visual Regression Testing

This framework uses Playwright visual regression testing (`toHaveScreenshot()`) alongside clear, reproducible bug reports. Known UI defects are tracked using `test.fail()` so CI builds stay green while alerting the team if anything changes.

- **[BUG-001: Misaligned Shopping Cart Icon (`visual_user`)](docs/BUG_REPORTS.md#bug-001-shopping-cart-icon-misaligned-in-header-for-visual_user)** — Caught via component-level visual comparison against the `standard_user` header baseline.

![BUG-001 Visual Diff Preview](docs/images/bug-001-inventory-header-diff.png)


## 📁 Project Structure

- `docs/`: Developer-ready bug reports and visual regression evidence
- `factories/`: Generates test data via API
- `fixtures/`: Custom Playwright setup and data cleanup
- `pages/`: Page Object Models for UI interactions
- `schemas/`: Zod schemas for API validation
- `test-data/`: Static test inputs
- `tests/`: Contains API, hybrid API-seeded, authenticated, and UI Login / E2E test suites

## ✨ Key Testing Patterns

- **API Data Seeding & Cleanup:** Creates test users and data via API before tests run and deletes them automatically afterward.
- **Factory & Fixture Architecture:** Separates test data creation from test assertions for cleaner, reusable tests.
- **Schema Validation:** Validates API response structures and data types with Zod.
- **Saved Login State:** Reuses browser sessions (`storageState`) to speed up authenticated UI tests.

## 🌐 Browsers & Devices Covered

To keep test runs fast while still checking different browsers and screen sizes, tests are split into separate projects in `playwright.config.ts`:

* **API (`tests/api`):** Runs headless API checks without launching a browser.
* **API-Seeded Hybrid Flow (`tests/api-seeded`):** Runs on **Desktop Chrome**, creating fresh user and note data via API before verifying it in the web UI.
* **Public - UI E2E and Login Tests (`tests/expand-testing-notes`, `tests/saucedemo`, `tests/shopify`):** Runs across **Desktop Chrome**, **Desktop Firefox**, **Desktop Safari (WebKit)**, **Mobile Chrome (Pixel 7)**, and **Mobile Safari (iPhone 15)** to catch layout or browser issues early.
* **Authenticated Cart Flow (`tests/authenticated`):** Runs on **Desktop Chrome** and **Mobile Safari (iPhone 15)**. It uses a saved login session (`storageState`) so tests don't have to log in from scratch every time.

*(Note: Playwright emulates mobile screen sizes and touch events, which is great for automated checks, while real devices are still needed for testing real hardware performance.)*

## 🚀 Getting Started

1. **Install Dependencies:** `npm install`
2. **Install Browsers:** `npx playwright install`
3. **Set Up Environment Variables:** Copy `.env.example` to `.env` and fill in your test credentials: `cp .env.example .env`

## 🧪 Running Tests

- **All tests:** `npx playwright test`
- **UI Mode:** `npx playwright test --ui`
- **HTML Report:** `npx playwright show-report`

### Run Specific Projects
* **API tests:**
  * `npx playwright test --project=api`
* **API-seeded hybrid tests:**
  * `npx playwright test --project="api-seeded chromium"`
* **Desktop E2E, login and visual tests:**
  * `npx playwright test --project="public chromium"`
  * `npx playwright test --project="public firefox"`
  * `npx playwright test --project="public webkit"`
* **Mobile E2E and login tests:**
  * `npx playwright test --project="Public Mobile Safari"`
  * `npx playwright test --project="Public Mobile Chrome"`
* **Desktop cart flow:**
  * `npx playwright test --project="authenticated chromium"`
* **Mobile cart flow:**
  * `npx playwright test --project="Authenticated Mobile Safari"`

### Visual Regression Baselines
* **Update baseline snapshots (using `standard_user`):**
  * `npx playwright test saucedemo-visual.spec.ts -g "standard_user" --update-snapshots`

## ⚙️ Automated Runs (GitHub Actions)

Tests run automatically via GitHub Actions on every push or pull request to `main`:
* Runs tests inside the official Playwright Docker container with pre-installed Chromium, Firefox, and WebKit browsers.
* Uses GitHub Secrets to keep test login credentials safe.
* Uploads the HTML test report so failed runs can be inspected easily.