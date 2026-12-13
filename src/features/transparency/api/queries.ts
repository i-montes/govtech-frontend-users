import { transparencySchema, overviewSchema } from '../schemas';
import { demoConsultation, demoOverview, type PlaceFilters } from '@/lib/portal/fixtures';
import { queryString, usePortalQuery } from '@/lib/portal/query';
export const transparencyKeys = { consultation: (filters: PlaceFilters) => '/v1/transparencia/consulta?' + queryString(filters), overview: (periodo: string, ciudad: string) => '/v1/transparencia/panorama?' + queryString({ periodo, ciudad }) };
export function useConsultation(filters: PlaceFilters) { return usePortalQuery(transparencyKeys.consultation(filters), transparencySchema, demoConsultation(filters)); }
export function useOverview(period: string, city: string) { return usePortalQuery(period && city ? transparencyKeys.overview(period, city) : null, overviewSchema, demoOverview(period, city)); }


