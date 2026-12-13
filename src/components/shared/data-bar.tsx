import { cn } from '@/lib/utils';
export function DataBar({ value, max = 100, label, className }: { value: number | null; max?: number; label: string; className?: string }) {
 const ratio = value == null || max <= 0 ? 0 : Math.max(0, Math.min(1, value / max));
 return <svg viewBox="0 0 1000 12" preserveAspectRatio="none" role="img" aria-label={label + (value == null ? ': Información no disponible' : '')} className={cn('h-3 w-full overflow-hidden rounded-md text-primary', className)}><rect width="1000" height="12" rx="6" className="fill-border" /><rect width={ratio * 1000} height="12" rx="6" fill="currentColor" /></svg>;
}

