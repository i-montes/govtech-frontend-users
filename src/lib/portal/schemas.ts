import { z } from 'zod';
export const metricSchema = z.union([z.number().nonnegative(), z.literal('protected')]).nullable().default(null); export type MetricValue = z.infer<typeof metricSchema>; const count = metricSchema;
const amount = metricSchema;
const percent = metricSchema;
export const summarySchema = z.object({ blocks_below_privacy_threshold: z.boolean().default(false), total_atendidos: count, total_elegibles: count, total_por_atender: count, monto_reportado: amount, monto_confirmado: amount, monto_auditado: amount, porcentaje_cobertura: percent, porcentaje_confirmacion: percent, total_bloqueos_validados: count, fecha_corte: z.iso.date().nullable().default(null) });
export const territorySchema = z.object({ ciudad_id: z.string(), ciudad_nombre: z.string(), total_atendidos: metricSchema, porcentaje_participacion: metricSchema });
export const distributionSchema = z.array(territorySchema);
export const breakdownSchema = z.object({ id: z.string(), nombre: z.string(), total_atendidos: metricSchema });
export const evolutionSchema = z.array(z.object({ periodo: z.string().regex(/^\d{4}-\d{2}$/), total_atendidos_mes: metricSchema, total_atendidos_acumulados: metricSchema }));
export const overviewSchema = z.object({ resumen: summarySchema, distribucion: distributionSchema, ciudad: territorySchema.extend({ resumen: summarySchema, comunas: z.array(breakdownSchema), programas: z.array(breakdownSchema) }) });
export type Summary = z.infer<typeof summarySchema>;
export type Overview = z.infer<typeof overviewSchema>;

