/**
 * @fileoverview Page Object Model for the ExpandTesting Notes React application
 */

import { Page, Locator, expect } from '@playwright/test';

const NOTES_APP_URL = 'https://practice.expandtesting.com/notes/app';

export class ExpandTestingNotesPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('login-email');
    this.passwordInput = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-submit');
    this.searchInput = page.getByTestId('search-input');
    this.searchButton = page.getByTestId('search-btn');
  }

  async gotoLogin(): Promise<void> {
    await this.page.goto(`${NOTES_APP_URL}/login`);
  }

  // Go to notes directly
  async gotoNotes(): Promise<void> {
    await this.page.goto(`${NOTES_APP_URL}`);
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async searchNotes(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async expectNoteVisible(title: string, description: string): Promise<void> {
    await expect(this.page.getByText(title)).toBeVisible();
    await expect(this.page.getByText(description)).toBeVisible();
  }

  async expectNoteHidden(title: string): Promise<void> {
    await expect(this.page.getByText(title)).toBeHidden();
  }
}