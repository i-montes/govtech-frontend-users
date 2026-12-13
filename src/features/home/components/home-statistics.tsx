import { useHomeSummary } from '../api/queries';
import { QueryStatus } from '@/components/shared/query-status';
import { Metric } from '@/components/shared/metric';
import { formatNumber, formatMillions } from '@/lib/format';
export function HomeStatistics() {
 const query = useHomeSummary();
 return <QueryStatus {...query} onRetry={() => void query.mutate()}>{data => <section aria-labelledby="key-numbers" className="grid gap-5 border-t pt-7 xl:grid-cols-[1fr_2fr] xl:py-8"><div><h2 id="key-numbers" className="text-[28px] font-semibold xl:text-3xl">Cifras clave</h2><p className="mt-2 text-muted-foreground">Una vista general del alcance</p></div><div className="grid divide-y md:grid-cols-2 md:divide-x md:divide-y-0"><Metric label="Comerciantes atendidos" value={formatNumber(data.resumen.total_atendidos)} className="px-5 py-5" /><Metric label="Recursos confirmados" value={formatMillions(data.resumen.monto_confirmado)} note="Millones de pesos" className="px-5 py-5" /></div></section>}</QueryStatus>;
}

