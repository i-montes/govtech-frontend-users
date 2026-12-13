import { useEffect,useState } from 'react';
import { QueryStatus } from '@/components/shared/query-status';
import { PortalSelect } from '@/components/shared/portal-select';
import { PortalButton } from '@/components/shared/portal-button';
import { formatMoney,formatNumber } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { programName,programCategory } from '@/lib/program-names';
import { isDemo } from '@/lib/portal/query';
import { useResources,useTerritory } from '../api/queries';
import { PageIntroduction,MetricSummary,BarChart } from './visualizations';
import { ProgramName, ProgramDetails } from './program-name';
import { ResponsiveDataTable } from './responsive-data-table';
const concepts=[{id:'a_usuarios_publicado',nombre:'Ayudas a usuarios · publicado'},{id:'contratado',nombre:'Contratación'},{id:'pagado_secop',nombre:'Pagos registrados'}] as const;
export function ResourcesView(){
 const query=useResources();const {city,ready}=useTerritory();
 const [concept,setConcept]=useState<'a_usuarios_publicado'|'contratado'|'pagado_secop'>('contratado');const [program,setProgram]=useState('');const [focus,setFocus]=useState('');const [category,setCategory]=useState('');useEffect(()=>{setProgram('');setFocus('');setCategory('');},[city]);
 return <div className="space-y-7"><PageIntroduction title="Subsidios frente a contratación" description="Compara los recursos sin sumar etapas distintas."><p>Las ayudas publicadas, los contratos y los pagos describen conceptos diferentes. Selecciona uno para comparar los programas sobre una escala común.</p></PageIntroduction><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=>{
 const rows=data.programas.filter(p=>(!program||p.programa_id===program)&&(!focus||p.foco===focus)&&(!category||programCategory(p)===category));
 return <><MetricSummary items={[{label:'A usuarios · publicado',value:formatMoney(metricValue(data.totales.a_usuarios_publicado))},{label:'Valor contratado',value:formatMoney(metricValue(data.totales.contratado))},{label:'Pagado en SECOP',value:formatMoney(metricValue(data.totales.pagado_secop)),note:'Totales del territorio; los filtros inferiores afectan el detalle.'}]}/>
 <section className="space-y-4"><div className="grid gap-4 sm:grid-cols-2"><PortalSelect allowEmpty={false} id="financial-concept" label="Concepto financiero" value={concept} onChange={v=>setConcept(concepts.find(c=>c.id===v)?.id??'contratado')} options={[...concepts]}/><PortalSelect id="resource-program" label="Programa" value={program} onChange={setProgram} options={data.programas.map(p=>({id:p.programa_id,nombre:programName(p)}))}/></div><details className="rounded-lg border p-4"><summary className="min-h-11 cursor-pointer py-2 font-medium">Filtros · categoría y población objetivo</summary><div className="mt-3 grid gap-4 sm:grid-cols-2"><PortalSelect id="resource-category" label="Categoría de presentación" value={category} onChange={setCategory} options={[...new Set(data.programas.map(programCategory))].map(c=>({id:c,nombre:c}))}/><PortalSelect id="resource-focus" label="Población objetivo" value={focus} onChange={setFocus} options={[{id:'apoyo_hogares',nombre:'Hogares'},{id:'reactivacion_negocios',nombre:'Negocios'},{id:'otro',nombre:'Otros'}]}/><PortalButton variant="outline" onClick={()=>{setProgram('');setFocus('');setCategory('');setConcept('contratado');}}>Restablecer filtros</PortalButton></div></details><p aria-live="polite" className="text-label text-muted-foreground">{concepts.find(c=>c.id===concept)?.nombre} · {rows.length} programas{category?" · "+category:""}{focus?' · '+(focus==='apoyo_hogares'?'Hogares':focus==='reactivacion_negocios'?'Negocios':'Otros'):''}</p></section>
 <BarChart title="Recursos por programa" description="Principales montos del concepto seleccionado. Los valores exactos se conservan en el detalle y la tabla." money items={rows.map(p=>({id:p.programa_id,label:programName(p),value:p[concept]}))}/>
 <BarChart title="Contratos asociados por programa" description="Cantidad de contratos vinculados, independiente de su valor monetario. No representa un porcentaje de cumplimiento." items={rows.map(p=>({id:p.programa_id,label:programName(p),value:p.contratos}))}/>
 <ResponsiveDataTable title="Detalle de recursos por programa" description="Montos completos en COP. Los filtros se aplican tanto a los gráficos como a esta tabla." rows={rows} rowDetails={{label: programName, render: row => <ProgramDetails program={row}/>}} rowKey={r=>r.programa_id} resetKey={city+program+focus+concept+category} columns={[
 {key:'program',label:'Programa',description:'Nombre corto y acceso al nombre oficial.',render:r=><ProgramName program={r}/>},
 {key:'published',label:'Usuarios · publicado',description:'Ayudas publicadas.',render:r=>formatMoney(metricValue(r.a_usuarios_publicado))},
 ...(isDemo?[{key:'synthetic',label:'Usuarios · sintético',description:'Serie sintética separada; no se suma a la publicada.',render:(r:typeof data.programas[number])=><span className="text-mineral">{formatMoney(metricValue(r.a_usuarios_sintetico))}</span>}]:[]),
 {key:'contracted',label:'Contratado',description:'Valor de contratos vinculados.',render:r=>formatMoney(metricValue(r.contratado))},
 {key:'count',label:'N.º contratos',description:'Número de vínculos.',render:r=>formatNumber(r.contratos)},
 {key:'paid',label:'Pagado',description:'Pagos registrados en SECOP.',render:r=>formatMoney(metricValue(r.pagado_secop))}
 ]} note="Los valores protegidos, no disponibles y cero conservan significados distintos. Las series financiera y sintética no se suman."/>
 </>;
 }}</QueryStatus></div>;
}
