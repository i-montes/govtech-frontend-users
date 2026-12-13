import { z } from 'zod';
const mode = z.enum(['demo', 'api']).parse(import.meta.env.PUBLIC_DATA_MODE || 'demo');
const envSchema = z.object({ PUBLIC_API_URL: z.url(), PUBLIC_DATA_MODE: z.enum(['demo', 'api']) });
export const env = envSchema.parse({ PUBLIC_API_URL: import.meta.env.PUBLIC_API_URL || (mode === 'demo' ? 'http://localhost:3000' : undefined), PUBLIC_DATA_MODE: mode });
