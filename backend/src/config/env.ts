import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  CLIENT_URL: z.string().url().default('http://localhost:5173'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL es requerido'),
  JWT_SECRET: z.string().min(12, 'JWT_SECRET debe tener al menos 12 caracteres'),
  JWT_EXPIRES_IN: z.string().default('1d'),
  BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(8).max(14).default(10)
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  CLIENT_URL: process.env.CLIENT_URL,
  DATABASE_URL: process.env.DATABASE_URL?.trim(),
  JWT_SECRET: process.env.JWT_SECRET?.trim(),
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN?.trim(),
  BCRYPT_SALT_ROUNDS: process.env.BCRYPT_SALT_ROUNDS
});
