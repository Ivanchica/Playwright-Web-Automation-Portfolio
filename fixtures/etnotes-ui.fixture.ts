/**
 * @fileoverview Custom Playwright fixtures for ExpandTesting Notes hybrid UI tests.
 * Handles account teardown.
 * https://practice.expandtesting.com
 */

import { test as base } from '@playwright/test';
// import { NotesFactory, SeededUser, SeededNote } from '../factories/etnotes.factory';
import { ETNotesLoginPage } from '../pages/etnotes/ETNotesLoginPage';
import { ETNotesRegisterPage } from '../pages/etnotes/ETNotesRegisterPage';
import { ETNotesNotesPage } from '../pages/etnotes/ETNotesNotesPage';
import { ETNotesProfilePage } from '../pages/etnotes/ETNotesProfilePage';

type EtNotesUiFixtures = {
  etNotesLoginPage: ETNotesLoginPage;
  etNotesRegisterPage: ETNotesRegisterPage;
  etNotesNotesPage: ETNotesNotesPage;
  etNotesProfilePage: ETNotesProfilePage;
};

export const test = base.extend<EtNotesUiFixtures>({
  // Runs only when a UI/hybrid test uses `page` or a Page Object
  page: async ({ page }, use) => {
    // Block ads
    await page.route('**/*', (route) => {
        const url = route.request().url();
        if (
            url.includes('doubleclick.net') ||
            url.includes('googlesyndication.com') ||
            url.includes('googleads')
        ) {
          return route.abort();
        }
        return route.continue();
    });

    await use(page);
  },

  // Login Page instance
  etNotesLoginPage: async ({ page }, use) => {
    await use(new ETNotesLoginPage(page));
  },

  // Register Page instance
  etNotesRegisterPage: async ({ page }, use) => {
    await use(new ETNotesRegisterPage(page));
  },

  // Notes Page instance
  etNotesNotesPage: async ({ page }, use) => {
    await use(new ETNotesNotesPage(page));
  },

  // Profile Page instance
  etNotesProfilePage: async ({ page }, use) => {
    await use(new ETNotesProfilePage(page));
  },
});

export { expect } from '@playwright/test';
