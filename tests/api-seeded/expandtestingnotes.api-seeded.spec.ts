/**
 * @fileoverview Hybrid E2E test combining API data seeding, localStorage auth
 * injection, and React UI assertions on ExpandTesting Notes.
 */

import { test, expect } from '../../fixtures/expandtestingnotes.fixture';

test.describe('Notes App - API Seeded UI Flow', () => {
  test('displays API-seeded note on dashboard without UI login', async ({
    page,
    seededUser,
    seededNote,
  }) => {
    // 1. Inject the API token into localStorage before the page loads
    await page.addInitScript((token) => {
      window.localStorage.setItem('token', token);
    }, seededUser.token);

    // 2. Navigate directly to the authenticated app dashboard
    await page.goto('https://practice.expandtesting.com/notes/app');

    // 3. Assert the API-seeded note renders immediately in the UI
    await expect(page.getByText(seededNote.title)).toBeVisible();
    await expect(page.getByText(seededNote.description)).toBeVisible();
  });
});
