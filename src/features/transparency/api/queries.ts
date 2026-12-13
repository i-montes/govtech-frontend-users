import { publicPath, usePortalQuery } from '@/lib/portal/query';
import { publicConsultationSchema, publicPanoramaSchema, publicCitySchema } from '@/lib/portal/public-schemas';
import type { PlaceFilters } from '@/lib/portal/filters';
export const transparencyKeys = {
 consultation: (filters: PlaceFilters) => publicPath('/public/consulta', { ciudad: filters.ciudad, comuna: filters.comuna, mes: filters.periodo, programa: filters.programa }),
 overview: (period: string) => publicPath('/public/panorama', { mes: period }),
 city: (period: string, city: string) => publicPath('/public/panorama/ciudad/' + encodeURIComponent(city), { mes: period }),
};
export function useConsultation(filters: PlaceFilters) { return usePortalQuery(transparencyKeys.consultation(filters), publicConsultationSchema); }
export function useOverview(period: string, city: string) {
 const panorama = usePortalQuery(transparencyKeys.overview(period), publicPanoramaSchema);
 const detail = usePortalQuery(city ? transparencyKeys.city(period, city) : null, publicCitySchema);
 const data = panorama.data && detail.data ? { ...panorama.data, ciudad: { ...detail.data, porcentaje_participacion: panorama.data.distribucion.find(item => item.ciudad_id === city)?.porcentaje_participacion ?? null } } : undefined;
 return { data, error: panorama.error ?? detail.error, isLoading: panorama.isLoading || detail.isLoading, mutate: () => Promise.all([panorama.mutate(), detail.mutate()]) };
}
