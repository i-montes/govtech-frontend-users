import type { ReactNode } from 'react';
import { useHomeSummary } from '../api/queries';
import { QueryStatus } from '@/components/shared/query-status';
import { Metric } from '@/components/shared/metric';
import { Skeleton } from '@/components/ui/skeleton';
import { formatNumber, formatMillions } from '@/lib/format';

function KeyNumbers({ loading = false, people, resources }: { loading?: boolean; people?: ReactNode; resources?: ReactNode }) {
 const loadingMetric = (label: string, note?: string) => <div className="min-w-0 space-y-1.5 px-5 py-5"><p className="font-medium">{label}</p><div className="text-metric"><Skeleton className="h-[1.2em] w-36 max-w-full motion-reduce:animate-none" /></div>{note && <p className="text-secondary-copy text-muted-foreground">{note}</p>}</div>;
 return <section aria-labelledby="key-numbers" aria-busy={loading} className="grid gap-5 border-t pt-7 xl:grid-cols-[1fr_2fr] xl:py-8">
 <div><h2 id="key-numbers" className="font-semibold text-section">Cifras clave</h2><p className="mt-2 text-muted-foreground">Una vista general del alcance</p>{loading && <p role="status" className="sr-only">Cargando cifras clave</p>}</div>
 <div className="grid divide-y md:grid-cols-2 md:divide-x md:divide-y-0">
 {loading ? loadingMetric('Personas atendidas') : <Metric label="Personas atendidas" value={<span className="block min-h-[1.2em]">{people}</span>} className="px-5 py-5" />}
 {loading ? loadingMetric('Recursos confirmados', 'Millones de pesos') : <Metric label="Recursos confirmados" value={<span className="block min-h-[1.2em]">{resources}</span>} note="Millones de pesos" className="px-5 py-5" />}
 </div></section>;
}
export function HomeStatistics() {
 const query = useHomeSummary();
 return <QueryStatus {...query} loading={<KeyNumbers loading />} onRetry={() => void query.mutate()}>{data => <KeyNumbers people={formatNumber(data.resumen.total_atendidos)} resources={formatMillions(data.resumen.monto_confirmado)} />}</QueryStatus>;
}
