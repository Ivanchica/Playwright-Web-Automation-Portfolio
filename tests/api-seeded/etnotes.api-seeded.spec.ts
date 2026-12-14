/**
 * @fileoverview Hybrid E2E test with API data seeding, localStorage auth injection,
 * and POM-based UI assertions on ExpandTesting Notes.
 */

import { mergeTests } from '@playwright/test';
import { test as apiTest } from '../../fixtures/etnotes-api.fixture';
import { test as uiTest, expect } from '../../fixtures/etnotes-ui.fixture';

const test = mergeTests ( apiTest, uiTest );

test.describe('Notes App - API Seeded UI Flow', () => {
  test('displays API-seeded note on dashboard without UI login', async ({
    etNotesNotesPage,
    seededNote,
  }) => {
    await etNotesNotesPage.goto();
    await etNotesNotesPage.expectNoteVisible(seededNote.title, seededNote.description);

  });

  test('filters out non-matching notes via search', async ({
    etNotesNotesPage,
    seededNote,
  }) => {
    await etNotesNotesPage.goto();
    await etNotesNotesPage.searchNotes('NonExistentQuery123456');
    await etNotesNotesPage.expectNoteHidden(seededNote.title);
  });
});
