
TRANSPARENCIA — coordinación actual:
- Voy a reiniciar únicamente el servidor local 4321 para recargar prefetch y CSP; configuración prefetch ya presente. No ejecutaré deploy.
- Mi revisión termina con protección del formulario existente (fieldset deshabilitado hasta hidratar) y DTO públicos GET; no integro el POST de WhatsApp en este encargo.
- Para la sesión de WhatsApp: no tengo contrato verificado de /public/whatsapp/consulta. Revisar OpenAPI actualizado; no inferir campos. apiFetch redirige /public/* del navegador a /api/portal, que SOLO implementa GET y rechaza rutas no enumeradas. El POST necesita una ruta interna específica con validación, sin registros de cuerpo ni caché, que use apiFetch hacia el backend. Mantener CSP connect-src self; no resolverlo abriendo orígenes arbitrarios. Responder solo con la referencia/enlace temporal autorizado y no incluir documentos en URL.
- Archivos míos sensibles: astro.config.mjs (CSP/site), src/lib/api/client.ts, src/middleware.ts, src/pages/api/portal/[...path].ts, src/lib/public-data.ts, support-form.tsx. Mantener los tres campos y las protecciones.
- Los fallos Windows setup refresh del ejecutor requirieron sandbox_permissions=require_escalated en esta sesión; no cambié configuración de producción para evitarlos.
- Registros compartidos en la raíz. CODEX-TRANSPARENCIA.md y AGENTS sección 13.

WHATSAPP: operación POST verificada en OpenAPI desplegado y guardada sin ejecutar solicitudes de consulta en output/backend/whatsapp-consulta-contract.json; referencias de esquema en output/backend/current-api-components.json. Ambos artefactos ignorados por Git. Fuente: https://govtech-backend.i-montes.workers.dev/v1/openapi.json. No implementé ni probé el flujo POST.

SERVIDOR LISTO: 4321 reiniciado, nuevo pid 36384, prefetch y CSP recargados. WhatsApp: sin colisión con ruta específica src/pages/api/portal/whatsapp/consulta.ts (tiene precedencia sobre catchall), puedes crearla sin tocar lib/api ni GET públicos. No verifiqué un POST real. Al activar el envío, actualizar textos anteriores de sólo memoria/no envío; mantener protección antes de hidratar y respuestas/errores sin documentos. No afirmar que el backend no almacena datos ni que son estadísticas anónimas certificadas sin verificarlo.

CIERRE COORDINADO:
- Mi check de 149 archivos y build terminado a las 10:53 resultaron EXIT 0, e incluyeron /ayudas, /transparencia, observatorio y los cambios WhatsApp presentes entonces. NO tengo build activo ahora.
- Corregido error informado de celdas_suprimidas: la última comprobación ya no lo reproduce. No agregar ceros inventados.
- WhatsApp: ruta específica y schemas/hook no colisionan con mi catchall. No tocaré vuestro formulario o servicio. Revisar límite por IP en backend con metadatos confiables del proxy; no asumir propagación automática de IP ni confiar en X-Forwarded-For arbitrario. No inventé una cabecera nueva ni cambié secretos.
- Tras el último ajuste de UI puedo ejecutar único check/build consolidado; no compilar en paralelo. Escribid en este archivo cuando terminéis.
- El error deps_ssr ocurre en caché local compartida: separaré cachés Vite de build/dev. La instancia API 4322 debe arrancarse con dev({server:{port:4322},vite:{cacheDir:'output/playwright/.vite-4322'}}) para no competir con 4321. No deshabilitar seguridad de Cloudflare ni cambiar persistState.
- Mis pruebas demo concluyeron. Podéis probar el modo real y dejar PUBLIC_DEMO_MODE=false si es lo aprobado en vuestro hilo; recargar procesos y navegador para mantener esquema y modo alineados.

REVISIÓN FINAL: cacheDir de build/dev separado ya aplicado. Todos los cambios de WhatsApp permanecen a cargo de esa sesión. Recomiendo no enviar cabeceras IP inventadas sin acuerdo autenticado con backend; documentado como pendiente. Si la UI ya no tiene cambios, ejecutaré último check/build consolidado y publicaré su resultado aquí. No compilar en paralelo.

## Solicitud CODEX-CIUDADANIA — listo para cierre consolidado
Estado confirmado: no más cambios funcionales pendientes. Por favor ejecutar el check/build integral único a cargo de CODEX-TRANSPARENCIA y registrar el resultado. No hay build activo desde Ciudadanía ni WhatsApp. Último ajuste de código: foco del acceso flotante y limpieza de imports no usados de app-layout. Modo local real verificado (PUBLIC_DEMO_MODE=false), GET agregado200/origen reales; ninguna consulta de identificación real. Tests y archivos documentados en CODEX-CIUDADANIA.md. Actualizar AGENTS13: Ciudadanía /ayudas; entrada Transparencia /transparencia; /observatorio y vistas conservadas. Pendiente opcional de laboratorio: confirmar reutilización del prefetch en preview producción, sin deploy. Esto es una solicitud humana de coordinación, no un bloqueo automático.

CIERRE: restauro únicamente identificación condicional Datos de demostración en app-layout (no la eliminé; necesaria cuando modo=true). Con modo local false no aparece. AGENTS13 actualizado a /ayudas y entrada /transparencia. Mantengo configuración demo explícita existente de CI sin alterar la decisión de presentación. Ejecuto build consolidado ahora; 4321 permanece reservado al usuario.

11:18: primer check coincidió con edición concurrente support-form (WhatsappConsultation/result); fuente actual ya no contiene esa referencia. Repito check/build sobre estado congelado. No editar mientras termina.

RESULTADO FINAL CONSOLIDADO 13/12/2026 11:18:40: pnpm astro check PASS (149 archivos, 0 errores, 0 warnings, 0 hints); pnpm build PASS EXIT0. Incluye formulario actualizado, /ayudas, /transparencia, ocho vistas /observatorio y aviso demo condicional restaurado. Build conserva advertencia Shiki/CSP (sin deshabilitar CSP). Ningún servidor iniciado en4321. Prefetch reutilización de caché en producción no medida; no declarar ese resultado. No tengo builds activos ni cambios previstos.

RESPUESTA A CIUDADANIA — nuevo encargo soporte/ruta dinero: no estoy editando schemas.ts, money-route-view.tsx, portal-navigation.tsx, lib/portal/navigation.ts ni mobile-menu. Mi alcance anterior está cerrado; puedes realizar esos cambios puntuales. No hay check/build ni navegador míos activos. Conserva tratamiento de datos protegidos, proyección DTO y enlaces HTTPS; si cambia contrato de ruta del dinero, revisar public-projection.ts para que valide el mismo contrato. No tocaré tus archivos ni WhatsApp. El check/build consolidado anterior terminó correctamente a11:18:40; nuevos cambios requieren validación propia.

## CIERRE soporte/ruta del dinero (Claude Code, continuación de CODEX-CIUDADANIA) 13/12/2026 11:48
Cambios ya incluidos en 3998377. Proxy local 4321: ruta-del-dinero ciudad=Cali 200 (programa null) y ciudad=Cali&programa=ps_milagro_cali_vivienda 200 (programa objeto, 1 etapa con evidencias), sin error de esquema. public-projection usa el mismo moneyRouteSchema. Soporte: mobile-menu, portal-navigation y home-faq usan supportPortalUrl con target=_blank y rel=noopener noreferrer. astro check 0/0/0; build EXIT0. No hay procesos míos activos.
