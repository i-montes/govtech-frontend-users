import { useState } from 'react';
import { PortalSelect } from '@/components/shared/portal-select';
import { ResponsiveDataTable } from './responsive-data-table';
import { BarChart,DonutChart } from './visualizations';
import { formatNumber } from '@/lib/format';
export function VisualizationChecks(){
 const [count,setCount]=useState('11');const rows=Array.from({length:Number(count)},(_,i)=>({id:String(i),name:'Programa de prueba '+(i+1),value:i*100}));
 const items=[{id:'zero',label:'Cero real',value:0},{id:'large',label:'Valor grande',value:1000000000000},{id:'protected',label:'Grupo protegido',value:{suprimido:true as const}},{id:'missing',label:'Sin información',value:null}];
 return <div className="space-y-8"><h1 className="text-page font-semibold">Validación local de visualizaciones</h1><PortalSelect allowEmpty={false} id="fixture-count" label="Registros de prueba" value={count} onChange={setCount} options={[0,1,3,4,10,11].map(n=>({id:String(n),nombre:String(n)}))}/><ResponsiveDataTable title="Tabla de prueba" description="Datos sintéticos exclusivos de desarrollo." rows={rows} rowKey={r=>r.id} resetKey={count} columns={[{key:'name',label:'Programa',description:'Nombre ilustrativo.',render:r=>r.name},{key:'value',label:'Valor',description:'Cantidad ilustrativa.',render:r=>formatNumber(r.value)}]}/><BarChart title="Estados numéricos" description="Prueba local de cero, valor grande, protección y ausencia." items={items}/><DonutChart title="Una categoría" description="Una única parte de un total." items={[{id:'one',label:'Una categoría',value:12}]}/><BarChart title="Nombre extenso" description="Prueba de ajuste sin scroll horizontal." items={[{id:'long',label:'Nombre extenso de categoría con palabras y referencias públicas para validar el ajuste de línea',value:10}]}/></div>;
}
