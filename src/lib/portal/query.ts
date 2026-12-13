import type { z } from 'zod';
import { useApiQuery } from '@/lib/api/swr';
import { env } from '@/lib/env';
export const isDemo = env.PUBLIC_DATA_MODE === 'demo';
export function usePortalQuery<T>(path: string | null, schema: z.ZodType<T>, fixture: T | undefined) {
 return useApiQuery<T>(isDemo ? null : path, { schema, ...(isDemo ? { fallbackData: fixture } : {}) });
}
export function queryString(filters: Record<string, string | number>) {
 const params = new URLSearchParams();
 for (const [key, value] of Object.entries(filters)) if (value !== '') params.set(key, String(value));
 return params.toString();
}

