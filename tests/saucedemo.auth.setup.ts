// loginPage, inventoryPage, cartPage and checkoutPage are declared in fixtures
import { test as setup, expect } from '../fixtures/saucedemo.fixture';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page, loginPage }) => {
  const username = process.env.SAUCEDEMO_STANDARD_USER;
  const password = process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH;

  if (!username || !password) {
    throw new Error('Missing variables from .env - SAUCEDEMO_STANDARD_USER and SAUCEDEMO_PASSWORD_HAPPY_PATH!');
  }

  await loginPage.goto();
  await loginPage.fillCredentials(username, password);

  // Wait until the page receives the cookies.
  await page.waitForURL('https://www.saucedemo.com/inventory.html');
  await expect(loginPage.inventoryHeaderTitle).toBeVisible();
  await expect(loginPage.inventoryHeaderTitle).toHaveText('Swag Labs');
  // End of authentication steps.
  await page.context().storageState({ path: authFile });
});
