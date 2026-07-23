import { z } from 'zod';

export const createCollegeValidator = z.object({
  name: z.string().min(2),
  domain: z.string().min(2),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
});

export const updateCollegeValidator = createCollegeValidator.partial();

export type CreateCollegeInput = z.infer<typeof createCollegeValidator>;
export type UpdateCollegeInput = z.infer<typeof updateCollegeValidator>;
