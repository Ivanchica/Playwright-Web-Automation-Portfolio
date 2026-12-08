/**
 * @fileoverview Zod schemas for validating ExpandTesting Notes API responses.
 */

import { z } from 'zod';

export const NoteSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  description: z.string(),
  category: z.enum(['Home', 'Work', 'Personal']),
  completed: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
  user_id: z.string(),
});

export const SingleNoteResponseSchema = z.object({
  success: z.literal(true),
  status: z.number(),
  message: z.string(),
  data: NoteSchema,
});
