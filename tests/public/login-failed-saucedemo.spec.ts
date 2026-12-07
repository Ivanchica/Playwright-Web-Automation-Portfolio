// loginPage, inventoryPage, cartPage and checkoutPage are declared in fixtures
import { test , expect } from '../../fixtures/base.fixture';


test('Customer login - Sad Path scenario', async ({ page, loginPage }) => {
  const username = process.env.SAUCEDEMO_USERNAME;
  const password = process.env.SAUCEDEMO_PASSWORD_SAD_PATH;

  if (!username || !password) {
    throw new Error('Missing environment variables for login credentials - SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD_SAD_PATH!');
  }

  await loginPage.goto();
  await loginPage.fillCredentials(username, password);

  await expect(page).toHaveURL(/saucedemo\.com/);
  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
})
