/**
 * @fileoverview API Factory for seeding users, auth tokens, and notes
 * against the ExpandTesting Notes REST API.
 * 
 * Encapsulates all API calls (register, login, createNote, deleteAccount) 
 * and payload generation (user data: name, email, password)
 */

import { APIRequestContext, expect } from '@playwright/test';

export interface SeededUser {
  id: string;
  name: string;
  email: string;
  password: string;
  token: string;
}

export interface SeededNote {
  id: string;
  title: string;
  description: string;
  category: 'Home' | 'Work' | 'Personal';
  completed: boolean;
}

export class NotesFactory {
  constructor(private request: APIRequestContext) {}

  async createAuthenticatedUser(): Promise<SeededUser> {
    const uniqueSuffix = `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const userPayload = {
      name: `QA User ${uniqueSuffix}`,
      email: `qa.seed.${uniqueSuffix}@example.com`,
      password: 'Password123!',
    };

    // 1. Register user
    const registerRes = await this.request.post('/notes/api/users/register', {
      data: userPayload,
    });
    expect(registerRes.status()).toBe(201);
    const registerBody = await registerRes.json();

    // 2. Login to retrieve x-auth-token
    const loginRes = await this.request.post('/notes/api/users/login', {
      data: {
        email: userPayload.email,
        password: userPayload.password,
      },
    });
    expect(loginRes.status()).toBe(200);
    const loginBody = await loginRes.json();

    return {
      id: registerBody.data.id,
      name: userPayload.name,
      email: userPayload.email,
      password: userPayload.password,
      token: loginBody.data.token,
    };
  }

  async createNote(
    token: string,
    overrides: Partial<Omit<SeededNote, 'id'>> = {}
  ): Promise<SeededNote> {
    const notePayload = {
      title: 'Seeded Portfolio Note',
      description: 'Created via Playwright API fixture before test execution.',
      category: 'Work' as const,
      ...overrides,
    };

    const response = await this.request.post('/notes/api/notes', {
      headers: { 'x-auth-token': token },
      data: notePayload,
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    return body.data;
  }

  // Automatically called after the browser closes, leaving zero test accounts on the server.
  async deleteAccount(token: string): Promise<void> {
    const response = await this.request.delete('/notes/api/users/delete-account', {
      headers: { 'x-auth-token': token },
    });
    expect(response.status()).toBe(200);
  }
}
