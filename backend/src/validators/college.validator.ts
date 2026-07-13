import { z } from 'zod';

export const registerCollegeSchema = z.object({
  name: z.string().min(2),
  domain: z.string().min(3),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
});
