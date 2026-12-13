import { z } from 'zod';
const count = z.number().int().nonnegative().nullable().default(null);
const amount = z.number().nonnegative().nullable().default(null);
const percent = z.number().min(0).max(100).nullable().default(null);
export const summarySchema = z.object({ total_atendidos: count, total_elegibles: count, total_por_atender: count, monto_reportado: amount, monto_confirmado: amount, monto_auditado: amount, porcentaje_cobertura: percent, porcentaje_confirmacion: percent, total_bloqueos_validados: count, fecha_corte: z.iso.date().nullable().default(null) });
export const territorySchema = z.object({ ciudad_id: z.string(), ciudad_nombre: z.string(), total_atendidos: z.number().int().nonnegative(), porcentaje_participacion: z.number().min(0).max(100) });
export const distributionSchema = z.array(territorySchema);
export const breakdownSchema = z.object({ id: z.string(), nombre: z.string(), total_atendidos: z.number().int().nonnegative() });
export const evolutionSchema = z.array(z.object({ periodo: z.string().regex(/^\d{4}-\d{2}$/), total_atendidos_mes: z.number().int().nonnegative(), total_atendidos_acumulados: z.number().int().nonnegative() }));
export const overviewSchema = z.object({ resumen: summarySchema, distribucion: distributionSchema, ciudad: territorySchema.extend({ resumen: summarySchema, comunas: z.array(breakdownSchema), programas: z.array(breakdownSchema) }) });
export type Summary = z.infer<typeof summarySchema>;
export type Overview = z.infer<typeof overviewSchema>;

