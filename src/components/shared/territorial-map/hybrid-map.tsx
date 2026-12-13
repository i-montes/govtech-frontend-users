import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LatLngBounds } from 'leaflet';
import type { z } from 'zod';
import { Maximize, Minimize, RotateCcw } from 'lucide-react';
import { PortalButton } from '@/components/shared/portal-button';
import { PortalSelect } from '@/components/shared/portal-select';
import { Checkbox } from '@/components/ui/checkbox';
import { FieldLabel } from '@/components/ui/field';
import { cn } from '@/lib/utils';
import type { publicPanoramaSchema, publicCitySchema } from '@/lib/portal/public-schemas';
import { formatMapMetric, mapIndicators, numericMetric, type MapIndicator } from '@/lib/geography/indicators';
import { communeGeometrySources } from '@/lib/geography/queries';
import { TerritoryLayer, type MapRuntime, type MapPalette, type TerritoryRow } from './territory-layer';
type Props = {
 distribution: z.infer<typeof publicPanoramaSchema>['distribucion'];
 detail: z.infer<typeof publicCitySchema>;
 cities: { id: string; nombre: string; divipola: string | null; departamento: string | null }[];
 city: string; onCity: (city: string) => void; period: string; onPeriod: (period: string) => void; periods: {id:string;nombre:string}[];
};
export function HybridMap({ distribution, detail, cities, city, onCity, period, onPeriod, periods }: Props) {
 const container = useRef<HTMLDivElement>(null); const wrapper = useRef<HTMLElement>(null);
 const [runtime, setRuntime] = useState<MapRuntime | null>(null);
 const [palette, setPalette] = useState<MapPalette | null>(null);
 const [indicator, setIndicator] = useState<MapIndicator>('porcentaje_cobertura');
 const [bubbleIndicator, setBubbleIndicator] = useState<MapIndicator>('total_atendidos');
 const [polygons, setPolygons] = useState(true); const [bubbles, setBubbles] = useState(true);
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
 const maximum = indicator === 'porcentaje_cobertura' ? 100 : Math.max(0,...activeRows.map(row => numericMetric(row.summary,indicator) ?? 0));
 const bubbleMaximum = Math.max(0,...activeRows.map(row => numericMetric(row.summary,bubbleIndicator) ?? 0));
 useEffect(() => {
 setRuntime(null); bounds.current.clear(); previousCity.current=null;
 let cancelled=false; let teardown: (() => void) | undefined;
 void import('leaflet').then(L => {
 if(cancelled || !container.current) return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const map=L.map(container.current,{zoomControl:false,scrollWheelZoom:false,touchZoom:true,zoomAnimation:!reduced,fadeAnimation:!reduced,attributionControl:true});
 map.fitWorld({animate:false});
 map.createPane('municipalities');map.createPane('communes');map.createPane('bubbles');
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
 L.control.zoom({zoomInTitle:'Acercar',zoomOutTitle:'Alejar'}).addTo(map);
 const css=getComputedStyle(container.current);
 const token=(name:string)=>css.getPropertyValue(name).trim();
 setPalette({greens:[1,2,3,4,5].map(i=>token('--map-green-'+i)),border:token('--petrol'),bubble:token('--gold'),protected:token('--yellow-surface'),missing:token('--sand'),paper:token('--warm-white')});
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
 const bubbleSamples=[...new Set([1/16,1/4,1].map(fraction=>mapIndicators.find(item=>item.id===bubbleIndicator)?.kind==='count'?Math.max(1,Math.round(bubbleMaximum*fraction)):bubbleMaximum*fraction))];
 const options=mapIndicators.map(item=>({id:item.id,nombre:item.label}));
 const shared=runtime&&palette?{runtime,palette,indicator,bubbleIndicator,maximum,bubbleMaximum,polygons,bubbles,onBounds,onUnavailable,onSelect:choose}:null;
 return <section ref={wrapper} aria-label="Mapa geográfico de las ayudas" className={cn('min-w-0 space-y-4 rounded-xl border bg-warm-white p-3 md:p-4',expanded&&'fixed inset-0 z-[1000] flex h-dvh flex-col overflow-y-auto rounded-none bg-warm-white')}>
 <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold text-petrol text-subtitle">Distribución territorial</h3><div className="flex gap-2"><PortalButton variant="outline" aria-label="Restablecer vista del mapa" onClick={resetView}><RotateCcw aria-hidden="true" className="size-4" /></PortalButton><PortalButton variant="outline" aria-label={expanded?'Salir de pantalla completa':'Ampliar mapa a pantalla completa'} aria-pressed={expanded} onClick={()=>void fullscreen()}>{expanded?<Minimize aria-hidden="true" className="size-4" />:<Maximize aria-hidden="true" className="size-4" />}</PortalButton></div></div>
 {expanded&&<PortalSelect allowEmpty={false} id="fullscreen-period" label="Periodo del mapa" value={period} onChange={onPeriod} options={periods} />}
 <div className="grid min-w-0 gap-3 md:grid-cols-2"><PortalSelect allowEmpty={false} id="choropleth-indicator" label="Color de los territorios" value={indicator} onChange={value=>{if(mapIndicators.some(item=>item.id===value))setIndicator(value as MapIndicator);}} options={options} /><PortalSelect allowEmpty={false} id="bubble-indicator" label="Tamaño de las burbujas" value={bubbleIndicator} onChange={value=>{if(mapIndicators.some(item=>item.id===value))setBubbleIndicator(value as MapIndicator);}} options={options} /></div>
 <div className="flex flex-wrap gap-4"><span className="flex min-h-11 items-center gap-2"><Checkbox id="map-polygons" checked={polygons} onCheckedChange={value=>setPolygons(value===true)} /><FieldLabel htmlFor="map-polygons">Coropletas</FieldLabel></span><span className="flex min-h-11 items-center gap-2"><Checkbox id="map-bubbles" checked={bubbles} onCheckedChange={value=>setBubbles(value===true)} /><FieldLabel htmlFor="map-bubbles">Burbujas</FieldLabel></span></div>
 <div className={cn('[&_.leaflet-interactive:focus-visible]:outline-2 [&_.leaflet-interactive:focus-visible]:outline-ring relative isolate z-0 h-[360px] overflow-hidden min-h-[320px] w-full rounded-lg bg-sand font-sans md:h-[420px] [&_.leaflet-control-zoom_a]:size-11 [&_.leaflet-control-zoom_a]:leading-[44px] [&_.leaflet-control-attribution]:text-note [&_.leaflet-popup-content]:m-3 [&_.leaflet-popup-content]:max-h-64 [&_.leaflet-popup-content]:overflow-y-auto [&_.leaflet-popup-content]:font-sans',expanded&&'min-h-[260px] flex-1')}><div ref={container} tabIndex={0} role="region" aria-label="Mapa navegable: usa flechas para desplazarte y más o menos para el zoom" className="h-full w-full font-sans" /></div>
 {!runtime&&<p role="status" className="text-secondary-copy">Cargando mapa interactivo…</p>}
 <div className="grid gap-3 md:grid-cols-2"><section aria-label="Leyenda de colores" className="space-y-2"><p className="text-label font-semibold">{mapIndicators.find(item=>item.id===indicator)?.label}</p>{!available && indicator!=='porcentaje_cobertura'?<p className="text-note">Sin valores publicables para este indicador.</p>:<ul className="space-y-1 text-note">{(maximum===0?[0]:[0,1,2,3,4]).map((index)=><li key={index} className="flex items-center gap-2"><span aria-hidden="true" className={cn('h-3 w-5 rounded-sm', ['bg-map-green-1','bg-map-green-2','bg-map-green-3','bg-map-green-4','bg-map-green-5'][index])} />{maximum===0?'0':formatMapMetric(maximum*index/5,indicator)+' – '+formatMapMetric(maximum*(index+1)/5,indicator)}</li>)}</ul>}<p className="text-note">Cero: tono claro. Información reservada: borde discontinuo y tono de aviso. Sin información: arena y borde punteado.</p></section><section aria-label="Leyenda de tamaños" className="space-y-2"><p className="text-label font-semibold">{mapIndicators.find(item=>item.id===bubbleIndicator)?.label}</p>{bubbleMaximum>0?<div className="grid grid-cols-3 gap-2">{bubbleSamples.map(sample=><div key={sample} className="flex min-w-0 flex-col items-center gap-2 text-center"><svg viewBox="0 0 64 64" role="img" aria-label={'Tamaño para '+formatMapMetric(sample,bubbleIndicator)} className="size-14 text-gold"><circle cx="32" cy="32" r={30*Math.sqrt(sample/bubbleMaximum)} fill="currentColor" fillOpacity=".5" className="stroke-petrol" /></svg><span className="text-note wrap-anywhere">{formatMapMetric(sample,bubbleIndicator)}</span></div>)}</div>:<p className="text-note">No hay magnitudes positivas publicables.</p>}<p className="text-note">El cero no tiene burbuja. Los valores protegidos o ausentes no reciben un tamaño.</p></section></div>
 <p aria-live="polite" className="text-secondary-copy text-muted-foreground">{showCommunes?'Nivel comunal de '+selected?.name+'. Selecciona un polígono para ver sus indicadores.':hasCommunes?hasCommunalData?'Acerca el mapa para explorar las comunas verificadas de '+selected?.name+'.':'No hay cifras asignadas a comunas en este corte; se mantiene el nivel municipal.':'Nivel municipal. Las comunas de esta ciudad requieren geometrías verificadas.'}{commune&&' Selección: '+(communeRows.find(row=>row.id===commune)?.name??commune)+'.'}</p>
 <p className="text-note text-muted-foreground">Límites: <a className="underline" href="https://github.com/caticoa3/colombia_mapa" target="_blank" rel="noreferrer">DANE MGN 2018 (copia pública)</a>; comunas: <a className="underline" href="https://datos.cali.gov.co/es/dataset/servicio-wms-comunas-de-cali" target="_blank" rel="noreferrer">IDESC Cali</a>. Cartografía simplificada, sin ubicaciones individuales. Ubicación según DIVIPOLA y departamento informados.</p>
 {missing.length>0&&<p role="status" className="text-secondary-copy">Sin geometría verificada: {missing.join(', ')}. Los indicadores siguen disponibles en el resumen textual.</p>}
 {shared&&<div>{rows.map(row=><TerritoryLayer key={row.divipola} {...shared} row={row} selected={row.id===city} polygons={polygons&&!showCommunes} bubbles={bubbles&&!showCommunes} />)}{showCommunes&&selected&&<TerritoryLayer key={'communes-'+selected.divipola} {...shared} row={selected} communal communalRows={communeRows} selection={commune} selected />}</div>}
 </section>;
}
