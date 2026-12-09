/**
 * @fileoverview Custom Playwright fixtures for stateful ExpandTesting Notes API and hybrid UI tests.
 * Handles isolated APIRequestContext creation, data seeding, and account teardown.
 * 
 * Creates an isolated APIRequestContext, 
 * (POM) injects the seeded user and note into the test expandtestingnotes.api.spec.ts, 
 * and handles cleanup automatically.
 * https://practice.expandtesting.com
 */

import {
  test as base,
  request as playwrightRequest,
  APIRequestContext,
} from '@playwright/test';
import { NotesFactory, SeededUser, SeededNote } from '../factories/expandtestingnotes.factory';
import { ExpandTestingNotesPage } from '../pages/ExpandTestingNotesPage';

type NotesFixtures = {
  notesApi: APIRequestContext;
  notesFactory: NotesFactory;
  expandTestingNotesPage: ExpandTestingNotesPage;
  seededUser: SeededUser;
  seededNote: SeededNote;
};

export const test = base.extend<NotesFixtures>({
  // 1. Isolated API client scoped to ExpandTesting
  notesApi: async ({}, use) => {
    const apiContext = await playwrightRequest.newContext({
      baseURL: 'https://practice.expandtesting.com',
    });
    await use(apiContext);
    await apiContext.dispose();
  },

  // 2. Factory instance
  notesFactory: async ({ notesApi }, use) => {
    await use(new NotesFactory(notesApi));
  },

  // 3. Page instance
  expandTestingNotesPage: async ({ page }, use) => {
    await use(new ExpandTestingNotesPage(page));
  },

  // 4. Seeds a fresh user + auth token, and deletes the account post-test
  seededUser: async ({ page, notesFactory }, use) => {
    // Create a user via API
    const user = await notesFactory.createAuthenticatedUser();
    // Inject the token into localStorage before any page loads
    await page.addInitScript((token) => {
      window.localStorage.setItem('token', token);
    }, user.token);
    // Hand the authenticated user to the test
    await use(user);
    // Clean up after the test finishes
    await notesFactory.deleteAccount(user.token);
  },

  // 5. Seeds a default note owned by the seededUser
  seededNote: async ({ notesFactory, seededUser }, use) => {
    const note = await notesFactory.createNote(seededUser.token);
    await use(note);
  },
});

export { expect } from '@playwright/test';
