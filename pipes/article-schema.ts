import { z } from 'zod';

export const createArticlesSchema = z
  .object({
    title: z.string('Field is required.'),
    description: z.string().nullable(),
    categoryId: z.string('Field is required.'),
  })
  .required();

export type CreateArticlesDto = z.infer<typeof createArticlesSchema>;
