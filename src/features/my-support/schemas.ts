import { todayInColombia } from '@/lib/format';
import { z } from 'zod';
export const supportFormSchema = z.object({
 tipo_documento: z.string().min(1, 'Selecciona tu tipo de documento.'),
 numero_documento: z.string().trim().regex(/^\d{6,12}$/, 'Ingresa entre 6 y 12 dígitos, sin puntos ni espacios.'),
 fecha_expedicion: z.string().refine(v => z.iso.date().safeParse(v).success && v >= '1900-01-01' && v <= todayInColombia(), 'Ingresa una fecha válida que no sea futura.'),
 consentimiento: z.boolean().refine(v => v, 'Debes autorizar el uso de tus datos para esta consulta.'),
});
export const supportResponseSchema = z.object({ referencia_temporal: z.string().min(1), whatsapp_numero: z.string().regex(/^57\d{10}$/) });
export type SupportFormValues = z.infer<typeof supportFormSchema>;
