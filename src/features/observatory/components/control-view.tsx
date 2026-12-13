import { useForm,Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PortalSelect } from '@/components/shared/portal-select';
import { PortalButton } from '@/components/shared/portal-button';
import { Input } from '@/components/ui/input';
import { Field,FieldLabel,FieldError } from '@/components/ui/field';
import { useEffect,useState } from 'react';
import { useTablePageSize } from '@/hooks/use-table-page-size';
import { publicObservatoryAlertsSchema,alertFilterSchema } from '../schemas';
import { QueryStatus } from '@/components/shared/query-status';
import { useApiQuery } from '@/lib/api/swr';


import { formatNumber,formatDate } from '@/lib/format';
import { useControl,useTerritory,observatoryKeys } from '../api/queries';
import { localExamplesEnabled,alertExamples } from '../fixtures';
import { PageIntroduction,MetricSummary,BarChart,DonutChart,ExpandableRoadmap } from './visualizations';
import { ResponsiveDataTable } from './responsive-data-table';
const statusLabels={autorizada:'Autorizada',con_alerta:'Con alerta',bloqueada:'Bloqueada'};
export function ControlView(){
 const query=useControl();const {city,ready}=useTerritory();
 return <div className="space-y-7"><PageIntroduction title="Control y verificación" description="Consulta las medidas, alertas y resultados de revisión que respaldan la veeduría." aside={<ExpandableRoadmap title="Cómo se procesa una alerta" description="Del cruce de evidencia a la actualización pública." compact serpentine steps={[
 {id:'detect',title:'Detectar',description:'Regla o cruce de evidencia',status:'process'},
 {id:'review',title:'Revisar',description:'Contrastar fuentes y contexto',status:'process'},
 {id:'publish',title:'Publicar',description:'Referencia y estado autorizado',status:'process'},
 {id:'update',title:'Actualizar',description:'Historial y próximo paso',status:'process'}
 ]}/>}><p>Una alerta identifica una situación que necesita revisión; no constituye por sí misma una prueba de fraude.</p></PageIntroduction><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=><><MetricSummary items={[{label:'Verificaciones registradas',value:formatNumber(data.verificaciones.total),note:'Evaluaciones documentales, no entregas.'},{label:'Medidas de control',value:formatNumber(data.medidas_total),note:formatNumber(data.medidas_con_resultados)+' con resultados.'},{label:'Alertas abiertas',value:formatNumber(data.alertas_abiertas.total),note:'Alertas del inventario de seguimiento; no equivalen a alertas ciudadanas públicas.'}]}/>
 <BarChart title="Alertas del seguimiento por severidad" description="Clasificación publicada por el servicio de control." items={Object.entries(data.alertas_abiertas.por_severidad).map(([key,value])=>({id:key,label:key==='alta'?'Severidad alta':key==='media'?'Severidad media':'Severidad baja',value,color:key==='alta'?'fill-destructive':key==='media'?'fill-gold':'fill-roast'}))}/>
 <PublicAlerts/>
 <DonutChart title="Resultados de las medidas" description="Resultados de medidas publicadas, excluyendo las medidas sintéticas. Una evaluación no equivale a una persona." items={(['cumple','no_cumple','sin_info','no_aplica'] as const).map((key,i)=>({id:key,label:['Cumple','No cumple','Sin información','No aplica'][i],value:data.medidas.filter(m=>!m.simulacion&&m.resultados!==null).reduce((sum,m)=>sum+(m.resultados?.[key]??0),0),color:['fill-roast','fill-destructive','fill-gold','fill-obs-muted'][i]}))}/>
 <ResponsiveDataTable title="Interpretación de resultados" description="Cada regla presenta sus evaluaciones y resultados; las medidas de simulación están identificadas." rows={data.medidas.filter(m=>!m.simulacion||m.resultados!==null)} rowKey={r=>r.regla} resetKey={city} columns={[
 {key:'rule',label:'Medida',description:'Regla y alcance de la evaluación.',render:r=><span>{r.regla+' · '+r.nombre}{r.simulacion&&<span className="mt-1 block text-note text-mineral">Medida sintética</span>}</span>},
 {key:'yes',label:'Cumple',description:'La evidencia satisface la medida.',render:r=>formatNumber(r.resultados?.cumple)},
 {key:'no',label:'No cumple',description:'La evidencia no satisface la medida.',render:r=><span className="text-destructive">{formatNumber(r.resultados?.no_cumple)}</span>},
 {key:'unknown',label:'Sin información',description:'Sin evidencia suficiente para evaluar.',render:r=>formatNumber(r.resultados?.sin_info)},
 {key:'na',label:'No aplica',description:'La regla no corresponde a este objeto.',render:r=>formatNumber(r.resultados?.no_aplica)}
 ]} note="Una alerta no es una irregularidad comprobada. Los resultados requieren interpretación de sus fuentes y contexto."/>
 </>}</QueryStatus></div>;
}
const emptyFilters={referencia:'',tipo:'',estado:''};
function PublicAlerts(){
 const [filters,setFilters]=useState(emptyFilters);const {city,ready}=useTerritory();const size=useTablePageSize();const [page,setPage]=useState(1);useEffect(()=>setPage(1),[city,size,filters]);
 const probe=useApiQuery(ready&&localExamplesEnabled?observatoryKeys.alerts(city,1,size):null,{schema:publicObservatoryAlertsSchema});
 const examples=localExamplesEnabled&&probe.data?.total===0;
 const request=useApiQuery(ready&&(!localExamplesEnabled||probe.data!==undefined&&!examples)?observatoryKeys.alerts(city,page,size,filters):null,{schema:publicObservatoryAlertsSchema});
 const query=examples?probe:localExamplesEnabled&&probe.data===undefined?probe:request;
 const form=useForm({resolver:zodResolver(alertFilterSchema(examples)),defaultValues:{referencia:'',tipo:'',estado:'' as ''|'autorizada'|'con_alerta'|'bloqueada'}});
 useEffect(()=>{setFilters(emptyFilters);form.reset();},[city,form.reset]);

 return <QueryStatus {...query} onRetry={()=>void query.mutate()}>{data=>{

 const candidates=examples?alertExamples(city).map(r=>({reference:r.reference,type:r.type,city:r.city,date:r.date,status:r.status,detail:false})):data.datos.map(r=>({reference:r.referencia,type:r.tipo,city:r.ciudad??'No disponible',date:r.fecha,status:r.estado_entrega,detail:r.detalle_disponible===1}));
 const rows=examples?candidates.filter(r=>(!filters.referencia||r.reference.toLowerCase().includes(filters.referencia.toLowerCase()))&&(!filters.tipo||r.type.toLowerCase().includes(filters.tipo.toLowerCase()))&&(!filters.estado||r.status===filters.estado)):candidates;
 return <>
<form className="space-y-4 rounded-xl border p-4" onSubmit={form.handleSubmit(values=>{setPage(1);setFilters(values);})}><details><summary className="min-h-11 cursor-pointer py-2 font-medium">Filtros de alertas</summary><div className="grid gap-4 pt-3 sm:grid-cols-3"><Field><FieldLabel htmlFor="alert-reference">Referencia pública</FieldLabel><Input id="alert-reference" {...form.register('referencia')} placeholder={examples?'EJEMPLO-001':'REC-0248'} maxLength={20} aria-invalid={!!form.formState.errors.referencia} aria-describedby="alert-reference-error"/><FieldError id="alert-reference-error">{form.formState.errors.referencia?.message}</FieldError></Field><Controller control={form.control} name="tipo" render={({field})=><PortalSelect id="alert-type" label="Tipo de alerta" value={field.value} onChange={field.onChange} options={[...new Set(examples?alertExamples(city).map(r=>r.type):data.datos.map(r=>r.tipo))].map(t=>({id:t,nombre:t.replaceAll('_',' ')}))}/>}/><Controller control={form.control} name="estado" render={({field})=><PortalSelect id="alert-state" label="Estado de entrega" value={field.value} onChange={field.onChange} options={Object.entries(statusLabels).map(([id,nombre])=>({id,nombre}))}/>}/><PortalButton type="submit">Aplicar filtros</PortalButton><PortalButton type="button" variant="outline" onClick={()=>{form.reset();setFilters(emptyFilters);setPage(1);}}>Restablecer filtros</PortalButton></div></details><p className="text-note text-muted-foreground" aria-live="polite">{Object.values(filters).filter(Boolean).join(' · ')||'Sin filtros adicionales'}</p></form>
<ResponsiveDataTable title="Registro de alertas públicas" description={examples?'Ejemplos locales de presentación, sin expedientes ni referencias oficiales.':'Referencias públicas autorizadas y estado de entrega. '+data.total+' registros publicados.'} rows={rows} rowKey={r=>r.reference} resetKey={city+JSON.stringify(filters)} pagination={examples?undefined:{page,pageSize:size,total:data.total,onPageChange:setPage}} columns={[
 {key:'reference',label:examples?'Referencia de prueba':'Referencia',description:'Código público de consulta.',render:r=>r.detail?<a className="font-medium text-primary underline" href={'/alertas/'+encodeURIComponent(r.reference)}>{r.reference}</a>:r.reference},
 {key:'type',label:'Tipo',description:'Motivo de la alerta.',render:r=>r.type.replaceAll('_',' ')},
 {key:'city',label:'Ciudad',description:'Municipio asociado.',render:r=>r.city},
 {key:'date',label:'Fecha',description:'Fecha de creación.',render:r=>formatDate(r.date)},
 {key:'state',label:'Estado de entrega',description:'Situación autorizada por el backend.',render:r=><span className={r.status==='bloqueada'?'text-destructive':r.status==='con_alerta'?'text-warning-foreground':'text-roast'}>{r.status?statusLabels[r.status]:'No disponible'}</span>}
 ]} note="Una alerta no constituye una prueba de fraude. Las referencias ilustrativas no abren expedientes reales."/></>;
 }}</QueryStatus>;
}
