import { sanitizePublicData } from '@/lib/public-data';
import type { z } from 'zod';
import { env } from '@/lib/env';

/** Error HTTP del backend. `status` 0 = fallo de red (sin respuesta). */
export class ApiError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly body?: unknown,
	) {
		super(message);
		this.name = 'ApiError';
	}

	get isNetworkError() {
		return this.status === 0;
	}

	get isUnauthorized() {
		return this.status === 401;
	}
}

type ApiRequestOptions<T> = Omit<RequestInit, 'body'> & {
	/** Se serializa como JSON. */
	body?: unknown;
	/** Si se da, la respuesta se valida y se tipa con este schema. */
	schema?: z.ZodType<T>;
};

/**
 * Único punto de salida HTTP hacia el backend. Nunca uses `fetch` directo en componentes.
 * - Antepone PUBLIC_API_URL y envía cookies (`credentials: 'include'`) por si el backend usa sesión.
 * - Convierte respuestas no-2xx y fallos de red en `ApiError`.
 */
export async function apiFetch<T = unknown>(path: string, options: ApiRequestOptions<T> = {}): Promise<T> {
	const { body, schema, headers, ...init } = options;

	let response: Response;
	try {
		const target=new URL(path,env.PUBLIC_API_URL);
 const requestUrl=typeof window!=='undefined'&&target.origin===new URL(env.PUBLIC_API_URL).origin&&target.pathname.startsWith('/public/')?new URL('/api/portal/'+target.pathname.slice(8)+target.search,window.location.origin):target;
 response = await fetch(requestUrl, {
			...init,
			credentials: new URL(path, env.PUBLIC_API_URL).pathname.startsWith('/public/') ? 'omit' : (init.credentials ?? 'include'),
			headers: {
				Accept: 'application/json',
				...(body !== undefined && { 'Content-Type': 'application/json' }),
				...headers,
			},
			body: body !== undefined ? JSON.stringify(body) : undefined,
		});
	} catch (cause) {
		throw new ApiError('No se pudo conectar con el servidor', 0, cause);
	}

	const raw: unknown = response.status === 204 ? undefined : await response.json().catch(() => undefined);
 const data=targetPathIsPublic(path)?sanitizePublicData(raw):raw;

	if (!response.ok) {
		const message =
			data && typeof data === 'object' && 'message' in data && typeof data.message === 'string'
				? data.message
				: `Error ${response.status}`;
		throw new ApiError(message, response.status, data);
	}

	if (schema) {
        const validated = schema.safeParse(data);
        if (!validated.success) throw new ApiError('La información recibida no tiene el formato esperado. Intenta de nuevo más tarde.', 502);
        return validated.data;
    }
    return data as T;
}

function targetPathIsPublic(path:string){return new URL(path,env.PUBLIC_API_URL).pathname.startsWith('/public/');}
