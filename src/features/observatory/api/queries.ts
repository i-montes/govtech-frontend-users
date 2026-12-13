import { useEffect } from 'react';
import { z } from 'zod';
import { useApiQuery } from '@/lib/api/swr';
import { isDemo, queryString,publicPath } from '@/lib/portal/query';
import { useObservatoryStore } from '../store';
import * as schemas from '../schemas';
export const observatoryKeys = {
 territories:'/public/transparencia/territorios',
 program:(id:string)=>'/public/transparencia/programas/'+encodeURIComponent(id),
 alerts:(city:string,page:number,size:number,filters:Record<string,string>={})=>publicPath('/public/alertas/buscar',{ciudad:city,pagina:page,por_pagina:size,...filters}),
 section:(endpoint:string,city:string,demoCompatible=false,filters:Record<string,string>={})=>'/public/transparencia/'+endpoint+'?'+queryString({ciudad:city,...filters,...(demoCompatible&&isDemo?{demo:1}:{})}),
};
export function useTerritory(){
 const city=useObservatoryStore(s=>s.city);const ready=useObservatoryStore(s=>s.ready);const initialize=useObservatoryStore(s=>s.initialize);const setCity=useObservatoryStore(s=>s.setCity);
 useEffect(()=>initialize(),[initialize]);
 return {city,ready,setCity};
}
export function useTerritories(){return useApiQuery(observatoryKeys.territories,{schema:schemas.territoriesSchema});}
function useObservatoryQuery<T>(endpoint:string,schema:z.ZodType<T>,demoCompatible=false,filters:Record<string,string>={}){
 const {city,ready}=useTerritory();
 return useApiQuery(ready?observatoryKeys.section(endpoint,city,demoCompatible,filters):null,{schema});
}
export const useOverview=()=>useObservatoryQuery('resumen',schemas.overviewSchema,true);
export const usePrograms=()=>useObservatoryQuery('programas',schemas.programsSchema);
export const useResources=()=>useObservatoryQuery('subsidios-contratacion',schemas.resourcesSchema,true);
export const useTerritorial=()=>useObservatoryQuery('territorio',schemas.territorialSchema,true);
export const useBeneficiaries=()=>useObservatoryQuery('beneficiarios',schemas.beneficiariesSchema,true);
export const useContracts=()=>useObservatoryQuery('contratos',schemas.contractsSchema);
export const useMoneyRoute=(program='')=>useObservatoryQuery('ruta-del-dinero',schemas.moneyRouteSchema,false,{programa:program});
export const useControl=()=>useObservatoryQuery('control',schemas.controlSchema,true);

export function useProgramDetail(id:string){return useApiQuery(id?observatoryKeys.program(id):null,{schema:schemas.programDetailSchema});}
