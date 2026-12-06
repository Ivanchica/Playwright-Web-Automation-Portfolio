import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Customer login - Sad Path scenario', async ({ page }) => {
  const username = process.env.SAUCEDEMO_USERNAME;
  const password = process.env.SAUCEDEMO_PASSWORD_SAD_PATH;

  if (!username || !password) {
    throw new Error('Missing environment variables for login credentials - SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD_SAD_PATH!');
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.fillCredentials(username, password);

  await expect(page).toHaveURL(/saucedemo\.com/);
  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
})
