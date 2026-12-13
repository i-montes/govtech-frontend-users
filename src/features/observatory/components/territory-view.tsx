import { lazy,Suspense,useEffect,useRef,useState } from 'react';
import { QueryStatus } from '@/components/shared/query-status';
import { PortalSelect } from '@/components/shared/portal-select';
import { useMapCatalogs } from '@/lib/portal/catalog-queries';
import { useMunicipalOverview } from '@/lib/geography/portal-queries';
import { summarySchema } from '@/lib/portal/schemas';
import { formatMoney,formatNumber } from '@/lib/format';
import { metricValue } from '@/lib/portal/public-schemas';
import { useTerritorial,useTerritory } from '../api/queries';
import { PageIntroduction,MetricSummary,BarChart } from './visualizations';
import { ResponsiveDataTable } from './responsive-data-table';
import { publicCell } from './beneficiaries-view';
const HybridMap=lazy(()=>import('@/components/shared/territorial-map/hybrid-map').then(m=>({default:m.HybridMap})));
const unavailable=summarySchema.parse({});
export function TerritoryView(){
 const query=useTerritorial();const {city,ready,setCity}=useTerritory();const [commune,setCommune]=useState('');useEffect(()=>setCommune(''),[city]);
 return <div className="space-y-7"><PageIntroduction title="Distribución territorial" description="Conoce dónde se concentran los apoyos y qué información puede publicarse."><p>Información agregada por territorio. No se muestran ubicaciones individuales. Las agrupaciones protegidas no se convierten en cero ni se reconstruyen mediante diferencias.</p></PageIntroduction>
 <QueryStatus {...query} isLoading={query.isLoading||!ready} onRetry={()=>void query.mutate()}>{data=><MetricSummary items={[{label:'Agrupaciones territoriales',value:formatNumber(data.agrupaciones)},{label:'Celdas protegidas',value:formatNumber(data.celdas_suprimidas),note:'Información anonimizada por el backend.'},{label:'Mayor grupo publicado',value:formatNumber(metricValue(data.mayor_grupo?.personas)),note:data.mayor_grupo?'Comuna '+(data.mayor_grupo.comuna??'no informada'):'Dato no disponible'}]}/>}</QueryStatus>
 {ready&&<TerritorialMap city={city} onCity={setCity}/>}
<QueryStatus {...query} onRetry={()=>void query.mutate()}>{data=><PortalSelect id="territory-commune" label="Comuna del detalle territorial" value={commune} onChange={setCommune} options={data.comunas.map(r=>({id:r.comuna??(r.fuera_de_comunas?'outside':'unknown'),nombre:r.comuna?'Comuna '+r.comuna:r.fuera_de_comunas?'Fuera de comunas':'Comuna no informada'}))}/>}</QueryStatus> <QueryStatus {...query} onRetry={()=>void query.mutate()}>{data=><><div className="grid gap-6 xl:grid-cols-2"><BarChart title="Monto de subsidios por comuna" description="Principales comunas con un monto publicable; montos completos en COP." money items={data.comunas.filter(r=>(!commune||(r.comuna??(r.fuera_de_comunas?'outside':'unknown'))===commune)).filter(r=>!r.suprimido&&typeof r.monto==='number').sort((a,b)=>(typeof b.monto==='number'?b.monto:0)-(typeof a.monto==='number'?a.monto:0)).map((r,i)=>({id:String(i),label:r.comuna?'Comuna '+r.comuna:r.fuera_de_comunas?'Fuera de comunas':'Comuna no informada',value:r.monto,display:formatMoney(metricValue(r.monto))}))}/><BarChart title="Personas por comuna" description="Principales grupos publicables. No se suman grupos protegidos." items={data.comunas.filter(r=>(!commune||(r.comuna??(r.fuera_de_comunas?'outside':'unknown'))===commune)).filter(r=>!r.suprimido&&typeof r.personas==='number').sort((a,b)=>(typeof b.personas==='number'?b.personas:0)-(typeof a.personas==='number'?a.personas:0)).map((r,i)=>({id:String(i),label:r.comuna?'Comuna '+r.comuna:'Comuna no informada',value:r.personas,color:'fill-roast'}))}/></div>
 <ResponsiveDataTable title="Distribución por comuna" description="Personas, negocios y ayudas son medidas distintas; no se intercambian entre sí." rows={data.comunas.filter(r=>(!commune||(r.comuna??(r.fuera_de_comunas?'outside':'unknown'))===commune))} rowKey={r=>r.municipio+String(r.comuna)} resetKey={city+commune} columns={[
 {key:'commune',label:'Comuna',description:'Agrupación territorial declarada.',render:r=>r.comuna?'Comuna '+r.comuna:r.fuera_de_comunas?'Fuera de comunas':'Comuna no informada'},
 {key:'people',label:'Personas',description:'Personas distintas en el grupo.',render:r=>formatNumber(metricValue(publicCell(r,r.personas)))},
 {key:'businesses',label:'Negocios',description:'Negocios publicados en el grupo.',render:r=>formatNumber(metricValue(publicCell(r,r.negocios)))},
 {key:'supports',label:'Ayudas',description:'Registros de apoyo, no personas.',render:r=>formatNumber(metricValue(publicCell(r,r.ayudas)))},
 {key:'amount',width:'md:w-[25%]',label:'Monto COP',description:'Monto agregado publicado.',render:r=>formatMoney(metricValue(publicCell(r,r.monto)))},
 {key:'average',width:'md:w-[22%]',label:'Promedio por persona',description:'Promedio publicado por el servicio.',render:r=>formatMoney(metricValue(publicCell(r,r.promedio_por_persona)))}
 ]} note="Dato protegido: grupo sujeto a supresión estadística. Un dato no disponible no equivale a cero."/>
 </>}</QueryStatus></div>;
}
function TerritorialMap({city,onCity}:{city:string;onCity:(value:string)=>void}){
 const [period,setPeriod]=useState('');const catalogs=useMapCatalogs();
 const hasMapData=catalogs.cities.data?.some(entry=>entry.id===city)??false;const withoutMapData=Boolean(catalogs.cities.data)&&!hasMapData;
 const query=useMunicipalOverview(period,city,Boolean(period)&&hasMapData);const previous=useRef(query.data);if(query.data)previous.current=query.data;
 useEffect(()=>{const periods=catalogs.periods.data;if(periods?.length&&!periods.some(p=>p.id===period))setPeriod([...periods].sort((a,b)=>a.id.localeCompare(b.id)).at(-1)!.id);},[catalogs.periods.data,period]);
 if(withoutMapData)return <section className="space-y-3 rounded-2xl border p-4 md:p-6"><h2 className="text-subtitle font-semibold">Explora la distribución territorial</h2><p role="status" className="rounded-lg bg-muted p-4 text-secondary-copy">El mapa aún no tiene datos territoriales publicados para {city}.</p></section>;
 const data=previous.current;
 const distribution=data?.distribucion.map(r=>({...r,resumen:query.data?r.resumen:unavailable}));
 const detail=data?{...data.ciudad,resumen:query.data?data.ciudad.resumen:unavailable,comunas:data.ciudad.comunas.map(r=>({...r,resumen:query.data?r.resumen:unavailable}))}:undefined;
 return <section className="space-y-5 rounded-2xl border p-4 md:p-6"><div className="space-y-2"><h2 className="text-subtitle font-semibold">Explora la distribución territorial</h2><p className="text-secondary-copy text-muted-foreground">Cartografía municipal y comunal verificada. El periodo del mapa representa un corte acumulado de los indicadores de Ciudadanía; la tabla territorial inferior conserva el corte del observatorio.</p></div><QueryStatus {...catalogs.periods} onRetry={()=>void catalogs.periods.mutate()}>{periods=><PortalSelect allowEmpty={false} id="territorial-period" label="Periodo del mapa · corte acumulado" value={period} onChange={setPeriod} options={periods}/>}</QueryStatus><QueryStatus data={undefined} error={query.error??catalogs.cities.error} isLoading={query.isLoading&&!data} onRetry={()=>void query.mutate()}>{()=>null}</QueryStatus><div aria-busy={!query.data}>{distribution&&detail&&<Suspense fallback={<p role="status">Cargando mapa interactivo…</p>}><HybridMap distribution={distribution} detail={detail} cities={catalogs.cities.data??[]} city={city} onCity={onCity} period={period} onPeriod={setPeriod} periods={catalogs.periods.data??[]}/></Suspense>}</div>{!query.data&&data&&<p role="status" className="text-label text-muted-foreground">Actualizando el territorio seleccionado…</p>}<p className="text-note text-muted-foreground">Alternativa accesible: las tablas y gráficas presentan los datos territoriales sin necesidad de interactuar con el mapa. Las comunas de otras ciudades se incorporarán al disponer de geometrías verificadas.</p></section>;
}
