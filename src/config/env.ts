import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  JWT_ACCESS_EXPIRY: z.string().default('8h'),
  JWT_REFRESH_EXPIRY: z.string().default('30d'),
  WIZE_API_URL: z.string().url(),
  WIZE_API_KEY: z.string(),
  COINAG_API_URL: z.string().url(),
  COINAG_API_KEY: z.string(),
  COINAG_CVU_ORIGEN: z.string(),
});

const env = envSchema.parse(process.env);

export default env;
