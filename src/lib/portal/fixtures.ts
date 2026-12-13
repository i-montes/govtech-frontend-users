// Datos exclusivos de la vista de pruebas de desarrollo; no se usan en el portal.
import { alertDetailSchema, alertsResponseSchema } from '@/features/alerts/schemas';
export const demoAlertDetail = alertDetailSchema.parse({
 referencia_publica: 'REC-0248', tipo_alerta: 'Posible duplicidad', tipo_alerta_id: 'duplicidad', estado_entrega: 'con_alerta', estado_revision: 'Revisión en curso',
 ciudad_id: 'cali', ciudad_nombre: 'Cali', comuna_id: 'cali-13', comuna_nombre: 'Comuna 13', programa_id: 'capital-semilla', programa_nombre: 'Capital semilla', fecha_alerta: '2026-12-08', detalle_disponible: true,
 descripcion_publica: 'Dos reportes presentan coincidencias. Se está comprobando si corresponden a una misma entrega.',
 historial: [{ fecha: '2026-12-08', titulo: 'Reporte recibido', descripcion: 'Registro público agregado recibido.' }, { fecha: '2026-12-09', titulo: 'Coincidencia detectada', descripcion: 'Cruce de datos señalado para revisión.' }, { fecha: '2026-12-10', titulo: 'Revisión pendiente', descripcion: 'Aún no hay una conclusión.' }],
 proximo_paso: 'La veeduría revisará las coincidencias detectadas para determinar si existe una incompatibilidad entre las ayudas.', proxima_actualizacion: 'Cuando se registre una nueva decisión sobre el expediente.',
});
export const demoAlerts = alertsResponseSchema.parse({ resultados: [
 demoAlertDetail,
 { ...demoAlertDetail, referencia_publica: 'REC-0312', tipo_alerta: 'Posible cobro indebido', tipo_alerta_id: 'cobro', ciudad_id: 'pereira', ciudad_nombre: 'Pereira', comuna_id: 'pereira-centro', comuna_nombre: 'Centro', fecha_alerta: '2026-12-10', detalle_disponible: false },
 { ...demoAlertDetail, referencia_publica: 'REC-0510', tipo_alerta: 'Diferencia de montos', tipo_alerta_id: 'montos', estado_entrega: 'bloqueada', estado_revision: 'Revisión concluida', programa_id: 'fortalecimiento', programa_nombre: 'Fortalecimiento comercial', fecha_alerta: '2026-12-10', detalle_disponible: false },
], total: 3, pagina: 1, por_pagina: 10, fecha_corte: '2026-12-10' });
