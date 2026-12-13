import { usePlaceCatalogs } from '@/features/catalogs';
import { QueryStatus } from '@/components/shared/query-status';
import { PortalSelect } from '@/components/shared/portal-select';
import type { PlaceFilters as Filters } from '@/lib/portal/filters';
export function PlaceFilters({ value, onChange, green = false }: { value: Filters; onChange: (value: Filters) => void; green?: boolean }) {
 const catalogs = usePlaceCatalogs(value.ciudad);
 const fieldClass = green ? 'text-primary' : '';
 return <>
 <QueryStatus {...catalogs.cities} onRetry={() => void catalogs.cities.mutate()}>{options => <PortalSelect className={fieldClass} label="Ciudad" value={value.ciudad} options={options} placeholder="Todas las ciudades" onChange={ciudad => onChange({ ...value, ciudad, comuna: '', programa: '' })} />}</QueryStatus>
 {value.ciudad ? <QueryStatus {...catalogs.communes} onRetry={() => void catalogs.communes.mutate()}>{options => <PortalSelect className={fieldClass} label="Comuna" value={value.comuna} options={options} placeholder="Todas las comunas" onChange={comuna => onChange({ ...value, comuna })} />}</QueryStatus> : <PortalSelect className={fieldClass} label="Comuna" value="" options={[]} placeholder="Selecciona una ciudad" disabled onChange={() => undefined} />}
 <QueryStatus {...catalogs.periods} onRetry={() => void catalogs.periods.mutate()}>{options => <PortalSelect className={fieldClass} label="Periodo" value={value.periodo} options={options} placeholder="Todos los periodos" onChange={periodo => onChange({ ...value, periodo })} />}</QueryStatus>
 <QueryStatus {...catalogs.programs} onRetry={() => void catalogs.programs.mutate()}>{options => <PortalSelect className={fieldClass} label="Programa" value={value.programa} options={options} placeholder="Todos los programas" onChange={programa => onChange({ ...value, programa })} />}</QueryStatus>
 </>;
}


