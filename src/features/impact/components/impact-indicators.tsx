import { ShieldCheck } from 'lucide-react';
import { useImpact } from '../api/queries';
import { QueryStatus } from '@/components/shared/query-status';
import { DataBar } from '@/components/shared/data-bar';
import { PageHeading } from '@/components/shared/page-heading';
import { formatNumber, formatMillions, formatPercent, formatPeriod } from '@/lib/format';
import { cn } from '@/lib/utils';
export function ImpactIndicators() {
 const query = useImpact();
 return <QueryStatus {...query} onRetry={() => void query.mutate()}>{data => <div className="space-y-7 xl:space-y-9">
 <PageHeading title="Las ayudas llegan a quienes las necesitan." description="Conoce lo que hemos logrado y cuánto nos falta por hacer." date={data.resumen.fecha_corte} eyebrow="NUESTRO IMPACTO" warm />
 <section aria-labelledby="served-title" className="space-y-3.5"><p className="text-[56px] leading-[1.4] font-bold text-petrol tabular-nums xl:text-[80px]">{formatNumber(data.resumen.total_atendidos)}</p><h2 id="served-title" className="text-[23px] font-semibold xl:text-3xl">Personas atendidas</h2><p className="text-sm text-muted-foreground xl:text-lg">Universo de atención: {formatNumber(data.resumen.total_elegibles)} personas registradas o elegibles, según la fuente publicada.</p><DataBar value={data.resumen.porcentaje_cobertura} label={'Cobertura: ' + formatPercent(data.resumen.porcentaje_cobertura)} />
 <dl className="grid grid-cols-2 gap-3"><div><dd className="text-[26px] font-semibold text-primary xl:text-4xl">{formatPercent(data.resumen.porcentaje_cobertura)}</dd><dt className="mt-1 text-xs text-muted-foreground xl:text-base">Ya recibieron ayuda</dt></div><div className="text-right"><dd className="text-[26px] font-semibold text-roast tabular-nums xl:text-4xl">{formatNumber(data.resumen.total_por_atender)}</dd><dt className="mt-1 text-xs text-muted-foreground xl:text-base">Pendientes de atención</dt></div></dl></section>
 <section aria-labelledby="prevention-title" className="space-y-3 rounded-lg bg-cream p-5 xl:p-8"><ShieldCheck aria-hidden="true" className="size-7 text-gold" /><p className="text-[52px] leading-[1.4] font-bold text-roast tabular-nums xl:text-7xl">{formatNumber(data.resumen.total_bloqueos_validados)}</p><h2 id="prevention-title" className="text-[22px] font-semibold xl:text-3xl">Entregas incompatibles evitadas</h2><p className="text-sm leading-relaxed text-muted-foreground xl:text-lg">Protegemos los recursos para que puedan llegar a otras personas.</p></section>
 <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr] xl:gap-9">
 <section className="min-w-0 space-y-3" aria-labelledby="evolution-title"><h2 id="evolution-title" className="text-2xl font-semibold">Así hemos avanzado</h2><p className="text-sm text-muted-foreground">Personas atendidas en cada mes, según las entregas registradas.</p><EvolutionChart values={data.evolucion} /><p className="text-xs text-muted-foreground">Personas atendidas en cada mes. Una persona puede recibir ayudas en varios meses; los valores no se suman.</p></section>
 <section className="min-w-0 space-y-3 border-t pt-5 xl:border-0 xl:pt-0"><h2 className="text-2xl font-semibold">Recursos que hemos verificado</h2><p className="text-[42px] font-bold text-petrol tabular-nums xl:text-[56px]">{formatMillions(data.resumen.monto_verificado)}</p><p className="text-sm leading-relaxed text-muted-foreground xl:text-base">Verificados de los {formatMillions(data.resumen.monto_reportado)} reportados.</p><DataBar value={data.resumen.porcentaje_verificacion} label={'Recursos verificados: ' + formatPercent(data.resumen.porcentaje_verificacion)} className="text-mineral" /><p className="text-sm font-medium text-petrol">{formatPercent(data.resumen.porcentaje_verificacion)} de los recursos verificados.</p></section>
 </div></div>}</QueryStatus>;
}
type Evolution = import('zod').infer<typeof import('../schemas').impactSchema>['evolucion'];
export function EvolutionChart({ values }: { values: Evolution }) {
 const sorted = [...values].sort((a,b) => a.periodo.localeCompare(b.periodo));
 const max = Math.max(1, ...sorted.map(item => typeof item.total_atendidos_mes === 'number' ? item.total_atendidos_mes : 0));
 if (!sorted.length) return <p className="py-6 text-muted-foreground">Información no disponible</p>;
 if (sorted.some(item => typeof item.total_atendidos_mes !== 'number')) return <ul className="space-y-2">{sorted.map(item => <li key={item.periodo}>{formatPeriod(item.periodo)}: {formatNumber(item.total_atendidos_mes)}</li>)}</ul>;
 const step = 600 / sorted.length;
 return <figure className="pt-3"><svg viewBox="0 0 600 240" className="h-auto w-full" role="img" aria-label="Evolución mensual de personas atendidas por mes"><title>Personas atendidas en cada mes</title>{sorted.map((item, i) => {
 const height = typeof item.total_atendidos_mes === 'number' ? item.total_atendidos_mes / max * 165 : 0;
 return <g key={item.periodo}><rect x={step * i + step * .18} y={195 - height} width={step * .64} height={height} rx="3" className={cn(i === sorted.length - 1 ? 'fill-primary' : 'fill-bar')} /><text x={step * i + step / 2} y={185 - height} textAnchor="middle" className="fill-petrol text-[22px] font-semibold md:text-[12px] xl:text-[14px]">{formatNumber(item.total_atendidos_mes)}</text><text x={step * i + step / 2} y="220" textAnchor="middle" className="fill-muted-foreground text-[20px] capitalize md:text-[11px] xl:text-[13px]">{formatPeriod(item.periodo).slice(0,3)}</text></g>;
 })}</svg><figcaption className="sr-only"><ul>{sorted.map(item => <li key={item.periodo}>{formatPeriod(item.periodo)}: {formatNumber(item.total_atendidos_mes)} personas atendidas por mes.</li>)}</ul></figcaption></figure>;
}

