import { useState } from 'react';
import { PortalSelect } from '@/components/shared/portal-select';
import { AlertsResults } from '@/features/alerts/components/alerts-results';
import { getStressAlerts, type StressState, stressStates } from '@/lib/portal/stress-fixtures';
export function StressPreview({ initial }: { initial: StressState }) {
 const [state, setState] = useState(initial);
 const [page, setPage] = useState(1);
 const labels = ['Demo data', 'Worst case', 'Empty', 'One', '1,000 rows'];
 return <div className="space-y-8"><h1 className="font-semibold text-page">Verificación de casos extremos</h1><p>Vista exclusiva de desarrollo. No forma parte del portal público.</p><PortalSelect label="Escenario de prueba" value={state} options={stressStates.map((id, i) => ({ id, nombre: labels[i] }))} onChange={value => { const next = stressStates.includes(value as StressState) ? value as StressState : 'demo'; setState(next); setPage(1); const url = new URL(window.location.href); url.searchParams.set('data', next); window.history.replaceState(null, '', url); }} /><AlertsResults data={getStressAlerts(state, page)} onPage={setPage} /></div>;
}

