import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('User can successfully log in and view dashboard', async ({ page }) => {
    // 1. Fetch credentials safely from the environment
    const username = process.env.SAUCEDEMO_USERNAME;
    const password = process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH;
    // Safety check to fail early
    if (!username || !password) {
    throw new Error('Missing environment variables for login credentials - SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD_HAPPY_PATH!');
    }

    // 2. Navigate to login
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // 3. Fill credentials
    await loginPage.fillCredentials(username, password);
    
    // 4. Assert the happy path outcome
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.inventoryHeaderTitle).toHaveText('Swag Labs');
});
