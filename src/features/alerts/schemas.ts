import { z } from 'zod';
export const deliveryStatusSchema = z.enum(['autorizada', 'con_alerta', 'bloqueada']);
export const alertSchema = z.object({ referencia_publica: z.string().min(1).max(100), tipo_alerta: z.string().min(1).max(300), estado_entrega: deliveryStatusSchema.nullable(), estado_revision: z.string(), ciudad_id: z.string(), ciudad_nombre: z.string(), comuna_id: z.string(), comuna_nombre: z.string(), programa_id: z.string(), programa_nombre: z.string(), tipo_alerta_id: z.string(), fecha_alerta: z.string().nullable(), detalle_disponible: z.boolean() });
export const alertDetailSchema = alertSchema.extend({ descripcion_publica: z.string().nullable(), historial: z.array(z.object({ fecha: z.iso.date(), titulo: z.string(), descripcion: z.string() })), proximo_paso: z.string().nullable(), proxima_actualizacion: z.string().nullable() });
export const alertsResponseSchema = z.object({ resultados: z.array(alertSchema), total: z.number().int().nonnegative(), pagina: z.number().int().positive(), por_pagina: z.number().int().positive(), fecha_corte: z.iso.date().nullable() });
export type PublicAlert = z.infer<typeof alertSchema>;
export type AlertDetail = z.infer<typeof alertDetailSchema>;
export type AlertsResponse = z.infer<typeof alertsResponseSchema>;
export type DeliveryStatus = z.infer<typeof deliveryStatusSchema>;


import { originSchema } from '@/lib/portal/public-schemas';
const rawAlertSchema = z.object({
 referencia: z.string(), tipo: z.string(), ciudad: z.string().nullable(), comuna: z.string().nullable(),
 programa_id: z.string().nullable(), programa: z.string().nullable(), fecha: z.string().nullable(),
 estado_entrega: deliveryStatusSchema.nullable(), titulo: z.string().nullable(), detalle_disponible: z.union([z.literal(0), z.literal(1)]),
});
function toAlert(raw: z.infer<typeof rawAlertSchema>) {
 return {
 referencia_publica: raw.referencia, tipo_alerta: raw.tipo, estado_entrega: raw.estado_entrega,
 estado_revision: 'Dato no disponible', ciudad_id: raw.ciudad ?? '', ciudad_nombre: raw.ciudad ?? 'Dato no disponible',
 comuna_id: raw.comuna ?? '', comuna_nombre: raw.comuna ?? 'Dato no disponible',
 programa_id: raw.programa_id ?? '', programa_nombre: raw.programa ?? 'Dato no disponible',
 tipo_alerta_id: raw.tipo, fecha_alerta: raw.fecha, detalle_disponible: raw.detalle_disponible === 1,
 };
}
export const publicAlertsSchema = z.object({
 origen_datos: originSchema, datos: z.array(rawAlertSchema), total: z.number().int().nonnegative(),
 pagina: z.number().int().positive(), por_pagina: z.number().int().positive(),
}).transform(raw => ({ resultados: raw.datos.map(toAlert), total: raw.total, pagina: raw.pagina, por_pagina: raw.por_pagina, fecha_corte: null }));
export const publicAlertDetailSchema = rawAlertSchema.extend({
 origen_datos: originSchema, descripcion_publica: z.string().nullable(), proximo_paso: z.string().nullable(),
 actualizada: z.string().nullable(),
 historial: z.array(z.object({ titulo: z.string(), descripcion_publica: z.string().nullable(), fecha_evento: z.string() })),
}).transform(raw => ({
 ...toAlert(raw), descripcion_publica: raw.detalle_disponible === 1 ? raw.descripcion_publica : null,
 proximo_paso: raw.detalle_disponible === 1 ? raw.proximo_paso : null, proxima_actualizacion: null,
 historial: raw.detalle_disponible === 1 ? raw.historial.map(event => ({ fecha: event.fecha_evento, titulo: event.titulo, descripcion: event.descripcion_publica ?? 'Dato no disponible' })) : [],
}));
