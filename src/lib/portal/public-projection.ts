
import * as schemas from '@/lib/portal/public-schemas';
import { rawCatalogSchemas } from '@/lib/portal/catalog-queries';
const projections:Record<string,(value:unknown)=>unknown>={
 panorama:v=>schemas.publicPanoramaSchema.in.parse(v),
 territorio:v=>schemas.publicTerritorySchema.in.parse(v),
 impacto:v=>schemas.publicImpactSchema.in.parse(v),
 consulta:v=>schemas.publicConsultationSchema.in.parse(v),
 'catalogos/ciudades':v=>rawCatalogSchemas.cities.parse(v),
 'catalogos/comunas':v=>rawCatalogSchemas.communes.parse(v),
 'catalogos/programas':v=>rawCatalogSchemas.programs.parse(v),
 'catalogos/periodos':v=>rawCatalogSchemas.periods.parse(v),
};
export function projectCitizenshipResponse(path:string,value:unknown){
 if(path.startsWith('panorama/ciudad/'))return schemas.publicCitySchema.in.parse(value);
 const project=projections[path];if(!project)throw new Error('Ruta pública no disponible');return project(value);
}

