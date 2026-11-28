import { z } from 'zod';

// Schema matching the DummyJSON /users endpoint structure
// https://dummyjson.com
export const UserSchema = z.object({
  id: z.number(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  username: z.string(),
  email: z.string().email(),
  address: z.object({
    city: z.string(),
  }),
});