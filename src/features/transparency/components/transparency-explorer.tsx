import { useRef, useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { PortalButton } from '@/components/shared/portal-button';
import { PlaceFilters } from '@/components/shared/place-filters';
import { QueryStatus } from '@/components/shared/query-status';
import { PageHeading } from '@/components/shared/page-heading';
import { useConsultation } from '../api/queries';
import { ConsultationSummary } from './consultation-summary';
import { OverviewPanel } from './overview-panel';
import { initialFilters } from '@/lib/portal/fixtures';
import { tabClass } from '@/lib/portal/styles';
import { usePlaceCatalogs } from '@/features/catalogs';
export function TransparencyExplorer() {
 const [draft, setDraft] = useState(initialFilters);
 const [applied, setApplied] = useState(initialFilters);
 const [period, setPeriod] = useState(initialFilters.periodo);
 const [city, setCity] = useState(initialFilters.periodo ? 'cali' : '');
 const query = useConsultation(applied);
 const catalogs = usePlaceCatalogs(applied.ciudad);
 const summaryRef = useRef<HTMLDivElement>(null);
 return <div className="space-y-7 xl:space-y-10"><PageHeading title="Transparencia de las ayudas" description="Consulta cómo se distribuyen los apoyos o explora todas las cifras." date={query.data?.fecha_corte ?? null} />
 <Tabs defaultValue="specific" className="gap-5"><TabsList aria-label="Modalidad de consulta" className="grid h-auto! w-full grid-cols-2 gap-1 bg-soft-green p-1"><TabsTrigger value="specific" className={tabClass}>Consultar por lugar o programa</TabsTrigger><TabsTrigger value="overview" className={tabClass}>Ver panorama general</TabsTrigger></TabsList>
 <TabsContent value="specific" className="min-h-[600px] xl:min-h-[570px]"><div className="grid items-start gap-5 md:grid-cols-2"><form className="min-w-0 space-y-4 md:rounded-xl md:bg-soft-green md:p-5" onSubmit={event => { event.preventDefault(); setApplied({ ...draft }); if (JSON.stringify(draft) === JSON.stringify(applied)) void query.mutate(); summaryRef.current?.focus(); }}>
 <h2 className="text-[22px] font-semibold text-petrol">Consulta específica</h2><PlaceFilters value={draft} onChange={setDraft} green /><PortalButton type="submit" className="w-full">Ver resultados</PortalButton></form>
 <div ref={summaryRef} tabIndex={-1} className="min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"><QueryStatus {...query} onRetry={() => void query.mutate()}>{data => <ConsultationSummary data={data} filters={applied} catalogs={{ ciudades: catalogs.cities.data, comunas: catalogs.communes.data, programas: catalogs.programs.data }} />}</QueryStatus></div></div></TabsContent>
 <TabsContent value="overview"><OverviewPanel period={period} city={city} onPeriod={setPeriod} onCity={setCity} /></TabsContent></Tabs></div>;
}



