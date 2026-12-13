import { useState } from 'react';
import { PortalSelect } from '@/components/shared/portal-select';
import { QueryStatus } from '@/components/shared/query-status';
import { formatMoney,formatDate } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { useProgramDetail } from '../api/queries';
import { ResponsiveDataTable } from './responsive-data-table';
export function ProgramContractRegistry({programs,city}:{programs:{id:string;name:string}[];city:string}){
 const [program,setProgram]=useState(programs[0]?.id??'');
 const query=useProgramDetail(program);
 return <section className="min-w-0 space-y-5"><div className="space-y-2"><h2 className="text-subtitle font-semibold">Registro de contratos</h2><p className="text-secondary-copy text-muted-foreground">Selecciona un programa para consultar sus contratos y las referencias públicas disponibles.</p></div>{programs.length?<><PortalSelect allowEmpty={false} id="contract-program" label="Programa del registro contractual" value={program} onChange={setProgram} options={programs.map(p=>({id:p.id,nombre:p.name}))}/><QueryStatus {...query} onRetry={()=>void query.mutate()}>{data=><ResponsiveDataTable title="Contratos del programa seleccionado" description={data.nombre} rows={data.contratos} rowKey={r=>r.id_contrato} resetKey={city+program} columns={[
 {key:'reference',label:'Referencia pública',description:'Referencia suministrada por el servicio público.',render:r=>r.url_proceso?<a href={r.url_proceso} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">{r.id_contrato}<span className="sr-only"> · Abrir proceso público en otra pestaña</span></a>:r.id_contrato},
 {key:'value',label:'Valor contratado',description:'Valor del contrato en COP.',render:r=>formatMoney(metricValue(r.valor))},
 {key:'paid',label:'Pagado',description:'Pago registrado, distinto del valor contratado.',render:r=>formatMoney(metricValue(r.valor_pagado))},
 {key:'date',label:'Fecha de firma',description:'Fecha publicada del instrumento contractual.',render:r=>formatDate(r.fecha_firma)},
 {key:'status',label:'Estado',description:'Estado contractual publicado por el backend.',render:r=>r.estado??'Dato no disponible'}
 ]} note="El enlace abre el proceso público cuando está disponible. Un monto no disponible no equivale a cero."/>}</QueryStatus></>:<p className="text-secondary-copy text-muted-foreground">No hay programas con contratos publicados para este territorio.</p>}</section>;
}
