import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  PORT: z.string().optional(),
  JWT_SECRET: z.string().min(10),
  JWT_EXPIRE: z.union([
    z.literal('7d'),
    z.literal('1d'),
    z.literal('1h'),
    z.literal('30m'),
    z.literal('15m'),
  ]).default('7d'),
  COOKIE_EXPIRE: z.string().default('7'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:', parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;