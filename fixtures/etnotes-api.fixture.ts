/**
 * @fileoverview Custom Playwright fixtures for stateful ExpandTesting Notes API and hybrid UI tests.
 * Handles isolated APIRequestContext creation, data seeding, and account teardown.
 * 
 * Creates an isolated APIRequestContext, 
 * (POM) injects the seeded user and note into the test etnotes.api.spec.ts, 
 * and handles cleanup automatically.
 * https://practice.expandtesting.com
 */

import {
  test as base,
  request as playwrightRequest,
  APIRequestContext,
} from '@playwright/test';
import { NotesFactory, SeededUser, SeededNote } from '../factories/etnotes.factory';

type EtNotesApiFixtures = {
  notesApi: APIRequestContext;
  notesFactory: NotesFactory;
  seededUser: SeededUser;
  seededNote: SeededNote;
};

export const test = base.extend<EtNotesApiFixtures>({
  // Isolated API client scoped to ExpandTesting
  notesApi: async ({}, use) => {
    const apiContext = await playwrightRequest.newContext({
      baseURL: 'https://practice.expandtesting.com',
    });
    await use(apiContext);
    await apiContext.dispose();
  },

  // Factory instance
  notesFactory: async ({ notesApi }, use) => {
    await use(new NotesFactory(notesApi));
  },

  // Seeds a fresh user + auth token, and deletes the account post-test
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

  // Seeds a default note owned by the seededUser
  seededNote: async ({ notesFactory, seededUser }, use) => {
    const note = await notesFactory.createNote(seededUser.token);
    await use(note);
  },
});

export { expect } from '@playwright/test';
