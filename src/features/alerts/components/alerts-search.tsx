import { useRef, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { useAlerts, initialAlertFilters, type AlertFilters } from '../api/queries';
import { useAlertTypes } from '@/features/catalogs';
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
import { isDemo } from '@/lib/portal/query';
import { demoAlerts } from '@/lib/portal/fixtures';
export function AlertsSearch() {
 const [draft, setDraft] = useState(initialAlertFilters);
 const [applied, setApplied] = useState<AlertFilters | null>(null);
 const [page, setPage] = useState(1);
 const query = useAlerts(applied, page);
 const types = useAlertTypes();
 const resultsRef = useRef<HTMLDivElement>(null);
 function search() { setApplied({ ...draft }); setPage(1); if (JSON.stringify(draft) === JSON.stringify(applied)) void query.mutate(); resultsRef.current?.focus(); }
 return <div className="space-y-7 xl:space-y-10"><PageHeading title="Alertas públicas" description="Conoce qué casos se están revisando y su estado." date={query.data?.fecha_corte ?? (isDemo ? demoAlerts.fecha_corte : null)} />
 <AlertLegend />
 <form noValidate className="space-y-4 rounded-xl bg-soft-green p-5" onSubmit={event => { event.preventDefault(); search(); }}><h2 className="text-[22px] font-semibold text-petrol">Buscar alertas</h2>
 <div className="grid items-end gap-4 md:grid-cols-2 xl:grid-cols-4">
 <Field><FieldLabel htmlFor="alert-reference" className="text-sm font-semibold">Referencia pública</FieldLabel><Input id="alert-reference" value={draft.referencia} onChange={event => setDraft({ ...draft, referencia: event.target.value })} maxLength={100} placeholder="Ej. REC-0248" className="h-12 bg-warm-white px-3 text-base" /></Field>
 <PlaceFilters value={draft} onChange={value => setDraft({ ...draft, ...value })} />
 <QueryStatus {...types} onRetry={() => void types.mutate()}>{options => <PortalSelect label="Tipo de alerta" value={draft.tipo_alerta} placeholder="Todos los tipos" options={options} onChange={tipo_alerta => setDraft({ ...draft, tipo_alerta })} />}</QueryStatus>
 <PortalSelect label="Estado" value={draft.estado} placeholder="Todos los estados" options={Object.entries(deliveryLabels).map(([id, nombre]) => ({ id, nombre }))} onChange={estado => setDraft({ ...draft, estado })} />
 </div><div className="flex flex-wrap gap-3"><PortalButton type="submit" className="w-full gap-2 md:w-60"><Search aria-hidden="true" className="size-5" />Buscar</PortalButton>{applied && <PortalButton type="button" variant="outline" className="gap-2" onClick={() => { setDraft(initialAlertFilters); setApplied(null); setPage(1); }}><RotateCcw aria-hidden="true" className="size-4" />Limpiar filtros</PortalButton>}</div></form>
 <div ref={resultsRef} tabIndex={-1} className="min-w-0 outline-none">{applied && <QueryStatus {...query} onRetry={() => void query.mutate()}>{data => <AlertsResults data={data} onPage={setPage} />}</QueryStatus>}</div>
 </div>;
}


