import { Fragment, useEffect, useId, useState, type ReactNode } from 'react';
import { ArrowDown, ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { PortalButton } from '@/components/shared/portal-button';
import { useTablePageSize } from '@/hooks/use-table-page-size';
import { cn } from '@/lib/utils';

export type DataColumn<T> = { key: string; label: string; description: string; width?: string; render: (row: T) => ReactNode };
type RowDetails<T> = { label: (row: T) => string; render: (row: T) => ReactNode };
type Props<T> = {
 title: string;
 description: string;
 columns: DataColumn<T>[];
 rows: T[];
 rowKey: (row: T) => string;
 resetKey: string;
 note?: string;
 rowDetails?: RowDetails<T>;
 pagination?: { page: number; pageSize: number; total: number; onPageChange: (page: number) => void };
};

function RowDetailToggle({ id, label, expanded, onToggle }: { id: string; label: string; expanded: boolean; onToggle: () => void }) {
 const Icon = expanded ? ChevronUp : ChevronDown;
 return <div className="mt-1 min-w-0"><PortalButton id={id + '-trigger'} type="button" variant="ghost" aria-expanded={expanded} aria-controls={id} aria-label={(expanded ? 'Ocultar detalle de ' : 'Ver detalle de ') + label} onClick={onToggle} className="min-h-11 max-w-full justify-start gap-2 px-0 py-1 text-left text-label text-primary">
  <Icon className="size-4 shrink-0" aria-hidden="true" />Detalle
 </PortalButton></div>;
}

function RowDetailAction({ id, label, expanded, onToggle }: { id: string; label: string; expanded: boolean; onToggle: () => void }) {
 const Icon = expanded ? ChevronUp : ChevronDown;
 return <PortalButton id={id + '-trigger'} type="button" variant="outline" size="sm" aria-expanded={expanded} aria-controls={id} aria-label={(expanded ? 'Ocultar detalle de ' : 'Ver detalle de ') + label} onClick={onToggle} className="min-h-8 gap-1 px-2 text-note">
  <Icon className="size-3.5" aria-hidden="true" />{expanded ? 'Ocultar' : 'Ver detalle'}
 </PortalButton>;
}

function RowDetailPanel({ id, label, children }: { id: string; label: string; children: ReactNode }) {
 return <section id={id} role="region" aria-labelledby={id + '-trigger'} className="min-w-0 space-y-4 border-t bg-muted/60 p-4 text-left text-label md:p-5">
  <div className="space-y-1"><h3 className="font-semibold text-foreground">Detalle del registro</h3><p className="wrap-anywhere text-muted-foreground">{label}</p></div>
  <div className="min-w-0 wrap-anywhere">{children}</div>
 </section>;
}

export function ResponsiveDataTable<T>({ title, description, columns, rows, rowKey, resetKey, note, pagination, rowDetails }: Props<T>) {
 const [localPage, setPage] = useState(1);
 const [expandedKey, setExpandedKey] = useState<string | null>(null);
 const responsiveSize = useTablePageSize();
 const id = useId();
 const size = pagination?.pageSize ?? responsiveSize;
 const page = pagination?.page ?? localPage;
 const changePage = pagination?.onPageChange ?? setPage;
 const count = pagination?.total ?? rows.length;
 useEffect(() => setPage(1), [resetKey, responsiveSize]);
 const pages = Math.max(1, Math.ceil(count / size));
 const current = Math.min(page, pages);
 const start = (current - 1) * size;
 const visible = pagination ? rows : rows.slice(start, start + size);
 useEffect(() => setExpandedKey(null), [resetKey, current, size]);
 const toggle = (key: string) => setExpandedKey(previous => previous === key ? null : key);
 return <section aria-labelledby={id} className="min-w-0 space-y-4 rounded-2xl border bg-card p-4 md:p-6">
  <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:gap-6"><h2 id={id} className="text-subtitle font-semibold">{title}</h2><p className="max-w-prose text-secondary-copy text-muted-foreground">{description}</p></div>
  <div className="hidden min-w-0 md:block"><table className="w-full table-fixed text-left text-note">
   <caption className="sr-only">{title}. {description}</caption>
   <thead><tr className="hidden lg:table-row">{columns.map(column => <td key={column.key} className="p-2 text-center align-top text-muted-foreground">{column.description}<ArrowDown className="mx-auto mt-2 size-3 text-primary" aria-hidden="true" /></td>)}{rowDetails && <td />}</tr><tr className="bg-accent text-primary">{columns.map(column => <th key={column.key} scope="col" className={cn('px-2 py-3 font-semibold wrap-anywhere lg:px-3', column.width)}>{column.label}</th>)}{rowDetails && <th scope="col" className="w-32 px-2 py-3 text-right font-semibold lg:px-3">Acciones</th>}</tr></thead>
   <tbody>{visible.map((row, index) => {
    const key = rowKey(row);
    const detailId = id + '-table-detail-' + index;
    const expanded = expandedKey === key;
    return <Fragment key={key}>
     <tr className={expanded ? 'bg-accent/40' : index % 2 ? 'bg-muted/60' : 'bg-card'}>{columns.map((column, columnIndex) => <td key={column.key} className={cn('px-2 py-2 align-top wrap-anywhere lg:px-3', columnIndex > 0 && 'tabular-nums')}>{column.render(row)}</td>)}
      {rowDetails && <td className="px-2 py-2 text-right align-top lg:px-3"><RowDetailAction id={detailId} label={rowDetails.label(row)} expanded={expanded} onToggle={() => toggle(key)} /></td>}
     </tr>
     {rowDetails && expanded && <tr><td colSpan={columns.length + 1} className="p-0"><RowDetailPanel id={detailId} label={rowDetails.label(row)}>{rowDetails.render(row)}</RowDetailPanel></td></tr>}
    </Fragment>;
   })}</tbody>
  </table></div>
  <div className="grid gap-4 md:hidden">{visible.map((row, index) => {
   const key = rowKey(row);
   const detailId = id + '-card-detail-' + index;
   const expanded = expandedKey === key;
   return <article key={key} className="min-w-0 overflow-hidden rounded-xl border">
    <header className="bg-accent p-3"><p className="text-note text-muted-foreground">{columns[0].label}</p><div className="mt-1 text-label font-semibold wrap-anywhere">{columns[0].render(row)}</div>{rowDetails && <RowDetailToggle id={detailId} label={rowDetails.label(row)} expanded={expanded} onToggle={() => toggle(key)} />}</header>
    <dl className="divide-y px-3">{columns.slice(1).map(column => <div key={column.key} className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-3 py-3 text-label"><dt className="text-muted-foreground">{column.label}</dt><dd className="min-w-0 text-right tabular-nums wrap-anywhere">{column.render(row)}</dd></div>)}</dl>
    {rowDetails && expanded && <RowDetailPanel id={detailId} label={rowDetails.label(row)}>{rowDetails.render(row)}</RowDetailPanel>}
   </article>;
  })}</div>
  {!rows.length && <p className="text-secondary-copy text-muted-foreground">No hay registros publicados para este territorio y estos filtros.</p>}
  {pages > 1 && <nav aria-label={'Paginación de ' + title} className="flex flex-wrap items-center justify-between gap-3"><p aria-live="polite" className="text-note text-muted-foreground">Mostrando {start + 1}–{Math.min(start + size, count)} de {count} registros · Página {current} de {pages}</p><div className="flex w-full items-center gap-2 lg:w-auto"><PortalButton variant="outline" disabled={current === 1} onClick={() => changePage(current - 1)} className="flex-1 px-3 text-label lg:flex-none"><ChevronLeft className="size-4" aria-hidden="true" />Anterior</PortalButton><div className="hidden gap-1 lg:flex">{Array.from({ length: pages }, (_, index) => index + 1).filter(number => number === 1 || number === pages || Math.abs(number - current) <= 1).map(number => <PortalButton key={number} variant={number === current ? 'default' : 'outline'} aria-label={'Página ' + number} aria-current={number === current ? 'page' : undefined} onClick={() => changePage(number)} className="min-w-11 px-3 text-label">{number}</PortalButton>)}</div><PortalButton variant="outline" disabled={current === pages} onClick={() => changePage(current + 1)} className="flex-1 px-3 text-label lg:flex-none">Siguiente<ChevronRight className="size-4" aria-hidden="true" /></PortalButton></div></nav>}
  {note && <p className="text-note text-muted-foreground">{note}</p>}
 </section>;
}
