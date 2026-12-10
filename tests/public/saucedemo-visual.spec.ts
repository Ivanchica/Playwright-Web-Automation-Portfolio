import { test , expect } from '../../fixtures/base.fixture';

test.describe('SauceDemo - Header Visual Regression', () => {
    // Skip OS-dependent pixel comparison on Linux CI; run locally on Windows
    test.skip(!!process.env.CI, 'Visual snapshots are baselined on Windows');

    test('standard_user establishes clean header baseline', async ({ page, loginPage, inventoryPage }) => {
        const username = process.env.SAUCEDEMO_STANDARD_USER;
        const password = process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH;

        if (!username || !password) {
        throw new Error('Missing environment variables for login credentials - SAUCEDEMO_STANDARD_USER and SAUCEDEMO_PASSWORD_HAPPY_PATH!');
        }

        await loginPage.goto();
        await loginPage.fillCredentials(username, password);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // Target ONLY the top header (menu button, Swag Labs logo, cart icon, and secondary title bar)
        await expect(inventoryPage.headerContainer).toBeVisible();
        await expect(inventoryPage.headerContainer).toHaveScreenshot('inventory-header.png');
    });

    test('visual_user header reveals misaligned cart icon', async ({ page, loginPage, inventoryPage }) => {
        // Marks this test as an expected failure until the known UI bug is fixed
        test.fail(true, 'BUG-001: Shopping cart icon is misaligned in header for visual_user');

        const username = process.env.SAUCEDEMO_VISUAL_USER;
        const password = process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH;

        if (!username || !password) {
        throw new Error('Missing environment variables for login credentials - SAUCEDEMO_VISUAL_USER and SAUCEDEMO_PASSWORD_HAPPY_PATH!');
        }

        await loginPage.goto();
        await loginPage.fillCredentials(username, password);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        await expect(inventoryPage.headerContainer).toBeVisible();
        // const header = page.locator('#header_container');
        // await expect(header).toBeVisible();

        // Compares visual_user's header against standard_user's 'inventory-header.png' baseline
        // This assertion will fail on the pixel diff, which satisfies test.fail()
        await expect(inventoryPage.headerContainer).toHaveScreenshot('inventory-header.png');
    });
});

