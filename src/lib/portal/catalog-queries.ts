import { z } from 'zod';
import { originSchema } from '@/lib/portal/public-schemas';
import { publicPath, usePortalQuery } from '@/lib/portal/query';
import { formatPeriod } from '@/lib/format';
const citiesSchema = z.object({ origen_datos: originSchema, ciudades: z.array(z.object({ municipio: z.string(), departamento: z.string().nullable(), divipola: z.string().nullable() })) }).transform(raw => raw.ciudades.map(city => ({ id: city.municipio, nombre: city.municipio, divipola: city.divipola, departamento: city.departamento })));
const communesSchema = z.object({ origen_datos: originSchema, ciudad: z.string(), comunas: z.array(z.object({ comuna: z.string().nullable(), nombre: z.string().nullable() })) }).transform(raw => raw.comunas.flatMap(cell => cell.comuna === null ? [] : [{ id: cell.comuna, nombre: cell.nombre ?? (cell.comuna === 'fuera_de_comunas' ? 'Fuera de comunas' : 'Comuna ' + cell.comuna), ciudad_id: raw.ciudad }]));
const programsSchema = z.object({ origen_datos: originSchema, programas: z.array(z.object({ programa_id: z.string(), nombre: z.string(), foco: z.string().nullable() })) }).transform(raw => raw.programas.map(cell => ({ id: cell.programa_id, nombre: cell.nombre })));
const periodsSchema = z.object({ origen_datos: originSchema, meses: z.array(z.string().regex(/^\d{4}-\d{2}$/)) }).transform(raw => raw.meses.map(month => ({ id: month, nombre: formatPeriod(month) })));
export const catalogKeys = {
 cities: publicPath('/public/catalogos/ciudades'), communes: (city: string) => publicPath('/public/catalogos/comunas', { ciudad: city }),
 programs: (city: string) => publicPath('/public/catalogos/programas', { ciudad: city }), periods: publicPath('/public/catalogos/periodos'),
};
export function usePlaceCatalogs(city: string) {
 const cities = usePortalQuery(catalogKeys.cities, citiesSchema);
 const communes = usePortalQuery(city ? catalogKeys.communes(city) : null, communesSchema);
 const programs = usePortalQuery(catalogKeys.programs(city), programsSchema);
 const periods = usePortalQuery(catalogKeys.periods, periodsSchema);
 return { cities, communes, programs, periods };
}

export function useMapCatalogs(){return {cities:usePortalQuery(catalogKeys.cities,citiesSchema),periods:usePortalQuery(catalogKeys.periods,periodsSchema)};}

export const rawCatalogSchemas={cities:citiesSchema.in,communes:communesSchema.in,programs:programsSchema.in,periods:periodsSchema.in};
