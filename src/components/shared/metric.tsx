import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
export function Metric({ label, value, note, className }: { label: string; value: ReactNode; note?: string; className?: string }) {
 return <div className={cn('min-w-0 space-y-1.5', className)}><p className="font-medium">{label}</p><p className="text-4xl font-semibold text-petrol tabular-nums xl:text-[44px]">{value}</p>{note && <p className="text-sm text-muted-foreground">{note}</p>}</div>;
}

