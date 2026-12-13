import { apiFetch, ApiError } from '@/lib/api/client';
import { env } from '@/lib/env';
import { demoAlerts, demoAlertDetail } from '@/lib/portal/fixtures';
import { alertDetailSchema } from '../schemas';
export async function getPublicAlert(reference: string) {
 if (env.PUBLIC_DATA_MODE === 'demo') {
 const item = demoAlerts.resultados.find(alert => alert.referencia_publica === reference);
 return { status: item ? 200 : 404, data: reference === demoAlertDetail.referencia_publica ? demoAlertDetail : null, message: item ? 'Este expediente no tiene detalle público disponible.' : 'No encontramos una alerta con esta referencia pública.' };
 }
 try {
 const data = await apiFetch('/v1/alertas/' + encodeURIComponent(reference), { schema: alertDetailSchema.nullable() });
 return { status: data ? 200 : 404, data, message: 'No hay detalle público disponible para esta referencia.' };
 } catch (error) {
 const missing = error instanceof ApiError && error.status === 404;
 return { status: missing ? 404 : 503, data: null, message: missing ? 'No encontramos una alerta con esta referencia pública.' : 'No se pudo consultar el expediente. Intenta de nuevo más tarde.' };
 }
}

