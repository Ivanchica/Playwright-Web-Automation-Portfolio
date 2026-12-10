# Bug Reports

## BUG-001: Shopping cart icon misaligned in header for `visual_user`

* **Application:** SauceDemo (`https://saucedemo.com`)
* **Severity:** Low (Visual / UI layout defect)
* **Priority:** Medium
* **Environment:** Windows 10, Desktop Chromium (1280×720)
* **Automated Regression Test:** [`tests/public/saucedemo-visual.spec.ts`](../tests/public/saucedemo-visual.spec.ts) (tracked via `test.fail()`)

### Description
When logging in as `visual_user`, the shopping cart icon inside the top navigation header (`#header_container`) is shifted out of its expected right-aligned position compared to `standard_user`.

### Steps to Reproduce
1. Navigate to `https://saucedemo.com`.
2. Enter username `visual_user` and password `secret_sauce`.
3. Click **Login** to load `/inventory.html`.
4. Observe the top header bar (`#header_container`).

### Expected Result
The shopping cart icon should align cleanly to the far right edge of the header, matching the `standard_user` baseline layout.

### Actual Result
The shopping cart icon is displaced horizontally and vertically from its standard position in the header.

### Visual Regression Evidence (Playwright)

| Expected (`standard_user` baseline) | Actual (`visual_user`) | Pixel Diff |
| :---: | :---: | :---: |
| ![Expected Header](images/bug-001-inventory-header-expected.png) | ![Actual Header](images/bug-001-inventory-header-actual.png) | ![Pixel Diff](images/bug-001-inventory-header-diff.png) |
