import { z } from 'zod';
import { todayInColombia } from '@/lib/format';
export const documentOptions = [
 { id: 'CC', nombre: 'Cédula de ciudadanía (CC)' },
 { id: 'PPT', nombre: 'Permiso por Protección Temporal (PPT)' },
 { id: 'PA', nombre: 'Pasaporte (PA)' },
];
export const supportFormSchema = z.object({
 tipo_documento: z.enum(['CC', 'PPT', 'PA'], { error: 'Selecciona tu tipo de identificación.' }),
 numero_documento: z.string().min(1, 'Ingresa tu número de identificación.'),
 fecha_expedicion: z.string().refine(value => z.iso.date().safeParse(value).success && value >= '1900-01-01' && value <= todayInColombia(), 'Selecciona una fecha válida que no sea futura.'),
}).superRefine((value, context) => {
 const numeric = value.tipo_documento === 'CC';
 if (!(numeric ? /^\d{6,12}$/ : /^[a-zA-Z0-9]{3,20}$/).test(value.numero_documento))
 context.addIssue({ code: 'custom', path: ['numero_documento'], message: numeric ? 'Ingresa entre 6 y 12 dígitos, sin puntos ni espacios.' : 'Ingresa entre 3 y 20 letras o números, sin espacios.' });
});
export type SupportFormValues = z.infer<typeof supportFormSchema>;

// Solo se permite el enlace con el código opaco del contrato público.
export const whatsappConsultationSchema = z.object({
 codigo: z.string().regex(/^[A-Z0-9]{6}$/),
 texto: z.string(),
 enlace: z.url(),
 vence_en_segundos: z.number().int().positive(),
}).superRefine((value, context) => {
 let url: URL;
 try { url = new URL(value.enlace); } catch {
  context.addIssue({ code: 'custom', path: ['enlace'], message: 'El enlace de WhatsApp recibido no es válido.' });
  return;
 }
 if (value.texto !== `CONSULTAR ${value.codigo}` || url.protocol !== 'https:' ||
 url.hostname !== 'wa.me' || url.port || url.username || url.password || url.hash ||
 !/^\/[1-9]\d{6,14}$/.test(url.pathname) ||
 [...url.searchParams].length !== 1 || url.searchParams.get('text') !== value.texto) {
 context.addIssue({ code: 'custom', path: ['enlace'], message: 'El enlace de WhatsApp recibido no es válido.' });
 }
});
export type WhatsappConsultation = z.infer<typeof whatsappConsultationSchema>;
