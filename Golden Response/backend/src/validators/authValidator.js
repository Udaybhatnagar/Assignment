import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2),
  username: z.string().min(3).regex(/^[a-zA-Z0-9_-]+$/),
  email: z.string().email(),
  password: z.string().min(8)
});

export const loginSchema = z.object({
  emailOrUsername: z.string().min(3),
  password: z.string().min(1)
});
