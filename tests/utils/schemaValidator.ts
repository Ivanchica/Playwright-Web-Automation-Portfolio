import { z } from 'zod';
import { expect } from '@playwright/test';

export function validateSchema<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);

  expect(
    result.success,
    `Schema validation failed:\n${JSON.stringify(result.error?.issues, null, 2)}`
  ).toBe(true);

  return result.data as T;
}