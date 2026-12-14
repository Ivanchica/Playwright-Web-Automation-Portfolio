/**
 * @fileoverview Page Object Model for the ExpandTesting Notes React application
 */

import { Page, Locator, expect } from '@playwright/test';

const NOTES_APP_URL = 'https://practice.expandtesting.com/notes/app';

export class ETNotesNotesPage {
  readonly page: Page;
  readonly noteAddButton: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly noteEditButton: Locator;
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly noteSaveButton: Locator;
  readonly noteCardTitle: Locator;
  readonly noteCardDescription: Locator;
  readonly noteDeleteConfirmButton: Locator;
  readonly profileButton: Locator;
  readonly menuToggle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.noteAddButton = page.getByTestId('add-new-note');
    this.searchInput = page.getByTestId('search-input');
    this.searchButton = page.getByTestId('search-btn');
    this.noteEditButton = page.getByTestId('note-edit');
    this.titleInput = page.getByTestId('note-title');
    this.descriptionInput = page.getByTestId('note-description');
    this.noteSaveButton = page.getByTestId('note-submit');
    this.noteCardTitle = page.getByTestId('note-card-title');
    this.noteCardDescription = page.getByTestId('note-card-description');
    this.noteDeleteConfirmButton = page.getByTestId('note-delete-confirm');
    this.profileButton = page.getByTestId('profile');
    this.menuToggle = page.locator('.container-fluid').filter({
      has: this.page.getByTestId('home')}).locator('.navbar-toggler');
  }

  async goto(): Promise<void> {
    await this.page.goto(`${NOTES_APP_URL}`);
  }

  async addNewNote(title: string, description: string): Promise<void> {
    await this.noteAddButton.click();
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.noteSaveButton.click();
  }

  async editNote(newTitle: string, newDescription: string): Promise<void> {
    await this.noteEditButton.click();
    await this.titleInput.fill(newTitle);
    await this.descriptionInput.fill(newDescription);
    await this.noteSaveButton.click();
  }

  async searchNotes(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async deleteNote(noteTitle: string): Promise<void> {
    // Fetch a card with specific title
    const noteCard = this.page.getByTestId('note-card').filter({
      has: this.page.getByTestId('note-card-title').filter({ hasText: noteTitle })
    });
    const deleteButton = noteCard.getByTestId('note-delete');
    // Workaround for mobile viewports (Safari/Chrome):
    // Verify first that button is visible (click is not intercepted by sticky header and overlapping elements)
    await deleteButton.waitFor({ state: 'visible' });
    // Then click
    await deleteButton.dispatchEvent('click');
    await this.noteDeleteConfirmButton.click();
  }

  async expectNoteVisible(title: string, description: string): Promise<void> {
    await expect(this.noteCardTitle.filter({ hasText: title })).toBeVisible();
    await expect(this.noteCardDescription.filter({ hasText: description })).toBeVisible();
  }

  async expectNoteHidden(title: string): Promise<void> {
    await expect(this.noteCardTitle.filter({ hasText: title })).toBeHidden();
  }

  async expectNoteDeleted(title: string): Promise<void> {
    await expect(this.noteCardTitle.filter({ hasText: title })).toHaveCount(0);
  }

  async gotoProfile(): Promise<void> {
    // On mobile or on desktop narrower viewport in windowed mode, Profile button is grouped in hamburger menu
    // Open menu first
    if (await this.menuToggle.isVisible()) {
      // Bypass mobile viewport hit-target interception caused by overlapping sticky/form elements
      await this.menuToggle.waitFor({ state: 'visible' });
      await this.menuToggle.dispatchEvent('click');
    }
    // on desktop fullscreen, menuToggle is hidden so it skips straight to Profile
    await this.profileButton.click();
  }
}