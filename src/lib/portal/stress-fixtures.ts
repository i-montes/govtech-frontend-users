import { alertsResponseSchema, type AlertsResponse } from '@/features/alerts/schemas';
import { demoAlerts } from '@/lib/portal/fixtures';
export const stressStates = ['demo', 'worst', 'empty', 'one', 'many'] as const;
export type StressState = typeof stressStates[number];
export function getStressAlerts(state: StressState, page = 1): AlertsResponse {
 const first = demoAlerts.resultados[0];
 const entries = state === 'empty' ? [] : state === 'one' ? [first] : state === 'many' ? Array.from({ length: 1000 }, (_, i) => ({ ...first, referencia_publica: 'REC-' + String(i + 1).padStart(6, '0') })) : state === 'worst' ? [
 { ...first, referencia_publica: 'REC-2026-CALI-VERIFICACION-0000000248', tipo_alerta: 'Posible incompatibilidad entre apoyos para fortalecimiento y reactivación de pequeños comercios', ciudad_nombre: 'San José de Manizales', programa_nombre: 'Programa de fortalecimiento, recuperación y sostenibilidad del comercio de proximidad', estado_entrega: 'autorizada' },
 { ...demoAlerts.resultados[1], ciudad_nombre: 'Pereira', tipo_alerta: 'Información pendiente de contrastar con la entidad responsable de la entrega' },
 { ...demoAlerts.resultados[2], tipo_alerta: 'Diferencia de montos reportados y confirmados en el periodo de verificación', referencia_publica: 'REC-1' },
 ] : demoAlerts.resultados;
 return alertsResponseSchema.parse({ ...demoAlerts, total: entries.length, resultados: entries.slice((page - 1) * 10, page * 10), pagina: page });
}

