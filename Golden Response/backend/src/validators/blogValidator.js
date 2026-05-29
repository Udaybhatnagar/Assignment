import { z } from 'zod';

export const createBlogSchema = z.object({
  title: z.string().min(5),
  description: z.string().optional(),
  content: z.string().optional(),
  categories: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  coverUrl: z.string().url().optional(),
  status: z.enum(['draft', 'published']).optional()
});
