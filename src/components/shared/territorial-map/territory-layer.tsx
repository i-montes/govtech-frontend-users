import { useEffect, useRef } from 'react';
import type * as Leaflet from 'leaflet';
import { summarySchema } from '@/lib/portal/schemas';
import type { Summary } from '@/lib/portal/schemas';
import { QueryStatus } from '@/components/shared/query-status';
import { useGeography } from '@/lib/geography/queries';
import type { GeographicFeature } from '@/lib/geography/schemas';
import { formatMapMetric, type MapIndicator } from '@/lib/geography/indicators';
const unavailableSummary = summarySchema.parse({});
export type MapRuntime = { L: typeof Leaflet; map: Leaflet.Map };
export type TerritoryRow = { id: string; name: string; divipola: string; department: string; summary: Summary };
export type MapPalette = { greens: string[]; border: string; bubble: string; protected: string; missing: string; paper: string };
type Props = {
 runtime: MapRuntime; row: TerritoryRow; communal?: boolean; communalRows?: TerritoryRow[];
 indicator: MapIndicator; bubbleIndicator: MapIndicator; maximum: number; bubbleMaximum: number;
 polygons: boolean; bubbles: boolean; selected: boolean; palette: MapPalette;
 selection?: string; onSelect: (id: string, communal: boolean) => void; onBounds: (id: string, bounds: Leaflet.LatLngBounds | null) => void;
 onUnavailable: (id: string, missing: boolean) => void;
};
export function TerritoryLayer(props: Props) {
 const { runtime, row, communal = false } = props;
 const query = useGeography(row.divipola, communal);
 const objects = useRef<{ polygon: Leaflet.GeoJSON; marker: Leaflet.CircleMarker; feature: GeographicFeature; row: TerritoryRow }[]>([]);
 const latest = useRef(props); latest.current = props;
 const featureIds = communal ? props.communalRows?.map(item => item.id).join("|") : "";
 useEffect(() => {
 if (!query.data || !runtime.map.getPane('municipalities')) return;
 const features = query.data.features.filter(feature => communal ? feature.properties.divipola === row.divipola : feature.properties.divipola === row.divipola);
 latest.current.onUnavailable(row.id, features.length === 0);
 const elements: typeof objects.current = [];
 for (const feature of features) {
 const territory = communal ? latest.current.communalRows?.find(item => item.id === feature.properties.code) ?? { ...row, id:feature.properties.code, name:feature.properties.name, summary:unavailableSummary } : row;
 if (!territory) continue;
 const { L, map } = runtime;
 const polygon = L.geoJSON(feature, { pane: communal ? 'communes' : 'municipalities' });
 const point = feature.properties.point;
 const marker = L.circleMarker([point[1], point[0]], { pane: 'bubbles', radius: 0, weight: 2 });
 function select() {
 const current = latest.current;
 current.onSelect(territory!.id, communal);
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 map.flyToBounds(polygon.getBounds(), { padding: [28,28], maxZoom: communal ? 14 : 12, animate: !reduced, duration: .4 });
 }
 polygon.on('click', select); marker.on('click', select);
 polygon.addTo(map); marker.addTo(map);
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
 elements.push({ polygon, marker, feature, row: territory });
 if (!communal) latest.current.onBounds(row.id, polygon.getBounds());
 }
 objects.current = elements;
 return () => {
 for (const item of elements) { item.polygon.remove(); item.marker.remove(); }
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
 const bubble = territory.summary[props.bubbleIndicator];
 const protectedValue = value === 'protected';
 const selected = props.selected && (!communal || props.selection === territory.id);
 const fill = typeof value === 'number' ? props.palette.greens[Math.min(4, Math.floor(value / (props.maximum || 1) * 5))] : protectedValue ? props.palette.protected : props.palette.missing;
 item.polygon.setStyle({ color: selected ? props.palette.border : props.palette.paper, weight: selected ? 2.5 : 1.5, fillColor: fill, fillOpacity: .78, dashArray: protectedValue ? '5 4' : value === null ? '1 5' : undefined });
 item.marker.setStyle({ color: props.palette.border, fillColor: props.palette.bubble, fillOpacity: .5, opacity: .95 });
 item.marker.setRadius(typeof bubble === 'number' && bubble > 0 && props.bubbleMaximum > 0 ? 30 * Math.sqrt(bubble / props.bubbleMaximum) : 0);
 for (const [layer, visible] of [[item.polygon, props.polygons], [item.marker, props.bubbles && typeof bubble === 'number' && bubble > 0]] as const) {
 if (visible && !map.hasLayer(layer)) layer.addTo(map); else if (!visible && map.hasLayer(layer)) map.removeLayer(layer);
 }
 const tooltip = document.createElement('span');
 tooltip.textContent = territory.name + ' · ' + formatMapMetric(value, props.indicator);
 const popup = document.createElement('div'); popup.tabIndex=0; popup.setAttribute('role','region'); popup.setAttribute('aria-label',territory.name+' · indicadores'); popup.className = 'space-y-2 font-sans text-secondary-copy';
 const title = document.createElement('strong'); title.textContent = territory.name; popup.appendChild(title);
 const location = document.createElement('p'); location.className='m-0'; location.textContent = territory.department + ' · DIVIPOLA ' + territory.divipola; popup.appendChild(location);
 for (const key of ['porcentaje_cobertura','total_atendidos','total_por_atender','monto_reportado','monto_confirmado','monto_auditado'] as const) {
 const line = document.createElement('p'); line.className='m-0';
 const labels = { porcentaje_cobertura:'Cobertura', total_atendidos:'Personas atendidas', total_por_atender:'Por atender', monto_reportado:'Reportados', monto_confirmado:'Confirmados', monto_auditado:'Auditados' };
 line.textContent = labels[key] + ': ' + formatMapMetric(territory.summary[key], key); popup.appendChild(line);
 }
 for (const layer of [item.polygon,item.marker]) { const tip=tooltip.cloneNode(true) as HTMLElement; const content=popup.cloneNode(true) as HTMLElement; if(layer.getTooltip())layer.setTooltipContent(tip);else layer.bindTooltip(tip,{sticky:true});if(layer.getPopup())layer.setPopupContent(content);else layer.bindPopup(content,{maxWidth:Math.min(280,map.getSize().x-50)}); }
 item.polygon.eachLayer(layer => { if (layer instanceof L.Path) layer.getElement()?.setAttribute('aria-label', tooltip.textContent + '. Seleccionar territorio'); });
 }
 }, [runtime, query.data, row, communal, props.communalRows, props.indicator, props.bubbleIndicator, props.maximum, props.bubbleMaximum, props.polygons, props.bubbles, props.selected, props.selection, props.palette]);
 if (query.error) return <div className="col-span-full"><QueryStatus {...query} onRetry={() => void query.mutate()}>{() => null}</QueryStatus></div>;
 return null;
}
