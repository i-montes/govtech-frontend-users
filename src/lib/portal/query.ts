import type { z } from 'zod';
import { useApiQuery } from '@/lib/api/swr';
import { env } from '@/lib/env';
export const isDemo = env.PUBLIC_DEMO_MODE;
export function usePortalQuery<T>(path: string | null, schema: z.ZodType<T>) {
 return useApiQuery<T>(path, { schema });
}
export function queryString(filters: Record<string, string | number>) {
 const params = new URLSearchParams();
 for (const [key, value] of Object.entries(filters)) if (value !== '') params.set(key, String(value));
 return params.toString();
}
export function publicPath(path: string, filters: Record<string, string | number> = {}) {
 const query = queryString({ ...filters, ...(isDemo ? { demo: 1 } : {}) });
 return path + (query ? '?' + query : '');
}
