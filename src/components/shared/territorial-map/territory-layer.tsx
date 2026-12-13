import { useEffect, useRef } from 'react';
import type * as Leaflet from 'leaflet';
import { summarySchema } from '@/lib/portal/schemas';
import type { Summary } from '@/lib/portal/schemas';
import { QueryStatus } from '@/components/shared/query-status';
import { useGeography } from '@/lib/geography/queries';
import type { GeographicFeature } from '@/lib/geography/schemas';
import { formatMapMetric, formatMapMetricWithUnit, mapIndicators, type MapIndicator } from '@/lib/geography/indicators';
const unavailableSummary = summarySchema.parse({});
export type MapRuntime = { L: typeof Leaflet; map: Leaflet.Map };
export type TerritoryRow = { id: string; name: string; divipola: string; department: string; summary: Summary };
export type MapPalette = { scale: string[]; border: string; protected: string; missing: string; paper: string };
type Props = {
 runtime: MapRuntime; row: TerritoryRow; communal?: boolean; communalRows?: TerritoryRow[];
 indicator: MapIndicator; maximum: number;
 polygons: boolean; selected: boolean; palette: MapPalette;
 selection?: string; onSelect: (id: string, communal: boolean) => void; onBounds: (id: string, bounds: Leaflet.LatLngBounds | null) => void;
 onUnavailable: (id: string, missing: boolean) => void;
};
const popupIndicators = ['monto_confirmado','total_atendidos','monto_reportado','monto_auditado','total_por_atender','porcentaje_cobertura'] as const;
export function TerritoryLayer(props: Props) {
 const { runtime, row, communal = false } = props;
 const query = useGeography(row.divipola, communal);
 const objects = useRef<{ polygon: Leaflet.GeoJSON; feature: GeographicFeature; row: TerritoryRow }[]>([]);
 const latest = useRef(props); latest.current = props;
 const featureIds = communal ? props.communalRows?.map(item => item.id).join("|") : "";
 useEffect(() => {
 if (!query.data || !runtime.map.getPane('municipalities')) return;
 const features = query.data.features.filter(feature => feature.properties.divipola === row.divipola);
 latest.current.onUnavailable(row.id, features.length === 0);
 const elements: typeof objects.current = [];
 for (const feature of features) {
 const territory = communal ? latest.current.communalRows?.find(item => item.id === feature.properties.code) ?? { ...row, id:feature.properties.code, name:feature.properties.name, summary:unavailableSummary } : row;
 if (!territory) continue;
 const { L, map } = runtime;
 const polygon = L.geoJSON(feature, { pane: communal ? 'communes' : 'municipalities' });
 const point = feature.properties.point;
 function select() {
 const current = latest.current;
 current.onSelect(territory!.id, communal);
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 map.flyToBounds(polygon.getBounds(), { padding: [28,28], maxZoom: communal ? 14 : 12, animate: !reduced, duration: .4 });
 }
 polygon.on('click', select);
 polygon.addTo(map);
 polygon.eachLayer(layer => {
 if (layer instanceof L.Path) {
 const setupKeyboard = () => {
 const element = layer.getElement();
 element?.setAttribute('role','button'); element?.setAttribute('tabindex','0');
 element?.addEventListener('keydown', event => {
 const key = (event as KeyboardEvent).key;
 if (key === 'Enter' || key === ' ') { event.preventDefault(); select(); polygon.openPopup([point[1], point[0]]); }
 });
 };
 layer.on('add', setupKeyboard); setupKeyboard();
 }
 });
 elements.push({ polygon, feature, row: territory });
 if (!communal) latest.current.onBounds(row.id, polygon.getBounds());
 }
 objects.current = elements;
 return () => {
 for (const item of elements) item.polygon.remove();
 objects.current = [];
 if (!communal) latest.current.onBounds(row.id, null);
 };
 }, [runtime, query.data, row.id, row.divipola, communal, featureIds]);
 useEffect(() => {
 const { L, map } = runtime;
 if(!map.getPane('municipalities')) return;
 for (const item of objects.current) {
 const territory = communal ? props.communalRows?.find(entry => entry.id === item.feature.properties.code) ?? { ...item.row, summary:unavailableSummary } : row;
 item.row = territory;
 const value = territory.summary[props.indicator];
 const protectedValue = value === 'protected';
 const selected = props.selected && (!communal || props.selection === territory.id);
 const fill = typeof value === 'number' ? props.palette.scale[Math.min(4, Math.floor(value / (props.maximum || 1) * 5))] : protectedValue ? props.palette.protected : props.palette.missing;
 item.polygon.setStyle({ color: selected ? props.palette.border : props.palette.paper, weight: selected ? 2.5 : 1.5, fillColor: fill, fillOpacity: .82, dashArray: protectedValue ? '5 4' : value === null ? '1 5' : undefined });
 if (props.polygons && !map.hasLayer(item.polygon)) item.polygon.addTo(map); else if (!props.polygons && map.hasLayer(item.polygon)) map.removeLayer(item.polygon);
 const label = mapIndicators.find(entry => entry.id === props.indicator)?.label ?? '';
 const tooltip = document.createElement('span');
 tooltip.textContent = territory.name + ' · ' + label + ': ' + formatMapMetricWithUnit(value, props.indicator);
 const popup = document.createElement('div'); popup.tabIndex=0; popup.setAttribute('role','region'); popup.setAttribute('aria-label',territory.name+' · indicadores'); popup.className = 'space-y-2 font-sans text-secondary-copy';
 const title = document.createElement('strong'); title.className='block text-label'; title.textContent = territory.name; popup.appendChild(title);
 const location = document.createElement('p'); location.className='m-0 text-note text-muted-foreground'; location.textContent = territory.department + ' · DIVIPOLA ' + territory.divipola; popup.appendChild(location);
 const highlight = document.createElement('p'); highlight.className='m-0 rounded-md bg-muted px-2 py-1.5';
 const highlightLabel = document.createElement('span'); highlightLabel.className='block text-note text-muted-foreground'; highlightLabel.textContent = label;
 const highlightValue = document.createElement('span'); highlightValue.className='block font-semibold tabular-nums text-foreground wrap-anywhere'; highlightValue.textContent = formatMapMetricWithUnit(value, props.indicator);
 highlight.appendChild(highlightLabel); highlight.appendChild(highlightValue); popup.appendChild(highlight);
 for (const key of popupIndicators) {
 if (key === props.indicator) continue;
 const line = document.createElement('p'); line.className='m-0 tabular-nums';
 line.textContent = (mapIndicators.find(entry => entry.id === key)?.label ?? key) + ': ' + formatMapMetric(territory.summary[key], key); popup.appendChild(line);
 }
 if(item.polygon.getTooltip())item.polygon.setTooltipContent(tooltip);else item.polygon.bindTooltip(tooltip,{sticky:true});
 if(item.polygon.getPopup())item.polygon.setPopupContent(popup);else item.polygon.bindPopup(popup,{maxWidth:Math.min(280,map.getSize().x-50)});
 item.polygon.eachLayer(layer => { if (layer instanceof L.Path) layer.getElement()?.setAttribute('aria-label', tooltip.textContent + '. Seleccionar territorio'); });
 }
 }, [runtime, query.data, row, communal, props.communalRows, props.indicator, props.maximum, props.polygons, props.selected, props.selection, props.palette]);
 if (query.error) return <div className="col-span-full"><QueryStatus {...query} onRetry={() => void query.mutate()}>{() => null}</QueryStatus></div>;
 return null;
}
