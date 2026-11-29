# 🎭 Playwright Automation Project
[![Playwright Tests](https://github.com/Ivanchica/Playwright-Web-Automation-Portfolio/actions/workflows/playwright.yml/badge.svg?branch=main&event=push)](https://github.com/Ivanchica/Playwright-Web-Automation-Portfolio/actions/workflows/playwright.yml)

End-to-end testing pipeline infrastructure.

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

### Run All Suites
* **Run all tests (UI + API):**
  ```bash
  npx playwright test
  ```
* **Run in interactive UI Mode:**
  ```bash
  npx playwright test --ui
  ```
* **Debug tests:**
  ```bash
  npx playwright test --debug
  ```

### Run Specific Projects
* **Public UI tests (login happy/sad paths):**
  ```bash
  npx playwright test --project=public
  ```
* **Authenticated UI tests (runs login setup automatically):**
  ```bash
  npx playwright test --project=authenticated
  ```
* **API & Zod schema contract tests (headless, no browser launched):**
  ```bash
  npx playwright test --project=api
  ```