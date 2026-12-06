import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  const username = process.env.SAUCEDEMO_USERNAME;
  const password = process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH;

  if (!username || !password) {
    throw new Error('Missing variables from .env - SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD_HAPPY_PATH!');
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.fillCredentials(username, password);

  // Wait until the page receives the cookies.
  await page.waitForURL('https://www.saucedemo.com/inventory.html');
  await expect(loginPage.inventoryHeaderTitle).toBeVisible();
  await expect(loginPage.inventoryHeaderTitle).toHaveText('Swag Labs');
  // End of authentication steps.
  await page.context().storageState({ path: authFile });
});
