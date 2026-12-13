import { programName } from '@/lib/program-names';

import { useState } from 'react';
import { safePublicUrl } from '@/lib/safe-url';
import type { MoneyRoute } from '../schemas';
import { PortalSelect } from '@/components/shared/portal-select';
import { QueryStatus } from '@/components/shared/query-status';
import { formatMoney,formatNumber,formatDate } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { useMoneyRoute,useTerritory,usePrograms } from '../api/queries';
import { PageIntroduction,MetricSummary,BarChart,ExpandableRoadmap } from './visualizations';
import { ResponsiveDataTable } from './responsive-data-table';
const evidenceDateLabels = { carga:'Carga', firma:'Firma', acto:'Acto', factura:'Factura', corte:'Corte', dato:'Dato' };
function PublishedEvidence({stage}:{stage:MoneyRoute['etapas'][number]}) {
 if (!stage.evidencias?.length) return <span>{stage.evidencia_publicada === false ? 'Sin evidencia publicada' : 'Evidencia no disponible'}</span>;
 const evidenceCount=stage.evidencias_total ?? stage.evidencias.length;
 return <div className="space-y-2"><p className="text-note text-muted-foreground">{formatNumber(evidenceCount)} {evidenceCount===1?'evidencia publicada':'evidencias publicadas'}</p><ul className="space-y-3">{stage.evidencias.map((evidence,index)=>{
  const url=safePublicUrl(evidence.url);
  const date=evidence.fecha ? Number.isFinite(Date.parse(evidence.fecha)) ? formatDate(evidence.fecha) : evidence.fecha : 'Fecha no publicada';
  return <li key={evidence.tipo+':'+index} className="min-w-0 space-y-1 wrap-anywhere">{url ? <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">{evidence.titulo}<span className="sr-only"> (abre una nueva pestaña)</span></a> : <span>{evidence.titulo}</span>}<p className="text-note text-muted-foreground">{evidence.fecha_tipo ? evidenceDateLabels[evidence.fecha_tipo]+': ' : ''}{date}</p>{evidence.nota && <p className="text-note text-muted-foreground">{evidence.nota}</p>}</li>;
 })}</ul></div>;
}
export function MoneyRouteView(){
 const [selection,setSelection]=useState({city:'',program:''});const {city,ready}=useTerritory();const program=selection.city===city?selection.program:'';const query=useMoneyRoute(program);const programs=usePrograms();
 return <div className="space-y-7"><PageIntroduction title="Ruta del dinero" description="Del anuncio a la recepción: cada etapa necesita su propia evidencia."><p>Los montos corresponden a etapas distintas del mismo proceso. No deben sumarse entre sí ni interpretarse automáticamente como pérdidas cuando difieren.</p></PageIntroduction><QueryStatus {...programs} onRetry={()=>void programs.mutate()}>{data=><PortalSelect id="financial-program" label="Programa del recorrido financiero" placeholder="Todos los programas del territorio" value={program} onChange={value=>setSelection({city,program:value})} options={data.programas.map(p=>({id:p.programa_id,nombre:programName(p)}))}/>}</QueryStatus><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=>{
 const stages=[...data.etapas].sort((a,b)=>a.orden-b.orden);
 return <><ExpandableRoadmap title="Recorrido financiero" description="Seis etapas para comprender la trazabilidad de los recursos." steps={stages.map(s=>({id:s.etapa,title:s.titulo,description:s.descripcion,status:s.monto===null?'pending':'complete',detail:formatMoney(metricValue(s.monto))}))}/>
 <MetricSummary items={[{label:'Monto planeado',value:formatMoney(metricValue(stages.find(s=>s.etapa==='planeado')?.monto))},{label:'Pagado en SECOP',value:formatMoney(metricValue(data.indicadores.pagado_secop))},{label:'Brecha sin soporte',value:formatMoney(metricValue(data.indicadores.brecha_sin_soporte)),note:'Indicador publicado. No constituye una pérdida comprobada.'}]}/>
 <BarChart title="Montos por etapa financiera" description="Escala común. Un monto no disponible no se representa como cero." money items={stages.map(s=>({id:s.etapa,label:s.titulo,value:s.monto,display:formatMoney(metricValue(s.monto)),color:s.etapa==='recibido'?'fill-roast':'fill-primary'}))}/>
 <ResponsiveDataTable title="Montos y evidencia por etapa" description="Montos de las etapas, en COP, y evidencia documental esperada y publicada cuando está disponible." rows={stages} rowKey={r=>r.etapa} resetKey={city+program} columns={[
 {key:'stage',label:'Etapa',description:'Fase del recorrido financiero.',render:r=>r.titulo},
 {key:'evidence',label:'Evidencia esperada',description:'Documento que respalda la etapa; su tipo no prueba disponibilidad.',render:r=>r.evidencia_esperada},
 ...(!program ? [{key:'programs',label:'Programas con dato',description:'Programas con información para la etapa.',render:(r:MoneyRoute['etapas'][number])=>formatNumber(r.programas_con_dato)}] : []),
 ...(stages.some(stage=>stage.evidencia_publicada!==undefined || stage.evidencias?.length) ? [{key:'published-evidence',label:'Evidencia publicada',description:'Documentos o fuentes publicados para esta etapa, con su fecha disponible.',render:(r:MoneyRoute['etapas'][number])=><PublishedEvidence stage={r}/>}]:[]),
 {key:'amount',label:'Monto COP',description:'Valor de esta etapa, sin acumular con otras.',render:r=>formatMoney(metricValue(r.monto))},
 {key:'notes',label:'Observación',description:'Contexto proporcionado por el backend.',render:r=>r.nota??r.descripcion}
 ]} note="Las etapas tienen alcances y soportes distintos. La ausencia de un monto no permite deducirlo de los demás."/>
 </>;
 }}</QueryStatus></div>;
}
