import { useRef, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { useAlerts, initialAlertFilters, type AlertFilters } from '../api/queries';

import { AlertLegend } from './alert-legend';
import { AlertsResults } from './alerts-results';
import { PageHeading } from '@/components/shared/page-heading';
import { PortalButton } from '@/components/shared/portal-button';
import { PortalSelect } from '@/components/shared/portal-select';
import { PlaceFilters } from '@/components/shared/place-filters';
import { QueryStatus } from '@/components/shared/query-status';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { deliveryLabels } from '@/components/shared/delivery-status';


export function AlertsSearch() {
 const [draft, setDraft] = useState(initialAlertFilters);
 const [applied, setApplied] = useState<AlertFilters | null>(null);
 const [page, setPage] = useState(1);
 const query = useAlerts(applied, page);

 const resultsRef = useRef<HTMLDivElement>(null);
 function search() { setApplied({ ...draft }); setPage(1); if (JSON.stringify(draft) === JSON.stringify(applied)) void query.mutate(); resultsRef.current?.focus(); }
 return <div className="space-y-7 xl:space-y-10"><PageHeading title="Alertas públicas" description="Conoce qué casos se están revisando y su estado." date={query.data?.fecha_corte ?? null} />
 <AlertLegend />
 <form className="space-y-4 rounded-xl bg-soft-green p-5" onSubmit={event => { event.preventDefault(); search(); }}><h2 className="font-semibold text-petrol text-subtitle">Buscar alertas</h2>
 <div className="grid items-end gap-4 md:grid-cols-2 xl:grid-cols-4">
 <Field><FieldLabel htmlFor="alert-reference" className="text-secondary-copy font-semibold">Referencia pública</FieldLabel><Input id="alert-reference" value={draft.referencia} onChange={event => setDraft({ ...draft, referencia: event.target.value })} maxLength={14} pattern="REC-[0-9]{1,10}" placeholder="Ej. REC-0248" className="h-12 bg-warm-white px-3 text-body" /></Field>
 <PlaceFilters value={draft} onChange={value => setDraft({ ...draft, ...value })} />
 <Field><FieldLabel htmlFor="alert-type">Tipo de alerta</FieldLabel><Input id="alert-type" value={draft.tipo_alerta} maxLength={60} pattern="[a-z_]{1,60}" placeholder="Todos los tipos" onChange={event => setDraft({ ...draft, tipo_alerta: event.target.value })} className="h-12 bg-warm-white" /></Field>
 <PortalSelect label="Estado" value={draft.estado} placeholder="Todos los estados" options={Object.entries(deliveryLabels).map(([id, nombre]) => ({ id, nombre }))} onChange={estado => setDraft({ ...draft, estado })} />
 </div><div className="flex flex-wrap gap-3"><PortalButton type="submit" className="w-full gap-2 md:w-60"><Search aria-hidden="true" className="size-5" />Buscar</PortalButton>{applied && <PortalButton type="button" variant="outline" className="gap-2" onClick={() => { setDraft(initialAlertFilters); setApplied(null); setPage(1); }}><RotateCcw aria-hidden="true" className="size-4" />Limpiar filtros</PortalButton>}</div></form>
 <div ref={resultsRef} tabIndex={-1} className="min-w-0 outline-none">{applied && <QueryStatus {...query} onRetry={() => void query.mutate()}>{data => <AlertsResults data={data} onPage={setPage} />}</QueryStatus>}</div>
 </div>;
}


