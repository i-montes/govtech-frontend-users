import type { APIRoute } from 'astro';
import { supportFormSchema, whatsappConsultationSchema } from '@/features/my-support/schemas';
import { ApiError, apiFetch } from '@/lib/api/client';

export const prerender = false;
const headers = {
 'Cache-Control': 'no-store',
 'X-Content-Type-Options': 'nosniff',
 'X-Robots-Tag': 'noindex, nofollow',
 'Referrer-Policy': 'no-referrer',
};

export const POST: APIRoute = async ({ request, url }) => {
 const reply = (message: string, status: number) => Response.json({ message }, { status, headers });
 if (request.headers.get('origin') !== url.origin || url.search) return reply('Solicitud no permitida.', 403);
 if (request.headers.get('content-type')?.split(';')[0]?.trim() !== 'application/json') return reply('Envía los datos en formato JSON.', 415);
 // Limitar también cuerpos sin Content-Length; solo se necesitan tres valores breves.
 const reader = request.body?.getReader();
 if (!reader) return reply('Completa los datos de la consulta.', 400);
 try {
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
   const { done, value } = await reader.read();
   if (done) break;
   size += value.byteLength;
   if (size > 1024) { await reader.cancel(); return reply('La solicitud es demasiado grande.', 413); }
   chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  let raw: unknown;
  try { raw = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); }
  catch { return reply('Los datos enviados no tienen un formato válido.', 400); }
  const parsed = supportFormSchema.safeParse(raw);
  if (!parsed.success) return reply('Revisa los datos de identificación y la fecha de expedición.', 400);
  const result = await apiFetch('/public/whatsapp/consulta', {
   method: 'POST', body: parsed.data, schema: whatsappConsultationSchema,
   cache: 'no-store', credentials: 'omit',
   signal: AbortSignal.any([request.signal, AbortSignal.timeout(15000)]),
  });
  return Response.json(result, { status: 201, headers });
 } catch (error) {
  const status = error instanceof ApiError && error.status >= 400 && error.status <= 599 ? error.status : 502;
  return reply(status === 429 ? 'Has realizado varias consultas. Espera un minuto antes de intentarlo nuevamente.' : 'No se pudo generar el enlace de WhatsApp. Intenta nuevamente.', status);
 } finally { reader.releaseLock(); }
};
