import { CircleCheck, CircleAlert, CircleX } from 'lucide-react';
import type { DeliveryStatus } from '@/features/alerts/schemas';
import { cn } from '@/lib/utils';
export const deliveryLabels: Record<DeliveryStatus, string> = { autorizada: 'Entrega autorizada', con_alerta: 'Entrega con alerta', bloqueada: 'Entrega bloqueada' };
const colors: Record<DeliveryStatus, string> = { autorizada: 'bg-success-surface text-primary', con_alerta: 'bg-warning-surface text-warning-foreground', bloqueada: 'bg-danger-surface text-destructive' };
export function DeliveryBadge({ status, plain = false }: { status: DeliveryStatus | null; plain?: boolean }) {
 if (status === null) return <span className="text-note text-muted-foreground">Dato no disponible</span>;
 const Icon = status === 'autorizada' ? CircleCheck : status === 'con_alerta' ? CircleAlert : CircleX;
 return <span className={cn('inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1.5 text-note font-semibold', colors[status], plain && 'bg-transparent px-0')}><Icon aria-hidden="true" className="size-3.5 shrink-0" />{deliveryLabels[status]}</span>;
}
