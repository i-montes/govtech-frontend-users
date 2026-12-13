import { apiFetch, ApiError } from '@/lib/api/client';
import { alertsKeys } from './queries';
import { publicAlertDetailSchema } from '../schemas';
export async function getPublicAlert(reference: string) {
 try {
 const data = await apiFetch(alertsKeys.detail(reference), { schema: publicAlertDetailSchema });
 return { status: 200, data, message: 'Este expediente no tiene detalle público disponible.' };
 } catch (error) {
 const missing = error instanceof ApiError && [400,404].includes(error.status);
 return { status: missing ? 404 : 503, data: null, message: missing ? 'No encontramos una alerta con esta referencia pública.' : 'No se pudo consultar el expediente. Intenta de nuevo más tarde.' };
 }
}
