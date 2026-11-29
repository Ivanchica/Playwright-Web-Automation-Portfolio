# 🎭 Playwright Automation Project
[![Playwright Tests](https://github.com/Ivanchica/Playwright-Web-Automation-Portfolio/actions/workflows/playwright.yml/badge.svg?branch=main&event=push)](https://github.com/Ivanchica/Playwright-Web-Automation-Portfolio/actions/workflows/playwright.yml)

Personal QA automation portfolio built with **Playwright** and **TypeScript**. It covers basic UI flows, cross-browser/mobile checks, and API tests.

## 📁 Project Structure

```text
tests/
├── api/             # API tests (validates status codes and headers, 
|                    # JSON structure, and data types via UserSchema)
├── public/          # Login tests (valid and invalid login scenarios)
└── authenticated/   # E2E shopping cart test (reuses saved login state)
```

## 🌐 Browsers & Devices Covered

To keep test runs fast while still checking different browsers and screen sizes, tests are split into separate projects in `playwright.config.ts`:

* **API (`api`):** Runs headless API checks without launching a browser.
* **Public Login Tests (`tests/public`):** Runs across **Desktop Chrome**, **Desktop Firefox**, **Desktop Safari (WebKit)**, **Mobile Chrome (Pixel 7)**, and **Mobile Safari (iPhone 15)** to catch layout or browser issues early.
* **Authenticated Cart Flow (`tests/authenticated`):** Runs on **Desktop Chrome** and **Mobile Safari (iPhone 15)**. It uses a saved login session (`storageState`) so tests don't have to log in from scratch every time.

*(Note: Playwright emulates mobile screen sizes and touch events, which is great for automated checks, while real devices are still needed for testing real hardware performance.)*

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Install Playwright Browsers
```bash
npx playwright install
```

## 🧪 Running Tests

* **Run all tests:**
  ```bash
  npx playwright test
  ```
* **Open Playwright UI Mode (great for watching and debugging tests):**
  ```bash
  npx playwright test --ui
  ```
* **Open the test report:**
  ```bash
  npx playwright show-report
  ```

### Run Specific Projects
* **API tests:**
  * `npx playwright test --project=api`
* **Desktop login tests:**
  * `npx playwright test --project="public chromium"`
  * `npx playwright test --project="public firefox"`
  * `npx playwright test --project="public webkit"`
* **Mobile login tests:**
  * `npx playwright test --project="Public Mobile Safari"`
  * `npx playwright test --project="Public Mobile Chrome"`
* **Desktop cart flow:**
  * `npx playwright test --project="authenticated chromium"`
* **Mobile cart flow:**
  * `npx playwright test --project="Authenticated Mobile Safari"`

## ⚙️ Automated Runs (GitHub Actions)

Tests run automatically via GitHub Actions on every push or pull request to `main`:
* Installs Chrome, Firefox, and Safari (WebKit) on Ubuntu.
* Uses GitHub Secrets to keep test login credentials safe.
* Uploads the HTML test report so failed runs can be inspected easily.