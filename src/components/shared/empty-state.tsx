import { SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
 return <div role="status" className="space-y-3 rounded-xl border bg-cream p-6"><SearchX aria-hidden="true" className="size-6 text-mineral" /><h2 className="font-semibold text-subtitle">{title}</h2><div className="text-secondary-copy leading-relaxed text-muted-foreground">{children}</div></div>;
}

