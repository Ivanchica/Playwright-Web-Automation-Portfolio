// Schema matching the DummyJSON /users endpoint structure
// https://dummyjson.com

import { z } from 'zod';

export const UserSchema = z.object({
  id: z.number(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  username: z.string(),
  email: z.email(),
  address: z.object({
    city: z.string(),
  }),
});