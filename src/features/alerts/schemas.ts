import { z } from 'zod';
export const deliveryStatusSchema = z.enum(['autorizada', 'con_alerta', 'bloqueada']);
export const alertSchema = z.object({ referencia_publica: z.string().min(1).max(100), tipo_alerta: z.string().min(1).max(300), estado_entrega: deliveryStatusSchema, estado_revision: z.string(), ciudad_id: z.string(), ciudad_nombre: z.string(), comuna_id: z.string(), comuna_nombre: z.string(), programa_id: z.string(), programa_nombre: z.string(), tipo_alerta_id: z.string(), fecha_alerta: z.iso.date(), detalle_disponible: z.boolean() });
export const alertDetailSchema = alertSchema.extend({ descripcion_publica: z.string().nullable(), historial: z.array(z.object({ fecha: z.iso.date(), titulo: z.string(), descripcion: z.string() })), proximo_paso: z.string().nullable(), proxima_actualizacion: z.string().nullable() });
export const alertsResponseSchema = z.object({ resultados: z.array(alertSchema), total: z.number().int().nonnegative(), pagina: z.number().int().positive(), por_pagina: z.number().int().positive(), fecha_corte: z.iso.date().nullable() });
export type PublicAlert = z.infer<typeof alertSchema>;
export type AlertDetail = z.infer<typeof alertDetailSchema>;
export type AlertsResponse = z.infer<typeof alertsResponseSchema>;
export type DeliveryStatus = z.infer<typeof deliveryStatusSchema>;

