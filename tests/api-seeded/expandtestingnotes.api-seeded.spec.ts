/**
 * @fileoverview Hybrid E2E test combining API data seeding, localStorage auth
 * injection, and POM-based UI assertions on ExpandTesting Notes.
 */

import { test, expect } from '../../fixtures/expandtestingnotes.fixture';

test.describe('Notes App - API Seeded UI Flow', () => {
  test('displays API-seeded note on dashboard without UI login', async ({
    expandTestingNotesPage,
    seededNote,
  }) => {
    await expandTestingNotesPage.gotoNotes();
    await expandTestingNotesPage.expectNoteVisible(seededNote.title, seededNote.description);

  });

  test('filters out non-matching notes via search', async ({
    expandTestingNotesPage,
    seededNote,
  }) => {
    await expandTestingNotesPage.gotoNotes();
    await expandTestingNotesPage.searchNotes('NonExistentQuery123456');
    await expandTestingNotesPage.expectNoteHidden(seededNote.title);
  });
});
