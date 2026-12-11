import { test , expect } from '../../fixtures/base.fixture';
import { INVALID_LOGIN_SCENARIOS } from '../../test-data/login.data';


test.describe('Login - Negative Scenarios', () => {
  for (const data of INVALID_LOGIN_SCENARIOS) {
    test(`displays error for ${data.scenario}`, async ({ page, loginPage }) => {
      // const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.fillCredentials(data.username, data.password);

      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(data.expectedError);
      await expect(page).toHaveURL('https://www.saucedemo.com');
    });
  }

  test('allows dismissing the error banner', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.fillCredentials('', '');
    await expect(loginPage.errorMessage).toBeVisible();

    await loginPage.dismissErrorBanner();
    await expect(loginPage.errorMessage).toBeHidden();
  });
});
