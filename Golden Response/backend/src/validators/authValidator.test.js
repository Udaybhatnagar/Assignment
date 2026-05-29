import { registerSchema, loginSchema } from './authValidator.js';

test('register schema accepts valid input', async () => {
  const data = { name: 'Alice', username: 'alice123', email: 'a@b.com', password: 'password123' };
  await expect(registerSchema.parseAsync(data)).resolves.toBeDefined();
});

test('register schema rejects short password', async () => {
  const data = { name: 'A', username: 'a', email: 'not-an-email', password: '123' };
  await expect(registerSchema.parseAsync(data)).rejects.toBeDefined();
});
