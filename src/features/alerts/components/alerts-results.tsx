import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import type { AlertsResponse } from '../schemas';
import { DeliveryBadge } from '@/components/shared/delivery-status';
import { PortalButton } from '@/components/shared/portal-button';
import { EmptyState } from '@/components/shared/empty-state';
import { formatDate, formatNumber } from '@/lib/format';
export function AlertsResults({ data, onPage }: { data: AlertsResponse; onPage: (page: number) => void }) {
 const pages = Math.ceil(data.total / data.por_pagina);
 if (!data.total) return <EmptyState title="No encontramos alertas con estos filtros">Prueba otra referencia, ciudad o periodo. Puedes limpiar los filtros y buscar de nuevo.</EmptyState>;
 return <section aria-labelledby="results-title" className="space-y-4"><h2 id="results-title" className="font-semibold text-petrol text-subtitle" aria-live="polite">Resultados · {formatNumber(data.total)} {data.total === 1 ? 'alerta' : 'alertas'}</h2>
 <div className="hidden grid-cols-[1fr_1.5fr_1fr_1fr_1.3fr_1.2fr] gap-4 bg-petrol p-4 text-secondary-copy font-semibold text-warm-white xl:grid" aria-hidden="true"><span>Referencia</span><span>Tipo de alerta</span><span>Ciudad</span><span>Fecha</span><span>Estado</span><span>Detalle</span></div>
 <ul className="space-y-3">{data.resultados.map(alert => <li key={alert.referencia_publica} className="min-w-0 rounded-lg border bg-warm-white p-4">
 <article className="grid min-w-0 items-center gap-4 xl:grid-cols-[1fr_1.5fr_1fr_1fr_1.3fr_1.2fr] xl:text-secondary-copy">
 <h3 className="order-3 text-note font-medium wrap-anywhere xl:order-none xl:text-secondary-copy text-subtitle">{alert.referencia_publica}</h3><p className="order-2 min-w-0 text-xl font-semibold wrap-anywhere xl:order-none xl:text-secondary-copy xl:font-normal"><span className="sr-only">Tipo de alerta: </span>{alert.tipo_alerta}</p><p className="order-4 text-secondary-copy xl:order-none"><span className="sr-only">Ciudad: </span>{alert.ciudad_nombre}</p><time className="order-5 text-secondary-copy xl:order-none" dateTime={alert.fecha_alerta ?? undefined}>{formatDate(alert.fecha_alerta)}</time><div className="order-1 xl:order-none"><DeliveryBadge status={alert.estado_entrega} plain /></div>
 {alert.detalle_disponible ? <PortalButton asChild variant="outline" className="order-6 w-full gap-2 border-petrol text-petrol xl:order-none xl:w-fit"><a href={'/alertas/' + encodeURIComponent(alert.referencia_publica)} aria-label={'Ver detalle de ' + alert.referencia_publica}><Eye aria-hidden="true" className="size-4" />Ver detalle</a></PortalButton> : <p className="order-6 text-note text-muted-foreground xl:order-none">Detalle no disponible.</p>}
 </article></li>)}</ul>
 {pages > 1 && <nav aria-label="Páginas de alertas" className="flex flex-wrap items-center justify-between gap-3"><PortalButton variant="outline" disabled={data.pagina <= 1} onClick={() => onPage(data.pagina - 1)}><ChevronLeft aria-hidden="true" />Anterior</PortalButton><p className="text-secondary-copy">Página {data.pagina} de {pages}</p><PortalButton variant="outline" disabled={data.pagina >= pages} onClick={() => onPage(data.pagina + 1)}>Siguiente<ChevronRight aria-hidden="true" /></PortalButton></nav>}
 </section>;
}

