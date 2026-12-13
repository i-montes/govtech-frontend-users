import type { Summary } from '@/lib/portal/schemas';
import { formatDate, formatMillions, formatNumber, formatPeriod } from '@/lib/format';
import type { PlaceFilters } from '@/lib/portal/fixtures';
import { demoCatalogs } from '@/lib/portal/fixtures';
import { isDemo } from '@/lib/portal/query';
import type { Catalogs } from '@/features/catalogs/schemas';
type Props = { data: Summary; filters: PlaceFilters; catalogs?: Partial<Catalogs> };
export function ConsultationSummary({ data, filters, catalogs }: Props) {
 const choices = catalogs ?? (isDemo ? demoCatalogs : {});
 const find = (items: { id: string; nombre: string }[] | undefined, value: string, fallback: string) => value ? items?.find(item => item.id === value)?.nombre ?? value : fallback;
 const labels = [['Ciudad', find(choices.ciudades, filters.ciudad, 'Todas las ciudades')], ['Comuna', find(choices.comunas, filters.comuna, 'Todas las comunas')], ['Periodo', filters.periodo ? formatPeriod(filters.periodo) : 'Todos los periodos'], ['Programa', find(choices.programas, filters.programa, 'Todos los programas')]];
 return <section id="consulta-resultados" aria-labelledby="summary-title" aria-live="polite" className="min-w-0 space-y-3 rounded-xl bg-petrol p-4 text-warm-white md:p-5">
 <h2 id="summary-title" className="text-xl font-semibold">Resumen de tu consulta</h2>
 <div className="space-y-2 rounded-lg bg-petrol-deep p-3"><h3 className="text-xs font-semibold text-highlight">FILTROS APLICADOS</h3><dl className="space-y-2">{labels.map(([label, value]) => <div key={label} className="flex justify-between gap-4 text-xs"><dt className="shrink-0">{label}</dt><dd className="min-w-0 text-right text-sm font-semibold wrap-anywhere">{value}</dd></div>)}</dl></div>
 <p className="text-sm">Recursos confirmados</p><p className="text-[39px] font-bold text-highlight tabular-nums">{formatMillions(data.monto_confirmado)}</p><p className="text-sm">Comerciantes atendidos</p><p className="text-[31px] font-bold text-highlight tabular-nums">{formatNumber(data.total_atendidos)}</p><p className="text-xs">{formatNumber(data.total_por_atender)} por atender · corte {formatDate(data.fecha_corte)}</p>
 </section>;
}


