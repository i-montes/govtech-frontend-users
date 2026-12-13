import { useEffect } from 'react';
import { TerritorialComparison } from './territorial-comparison';
import { useOverview } from '../api/queries';
import { usePlaceCatalogs } from '@/features/catalogs';
import { QueryStatus } from '@/components/shared/query-status';
import { PortalSelect } from '@/components/shared/portal-select';
import { formatDate } from '@/lib/format';
export function OverviewPanel({ period, city, onPeriod, onCity }: { period: string; city: string; onPeriod: (value: string) => void; onCity: (value: string) => void }) {
 const query = useOverview(period, city);
 const catalogs = usePlaceCatalogs(city);
 useEffect(() => { const periods=catalogs.periods.data;if(periods?.length&&!periods.some(item=>item.id===period))onPeriod([...periods].sort((a,b)=>a.id.localeCompare(b.id)).at(-1)!.id); },[catalogs.periods.data,period,onPeriod]);
 useEffect(() => { const cities=catalogs.cities.data;if(cities?.length&&!cities.some(item=>item.id===city))onCity(cities[0].id); },[catalogs.cities.data,city,onCity]);
 return <section className="space-y-6">
 <div className="space-y-2"><h2 className="font-semibold text-petrol text-section">Panorama general</h2><p className="text-secondary-copy text-muted-foreground">Compara la información disponible por ciudad.</p></div>
 <div className="grid gap-4 sm:grid-cols-2">
 <QueryStatus {...catalogs.periods} onRetry={()=>void catalogs.periods.mutate()}>{periods=><PortalSelect label="Periodo" value={period} onChange={onPeriod} options={periods} allowEmpty={false} />}</QueryStatus>
 <QueryStatus {...catalogs.cities} onRetry={()=>void catalogs.cities.mutate()}>{cities=><PortalSelect label="Ciudad del detalle" value={city} onChange={onCity} options={cities} allowEmpty={false} />}</QueryStatus>
 </div>
 <QueryStatus {...query} onRetry={()=>void query.mutate()}>{data=><><p className="text-note text-muted-foreground">Corte: {formatDate(data.resumen.fecha_corte)}</p><TerritorialComparison data={data} /></>}</QueryStatus>
 </section>;
}
