import { PortalButton } from '@/components/shared/portal-button';
import { Input } from '@/components/ui/input';
import { Field,FieldLabel } from '@/components/ui/field';
import { programName } from '@/lib/program-names';
import { ProgramName, ProgramDetails } from './program-name';
import { useState } from 'react';
import { QueryStatus } from '@/components/shared/query-status';
import { PortalSelect } from '@/components/shared/portal-select';
import { formatMoney,formatNumber,formatPercent } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { usePrograms,useTerritory } from '../api/queries';
import type { Programs } from '../schemas';
import { ResponsiveDataTable,type DataColumn } from './responsive-data-table';
import { PageIntroduction,ExpandableRoadmap,DonutChart,surface } from './visualizations';
export const focusLabel=(value:string)=>value==='apoyo_hogares'?'Hogares':value==='reactivacion_negocios'?'Negocios':'Otro';
type Program=Programs['programas'][number];
export const programColumns:DataColumn<Program>[]=[
 {key:'name',label:'Programa',description:'Nombre del programa de apoyo.',render:r=><ProgramName program={r}/>},
 {key:'focus',label:'Foco',description:'Población a la que se dirige.',render:r=><span className={r.foco==='apoyo_hogares'?'text-roast':'text-primary'}>{focusLabel(r.foco)}</span>},
 {key:'users',label:'A usuarios',description:'Monto de ayudas publicado, en COP.',render:r=><span className="text-primary">{formatMoney(metricValue(r.a_usuarios_publicado))}</span>},
 {key:'contracted',label:'Contratado',description:'Valor vinculado a contratos; no equivale a lo pagado.',render:r=>formatMoney(metricValue(r.contratado))},
 {key:'evidence',label:'Evidencia',description:'Etapas con evidencia frente a etapas aplicables.',render:r=>r.eslabones_con_evidencia===undefined?'Dato no disponible':r.eslabones_con_evidencia+'/'+r.eslabones_aplican},
];
export function ProgramsView(){
 const query=usePrograms();const {city,ready}=useTerritory();const [focus,setFocus]=useState('');const [search,setSearch]=useState('');
 return <div className="space-y-7"><PageIntroduction title="Seguimiento de programas" description="Conoce el alcance de los programas y qué evidencia está disponible."><p>Programas de apoyo identificados y su evidencia documental. Las líneas de apoyo no siempre tienen datos de contratación o entrega.</p></PageIntroduction><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=>{
 const chain=[...data.cadena].sort((a,b)=>a.orden-b.orden);const complete=chain.filter(s=>s.si>0&&s.parcial===0&&s.no===0&&s.pendiente===0&&s.sin_dato===0).length;const partial=chain.filter(s=>s.si>0||s.parcial>0).length-complete;const pending=chain.length-complete-partial;
 return <><section className={surface}><h2 className="text-subtitle font-semibold">Cadena de evidencia</h2><div className="mt-5 grid items-center gap-5 md:grid-cols-[180px_1fr]"><div><p className="text-3xl font-semibold text-roast">{complete}/{chain.length}</p><p className="text-label font-medium">etapas con evidencia completa</p></div><div><div className="grid grid-cols-11 gap-1" aria-label={complete+' completas, '+partial+' parciales y '+pending+' pendientes'}>{chain.map(step=><span key={step.eslabon} title={step.titulo} className={'h-4 rounded-sm '+(step.si>0&&step.parcial===0&&step.no===0&&step.pendiente===0&&step.sin_dato===0?'bg-roast':step.si>0||step.parcial>0?'bg-gold':'bg-obs-muted')}/>)}</div><ul className="mt-3 flex flex-wrap justify-between gap-3 text-note"><li className="text-roast">{complete} con evidencia</li><li className="text-warning-foreground">{partial} parcial</li><li className="text-muted-foreground">{pending} pendiente</li></ul></div></div></section>
 <ExpandableRoadmap title="Etapas de seguimiento" description="Cada paso muestra la evidencia disponible en los programas del territorio." steps={chain.map(s=>({id:s.eslabon,title:s.titulo,description:s.descripcion,status:s.si>0&&s.no===0&&s.parcial===0&&s.pendiente===0&&s.sin_dato===0?'complete':s.si>0||s.parcial>0?'partial':'pending',detail:formatNumber(s.si)+' con evidencia · '+formatNumber(s.parcial)+' parciales'}))}/>
 <DonutChart title="¿A quiénes se dirigen los programas?" description={'Distribución por foco de las '+data.total+' líneas del territorio.'} totalLabel="líneas del catálogo" items={data.por_foco.map(f=>({id:f.foco,label:focusLabel(f.foco),value:f.programas,display:formatNumber(f.programas)+' · '+formatPercent(f.pct*100)}))}/>
 <div className="grid gap-4 sm:grid-cols-2"><Field><FieldLabel htmlFor="program-search">Buscar programa</FieldLabel><Input id="program-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Nombre del programa"/></Field><PortalSelect id="program-focus" label="Filtrar por población objetivo" value={focus} onChange={setFocus} options={data.por_foco.map(f=>({id:f.foco,nombre:focusLabel(f.foco)}))}/></div>
 <PortalButton variant="outline" onClick={()=>{setFocus('');setSearch('');}}>Restablecer filtros</PortalButton>
 <ResponsiveDataTable title="Catálogo de programas" description={data.total+' programas en el territorio; '+data.inventario+' en el inventario general.'} rowDetails={{label: programName, render: row => <ProgramDetails program={row}/>}} columns={programColumns} rows={data.programas.filter(p=>(!focus||p.foco===focus)&&(!search||(programName(p)+' '+p.nombre).toLocaleLowerCase('es').includes(search.toLocaleLowerCase('es'))))} rowKey={r=>r.programa_id} resetKey={city+focus+search} note="Un monto no disponible no equivale a cero. El valor contratado no equivale al monto pagado."/>
 </>;
 }}</QueryStatus></div>;
}
