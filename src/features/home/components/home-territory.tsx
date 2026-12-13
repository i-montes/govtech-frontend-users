import { useHomeSummary } from '../api/queries';
import { QueryStatus } from '@/components/shared/query-status';
import { DataBar } from '@/components/shared/data-bar';
import { PortalButton } from '@/components/shared/portal-button';
import { formatNumber, formatPercent } from '@/lib/format';
import { cn } from '@/lib/utils';
import colombia from '@/assets/veridia/colombia.svg?url';
const colors = ['text-gold', 'text-mineral', 'text-terracotta'];
export function HomeTerritory() {
 const query = useHomeSummary();
 return <QueryStatus {...query} onRetry={() => void query.mutate()}>{data => <section className="grid gap-7 xl:grid-cols-[1.6fr_1fr] xl:gap-14">
 <div className="min-w-0 space-y-5"><div className="flex justify-between gap-4"><div><p className="hidden text-sm font-semibold text-mineral xl:block">COBERTURA TERRITORIAL</p><h2 className="text-[22px] font-semibold xl:mt-2 xl:text-4xl"><span className="xl:hidden">Ayudas por ciudad</span><span className="hidden xl:inline">Las ayudas en el territorio.</span></h2><p className="mt-2 text-sm text-muted-foreground">Colombia · ciudades con información pública</p></div><img src={colombia} alt="" width="111" height="112" className="h-24 w-24 object-contain xl:hidden" loading="lazy" /></div>
 <h3 className="font-medium">Distribución de personas atendidas</h3>
 {data.distribucion.every(city => typeof city.porcentaje_participacion === 'number') && <svg viewBox="0 0 1000 20" preserveAspectRatio="none" role="img" aria-label="Distribución territorial de personas atendidas" className="h-5 w-full xl:hidden">{data.distribucion.map((city, i) => <rect key={city.ciudad_id} x={data.distribucion.slice(0,i).reduce((sum, item) => sum + (typeof item.porcentaje_participacion === 'number' ? item.porcentaje_participacion : 0), 0) * 10} y="0" width={typeof city.porcentaje_participacion === 'number' ? city.porcentaje_participacion * 10 : 0} height="20" fill="currentColor" className={cn('stroke-background stroke-2', colors[i % colors.length])} />)}</svg>}
 <div className="space-y-3 xl:space-y-6">{data.distribucion.map((city, i) => <div key={city.ciudad_id} className="space-y-3"><div className="flex flex-wrap items-baseline justify-between gap-2 text-sm md:text-base"><span className="flex items-center gap-2 font-medium"><span aria-hidden="true" className={cn('size-3 bg-current xl:hidden', colors[i % colors.length])} />{city.ciudad_nombre}</span><span className="font-semibold tabular-nums">{formatNumber(city.total_atendidos)} · {formatPercent(city.porcentaje_participacion)}</span></div><DataBar label={city.ciudad_nombre + ': ' + formatNumber(city.total_atendidos) + ' personas, ' + formatPercent(city.porcentaje_participacion)} value={city.porcentaje_participacion} className={cn('hidden h-2 xl:block', colors[i % colors.length])} /></div>)}</div>
 <p className="text-xs text-muted-foreground">Porcentajes redondeados.</p><p className="text-sm font-medium xl:text-base">Total: {formatNumber(data.resumen.total_atendidos)} personas atendidas.</p><PortalButton asChild variant="outline" className="w-full border-roast text-roast xl:w-auto"><a href="/transparencia">Ver distribución por ciudad</a></PortalButton>
 </div>
 <aside className="flex min-w-0 flex-col gap-3 xl:gap-5 xl:bg-petrol xl:p-9 xl:text-warm-white"><h2 className="text-xl font-semibold xl:text-base xl:font-medium xl:text-highlight">El impacto de verificar</h2><div className="space-y-2 rounded-xl bg-foreground p-5 text-warm-white xl:contents"><p className={cn('text-[32px] leading-tight font-bold tabular-nums xl:font-medium xl:text-highlight', typeof data.resumen.total_bloqueos_validados === 'number' ? 'xl:text-[112px]' : 'xl:text-[40px]')}>{formatNumber(data.resumen.total_bloqueos_validados)}</p><h3 className="text-lg font-semibold xl:text-3xl">Duplicidades evitadas</h3><p className="leading-relaxed xl:text-lg">Bloqueos validados antes de entregar un apoyo.</p></div><PortalButton asChild variant="outline" className="mt-auto w-full border-roast bg-background text-roast xl:text-foreground"><a href="/impacto">Consultar indicadores de impacto</a></PortalButton></aside>
 </section>}</QueryStatus>;
}

