import { cn } from '@/lib/utils';
import type { MetricValue } from '@/lib/portal/schemas';
export function DataBar({ value, max = 100, label, className }: { value: MetricValue; max?: MetricValue; label: string; className?: string }) {
 if (typeof value !== 'number' || typeof max !== 'number') return <p className="text-note text-muted-foreground">{value === 'protected' || max === 'protected' ? 'Dato protegido' : 'Dato no disponible'}</p>;
 const ratio = max <= 0 ? 0 : Math.max(0, Math.min(1, value / max));
 return <svg viewBox="0 0 1000 12" preserveAspectRatio="none" role="img" aria-label={label} className={cn('h-3 w-full overflow-hidden rounded-md text-primary', className)}><rect width="1000" height="12" rx="6" className="fill-border" /><rect width={ratio * 1000} height="12" rx="6" fill="currentColor" /></svg>;
}
