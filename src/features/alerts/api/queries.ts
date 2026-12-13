import { alertsResponseSchema, alertDetailSchema, type AlertsResponse } from '../schemas';
import { demoAlerts, demoAlertDetail, initialFilters } from '@/lib/portal/fixtures';
import { queryString, usePortalQuery } from '@/lib/portal/query';
export const initialAlertFilters = { ...initialFilters, referencia: '', tipo_alerta: '', estado: '' };
export type AlertFilters = typeof initialAlertFilters;
export const alertsKeys = { list: (filters: AlertFilters, page: number) => '/v1/alertas?' + queryString({ ...filters, pagina: page, por_pagina: 10 }), detail: (reference: string) => '/v1/alertas/' + encodeURIComponent(reference) };
export function filterDemoAlerts(filters: AlertFilters, page: number): AlertsResponse {
 const results = demoAlerts.resultados.filter(item =>
 (!filters.referencia || item.referencia_publica.toLocaleLowerCase('es').includes(filters.referencia.trim().toLocaleLowerCase('es'))) &&
 (!filters.ciudad || item.ciudad_id === filters.ciudad) && (!filters.comuna || item.comuna_id === filters.comuna) &&
 (!filters.programa || item.programa_id === filters.programa) && (!filters.periodo || item.fecha_alerta.startsWith(filters.periodo)) &&
 (!filters.tipo_alerta || item.tipo_alerta_id === filters.tipo_alerta) && (!filters.estado || item.estado_entrega === filters.estado));
 return alertsResponseSchema.parse({ ...demoAlerts, resultados: results.slice((page - 1) * 10, page * 10), total: results.length, pagina: page });
}
export function useAlerts(filters: AlertFilters | null, page: number) { return usePortalQuery(filters ? alertsKeys.list(filters, page) : null, alertsResponseSchema, filters ? filterDemoAlerts(filters, page) : undefined); }
export function useAlert(reference: string) { return usePortalQuery(alertsKeys.detail(reference), alertDetailSchema.nullable(), reference === demoAlertDetail.referencia_publica ? demoAlertDetail : null); }

