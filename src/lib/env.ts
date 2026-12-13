import { z } from 'zod';
const envSchema = z.object({
 PUBLIC_API_URL: z.url(),
 PUBLIC_DEMO_MODE: z.enum(['true', 'false']).transform(value => value === 'true'),
 PUBLIC_WHATSAPP_NUMBER: z.string().regex(/^\d{8,15}$/).optional(),
});
export const env = envSchema.parse({
 PUBLIC_API_URL: import.meta.env.PUBLIC_API_URL || 'https://govtech-backend.i-montes.workers.dev',
 PUBLIC_DEMO_MODE: import.meta.env.PUBLIC_DEMO_MODE || 'false',
 PUBLIC_WHATSAPP_NUMBER: import.meta.env.PUBLIC_WHATSAPP_NUMBER || undefined,
});
