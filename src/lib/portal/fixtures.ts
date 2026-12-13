import { env } from '@/lib/env';
import { summarySchema, overviewSchema, type Summary } from '@/lib/portal/schemas';
import { homeSchema } from '@/features/home/schemas';
import { impactSchema } from '@/features/impact/schemas';
import { catalogsSchema } from '@/features/catalogs/schemas';
import { alertDetailSchema, alertsResponseSchema } from '@/features/alerts/schemas';
export const demoSummary = summarySchema.parse({ total_atendidos: 2480, total_elegibles: 3100, total_por_atender: 620, monto_reportado: 300000000, monto_confirmado: 248000000, monto_auditado: 180000000, porcentaje_cobertura: 80, porcentaje_confirmacion: 83, total_bloqueos_validados: 120, fecha_corte: '2026-12-10' });
export const demoCatalogs = catalogsSchema.parse({
 ciudades: [{ id: 'cali', nombre: 'Cali' }, { id: 'pereira', nombre: 'Pereira' }, { id: 'manizales', nombre: 'Manizales' }],
 comunas: [
 { id: 'cali-13', nombre: 'Comuna 13', ciudad_id: 'cali' }, { id: 'cali-15', nombre: 'Comuna 15', ciudad_id: 'cali' }, { id: 'cali-21', nombre: 'Comuna 21', ciudad_id: 'cali' },
 { id: 'pereira-centro', nombre: 'Centro', ciudad_id: 'pereira' }, { id: 'pereira-cuba', nombre: 'Cuba', ciudad_id: 'pereira' }, { id: 'pereira-rio', nombre: 'Río Otún', ciudad_id: 'pereira' },
 { id: 'manizales-atalaya', nombre: 'Atalaya', ciudad_id: 'manizales' }, { id: 'manizales-cumanday', nombre: 'Cumanday', ciudad_id: 'manizales' }, { id: 'manizales-ciudadela', nombre: 'Ciudadela del Norte', ciudad_id: 'manizales' }],
 programas: [{ id: 'capital-semilla', nombre: 'Capital semilla' }, { id: 'fortalecimiento', nombre: 'Fortalecimiento comercial' }],
 periodos: ['08', '09', '10', '11', '12'].map((month, i) => ({ id: '2026-' + month, nombre: ['Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'][i] + ' 2026' })),
 tipos_alerta: [{ id: 'duplicidad', nombre: 'Posible duplicidad' }, { id: 'cobro', nombre: 'Posible cobro indebido' }, { id: 'montos', nombre: 'Diferencia de montos' }],
 tipos_documento: [{ id: 'CC', nombre: 'Cédula de ciudadanía' }, { id: 'CE', nombre: 'Cédula de extranjería' }, { id: 'PPT', nombre: 'Permiso por protección temporal' }],
});
export const demoHome = homeSchema.parse({ resumen: demoSummary, distribucion: [
 { ciudad_id: 'cali', ciudad_nombre: 'Cali', total_atendidos: 1200, porcentaje_participacion: 48.4 },
 { ciudad_id: 'pereira', ciudad_nombre: 'Pereira', total_atendidos: 780, porcentaje_participacion: 31.5 },
 { ciudad_id: 'manizales', ciudad_nombre: 'Manizales', total_atendidos: 500, porcentaje_participacion: 20.2 },
] });
export const demoImpact = impactSchema.parse({ resumen: demoSummary, evolucion: demoCatalogs.periodos.map((p, i) => ({ periodo: p.id, total_atendidos_mes: 496, total_atendidos_acumulados: (i + 1) * 496 })) });
export const demoAlertDetail = alertDetailSchema.parse({
 referencia_publica: 'REC-0248', tipo_alerta: 'Posible duplicidad', tipo_alerta_id: 'duplicidad', estado_entrega: 'con_alerta', estado_revision: 'Revisión en curso',
 ciudad_id: 'cali', ciudad_nombre: 'Cali', comuna_id: 'cali-13', comuna_nombre: 'Comuna 13', programa_id: 'capital-semilla', programa_nombre: 'Capital semilla', fecha_alerta: '2026-12-08', detalle_disponible: true,
 descripcion_publica: 'Dos reportes presentan coincidencias. Se está comprobando si corresponden a una misma entrega.',
 historial: [{ fecha: '2026-12-08', titulo: 'Reporte recibido', descripcion: 'Registro público agregado recibido.' }, { fecha: '2026-12-09', titulo: 'Coincidencia detectada', descripcion: 'Cruce de datos señalado para revisión.' }, { fecha: '2026-12-10', titulo: 'Revisión pendiente', descripcion: 'Aún no hay una conclusión.' }],
 proximo_paso: 'La veeduría revisará las coincidencias detectadas para determinar si existe una incompatibilidad entre las ayudas.', proxima_actualizacion: 'Cuando se registre una nueva decisión sobre el expediente.',
});
export const demoAlerts = alertsResponseSchema.parse({ resultados: [
 demoAlertDetail,
 { ...demoAlertDetail, referencia_publica: 'REC-0312', tipo_alerta: 'Posible cobro indebido', tipo_alerta_id: 'cobro', ciudad_id: 'pereira', ciudad_nombre: 'Pereira', comuna_id: 'pereira-centro', comuna_nombre: 'Centro', fecha_alerta: '2026-12-10', detalle_disponible: false },
 { ...demoAlertDetail, referencia_publica: 'REC-0510', tipo_alerta: 'Diferencia de montos', tipo_alerta_id: 'montos', estado_entrega: 'bloqueada', estado_revision: 'Revisión concluida', programa_id: 'fortalecimiento', programa_nombre: 'Fortalecimiento comercial', fecha_alerta: '2026-12-10', detalle_disponible: false },
], total: 3, pagina: 1, por_pagina: 10, fecha_corte: '2026-12-10' });
export const initialFilters = { ciudad: '', comuna: '', periodo: env.PUBLIC_DATA_MODE === 'demo' ? '2026-12' : '', programa: '' };
export type PlaceFilters = typeof initialFilters;
const cityAmounts: Record<string, number[]> = { cali: [150000000, 125000000, 90000000, 1500], pereira: [90000000, 78000000, 54000000, 975], manizales: [60000000, 45000000, 36000000, 625] };
function scaleSummary(source: Summary, scale: number) {
 return summarySchema.parse({ ...source, total_atendidos: Math.round(source.total_atendidos! * scale), total_por_atender: source.total_elegibles! - Math.round(source.total_atendidos! * scale), monto_reportado: Math.round(source.monto_reportado! * scale), monto_confirmado: Math.round(source.monto_confirmado! * scale), monto_auditado: Math.round(source.monto_auditado! * scale), total_bloqueos_validados: Math.round(source.total_bloqueos_validados! * scale), porcentaje_cobertura: source.porcentaje_cobertura! * scale });
}
export function demoOverview(period = '2026-12', city = 'cali') {
 const factor = period ? Math.max(1, demoCatalogs.periodos.findIndex(p => p.id === period) + 1) / 5 : 1;
 const distribution = demoHome.distribucion.map(item => ({ ...item, total_atendidos: Math.round(item.total_atendidos * factor) }));
 const selected = distribution.find(item => item.ciudad_id === city) ?? distribution[0];
 const [reported, confirmed, audited, eligible] = cityAmounts[selected.ciudad_id];
 const citySummary = scaleSummary({ ...demoSummary, total_atendidos: demoHome.distribucion.find(item => item.ciudad_id === selected.ciudad_id)!.total_atendidos, total_elegibles: eligible, monto_reportado: reported, monto_confirmado: confirmed, monto_auditado: audited }, factor);
 const shares = [0.4, 0.325, 0.275];
 const communes = demoCatalogs.comunas.filter(item => item.ciudad_id === selected.ciudad_id).map((item, i) => ({ id: item.id, nombre: item.nombre, total_atendidos: Math.round(selected.total_atendidos * shares[i]) }));
 communes[2].total_atendidos = selected.total_atendidos - communes[0].total_atendidos - communes[1].total_atendidos;
 return overviewSchema.parse({ resumen: scaleSummary(demoSummary, factor), distribucion: distribution, ciudad: { ...selected, resumen: citySummary, comunas: communes, programas: demoCatalogs.programas.map((item, i) => ({ ...item, total_atendidos: Math.round(selected.total_atendidos * (i === 0 ? 0.6 : 0.4)) })) } });
}
export function demoConsultation(filters: PlaceFilters) {
 const overview = demoOverview(filters.periodo, filters.ciudad || 'cali');
 const summary = filters.ciudad ? overview.ciudad.resumen : overview.resumen;
 let factor = filters.comuna ? [0.4, 0.325, 0.275][demoCatalogs.comunas.filter(item => item.ciudad_id === filters.ciudad).findIndex(item => item.id === filters.comuna)] ?? 0 : 1;
 factor *= filters.programa ? (filters.programa === 'capital-semilla' ? 0.6 : 0.4) : 1;
 return summarySchema.parse({ ...summary, total_atendidos: Math.round(summary.total_atendidos! * factor), total_elegibles: Math.round(summary.total_elegibles! * factor), total_por_atender: Math.round(summary.total_elegibles! * factor) - Math.round(summary.total_atendidos! * factor), monto_reportado: summary.monto_reportado! * factor, monto_confirmado: summary.monto_confirmado! * factor, monto_auditado: summary.monto_auditado! * factor });
}



