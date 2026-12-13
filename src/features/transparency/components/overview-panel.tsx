import { useEffect } from 'react';
import { useOverview } from '../api/queries';
import { usePlaceCatalogs } from '@/features/catalogs';
import { QueryStatus } from '@/components/shared/query-status';
import { PortalButton } from '@/components/shared/portal-button';
import { DataBar } from '@/components/shared/data-bar';
import { formatDate, formatMillions, formatNumber, formatPercent, formatPeriod } from '@/lib/format';
import { cn } from '@/lib/utils';
import map from '@/assets/veridia/territory-map.svg?url';
import { EmptyState } from '@/components/shared/empty-state';
export function OverviewPanel({ period, city, onPeriod, onCity }: { period: string; city: string; onPeriod: (value: string) => void; onCity: (value: string) => void }) {
 const query = useOverview(period, city);
 const catalogs = usePlaceCatalogs(city);
 useEffect(() => { const periods = catalogs.periods.data; if (periods?.length && !periods.some(item => item.id === period)) onPeriod([...periods].sort((a,b) => a.id.localeCompare(b.id)).at(-1)!.id); }, [catalogs.periods.data, period, onPeriod]);
 useEffect(() => { const cities = catalogs.cities.data; if (cities?.length && !cities.some(item => item.id === city)) onCity(cities[0].id); }, [catalogs.cities.data, city, onCity]);
 return <section className="space-y-5"><h2 className="text-[22px] font-semibold text-petrol">Panorama general</h2><p className="text-sm text-muted-foreground">Acumulado desde agosto de 2026</p>
 <QueryStatus {...catalogs.periods} onRetry={() => void catalogs.periods.mutate()}>{periods => <div role="group" aria-label="Mes de consulta" className="grid grid-cols-5 gap-1 rounded-lg bg-soft-green p-1">{periods.map(item => <PortalButton key={item.id} variant="ghost" aria-pressed={period === item.id} className={cn('min-w-0 px-1 text-xs capitalize', period === item.id && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')} onClick={() => onPeriod(item.id)}>{item.nombre.slice(0,3)}</PortalButton>)}</div>}</QueryStatus>
 <QueryStatus {...query} onRetry={() => void query.mutate()}>{data => <>
 <p className="text-sm font-semibold text-primary">{formatPeriod(period)} · Corte {formatDate(data.resumen.fecha_corte)}</p>
 <div className="grid gap-6 md:grid-cols-2">
 <figure className="min-w-0 space-y-3"><figcaption className="text-lg font-semibold text-petrol">Distribución por ciudad</figcaption><div className="relative max-w-[611px] overflow-hidden rounded-xl bg-warm-white"><img src={map} width="557" height="474" alt="" className="h-auto w-full" />
 {data.distribucion.map(item => <div key={item.ciudad_id} className={cn('absolute rounded-lg bg-warm-white px-2 py-1 text-xs shadow-none md:text-base', item.ciudad_id === 'cali' ? 'bottom-[4%] left-[3%]' : item.ciudad_id === 'pereira' ? 'top-[33%] left-[4%]' : 'top-[3%] right-[3%]')}><p className="font-semibold text-petrol">{item.ciudad_nombre}</p><p className="text-lg font-bold text-primary md:text-2xl">{formatNumber(item.total_atendidos)}</p></div>)}</div><p className="text-xs text-muted-foreground">Mapa esquemático · comerciantes atendidos</p></figure>
 <section className="min-w-0 space-y-4"><h3 className="text-xl font-semibold text-petrol">Explora por ciudad</h3>
 <QueryStatus {...catalogs.cities} onRetry={() => void catalogs.cities.mutate()}>{cities => <div role="group" aria-label="Ciudad del panorama" className="grid grid-cols-3 gap-1 rounded-lg bg-soft-green p-1">{cities.map(item => <PortalButton key={item.id} variant="ghost" aria-pressed={city === item.id} className={cn('min-w-0 px-1 text-xs', city === item.id && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')} onClick={() => onCity(item.id)}>{item.nombre}</PortalButton>)}</div>}</QueryStatus>
 <div aria-live="polite" className="space-y-3 rounded-xl bg-petrol p-4 text-warm-white"><h4 className="text-xl font-semibold">{data.ciudad.ciudad_nombre}</h4><p className="text-4xl font-bold text-highlight tabular-nums">{formatNumber(data.ciudad.total_atendidos)}</p><p className="text-sm">Comerciantes atendidos · {formatPercent(data.ciudad.porcentaje_participacion)} del total</p><dl className="space-y-3">{[['Reportados', formatMillions(data.ciudad.resumen.monto_reportado)], ['Confirmados', formatMillions(data.ciudad.resumen.monto_confirmado)], ['Auditados', formatMillions(data.ciudad.resumen.monto_auditado)], ['Cobertura', formatPercent(data.ciudad.resumen.porcentaje_cobertura)], ['Por atender', formatNumber(data.ciudad.resumen.total_por_atender)]].map(([label, value]) => <div key={label} className="flex justify-between gap-3 text-sm"><dt>{label}</dt><dd className="text-right font-semibold">{value}</dd></div>)}</dl></div>
 </section></div>
 <div className="grid gap-6 md:grid-cols-2"><section className="space-y-4 rounded-lg bg-cream p-4"><h3 className="text-lg font-semibold text-petrol">Ayudas por comuna / sector</h3>{data.ciudad.comunas.length ? data.ciudad.comunas.map(item => <div key={item.id} className="space-y-2"><div className="flex justify-between gap-3 text-sm"><span>{item.nombre}</span><strong>{formatNumber(item.total_atendidos)}</strong></div><DataBar label={item.nombre + ': ' + formatNumber(item.total_atendidos)} value={item.total_atendidos} max={data.ciudad.total_atendidos} className="h-2" /></div>) : <p>Información no disponible</p>}</section>
 <section className="space-y-4 rounded-lg bg-soft-green p-4"><h3 className="text-lg font-semibold text-petrol">Ayudas por programa</h3>{data.ciudad.programas.length ? <dl className="space-y-4">{data.ciudad.programas.map(item => <div key={item.id} className="flex justify-between gap-3 text-sm"><dt>{item.nombre}</dt><dd className="font-semibold tabular-nums">{formatNumber(item.total_atendidos)}</dd></div>)}</dl> : <p>Información no disponible</p>}</section></div>
 <div className="grid gap-6 md:grid-cols-[1.6fr_1fr]"><section className="space-y-4 p-4"><h3 className="text-lg font-semibold text-petrol">Recursos totales (millones de pesos)</h3>{[{label:'Reportados', value:data.resumen.monto_reportado, color:'text-gold'}, {label:'Confirmados', value:data.resumen.monto_confirmado, color:'text-primary'}, {label:'Auditados', value:data.resumen.monto_auditado, color:'text-petrol'}].map(item => <div key={item.label} className="space-y-2"><div className="flex justify-between gap-3 text-sm"><span>{item.label}</span><strong>{formatMillions(item.value)}</strong></div><DataBar label={item.label + ': ' + formatMillions(item.value)} value={item.value} max={data.resumen.monto_reportado ?? 0} className={cn('h-2', item.color)} /></div>)}</section>
 <section className="space-y-3 self-start rounded-xl bg-petrol p-5 text-warm-white"><h3 className="text-sm">Cobertura general</h3><p className="text-4xl font-bold text-highlight">{formatPercent(data.resumen.porcentaje_cobertura)}</p><p>{formatNumber(data.resumen.total_atendidos)} de {formatNumber(data.resumen.total_elegibles)} comerciantes elegibles</p><p className="text-sm">{formatNumber(data.resumen.total_por_atender)} por atender</p></section></div>
 {data.distribucion.length === 0 && <EmptyState title="Sin información territorial">No hay datos disponibles para este periodo.</EmptyState>}
 </>}</QueryStatus></section>;
}




