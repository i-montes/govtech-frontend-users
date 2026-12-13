import { publicPath,usePortalQuery } from '@/lib/portal/query';
import { publicPanoramaSchema,publicCitySchema } from '@/lib/portal/public-schemas';
export const mapKeys={
 overview:(period:string)=>publicPath('/public/panorama',{mes:period}),
 city:(period:string,city:string)=>publicPath('/public/panorama/ciudad/'+encodeURIComponent(city),{mes:period}),
};
export function useMunicipalOverview(period:string,city:string,enabled=true){
 const panorama=usePortalQuery(enabled?mapKeys.overview(period):null,publicPanoramaSchema);
 const detail=usePortalQuery(enabled&&city?mapKeys.city(period,city):null,publicCitySchema);
 const data=panorama.data&&detail.data?{...panorama.data,ciudad:{...detail.data,porcentaje_participacion:panorama.data.distribucion.find(item=>item.ciudad_id===city)?.porcentaje_participacion??null}}:undefined;
 return {data,error:panorama.error??detail.error,isLoading:panorama.isLoading||detail.isLoading,mutate:()=>Promise.all([panorama.mutate(),detail.mutate()])};
}
