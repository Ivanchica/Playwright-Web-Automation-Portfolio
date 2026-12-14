/**
 * @fileoverview Page Object Model for the ExpandTesting Notes React application
 */

import { Page, Locator, expect } from '@playwright/test';

const NOTES_APP_URL = 'https://practice.expandtesting.com/notes/app';

export class ETNotesRegisterPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordConfirmInput: Locator;
  readonly nameInput: Locator;
  readonly registerButton: Locator;
  readonly registerAlert: Locator;
  readonly gotoLoginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('register-email');
    this.passwordInput = page.getByTestId('register-password');
    this.passwordConfirmInput = page.getByTestId('register-confirm-password');
    this.nameInput = page.getByTestId('register-name');
    this.registerButton = page.getByTestId('register-submit');
    this.registerAlert = page.locator('.alert.alert-success');
    this.gotoLoginButton = page.getByTestId('login-view');
  }

  async goto(): Promise<void> {
    await this.page.goto(`${NOTES_APP_URL}/register`);
  }

  async register(email: string, password: string, name: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.passwordConfirmInput.fill(password);
    await this.nameInput.fill(name);
    await this.registerButton.click();
  }

  async gotoLogin(): Promise<void> {
    await this.gotoLoginButton.click();
  }
}