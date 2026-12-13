import type { Overview } from '@/lib/portal/schemas';
import { formatNumber, formatMillions } from '@/lib/format';

export function TerritorialComparison({ data }: { data: Overview }) {
 const cities = data.distribucion;
 const valueOf = (item: Overview['distribucion'][number]) => item.total_atendidos;
 const numeric = cities.flatMap(item => { const value=valueOf(item);return typeof value==='number'?[value]:[]; });
 const max = Math.max(1, ...numeric);
 const format = formatNumber;
 const attended = data.ciudad.resumen.total_atendidos;
 const pending = data.ciudad.resumen.total_por_atender;
 const eligible = data.ciudad.resumen.total_elegibles;
 const completeParts = typeof attended === 'number' && typeof pending === 'number' && typeof eligible === 'number' && eligible > 0 && attended + pending === eligible;
 return <div className="space-y-8">
 <section aria-labelledby="territorial-comparison-title" className="space-y-5">
 <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><h3 id="territorial-comparison-title" className="font-semibold text-subtitle">Personas atendidas por ciudad</h3><p className="mt-1 text-secondary-copy text-muted-foreground">Una misma escala para todas las ciudades.</p></div></div>
 {cities.length ? <div className="space-y-5">{cities.map(item => { const value=valueOf(item);return <div key={item.ciudad_id} className="min-w-0"><div className="mb-1 flex flex-wrap justify-between gap-x-4 gap-y-1 text-secondary-copy"><span className="font-medium">{item.ciudad_nombre}</span><strong className="tabular-nums">{format(value)}</strong></div>{typeof value==='number' && <svg viewBox="0 0 1000 36" preserveAspectRatio="none" role="img" aria-label={item.ciudad_nombre+': '+format(value)+' personas'} className="h-9 w-full overflow-visible"><path d="M0 0V36 M250 0V36 M500 0V36 M750 0V36 M1000 0V36" className="stroke-border" vectorEffect="non-scaling-stroke" /><rect x="0" y="4" width={value/max*1000} height="28" rx="2" className="fill-primary" /></svg>}</div>;})}<div aria-hidden="true" className="flex justify-between border-t pt-2 text-note text-muted-foreground"><span>0 personas</span><span>{format(max)} personas</span></div></div>:<p className="text-muted-foreground">No hay información territorial para este periodo.</p>}
 <p className="text-note text-muted-foreground">Los valores no disponibles o reservados se conservan sin convertirlos en cero.</p>
 </section>
 <section className="space-y-4 border-t pt-6" aria-labelledby="city-detail-title"><h3 id="city-detail-title" className="font-semibold text-subtitle">{data.ciudad.ciudad_nombre}: alcance de la atención</h3>
 {completeParts ? <div className="flex flex-wrap items-center gap-6"><svg viewBox="0 0 120 120" role="img" aria-label={'Cobertura de '+data.ciudad.ciudad_nombre+': '+formatNumber(attended)+' atendidas de '+formatNumber(eligible)+' personas'} className="size-36 shrink-0 -rotate-90"><circle cx="60" cy="60" r="44" fill="none" strokeWidth="16" className="stroke-sand" /><circle cx="60" cy="60" r="44" fill="none" strokeWidth="16" pathLength="100" strokeDasharray={`${attended/eligible*100} 100`} className="stroke-primary" /></svg><dl className="min-w-0 space-y-2 text-secondary-copy"><div><dt>Total del universo de atención</dt><dd className="font-semibold tabular-nums">{formatNumber(eligible)} personas</dd></div><div><dt className="flex items-center gap-2"><span className="size-3 bg-primary" aria-hidden="true" />Atendidas</dt><dd className="font-semibold tabular-nums">{formatNumber(attended)} · {(attended/eligible*100).toLocaleString('es-CO',{maximumFractionDigits:1})}%</dd></div><div><dt className="flex items-center gap-2"><span className="size-3 border bg-sand" aria-hidden="true" />Por atender</dt><dd className="font-semibold tabular-nums">{formatNumber(pending)} · {(pending/eligible*100).toLocaleString('es-CO',{maximumFractionDigits:1})}%</dd></div></dl></div>:<p className="text-secondary-copy text-muted-foreground">No hay un desglose completo y compatible para representar la cobertura como partes de un total.</p>}
 <dl className="grid gap-4 sm:grid-cols-2"><div><dt className="text-secondary-copy text-muted-foreground">Personas atendidas</dt><dd className="font-semibold tabular-nums">{formatNumber(attended)}</dd></div><div><dt className="text-secondary-copy text-muted-foreground">Recursos confirmados (millones de pesos)</dt><dd className="font-semibold tabular-nums">{formatMillions(data.ciudad.resumen.monto_confirmado)}</dd></div></dl>
 {data.ciudad.comunas.some(item => item.total_atendidos === 'protected')&&<p className="text-note text-muted-foreground">El detalle contiene datos reservados por privacidad estadística.</p>}
 </section></div>;
}
