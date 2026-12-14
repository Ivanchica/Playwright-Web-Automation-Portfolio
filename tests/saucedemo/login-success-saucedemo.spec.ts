// loginPage, inventoryPage, cartPage and checkoutPage are declared in fixtures
import { test , expect } from '../../fixtures/saucedemo.fixture';

test('User can successfully log in and view dashboard', async ({ page, loginPage }) => {
    // Fetch credentials safely from the environment
    const username = process.env.SAUCEDEMO_STANDARD_USER;
    const password = process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH;
    // Safety check to fail early
    if (!username || !password) {
    throw new Error('Missing environment variables for login credentials - SAUCEDEMO_STANDARD_USER and SAUCEDEMO_PASSWORD_HAPPY_PATH!');
    }

    // Navigate to login
    await loginPage.goto();

    // Fill credentials
    await loginPage.fillCredentials(username, password);
    
    // Assert the happy path outcome
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.inventoryHeaderTitle).toHaveText('Swag Labs');
});
