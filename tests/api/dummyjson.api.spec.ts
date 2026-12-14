// Test suite covering GET, POST, PUT, PATCH, DELETE, 
// status codes, headers, and Zod schema validation.

import { test, expect } from '@playwright/test';
import { UserSchema } from '../../schemas/dummyjson.schema';
import { validateSchema } from '../../utils/schemaValidator';

test.use({ baseURL: 'https://dummyjson.com' });

test.describe('Users REST API', () => {
  test('GET /users/1 - validates status, headers, and schema', async ({ request }) => {
    const response = await request.get('/users/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    const user = validateSchema(UserSchema, body);
    expect(user.id).toBe(1);
  });

  test('POST /users - creates a resource and returns 201', async ({ request }) => {
    const payload = {
      firstName: 'Chica',
      lastName: 'Tester',
      username: 'chica_qa',
      email: 'chicaqa@example.com',
    };

    const response = await request.post('/users/add', { data: payload });
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toBeDefined();
  });

  test('PUT /users/1 - full resource update', async ({ request }) => {
    // Full update (PUT) using DummyJSON's firstName field
    const putResponse = await request.put('/users/1', {
      data: {
        firstName: 'Chica Updated',
        lastName: 'Tester',
      },
    });
    expect(putResponse.status()).toBe(200);
    expect((await putResponse.json()).firstName).toBe('Chica Updated');
  });

  test('PATCH /users/1 - partial resource updats', async ({ request }) => {
    // Partial update (PATCH)
    const patchResponse = await request.patch('/users/1', {
      data: { email: 'new.chicaqa@example.com' },
    });
    expect(patchResponse.status()).toBe(200);
    expect((await patchResponse.json()).email).toBe('new.chicaqa@example.com');
  });


  test('DELETE /users/1 - removes resource', async ({ request }) => {
    const response = await request.delete('/users/1');
    expect(response.status()).toBe(200);
    expect((await response.json()).isDeleted).toBe(true);
  });

  test('GET /users/9999 - handles 404 negative scenario', async ({ request }) => {
    const response = await request.get('/users/9999');
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.message).toContain('9999');
  });
});