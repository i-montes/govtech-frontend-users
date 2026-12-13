import type { Summary, MetricValue } from '@/lib/portal/schemas';
import { formatMoney, formatNumber, formatPercent } from '@/lib/format';
export const mapIndicators = [
 { id: 'porcentaje_cobertura', label: 'Cobertura', kind: 'percent' },
 { id: 'total_atendidos', label: 'Personas atendidas', kind: 'count' },
 { id: 'total_por_atender', label: 'Personas por atender', kind: 'count' },
 { id: 'monto_reportado', label: 'Recursos reportados', kind: 'money' },
 { id: 'monto_confirmado', label: 'Recursos confirmados', kind: 'money' },
 { id: 'monto_auditado', label: 'Recursos auditados', kind: 'money' },
] as const;
export type MapIndicator = typeof mapIndicators[number]['id'];
export function formatMapMetric(value: MetricValue, indicator: MapIndicator) {
 const kind = mapIndicators.find(item => item.id === indicator)?.kind;
 return kind === 'percent' ? formatPercent(value) : kind === 'money' ? formatMoney(value) : formatNumber(value);
}
export function formatMapMetricWithUnit(value: MetricValue, indicator: MapIndicator) {
 const kind = mapIndicators.find(item => item.id === indicator)?.kind;
 const text = formatMapMetric(value, indicator);
 if (typeof value !== 'number') return text;
 return kind === 'money' ? text + ' COP' : kind === 'count' ? text + (value === 1 ? ' persona' : ' personas') : text;
}
export function numericMetric(summary: Summary, indicator: MapIndicator) {
 const value = summary[indicator]; return typeof value === 'number' ? value : null;
}
