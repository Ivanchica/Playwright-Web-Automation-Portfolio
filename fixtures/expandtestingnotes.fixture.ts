/**
 * @fileoverview Custom Playwright fixtures for stateful Notes API tests.
 * Handles isolated APIRequestContext creation, data seeding, and account teardown.
 * 
 * Creates an isolated API context pointed at https://practice.expandtesting.com, 
 * injects the seeded user and note into the test expandtestingnotes.api.spec.ts, 
 * and handles cleanup automatically.
 */

import {
  test as base,
  request as playwrightRequest,
  APIRequestContext,
} from '@playwright/test';
import { NotesFactory, SeededUser, SeededNote } from '../factories/expandtestingnotes.factory';

type NotesFixtures = {
  notesApi: APIRequestContext;
  notesFactory: NotesFactory;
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

  // 3. Seeds a fresh user + auth token, and deletes the account post-test
  seededUser: async ({ notesFactory }, use) => {
    const user = await notesFactory.createAuthenticatedUser();
    await use(user);
    await notesFactory.deleteAccount(user.token);
  },

  // 4. Seeds a default note owned by the seededUser
  seededNote: async ({ notesFactory, seededUser }, use) => {
    const note = await notesFactory.createNote(seededUser.token);
    await use(note);
  },
});

export { expect } from '@playwright/test';
