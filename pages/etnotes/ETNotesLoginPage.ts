/**
 * @fileoverview Page Object Model for the ExpandTesting Notes React application
 */

import { Page, Locator, expect } from '@playwright/test';

const NOTES_APP_URL = 'https://practice.expandtesting.com/notes/app';

export class ETNotesLoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly alertMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('login-email');
    this.passwordInput = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-submit');
    this.alertMessage = page.getByTestId('alert-message');
  }

  async goto(): Promise<void> {
    await this.page.goto(`${NOTES_APP_URL}/login`);
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}