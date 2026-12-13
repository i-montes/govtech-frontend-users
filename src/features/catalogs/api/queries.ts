import { catalogSchema, communesSchema } from '../schemas';
import { demoCatalogs } from '@/lib/portal/fixtures';
import { queryString, usePortalQuery } from '@/lib/portal/query';
export const catalogKeys = { cities: '/v1/catalogos/ciudades', communes: (city: string) => '/v1/catalogos/comunas?' + queryString({ ciudad: city }), programs: '/v1/catalogos/programas', periods: '/v1/catalogos/periodos', alertTypes: '/v1/catalogos/tipos-alerta', documentTypes: '/v1/catalogos/tipos-documento' };
export function usePlaceCatalogs(city: string) {
 const cities = usePortalQuery(catalogKeys.cities, catalogSchema, demoCatalogs.ciudades);
 const communes = usePortalQuery(city ? catalogKeys.communes(city) : null, communesSchema, demoCatalogs.comunas.filter(item => item.ciudad_id === city));
 const programs = usePortalQuery(catalogKeys.programs, catalogSchema, demoCatalogs.programas);
 const periods = usePortalQuery(catalogKeys.periods, catalogSchema, demoCatalogs.periodos);
 return { cities, communes, programs, periods };
}
export function useAlertTypes() { return usePortalQuery(catalogKeys.alertTypes, catalogSchema, demoCatalogs.tipos_alerta); }
export function useDocumentTypes() { return usePortalQuery(catalogKeys.documentTypes, catalogSchema, demoCatalogs.tipos_documento); }

