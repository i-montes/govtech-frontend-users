import { DeliveryBadge } from '@/components/shared/delivery-status';
export function AlertLegend() {
 return <section aria-labelledby="legend-title" className="space-y-4"><div className="space-y-4 rounded-xl bg-soft-green p-3 md:p-5"><h2 id="legend-title" className="text-body font-semibold text-petrol text-section">¿Qué significa cada estado?</h2><dl className="grid gap-4 xl:grid-cols-3">
 <div className="order-3 grid grid-cols-[.9fr_1.1fr] gap-3 xl:order-1 xl:block"><dt><DeliveryBadge status="autorizada" plain /></dt><dd className="text-note leading-relaxed xl:mt-1 xl:text-secondary-copy">Validado, sin apoyos incompatibles.</dd></div>
 <div className="order-1 grid grid-cols-[.9fr_1.1fr] gap-3 xl:order-2 xl:block"><dt><DeliveryBadge status="con_alerta" plain /></dt><dd className="text-note leading-relaxed xl:mt-1 xl:text-secondary-copy">Identidad dudosa o compatibilidad sin definir. Se entrega con justificación.</dd></div>
 <div className="order-2 grid grid-cols-[.9fr_1.1fr] gap-3 xl:order-3 xl:block"><dt><DeliveryBadge status="bloqueada" plain /></dt><dd className="text-note leading-relaxed xl:mt-1 xl:text-secondary-copy">Apoyo incompatible. No se entrega; se puede apelar.</dd></div>
 </dl><p className="hidden text-secondary-copy text-muted-foreground xl:block">Una alerta no es una irregularidad comprobada.</p></div><p className="text-secondary-copy font-medium text-petrol xl:hidden">Una alerta no es una irregularidad comprobada.</p></section>;
}

