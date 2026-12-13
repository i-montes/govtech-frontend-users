import { lazy, Suspense, useEffect, useRef } from 'react';
import { useOverview } from '../api/queries';
import { usePlaceCatalogs } from '@/features/catalogs';
import { QueryStatus } from '@/components/shared/query-status';
import { PortalButton } from '@/components/shared/portal-button';
import { DataBar } from '@/components/shared/data-bar';
import { summarySchema } from '@/lib/portal/schemas';
import { formatDate, formatMillions, formatNumber, formatPercent, formatPeriod } from '@/lib/format';
import { cn } from '@/lib/utils';
const HybridMap = lazy(() => import('@/components/shared/territorial-map/hybrid-map').then(module => ({ default: module.HybridMap })));
const unavailableSummary = summarySchema.parse({});
export function OverviewPanel({ period, city, onPeriod, onCity }: { period: string; city: string; onPeriod: (value: string) => void; onCity: (value: string) => void }) {
 const query = useOverview(period, city);
 const catalogs = usePlaceCatalogs(city);
 const previous = useRef(query.data);
 if(query.data) previous.current=query.data;
 const displayed=previous.current;
 useEffect(() => { const periods=catalogs.periods.data;if(periods?.length&&!periods.some(item=>item.id===period))onPeriod([...periods].sort((a,b)=>a.id.localeCompare(b.id)).at(-1)!.id); },[catalogs.periods.data,period,onPeriod]);
 useEffect(() => { const cities=catalogs.cities.data;if(cities?.length&&!cities.some(item=>item.id===city))onCity(cities[0].id); },[catalogs.cities.data,city,onCity]);
 const distribution=displayed?.distribucion.map(item=>({...item,resumen:query.data?item.resumen:unavailableSummary}));
 const detail=displayed?{...displayed.ciudad,resumen:query.data?displayed.ciudad.resumen:unavailableSummary,comunas:displayed.ciudad.comunas.map(item=>({...item,resumen:query.data?item.resumen:unavailableSummary}))}:undefined;
 return <section className="space-y-6">
 <div className="space-y-2"><h2 className="font-semibold text-petrol text-section">Panorama general</h2><p className="text-secondary-copy text-muted-foreground">Corte acumulado hasta el periodo seleccionado.</p></div>
 <QueryStatus {...catalogs.periods} onRetry={()=>void catalogs.periods.mutate()}>{periods=><div role="group" aria-label="Mes de consulta" className="flex flex-wrap gap-1 rounded-lg bg-soft-green p-1">{periods.map(item=><PortalButton key={item.id} variant="ghost" aria-pressed={period===item.id} className={cn('min-w-11 flex-1 px-2 text-label capitalize',period===item.id&&'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')} onClick={()=>onPeriod(item.id)}>{item.nombre.slice(0,3)}</PortalButton>)}</div>}</QueryStatus>
 <p role="status" className="text-secondary-copy font-medium text-primary">{query.data?formatPeriod(period)+' · Corte '+formatDate(query.data.resumen.fecha_corte):'Actualizando indicadores del periodo y territorio seleccionados…'}</p>
 <div className="grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
 <div className="min-w-0" aria-busy={!query.data}>{distribution&&detail?<Suspense fallback={<p className="rounded-xl border bg-cream p-6 text-body">Cargando mapa interactivo…</p>}><HybridMap distribution={distribution} detail={detail} cities={catalogs.cities.data??[]} city={city} onCity={onCity} period={period} onPeriod={onPeriod} periods={catalogs.periods.data??[]} /></Suspense>:<p className="rounded-xl border bg-cream p-6 text-body">Cargando indicadores para el mapa…</p>}</div>
 <section className="min-w-0 space-y-4"><h3 className="font-semibold text-petrol text-subtitle">Explora por ciudad</h3>
 <QueryStatus {...catalogs.cities} onRetry={()=>void catalogs.cities.mutate()}>{cities=><div role="group" aria-label="Ciudad del panorama" className="grid grid-cols-2 gap-1 rounded-lg bg-soft-green p-1">{cities.map(item=><PortalButton key={item.id} variant="ghost" aria-pressed={city===item.id} className={cn('min-w-0 px-2 text-label',city===item.id&&'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')} onClick={()=>onCity(item.id)}>{item.nombre}</PortalButton>)}</div>}</QueryStatus>
 <QueryStatus {...query} onRetry={()=>void query.mutate()}>{data=><div aria-live="polite" className="space-y-4 rounded-xl bg-petrol p-5 text-warm-white"><h4 className="font-semibold text-subtitle">{data.ciudad.ciudad_nombre}</h4><p className="text-metric font-bold text-highlight tabular-nums">{formatNumber(data.ciudad.total_atendidos)}</p><p className="text-secondary-copy">Personas atendidas · {formatPercent(data.ciudad.porcentaje_participacion)} del total</p><dl className="space-y-3">{[['Reportados',formatMillions(data.ciudad.resumen.monto_reportado)],['Confirmados',formatMillions(data.ciudad.resumen.monto_confirmado)],['Auditados',formatMillions(data.ciudad.resumen.monto_auditado)],['Cobertura',formatPercent(data.ciudad.resumen.porcentaje_cobertura)],['Por atender',formatNumber(data.ciudad.resumen.total_por_atender)]].map(([label,value])=><div key={label} className="flex justify-between gap-3 text-secondary-copy"><dt>{label}</dt><dd className="text-right font-semibold wrap-anywhere">{value}</dd></div>)}</dl></div>}</QueryStatus>
 <p className="text-note text-muted-foreground">Alternativa textual del mapa: selecciona ciudad y periodo para consultar los indicadores. Las cifras cuentan beneficiarios de los programas publicados, sin distinguir actividad económica.</p>
 </section></div>
 <QueryStatus {...query} onRetry={()=>void query.mutate()}>{data=><>
 <div className="grid items-start gap-6 md:grid-cols-2"><section className="space-y-4 rounded-xl bg-cream p-5"><h3 className="font-semibold text-petrol text-subtitle">Ayudas por comuna / sector</h3>{data.ciudad.comunas.length?data.ciudad.comunas.map(item=><div key={item.id} className="space-y-2"><div className="flex justify-between gap-3 text-secondary-copy"><span>{item.nombre}</span><strong>{formatNumber(item.total_atendidos)}</strong></div><DataBar label={item.nombre+': '+formatNumber(item.total_atendidos)} value={item.total_atendidos} max={data.ciudad.total_atendidos} className="h-2" /></div>):<p className="text-secondary-copy">Dato no disponible</p>}</section>
 <section className="space-y-4 rounded-xl bg-soft-green p-5"><h3 className="font-semibold text-petrol text-subtitle">Ayudas por programa</h3>{data.ciudad.programas.length?<dl className="space-y-4">{data.ciudad.programas.map(item=><div key={item.id} className="flex justify-between gap-3 text-secondary-copy"><dt className="min-w-0 wrap-anywhere">{item.nombre}</dt><dd className="shrink-0 font-semibold tabular-nums">{formatNumber(item.total_atendidos)}</dd></div>)}</dl>:<p className="text-secondary-copy">Dato no disponible</p>}</section></div>
 <div className="grid items-start gap-6 md:grid-cols-[1.4fr_1fr]"><section className="space-y-4 p-5"><h3 className="font-semibold text-petrol text-subtitle">Recursos totales (millones de pesos)</h3>{[{label:'Reportados',value:data.resumen.monto_reportado,color:'text-gold'},{label:'Confirmados',value:data.resumen.monto_confirmado,color:'text-primary'},{label:'Auditados',value:data.resumen.monto_auditado,color:'text-petrol'}].map(item=><div key={item.label} className="space-y-2"><div className="flex justify-between gap-3 text-secondary-copy"><span>{item.label}</span><strong className="text-right wrap-anywhere">{formatMillions(item.value)}</strong></div><DataBar label={item.label+': '+formatMillions(item.value)} value={item.value} max={data.resumen.monto_reportado} className={cn('h-2',item.color)} /></div>)}</section>
 <section className="space-y-3 rounded-xl bg-petrol p-5 text-warm-white"><h3 className="text-label text-subtitle">Cobertura general</h3><p className="text-metric font-bold text-highlight">{formatPercent(data.resumen.porcentaje_cobertura)}</p><p className="text-secondary-copy">{formatNumber(data.resumen.total_atendidos)} de {formatNumber(data.resumen.total_elegibles)} personas en el universo de atención.</p><p className="text-secondary-copy">{formatNumber(data.resumen.total_por_atender)} por atender</p></section></div>
 {data.ciudad.celdas_suprimidas>0&&<p className="text-note text-muted-foreground">Hay datos protegidos por privacidad estadística.</p>}
 </>}</QueryStatus>
 </section>;
}
