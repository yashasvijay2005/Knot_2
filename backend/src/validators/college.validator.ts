import { z } from 'zod';

export const createCollegeSchema = z.object({
  name: z.string().min(2, 'College name must be at least 2 characters long'),
  domain: z.string().min(3, 'Domain must be at least 3 characters long'),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
});

export type CreateCollegeInput = z.infer<typeof createCollegeSchema>;