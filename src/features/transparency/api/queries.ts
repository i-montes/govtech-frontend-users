import { mapKeys } from '@/lib/geography/portal-queries';
import { publicPath, usePortalQuery } from '@/lib/portal/query';
import { publicConsultationSchema } from '@/lib/portal/public-schemas';
import type { PlaceFilters } from '@/lib/portal/filters';
export const transparencyKeys = {
 consultation: (filters: PlaceFilters) => publicPath('/public/consulta', { ciudad: filters.ciudad, comuna: filters.comuna, mes: filters.periodo, programa: filters.programa }),
 overview: mapKeys.overview,
 city: mapKeys.city,
};
export function useConsultation(filters: PlaceFilters) { return usePortalQuery(transparencyKeys.consultation(filters), publicConsultationSchema); }
export { useMunicipalOverview as useOverview } from '@/lib/geography/portal-queries';
