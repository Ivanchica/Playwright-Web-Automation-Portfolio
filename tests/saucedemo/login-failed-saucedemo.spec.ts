// loginPage, inventoryPage, cartPage and checkoutPage are declared in fixtures
import { test , expect } from '../../fixtures/saucedemo.fixture';


test('Customer login - Sad Path scenario', async ({ page, loginPage }) => {
  const username = process.env.SAUCEDEMO_STANDARD_USER;
  const password = "wrong_password_1234";

  if (!username) {
    throw new Error('Missing environment variable for login credentials - SAUCEDEMO_STANDARD_USER!');
  }

  await loginPage.goto();
  await loginPage.fillCredentials(username, password);

  await expect(page).toHaveURL(/saucedemo\.com/);
  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
})
