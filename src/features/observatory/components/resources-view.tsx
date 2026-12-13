import { QueryStatus } from '@/components/shared/query-status';
import { formatMoney,formatNumber } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { isDemo } from '@/lib/portal/query';
import { useResources,useTerritory } from '../api/queries';
import { PageIntroduction,MetricSummary,BarChart } from './visualizations';
import { ResponsiveDataTable } from './responsive-data-table';
export function ResourcesView(){
 const query=useResources();const {city,ready}=useTerritory();
 return <div className="space-y-7"><PageIntroduction title="Subsidios frente a contratación" description="Dos formas de observar los recursos, sin mezclar conceptos."><p>Compara los montos publicados de ayudas con los valores de los contratos asociados. No son series que deban sumarse: un mismo recurso puede aparecer en varias etapas.</p></PageIntroduction><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=><><MetricSummary items={[{label:'A usuarios · publicado',value:formatMoney(metricValue(data.totales.a_usuarios_publicado))},{label:'Valor contratado',value:formatMoney(metricValue(data.totales.contratado))},{label:'Pagado en SECOP',value:formatMoney(metricValue(data.totales.pagado_secop)),note:'Lo pagado es distinto del valor de los contratos.'}]}/>
 <div className="grid gap-6 xl:grid-cols-2"><BarChart title="Principales valores registrados" description="Ayudas publicadas y contratación se comparan, sin acumularse." money items={data.programas.filter(p=>typeof p.a_usuarios_publicado==='number'||typeof p.contratado==='number').slice(0,6).flatMap(p=>[{id:p.programa_id+'-users',label:p.nombre+' · A usuarios',value:p.a_usuarios_publicado,display:formatMoney(metricValue(p.a_usuarios_publicado)),color:'fill-roast'},{id:p.programa_id+'-contracts',label:p.nombre+' · Contratado',value:p.contratado,display:formatMoney(metricValue(p.contratado))}])}/><BarChart title="Contratos asociados por programa" description="Número de contratos relacionados; no equivale al inventario general." items={data.programas.filter(p=>p.contratos>0).map(p=>({id:p.programa_id,label:p.nombre,value:p.contratos,display:formatNumber(p.contratos)}))}/></div>
 <ResponsiveDataTable title="Detalle de recursos por programa" description="Montos en COP · las series de ayudas no se acumulan." rows={data.programas} rowKey={r=>r.programa_id} resetKey={city} columns={[
 {key:'program',label:'Programa',description:'Nombre del programa de apoyo.',render:r=>r.nombre},
 {key:'published',label:'Usuarios · publicado',description:'Ayudas a usuarios de fuentes publicadas.',render:r=>formatMoney(metricValue(r.a_usuarios_publicado))},
 ...(isDemo?[{key:'synthetic',label:'Usuarios · sintético',description:'Serie sintética del backend, separada de la publicada.',render:(r:typeof data.programas[number])=><span className="text-mineral">{formatMoney(metricValue(r.a_usuarios_sintetico))}</span>}]:[]),
 {key:'contracted',label:'Contratado',description:'Valor de contratos vinculados, no dinero pagado.',render:r=>formatMoney(metricValue(r.contratado))},
 {key:'count',label:'N.º contratos',description:'Cantidad de contratos relacionados.',render:r=>formatNumber(r.contratos)},
 {key:'paid',label:'Pagado',description:'Pagos registrados en SECOP.',render:r=>formatMoney(metricValue(r.pagado_secop))}
 ]} note="Las columnas publicada y sintética tienen procedencias distintas. No sumes los valores publicados, contratados y pagados entre sí."/>
 </>}</QueryStatus></div>;
}
