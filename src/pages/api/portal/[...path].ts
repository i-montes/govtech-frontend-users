import { projectObservatoryResponse } from '@/features/observatory';
import { projectPublicAlerts,projectPublicAlert } from '@/features/alerts';
import { projectCitizenshipResponse } from '@/lib/portal/public-projection';
import type { APIRoute } from 'astro';
import { z } from 'zod';
import { ApiError,apiFetch } from '@/lib/api/client';
import { sanitizePublicData } from '@/lib/public-data';
export const prerender=false;
const allowed=/^(?:catalogos\/(?:ciudades|comunas|programas|periodos)|indicadores|consulta|panorama(?:\/ciudad\/[\p{L}\p{N} ._-]{1,80})?|territorio|impacto|alertas(?:\/buscar|\/[A-Za-z0-9._-]{1,100})?|transparencia\/(?:territorios|resumen|programas(?:\/[A-Za-z0-9._-]{1,120})?|subsidios-contratacion|territorio|beneficiarios|contratos|ruta-del-dinero|control|fuentes))$/u;
const parameters=new Set(['ciudad','departamento','comuna','programa','mes','foco','referencia','tipo','estado','pagina','por_pagina','demo']);
export const GET:APIRoute=async({params,url,request})=>{
 const path=params.path??'';
 if(!allowed.test(path)||[...url.searchParams].some(([key,value])=>!parameters.has(key)||value.length>120)||[...url.searchParams].length>15)return new Response(null,{status:400});
 try{
 const raw=await apiFetch('/public/'+path+url.search,{schema:z.json(),signal:AbortSignal.any([request.signal,AbortSignal.timeout(15000)])});
 const safe=sanitizePublicData(raw);
 const projected=path.startsWith('transparencia/')?projectObservatoryResponse(path,safe):path==='alertas/buscar'?projectPublicAlerts(safe):path.startsWith('alertas/')?projectPublicAlert(safe):projectCitizenshipResponse(path,safe);
 return Response.json(projected,{headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow'}});
 }catch(error){return Response.json({message:'No se pudo consultar la información pública. Intenta nuevamente.'},{status:error instanceof ApiError&&error.status>=400&&error.status<=599?error.status:502,headers:{'Cache-Control':'no-store'}});}
};
