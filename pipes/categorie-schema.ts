import { z } from 'zod';

export const createCategoriesSchema = z
  .object({
    label: z.string(),
  })
  .required();

export type CreateCatDto = z.infer<typeof createCategoriesSchema>;
