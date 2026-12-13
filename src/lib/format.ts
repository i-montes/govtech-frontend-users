const numbers = new Intl.NumberFormat('es-CO');
const currency = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const percentages = new Intl.NumberFormat('es-CO', { style: 'percent', maximumFractionDigits: 1 });
const dates = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Bogota' });
const periods = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric', timeZone: 'America/Bogota' });
export const formatNumber = (value: number | 'protected' | null | undefined) => value === 'protected' ? 'Dato protegido' : value == null ? 'Dato no disponible' : numbers.format(value);
export const formatMoney = (value: number | 'protected' | null | undefined) => value === 'protected' ? 'Dato protegido' : value == null ? 'Dato no disponible' : currency.format(value);
export const formatMillions = (value: number | 'protected' | null | undefined) => value === 'protected' ? 'Dato protegido' : value == null ? 'Dato no disponible' : '$' + numbers.format(value / 1_000_000) + ' M';
export const formatPercent = (value: number | 'protected' | null | undefined) => value === 'protected' ? 'Dato protegido' : value == null ? 'Dato no disponible' : percentages.format(value / 100).replace('%', ' %');
export const formatDate = (value: string | null | undefined) => value ? dates.formatToParts(new Date(value.length === 10 ? value + 'T12:00:00Z' : value)).filter(part => ['day', 'month', 'year'].includes(part.type)).map(part => part.value.replaceAll('.', '')).join(' ') : 'Información no disponible';
export function formatPeriod(value: string) { const text = periods.format(new Date(value + '-01T12:00:00Z')); return text.charAt(0).toLocaleUpperCase('es') + text.slice(1); }


export function todayInColombia() {
 const parts = new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
 return ['year', 'month', 'day'].map(type => parts.find(part => part.type === type)!.value).join('-');
}
