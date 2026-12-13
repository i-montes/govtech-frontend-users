import { useState } from 'react';
import { PortalSelect } from '@/components/shared/portal-select';
import { PortalButton } from '@/components/shared/portal-button';
import { programLabel } from '@/lib/program-names';

import { QueryStatus } from '@/components/shared/query-status';
import { formatMoney,formatNumber,formatPercent } from '@/lib/format';
import { metricValue,type RawMetric } from '@/lib/portal/public-schemas';
import { useBeneficiaries,useTerritory } from '../api/queries';
import { PageIntroduction,MetricSummary,BarChart,DonutChart } from './visualizations';
import { ResponsiveDataTable } from './responsive-data-table';
export function publicCell(row:{suprimido?:boolean},value:RawMetric|undefined){return row.suprimido?{suprimido:true as const}:value;}
export function BeneficiariesView(){
 const query=useBeneficiaries();const {city,ready}=useTerritory();const [count,setCount]=useState('');const [range,setRange]=useState('');
 return <div className="space-y-7"><PageIntroduction title="Beneficiarios y combinaciones" description="Una mirada agregada a las personas y las ayudas recibidas."><p>Explora el número de programas y los rangos de apoyo sin identificar personas. Una coincidencia entre programas no implica fraude ni una duplicidad incompatible.</p></PageIntroduction><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=><><MetricSummary items={[{label:'Personas en el conjunto',value:formatNumber(metricValue(data.total_personas)),note:'Total agregado publicado por el backend.'},...data.por_numero_de_programas.slice(1,3).map(g=>({label:g.etiqueta,value:formatNumber(metricValue(publicCell(g,g.personas))),note:'Personas en la categoría publicada.'}))]}/>
 <DonutChart title="Personas según número de programas" description="Distribución de las categorías publicables. Los grupos protegidos no se reconstruyen." totalLabel="personas" items={data.por_numero_de_programas.map(g=>({id:g.programas,label:g.etiqueta,value:publicCell(g,g.personas),display:formatNumber(metricValue(publicCell(g,g.personas)))+(typeof g.pct==='number'&&!g.suprimido?' · '+formatPercent(g.pct*100):'')}))}/>
 <BarChart title="Combinaciones de programas" description="La coincidencia de dos programas no implica por sí misma una duplicidad incompatible." items={data.combinaciones.map(g=>({id:g.programa_a+g.programa_b,label:programLabel(g.programa_a,g.nombre_a)+' + '+programLabel(g.programa_b,g.nombre_b),value:publicCell(g,g.personas),color:'fill-mineral'}))}/>
 <details className="rounded-lg border p-4"><summary className="min-h-11 cursor-pointer py-2 font-medium">Filtros del detalle de subsidios</summary><div className="grid gap-4 sm:grid-cols-2"><PortalSelect id="beneficiary-count" label="Cantidad de programas" value={count} onChange={setCount} options={data.por_numero_de_programas.map(g=>({id:g.programas,nombre:g.etiqueta}))}/><PortalSelect id="beneficiary-range" label="Rango de apoyo" value={range} onChange={setRange} options={data.subsidios_por_persona.filter((g,i,all)=>all.findIndex(a=>a.rango===g.rango)===i).map(g=>({id:g.rango,nombre:g.etiqueta}))}/><PortalButton variant="outline" onClick={()=>{setCount('');setRange('');}}>Restablecer filtros</PortalButton></div></details><BarChart title="Distribución por rangos de apoyo" description="Cantidad de personas por combinación de programas y rango publicado." items={data.subsidios_por_persona.filter(g=>(!count||g.programas===count)&&(!range||g.rango===range)).map((g,i)=>({id:String(i),label:g.programas.replaceAll('_',' ')+' programas · '+g.etiqueta,value:publicCell(g,g.personas)}))}/>
 <ResponsiveDataTable title="Detalle de subsidios por grupo" description="Información agregada · los grupos pequeños se protegen en el backend." rows={data.subsidios_por_persona.filter(g=>(!count||g.programas===count)&&(!range||g.rango===range))} rowKey={r=>r.programas+r.rango} resetKey={city+count+range} columns={[
 {key:'programs',label:'Programas',description:'Cantidad de programas recibidos.',render:r=>r.programas==='3_o_mas'?'Tres o más':r.programas},
 {key:'range',label:'Rango recibido',description:'Intervalo monetario del apoyo.',render:r=>r.etiqueta},
 {key:'people',label:'Personas',description:'Personas de ese grupo.',render:r=>formatNumber(metricValue(publicCell(r,r.personas)))},
 {key:'amount',label:'Monto COP',description:'Suma de subsidios del grupo.',render:r=>formatMoney(metricValue(publicCell(r,r.monto)))},
 {key:'average',label:'Promedio',description:'Monto por persona publicado.',render:r=>formatMoney(metricValue(publicCell(r,r.promedio)))}
 ]} note="Los datos suprimidos y nulos nunca se representan como cero ni se deducen por diferencias."/>
 </>}</QueryStatus></div>;
}
