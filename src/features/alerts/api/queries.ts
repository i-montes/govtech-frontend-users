import { publicAlertsSchema, publicAlertDetailSchema } from '../schemas';
import { initialFilters } from '@/lib/portal/filters';
import { publicPath, usePortalQuery } from '@/lib/portal/query';
export const initialAlertFilters = { ...initialFilters, referencia: '', tipo_alerta: '', estado: '' };
export type AlertFilters = typeof initialAlertFilters;
export const alertsKeys = {
 list: (filters: AlertFilters, page: number) => publicPath('/public/alertas/buscar', { referencia: filters.referencia.trim(), ciudad: filters.ciudad, comuna: filters.comuna, programa: filters.programa, mes: filters.periodo, tipo: filters.tipo_alerta.trim(), estado: filters.estado, pagina: page, por_pagina: 10 }),
 detail: (reference: string) => publicPath('/public/alertas/' + encodeURIComponent(reference)),
};
export function useAlerts(filters: AlertFilters | null, page: number) { return usePortalQuery(filters ? alertsKeys.list(filters, page) : null, publicAlertsSchema); }
export function useAlert(reference: string) { return usePortalQuery(alertsKeys.detail(reference), publicAlertDetailSchema); }
