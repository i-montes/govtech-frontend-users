import type { Summary } from '@/lib/portal/schemas';
import { formatDate, formatMillions, formatNumber } from '@/lib/format';
export function ConsultationSummary({ data }: { data: Summary }) {
 return <section id="consulta-resultados" aria-labelledby="summary-title" aria-live="polite" className="min-w-0 space-y-3 rounded-xl bg-petrol p-4 text-warm-white md:p-5">
 <h2 id="summary-title" className="font-semibold text-subtitle">Resumen de tu consulta</h2>
 <p className="text-secondary-copy">Recursos confirmados</p><p className="text-metric font-bold text-highlight tabular-nums">{formatMillions(data.monto_confirmado)}</p><p className="text-secondary-copy">Personas atendidas</p><p className="text-metric font-bold text-highlight tabular-nums">{formatNumber(data.total_atendidos)}</p><p className="text-note">{formatNumber(data.total_por_atender)} por atender · corte {formatDate(data.fecha_corte)}</p>
 </section>;
}
