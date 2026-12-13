import { z } from 'zod';
import { isDemo } from '@/lib/portal/query';
// Los registros ilustrativos solo se habilitan explícitamente en desarrollo y modo demo.
export const localExamplesEnabled = import.meta.env.DEV && isDemo;
const sampleAlertSchema=z.object({reference:z.string(),type:z.string(),city:z.string(),date:z.string(),status:z.enum(['autorizada','con_alerta','bloqueada'])});
export function alertExamples(city:string){return z.array(sampleAlertSchema).parse(Array.from({length:24},(_,i)=>({reference:'EJEMPLO-'+String(i+1).padStart(3,'0'),type:['Revisión documental','Consistencia de monto','Posible duplicidad'][i%3],city,date:'2026-12-'+String(12-i%12).padStart(2,'0'),status:['con_alerta','autorizada','bloqueada'][i%3]})));}
