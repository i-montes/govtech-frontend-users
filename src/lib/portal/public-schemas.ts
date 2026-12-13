import { z } from 'zod';
import { isDemo } from '@/lib/portal/query';
import { summarySchema } from '@/lib/portal/schemas';
export const originSchema = z.enum(['reales', 'sinteticos']).refine(value => value === (isDemo ? 'sinteticos' : 'reales'), 'El origen de los datos no coincide con el modo seleccionado.');
export const protectedSchema = z.object({ suprimido: z.literal(true) });
export const rawMetricSchema = z.union([z.number().nonnegative(), protectedSchema, z.null()]);
export type RawMetric = z.infer<typeof rawMetricSchema>;
export const metricValue = (value: RawMetric | undefined): number | 'protected' | null => typeof value === 'object' && value !== null ? 'protected' : value ?? null;
export const percentageValue = (value: RawMetric | undefined) => typeof value === 'number' ? value * 100 : metricValue(value);
const visibleSummarySchema = z.object({
 suprimido: z.literal(false).optional(), atendidos: rawMetricSchema, reportado: rawMetricSchema,
 confirmado: rawMetricSchema, auditado: rawMetricSchema, elegibles: rawMetricSchema,
 por_atender: rawMetricSchema, cobertura: rawMetricSchema,
});
export const rawSummarySchema = z.union([protectedSchema, visibleSummarySchema]);
export function toSummary(raw: z.infer<typeof rawSummarySchema>, date: string | null = null) {
 if (raw.suprimido === true) return summarySchema.parse({
 total_atendidos: 'protected', total_elegibles: 'protected', total_por_atender: 'protected',
 monto_reportado: 'protected', monto_confirmado: 'protected', monto_auditado: 'protected',
 porcentaje_cobertura: 'protected', porcentaje_confirmacion: 'protected', fecha_corte: date,
 });
 return summarySchema.parse({
 total_atendidos: metricValue(raw.atendidos), total_elegibles: metricValue(raw.elegibles),
 total_por_atender: metricValue(raw.por_atender), monto_reportado: metricValue(raw.reportado),
 monto_confirmado: metricValue(raw.confirmado), monto_auditado: metricValue(raw.auditado),
 porcentaje_cobertura: percentageValue(raw.cobertura),
 porcentaje_confirmacion: typeof raw.confirmado === 'number' && typeof raw.reportado === 'number' && raw.reportado > 0 ? raw.confirmado / raw.reportado * 100 : null,
 fecha_corte: date,
 });
}
const dateSchema = z.string().nullable();
export const publicPanoramaSchema = z.object({
 origen_datos: originSchema, mes: z.string().nullable(), meses: z.array(z.string()), fecha_corte: dateSchema,
 total: rawSummarySchema,
 ciudades: z.array(z.object({ municipio: z.string(), pct_del_total: rawMetricSchema.optional() }).and(rawSummarySchema)),
}).transform(raw => ({
 resumen: toSummary(raw.total, raw.fecha_corte),
 distribucion: raw.ciudades.map(city => ({
 ciudad_id: city.municipio, ciudad_nombre: city.municipio,
 total_atendidos: city.suprimido === true ? 'protected' as const : metricValue(city.atendidos),
 porcentaje_participacion: city.suprimido === true ? 'protected' as const : percentageValue(city.pct_del_total),
 resumen: toSummary(city, raw.fecha_corte),
 })),
}));
export const publicCitySchema = z.object({
 origen_datos: originSchema, municipio: z.string(), fecha_corte: dateSchema, resumen: rawSummarySchema,
 por_comuna: z.array(z.object({ comuna: z.string().nullable() }).and(rawSummarySchema)),
 por_programa: z.array(z.union([z.object({ programa_id: z.string(), programa: z.string(), atendidos: rawMetricSchema }), protectedSchema])),
 celdas_suprimidas: z.number(),
}).transform(raw => ({
 ciudad_id: raw.municipio, ciudad_nombre: raw.municipio,
 total_atendidos: raw.resumen.suprimido === true ? 'protected' as const : metricValue(raw.resumen.atendidos),
 resumen: toSummary(raw.resumen, raw.fecha_corte),
 comunas: raw.por_comuna.map(cell => ({ id: cell.comuna ?? 'unassigned', nombre: cell.comuna === null ? 'Comuna no informada' : cell.comuna === 'fuera_de_comunas' ? 'Fuera de comunas' : 'Comuna ' + cell.comuna, total_atendidos: cell.suprimido === true ? 'protected' as const : metricValue(cell.atendidos), resumen: toSummary(cell, raw.fecha_corte) })),
 programas: raw.por_programa.flatMap((cell, index) => 'programa_id' in cell ? [{ id: cell.programa_id, nombre: cell.programa, total_atendidos: metricValue(cell.atendidos) }] : [{ id: 'protected-' + index, nombre: 'Dato protegido', total_atendidos: 'protected' as const }]),
 celdas_suprimidas: raw.celdas_suprimidas,
}));
export const publicTerritorySchema = z.object({
 origen_datos: originSchema, total: rawMetricSchema,
 ciudades: z.array(z.union([z.object({ municipio: z.string(), suprimido: z.literal(false).optional(), atendidos: rawMetricSchema, pct: rawMetricSchema }), z.object({ municipio: z.string(), suprimido: z.literal(true) })])),
}).transform(raw => raw.ciudades.map(city => ({
 ciudad_id: city.municipio, ciudad_nombre: city.municipio,
 total_atendidos: city.suprimido === true ? 'protected' as const : metricValue(city.atendidos),
 porcentaje_participacion: city.suprimido === true ? 'protected' as const : percentageValue(city.pct),
})));
export const publicImpactSchema = z.object({
 origen_datos: originSchema, resumen: rawSummarySchema,
 entregas_incompatibles_evitadas: rawMetricSchema,
 recursos: z.object({ reportado: rawMetricSchema, verificado: rawMetricSchema }),
 avance_mensual: z.array(z.union([
 z.object({ mes: z.string(), suprimido: z.literal(false).optional(), atendidos: rawMetricSchema, monto: rawMetricSchema }),
 z.object({ mes: z.string(), suprimido: z.literal(true) }),
 ])),
}).transform(raw => ({
 resumen: { ...toSummary(raw.resumen), blocks_below_privacy_threshold: raw.entregas_incompatibles_evitadas === null, total_bloqueos_validados: raw.entregas_incompatibles_evitadas === null ? 'protected' as const : metricValue(raw.entregas_incompatibles_evitadas),
 monto_verificado: metricValue(raw.recursos.verificado),
 porcentaje_verificacion: typeof raw.recursos.verificado === 'number' && typeof raw.recursos.reportado === 'number' && raw.recursos.reportado > 0 ? raw.recursos.verificado / raw.recursos.reportado * 100 : null },
 evolucion: raw.avance_mensual.map(cell => ({ periodo: cell.mes, total_atendidos_mes: cell.suprimido === true ? 'protected' as const : metricValue(cell.atendidos), total_atendidos_acumulados: null })),
}));
export const publicConsultationSchema = z.object({
 origen_datos: originSchema, fecha_corte: dateSchema,
 filtros: z.object({ ciudad: z.string().nullable(), comuna: z.string().nullable(), mes: z.string().nullable(), programa: z.string().nullable() }),
}).and(rawSummarySchema).transform(raw => toSummary(raw, raw.fecha_corte));
