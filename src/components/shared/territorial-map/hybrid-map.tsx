import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LatLngBounds } from 'leaflet';
import type { z } from 'zod';
import { Maximize, Minimize, RotateCcw } from 'lucide-react';
import { PortalButton } from '@/components/shared/portal-button';
import { PortalSelect } from '@/components/shared/portal-select';
import { cn } from '@/lib/utils';
import type { publicPanoramaSchema, publicCitySchema } from '@/lib/portal/public-schemas';
import { formatMapMetric, numericMetric, type MapIndicator } from '@/lib/geography/indicators';
import { communeGeometrySources } from '@/lib/geography/queries';
import { TerritoryLayer, type MapRuntime, type MapPalette, type TerritoryRow } from './territory-layer';
// Negocios queda fuera hasta que el backend publique ese dato por territorio; su escala sería violeta.
const mapMetrics = [
 { id:'resources', label:'Recursos', title:'Recursos confirmados', unit:'COP', indicator:'monto_confirmado', scale:'blue', swatches:['bg-map-blue-1','bg-map-blue-2','bg-map-blue-3','bg-map-blue-4','bg-map-blue-5'] },
 { id:'people', label:'Personas', title:'Personas atendidas', unit:'personas', indicator:'total_atendidos', scale:'teal', swatches:['bg-map-teal-1','bg-map-teal-2','bg-map-teal-3','bg-map-teal-4','bg-map-teal-5'] },
] as const satisfies readonly { id:string; label:string; title:string; unit:string; indicator:MapIndicator; scale:string; swatches:readonly string[] }[];
type MapMetric = typeof mapMetrics[number];
type BasePalette = Omit<MapPalette,'scale'> & { scales: Record<MapMetric['scale'], string[]> };
type Props = {
 distribution: z.infer<typeof publicPanoramaSchema>['distribucion'];
 detail: z.infer<typeof publicCitySchema>;
 cities: { id: string; nombre: string; divipola: string | null; departamento: string | null }[];
 city: string; onCity: (city: string) => void; period: string; onPeriod: (period: string) => void; periods: {id:string;nombre:string}[];
};
export function HybridMap({ distribution, detail, cities, city, onCity, period, onPeriod, periods }: Props) {
 const container = useRef<HTMLDivElement>(null); const wrapper = useRef<HTMLElement>(null);
 const [runtime, setRuntime] = useState<MapRuntime | null>(null);
 const [basePalette, setBasePalette] = useState<BasePalette | null>(null);
 const [metricId, setMetricId] = useState<MapMetric['id']>('resources');
 const metric = mapMetrics.find(item => item.id === metricId) ?? mapMetrics[0];
 const indicator = metric.indicator;
 const palette = useMemo<MapPalette | null>(() => basePalette ? { border:basePalette.border, protected:basePalette.protected, missing:basePalette.missing, paper:basePalette.paper, scale:basePalette.scales[metric.scale] } : null, [basePalette, metric.scale]);
 const [zoom, setZoom] = useState(0); const [expanded, setExpanded] = useState(false);
 const [commune, setCommune] = useState(''); const [missing, setMissing] = useState<string[]>([]);
 const [revision, setRevision] = useState(0);
 const bounds = useRef(new Map<string, LatLngBounds>()); const previousCity = useRef<string | null>(null);
 const rows = useMemo<TerritoryRow[]>(() => distribution.flatMap(item => {
 const catalog = cities.find(entry => entry.id === item.ciudad_id);
 return catalog?.divipola ? [{ id:item.ciudad_id, name:item.ciudad_nombre, divipola:catalog.divipola, department:catalog.departamento ?? 'Departamento no informado', summary:item.resumen }] : [];
 }), [distribution,cities]);
 const selected = rows.find(row => row.id === city);
 const communeRows = useMemo<TerritoryRow[]>(() => selected && detail.ciudad_id === city ? detail.comunas.map(item => ({ id:item.id, name:item.nombre, divipola:selected.divipola, department:selected.department, summary:item.resumen })) : [], [selected,detail,city]);
 const hasCommunes = Boolean(selected && communeGeometrySources[selected.divipola]);
 const hasCommunalData = communeRows.some(row => /^\d+$/.test(row.id));
 const showCommunes = zoom >= 11 && hasCommunes && hasCommunalData;
 const activeRows = showCommunes ? communeRows : rows;
 const available = activeRows.some(row => numericMetric(row.summary,indicator) !== null);
 const maximum = Math.max(0,...activeRows.map(row => numericMetric(row.summary,indicator) ?? 0));
 useEffect(() => {
 setRuntime(null); bounds.current.clear(); previousCity.current=null;
 let cancelled=false; let teardown: (() => void) | undefined;
 void import('leaflet').then(L => {
 if(cancelled || !container.current) return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const map=L.map(container.current,{zoomControl:false,scrollWheelZoom:false,touchZoom:true,zoomAnimation:!reduced,fadeAnimation:!reduced,attributionControl:true});
 map.fitWorld({animate:false});
 map.createPane('municipalities');map.createPane('communes');
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
 L.control.zoom({zoomInTitle:'Acercar',zoomOutTitle:'Alejar'}).addTo(map);
 const css=getComputedStyle(container.current);
 const token=(name:string)=>css.getPropertyValue(name).trim();
 const scale=(name:string)=>[1,2,3,4,5].map(i=>token('--map-'+name+'-'+i));
 setBasePalette({scales:{blue:scale('blue'),teal:scale('teal')},border:token('--petrol'),protected:token('--yellow-surface'),missing:token('--map-missing'),paper:token('--warm-white')});
 const onZoom=()=>setZoom(map.getZoom());map.on('zoomend',onZoom);
 const observer=new ResizeObserver(()=>map.invalidateSize({pan:false}));observer.observe(container.current);
 setRuntime({L,map});setZoom(map.getZoom());
 teardown=()=>{observer.disconnect();map.off('zoomend',onZoom);map.remove();};
 });
 return ()=>{cancelled=true;teardown?.();};
 },[]);
 const onBounds=useCallback((id:string,value:LatLngBounds|null)=>{if(value)bounds.current.set(id,value);else bounds.current.delete(id);setRevision(value=>value+1);},[]);
 const onUnavailable=useCallback((id:string,absent:boolean)=>setMissing(previous=>absent ? previous.includes(id)?previous:[...previous,id] : previous.filter(item=>item!==id)),[]);
 const resetView=useCallback(()=>{
 if(!runtime || !bounds.current.size)return;
 const all=runtime.L.latLngBounds([]);for(const bound of bounds.current.values())all.extend(bound);
 runtime.map.fitBounds(all,{padding:[24,24],maxZoom:9,animate:false});
 },[runtime]);
 useEffect(()=>{
 if(!runtime || !bounds.current.size)return;
 if(previousCity.current===null){resetView();if(bounds.current.size+missing.length>=rows.length)previousCity.current=city;return;}
 if(previousCity.current!==city){const bound=bounds.current.get(city);if(bound)runtime.map.flyToBounds(bound,{padding:[28,28],maxZoom:12,duration:.4,animate:!window.matchMedia('(prefers-reduced-motion: reduce)').matches});previousCity.current=city;setCommune('');}
 },[runtime,city,revision,resetView,rows.length,missing.length]);
 useEffect(()=>{
 const keyboard=(event:KeyboardEvent)=>{if(event.key==='Escape')setExpanded(false);};
 const fullscreen=()=>setExpanded(document.fullscreenElement===wrapper.current);
 document.addEventListener('keydown',keyboard);document.addEventListener('fullscreenchange',fullscreen);
 return()=>{document.removeEventListener('keydown',keyboard);document.removeEventListener('fullscreenchange',fullscreen);};
 },[]);
 async function fullscreen(){
 if(expanded){setExpanded(false);if(document.fullscreenElement)await document.exitFullscreen();return;}
 setExpanded(true);try{await wrapper.current?.requestFullscreen?.();}catch{/* La composición fija mantiene la vista ampliada si el navegador no admite Fullscreen. */}
 }
 function choose(id:string,communal:boolean){if(communal)setCommune(id);else onCity(id);}
 const shared=runtime&&palette?{runtime,palette,indicator,maximum,onBounds,onUnavailable,onSelect:choose}:null;
 const ranges=maximum===0?[0]:[0,1,2,3,4];
 const rangeBound=(step:number)=>metric.unit==='personas'?Math.round(maximum*step/5):maximum*step/5;
 return <section ref={wrapper} aria-label="Mapa geográfico de las ayudas" className={cn('min-w-0 space-y-4 rounded-xl border bg-warm-white p-3 md:p-4',expanded&&'fixed inset-0 z-[1000] flex h-dvh flex-col overflow-y-auto rounded-none bg-warm-white')}>
 <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><h3 className="font-semibold text-petrol text-subtitle">Distribución territorial</h3>
 <fieldset className="min-w-0 sm:w-72"><legend className="sr-only">Indicador que colorea el mapa</legend><div className="grid grid-cols-2 gap-1 rounded-lg border bg-muted p-1">{mapMetrics.map(item=><label key={item.id} className="relative flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 rounded-md px-3 text-label font-medium text-muted-foreground transition-[background-color,color,box-shadow,transform] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:text-foreground active:scale-[0.97] has-checked:bg-card has-checked:text-foreground has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-reduce:transition-none motion-reduce:active:scale-100"><input type="radio" name="map-metric" value={item.id} checked={metricId===item.id} onChange={()=>setMetricId(item.id)} className="sr-only" /><span aria-hidden="true" className={cn('size-2.5 shrink-0 rounded-full',item.swatches[4])} />{item.label}</label>)}</div></fieldset></div>
 {expanded&&<PortalSelect allowEmpty={false} id="fullscreen-period" label="Periodo del mapa" value={period} onChange={onPeriod} options={periods} />}
 <div className={cn('[&_.leaflet-interactive:focus-visible]:outline-2 [&_.leaflet-interactive:focus-visible]:outline-ring relative isolate z-0 h-[360px] overflow-hidden min-h-[320px] w-full rounded-lg bg-sand font-sans md:h-[420px] [&_.leaflet-control-zoom_a]:size-11 [&_.leaflet-control-zoom_a]:leading-[44px] [&_.leaflet-control-attribution]:text-note [&_.leaflet-popup-content]:m-3 [&_.leaflet-popup-content]:max-h-64 [&_.leaflet-popup-content]:overflow-y-auto [&_.leaflet-popup-content]:font-sans',expanded&&'min-h-[260px] flex-1')}><div ref={container} tabIndex={0} role="region" aria-label="Mapa navegable: usa flechas para desplazarte y más o menos para el zoom" className="h-full w-full font-sans" /></div>
 <div className="grid gap-2 sm:flex sm:flex-wrap sm:justify-end"><PortalButton variant="outline" className="gap-2" onClick={resetView} disabled={!runtime}><RotateCcw aria-hidden="true" className="size-4" />Restablecer mapa</PortalButton><PortalButton variant="outline" className="gap-2" aria-pressed={expanded} onClick={()=>void fullscreen()}>{expanded?<><Minimize aria-hidden="true" className="size-4" />Salir de pantalla completa</>:<><Maximize aria-hidden="true" className="size-4" />Ampliar mapa</>}</PortalButton></div>
 {!runtime&&<p role="status" className="text-secondary-copy">Cargando mapa interactivo…</p>}
 <section aria-label={'Leyenda: '+metric.title} aria-live="polite" className="space-y-3"><p className="text-label font-semibold">{metric.title} <span className="font-normal text-muted-foreground">· {metric.unit}</span></p>{!available?<p className="text-note">Sin valores publicables para este indicador en el nivel visible.</p>:<ul className="grid gap-x-4 gap-y-1.5 text-note tabular-nums sm:grid-cols-2 xl:grid-cols-3">{ranges.map(index=><li key={index} className="flex min-w-0 items-center gap-2"><span aria-hidden="true" className={cn('h-3 w-5 shrink-0 rounded-sm',metric.swatches[maximum===0?0:index])} /><span className="wrap-anywhere">{maximum===0?formatMapMetric(0,indicator):formatMapMetric(rangeBound(index),indicator)+' – '+formatMapMetric(rangeBound(index+1),indicator)}</span></li>)}</ul>}<ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-note"><li className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-5 shrink-0 rounded-sm border border-dashed border-warning-foreground bg-warning-surface" />Dato protegido</li><li className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-5 shrink-0 rounded-sm border border-dotted border-muted-foreground bg-map-missing" />Sin información</li></ul><p className="text-note text-muted-foreground">Cero: tono más claro. Un dato protegido o ausente no se representa como cero.</p></section>
 <p aria-live="polite" className="text-secondary-copy text-muted-foreground">{showCommunes?'Nivel comunal de '+selected?.name+'. Selecciona un polígono para ver sus indicadores.':hasCommunes?hasCommunalData?'Acerca el mapa para explorar las comunas verificadas de '+selected?.name+'.':'No hay cifras asignadas a comunas en este corte; se mantiene el nivel municipal.':'Nivel municipal. Las comunas de esta ciudad requieren geometrías verificadas.'}{commune&&' Selección: '+(communeRows.find(row=>row.id===commune)?.name??commune)+'.'}</p>
 <p className="text-note text-muted-foreground">Límites: <a className="underline" href="https://github.com/caticoa3/colombia_mapa" target="_blank" rel="noreferrer">DANE MGN 2018 (copia pública)</a>; comunas: <a className="underline" href="https://datos.cali.gov.co/es/dataset/servicio-wms-comunas-de-cali" target="_blank" rel="noreferrer">IDESC Cali</a>. Cartografía simplificada, sin ubicaciones individuales. Ubicación según DIVIPOLA y departamento informados.</p>
 {missing.length>0&&<p role="status" className="text-secondary-copy">Sin geometría verificada: {missing.join(', ')}. Los indicadores siguen disponibles en el resumen textual.</p>}
 {shared&&<div>{rows.map(row=><TerritoryLayer key={row.divipola} {...shared} row={row} selected={row.id===city} polygons={!showCommunes} />)}{showCommunes&&selected&&<TerritoryLayer key={'communes-'+selected.divipola} {...shared} row={selected} communal communalRows={communeRows} selection={commune} selected polygons />}</div>}
 </section>;
}
