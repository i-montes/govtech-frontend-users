import { useApiQuery } from '@/lib/api/swr';
import { geographicCollectionSchema } from '@/lib/geography/schemas';
export const communeGeometrySources: Record<string, string> = { '76001': 'IDESC Cali' };
const localUrl = (path: string) => typeof window === 'undefined' ? null : new URL(path, window.location.origin).href;
export const geographyKeys = {
 municipality: (divipola: string) => /^\d{5}$/.test(divipola) ? localUrl('/geography/municipalities/' + divipola.slice(0, 2) + '.geojson') : null,
 communes: (divipola: string) => communeGeometrySources[divipola] ? localUrl('/geography/communes/' + divipola + '.geojson') : null,
};
export function useGeography(divipola: string, communal = false, enabled = true) {
 return useApiQuery(enabled ? (communal ? geographyKeys.communes(divipola) : geographyKeys.municipality(divipola)) : null, {
 schema: geographicCollectionSchema, revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false,
 });
}
