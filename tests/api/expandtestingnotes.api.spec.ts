/**
 * @fileoverview Stateful CRUD validation tests for the ExpandTesting Notes API.
 * Relies on fixtures/notes.fixture.ts for pre-test user/note seeding and cleanup.
 */

import { test, expect } from '../../fixtures/expandtestingnotes.fixture';
import { SingleNoteResponseSchema } from '../schemas/expandtestingnotes.schema';

test.describe('Notes API - Stateful CRUD with Data Seeding', () => {
  test('retrieves a pre-seeded note by ID', async ({
    notesApi,
    seededUser,
    seededNote,
  }) => {
    const response = await notesApi.get(`/notes/api/notes/${seededNote.id}`, {
      headers: { 'x-auth-token': seededUser.token },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    const parsed = SingleNoteResponseSchema.parse(body);
    expect(parsed.data.id).toBe(seededNote.id);
  });

  test('updates a pre-seeded note and persists changes', async ({
    notesApi,
    seededUser,
    seededNote,
  }) => {
    const updatedPayload = {
      title: 'Updated Note Title',
      description: 'Updated via PUT request',
      category: 'Personal',
      completed: true,
    };

    const updateRes = await notesApi.put(`/notes/api/notes/${seededNote.id}`, {
      headers: { 'x-auth-token': seededUser.token },
      data: updatedPayload,
    });

    expect(updateRes.status()).toBe(200);
    const body = await updateRes.json();
    expect(body.data.title).toBe(updatedPayload.title);
    expect(body.data.completed).toBe(true);
  });
});
