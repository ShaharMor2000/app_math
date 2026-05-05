import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  MONGODB_URI: z.string().default('mongodb://127.0.0.1:27017/mathcoach'),
  JWT_SECRET: z.string().min(16).default('local-development-secret-change-me'),
  PORT: z.coerce.number().default(4000),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173')
});

export const env = envSchema.parse(process.env);
