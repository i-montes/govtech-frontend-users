import { GroupedBarChart } from './grouped-bar-chart';
import { programName } from '@/lib/program-names';
import { ProgramName, ProgramDetails } from './program-name';
import { QueryStatus } from '@/components/shared/query-status';
import { formatMoney,formatNumber } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { useContracts,useTerritory } from '../api/queries';
import { ProgramContractRegistry } from './program-contract-registry';
import { PageIntroduction,MetricSummary } from './visualizations';
import { ResponsiveDataTable } from './responsive-data-table';
export function ContractsView(){
 const query=useContracts();const {city,ready}=useTerritory();
 return <div className="space-y-7"><PageIntroduction title="Contratos" description="Explora los instrumentos contractuales y la evidencia disponible para ejecutar los programas."><p>Contratos que ejecutan programas de apoyo y los documentos que permiten verificar sus obligaciones. El valor contratado no representa necesariamente dinero pagado o entregado.</p></PageIntroduction><QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=><><MetricSummary items={[{label:'Contratos registrados',value:formatNumber(data.inventario.contratos),note:'Inventario territorial del backend.'},{label:'Relaciones en la vista',value:formatNumber(data.relaciones_con_programas),note:'Vínculos entre programas y contratos.'},{label:'Programas con contratos',value:formatNumber(data.programas_con_contratos)}]}/>
 <GroupedBarChart items={data.por_programa.map(p=>({id:p.programa_id,label:programName(p),contracted:p.valor_contratado,paid:p.pagado_secop}))}/>
 <ResponsiveDataTable title="Montos contratados y pagados" description="Relación programa–contratación disponible." rows={data.por_programa} rowDetails={{label: programName, render: row => <ProgramDetails program={row}/>}} rowKey={r=>r.programa_id} resetKey={city} columns={[
 {key:'program',label:'Programa',description:'Programa al que se vinculan los contratos.',render:r=><ProgramName program={r}/>},
 {key:'count',label:'N.º contratos',description:'Cantidad de contratos asociados.',render:r=>formatNumber(r.contratos)},
 {key:'value',label:'Valor contratado',description:'Valor de los contratos, en COP.',render:r=>formatMoney(metricValue(r.valor_contratado))},
 {key:'paid',label:'Pagado',description:'Monto pagado registrado en SECOP.',render:r=>formatMoney(metricValue(r.pagado_secop))}
 ]} note="El valor contratado no equivale al monto pagado. Un dato nulo no significa cero."/>
 <ResponsiveDataTable title="Distribución contractual por alcance" description="Agrupaciones oficiales del inventario, separadas de los vínculos por programa." rows={data.por_alcance} rowKey={r=>r.alcance} resetKey={city} columns={[
 {key:'scope',label:'Alcance',description:'Clasificación asignada a los contratos.',render:r=>r.alcance.replaceAll('_',' ')},
 {key:'count',label:'Contratos',description:'Contratos de esta agrupación.',render:r=>formatNumber(r.contratos)},
 {key:'value',label:'Valor',description:'Monto agregado en COP.',render:r=>formatMoney(metricValue(r.valor))}
 ]}/>
 <ProgramContractRegistry key={city} city={city} programs={data.por_programa.map(p=>({id:p.programa_id,name:programName(p)}))}/>
 </>}</QueryStatus></div>;
}
