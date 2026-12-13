import { programName } from '@/lib/program-names';

import { useState } from 'react';
import { PortalSelect } from '@/components/shared/portal-select';
import { QueryStatus } from '@/components/shared/query-status';
import { formatMoney,formatNumber } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { useMoneyRoute,useTerritory,usePrograms } from '../api/queries';
import { PageIntroduction,MetricSummary,BarChart,ExpandableRoadmap } from './visualizations';
import { ResponsiveDataTable } from './responsive-data-table';
export function MoneyRouteView(){
 const [selection,setSelection]=useState({city:'',program:''});const {city,ready}=useTerritory();const program=selection.city===city?selection.program:'';const query=useMoneyRoute(program);const programs=usePrograms();
 return <div className="space-y-7"><PageIntroduction title="Ruta del dinero" description="Del anuncio a la recepción: cada etapa necesita su propia evidencia."><p>Los montos corresponden a etapas distintas del mismo proceso. No deben sumarse entre sí ni interpretarse automáticamente como pérdidas cuando difieren.</p></PageIntroduction><QueryStatus {...programs} onRetry={()=>void programs.mutate()}>{data=><PortalSelect id="financial-program" label="Programa del recorrido financiero" placeholder="Todos los programas del territorio" value={program} onChange={value=>setSelection({city,program:value})} options={data.programas.map(p=>({id:p.programa_id,nombre:programName(p)}))}/>}</QueryStatus><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=>{
 const stages=[...data.etapas].sort((a,b)=>a.orden-b.orden);
 return <><ExpandableRoadmap title="Recorrido financiero" description="Seis etapas para comprender la trazabilidad de los recursos." steps={stages.map(s=>({id:s.etapa,title:s.titulo,description:s.descripcion,status:s.monto===null?'pending':'complete',detail:formatMoney(metricValue(s.monto))}))}/>
 <MetricSummary items={[{label:'Monto planeado',value:formatMoney(metricValue(stages.find(s=>s.etapa==='planeado')?.monto))},{label:'Pagado en SECOP',value:formatMoney(metricValue(data.indicadores.pagado_secop))},{label:'Brecha sin soporte',value:formatMoney(metricValue(data.indicadores.brecha_sin_soporte)),note:'Indicador publicado. No constituye una pérdida comprobada.'}]}/>
 <BarChart title="Montos por etapa financiera" description="Escala común. Un monto no disponible no se representa como cero." money items={stages.map(s=>({id:s.etapa,label:s.titulo,value:s.monto,display:formatMoney(metricValue(s.monto)),color:s.etapa==='recibido'?'fill-roast':'fill-primary'}))}/>
 <ResponsiveDataTable title="Montos y evidencia por etapa" description="Montos agregados de las etapas y evidencia documental esperada, en COP." rows={stages} rowKey={r=>r.etapa} resetKey={city+program} columns={[
 {key:'stage',label:'Etapa',description:'Fase del recorrido financiero.',render:r=>r.titulo},
 {key:'evidence',label:'Evidencia esperada',description:'Documento que respalda la etapa; su tipo no prueba disponibilidad.',render:r=>r.evidencia_esperada},
 {key:'programs',label:'Programas con dato',description:'Programas con información para la etapa.',render:r=>formatNumber(r.programas_con_dato)},
 {key:'amount',label:'Monto COP',description:'Valor de esta etapa, sin acumular con otras.',render:r=>formatMoney(metricValue(r.monto))},
 {key:'notes',label:'Observación',description:'Contexto proporcionado por el backend.',render:r=>r.nota??r.descripcion}
 ]} note="Las etapas tienen alcances y soportes distintos. La ausencia de un monto no permite deducirlo de los demás."/>
 </>;
 }}</QueryStatus></div>;
}
