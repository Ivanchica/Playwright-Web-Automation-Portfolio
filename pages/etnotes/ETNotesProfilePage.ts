/**
 * @fileoverview Page Object Model for the ExpandTesting Notes React application
 */

import { Page, Locator, expect } from '@playwright/test';

const NOTES_APP_URL = 'https://practice.expandtesting.com/notes/app';

export class ETNotesProfilePage {
  readonly page: Page;
  readonly deleteAccountButton: Locator;
  readonly deleteConfirmButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.deleteAccountButton = page.getByTestId('delete-account');
    this.deleteConfirmButton = page.getByTestId('note-delete-confirm');
  }

  async goto(): Promise<void> {
    await this.page.goto(`${NOTES_APP_URL}/profile`);
  }

  async deleteAccount(): Promise<void> {
    // Workaround for mobile viewports (Safari/Chrome):
    // Verify first that button is visible (click is not intercepted by sticky header and overlapping elements)
    await this.deleteAccountButton.waitFor({ state: 'visible' });
    // Then click
    await this.deleteAccountButton.dispatchEvent('click');
    await this.deleteConfirmButton.click();
  }
}