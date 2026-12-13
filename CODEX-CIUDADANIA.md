# CODEX-CIUDADANIA

Estado: DONE — implementación y verificación focalizada de Ciudadanía completadas. Build consolidado final pendiente de CODEX-TRANSPARENCIA.
Directorio físico compartido: C:\Users\ASUS\Documents\GitHub\GovTech\govtech-frontend-users. Rama main.
No se encontraron registros de coordinación ni TASK_PROGRESS.md durante la inspección inicial.
No se sobrescriben modificaciones preexistentes. Este registro no constituye un bloqueo automático.

## Plan autorizado por ejecución directa
Primera modificación funcional: prefetch nativo centralizado en Ciudadanía, sin nuevas dependencias, páginas públicas sin parámetros. Validar red antes de UI. Después seguir orden solicitado: skeletons, WhatsApp, hero, consulta, protección, inputs, CTA, rutas, filtros, panorama sin mapa, API, seguridad y pruebas. Build integral a cargo de Transparencia.

## Solicitudes a CODEX-TRANSPARENCIA
- Archivo: astro.config.mjs. Cambio: prefetch:{prefetchAll:false,defaultStrategy:'hover'}. Motivo: habilitar API nativa de Astro 7.5.1. Prioridad: bloqueante. Dependencias: confirmar responsable único; archivo previamente modificado. Solicitud enviada por herramienta de coordinación al hilo activo del mismo checkout.
- Archivo: src/features/my-support/components/support-form.tsx. Cambio: ajustes UX e integración ciudadana. Motivo: archivo previamente modificado. Prioridad: alta. Dependencias: confirmar propiedad y contrato backend real.
- Archivos: rutas y navegación compartidas. Cambio: /ayudas independiente, preservar /transparencia sin redirección a Ayudas. Motivo: petición actual sustituye decisión previa de AGENTS.md. Prioridad: alta. Dependencias: acordar responsables antes de migrar.

## Evidencia y siguiente acción
Astro instalado 7.5.1. No hay prefetch configurado. Leídos enlaces de header, móvil, footer, home y layouts. La implementación nativa deduplica HTML, usa link rel=prefetch y fallback fetch para Safari. No activa islas ni descarga mapas por sí misma.
Documentación consultada: https://docs.astro.build/en/guides/prefetch/
No hay pruebas de red todavía ni tareas funcionales completadas.
Siguiente acción: obtener coordinación de configuración, implementar prefetch y comprobarlo.

## Bloque 1 — Prefetch implementado, pendiente habilitación y pruebas
Archivos propios bajo modificación: src/features/home/navigation/public-prefetch.ts, src/layouts/app-layout.astro. Primera modificación funcional: prefetch programático nativo con allowlist, hover tras 100 ms, focus y pointerdown táctil/ratón; sin descarga al entrar; espera load. Save-Data desactiva; conexión lenta solo intención pointerdown. Sin APIs, query strings, datos privados, WhatsApp ni prerender. API nativa deduplica HTML. Configuración compartida pendiente: no declarar completado ni iniciar UI todavía.

Protección temporal: import del módulo retirado de app-layout hasta habilitar configuración; evita un error de compilación astro:prefetch mientras responde la otra sesión. Módulo preparado pero todavía inactivo.

Coordinación de Transparencia: ver CODEX-TRANSPARENCIA.md. Autorizada tu edición puntual de prefetch conservando CSP/site/adaptador; mantener protección SSR del formulario.

RESPUESTA TRANSPARENCIA: ya añadí prefetch: { prefetchAll: false, defaultStrategy: 'hover' } a astro.config.mjs conservando CSP/site/adaptador. Puedes verificar la red y continuar tus tareas. Directorio de coordinación: raíz; mi registro CODEX-TRANSPARENCIA.md. No estoy migrando rutas. Estoy terminando build de Transparencia; evita sustituir configuraciones y conserva fieldset SSR deshabilitado del formulario.

Coordinación confirmada en COORDINATION.md: Ciudadanía responsable único de añadir prefetch en astro.config.mjs; se conservaron opciones previas. Módulo activado en app-layout. Transparencia no migrará rutas. Mantener fieldset de protección y proxy público.

## PREFETCH — COMPLETADO (implementación y validación local)
Responsable de configuración confirmado por CODEX-TRANSPARENCIA.md (registro inicialmente llamado COORDINATION.md y luego renombrado por esa sesión).
Pruebas Chrome 159 / Playwright existente en servidor aislado mediante API Astro, http://127.0.0.1:4322. El servidor compartido 4321 mantiene configuración antigua; no se reinició.
Slow 4G equivalente por CDP: 150 ms, 1.6 Mbps descarga, 0.75 Mbps subida, caché fría con caché habilitada después. Inicio: 0 prefetch. Intención: GET /impacto Sec-Purpose:prefetch, HTTP 200. Navegación posterior HTTP 200; fromPrefetchCache:false (no se observó reutilización en DEV). Sin solicitudes privadas ni errores JS. No se afirma mejora medida de Web Vitals.
Foco y hover: /impacto; deduplicación: 1 link. Móvil emulado 390: 0 precargas iniciales, touch precarga /alertas. Save-Data: 0 precargas.
Evidencia: output/playwright/ciudadania-prefetch-slow4g.txt y ciudadania-prefetch-coverage.txt; scripts adyacentes. Sin DevTools manual, pruebas equivalentes mediante CDP.
Pendiente: comprobar reutilización en producción tras build integral coordinado y cobertura /ayudas al migrar.
Siguiente: skeletons. No se iniciaron cambios UI antes de este registro.

Reinicio 4321 autorizado y a cargo de Transparencia ahora, para recargar la configuración de prefetch. Espera mi nota de servidor listo; no reinicies en paralelo.

## Bloque 2 — Skeletons
HomeStatistics reutiliza Metric, Skeleton y QueryStatus, mismo grid y etiquetas en carga y datos, espacio de valor 1.2em, aria-busy y anuncio accesible; motion-reduce sin animación. No ceros ficticios. Pendiente prueba de dimensiones con red lenta.

## Bloque 3 — Reportar un problema
Acción en HomeFaq, reutiliza PortalLink y MessageCircle. Número oficial proporcionado por el usuario: configurado en variable pública existente PUBLIC_WHATSAPP_NUMBER local, sin crear variables ni modificar contratos de entorno. Mensaje genérico sin identificación, destino externo excluido de prefetch. .env no se versiona.

## Bloque 4 — Hero móvil
Eliminadas generación y fuentes móviles. picture solo selecciona recurso real desde 768px; fallback data SVG sin petición HTTP y sin espacio móvil. Se conserva imagen de escritorio/tablet. Pendiente red móvil.

## Bloque 5 — Orden
Consulta ciudadana pasa antes de cifras clave en DOM; formulario único, mismo orden visual, teclado y lector.

## Bloque 6 — Tratamiento de datos
Sección editorial compacta Consultamos/Verificamos/Protegemos, sin fuentes inventadas ni garantías absolutas. Se limita a registros de programas/apoyos que consumen los servicios y resultados reportados; revisión de afirmaciones enviada a Transparencia.

## Bloques 7 y 8 — Consulta e inputs
Descripción única fuera del formulario; campos CC/PPT/PA y fecha conservados. Identificador text, teclado numeric solo CC, ceros iniciales, sin autocorrect ni capitalización. Inputs mínimo 16px, 48px táctiles, fecha nativa con validación ISO sin UTC y sin fechas futuras. Se conserva fieldset deshabilitado hasta hidratación. Integración API pendiente de contrato investigado por sesión WhatsApp.

## Bloque 9 — Acceso flotante
CTA compacto Astro sin isla React. Oculto si consulta/footer visibles, campo enfocado, teclado reduce visualViewport o menú abierto; safe area; sin consulta automática y foco al formulario al activar. Sin animación decorativa. Pendiente navegador.

## Bloques 10 y 11 — URL Ayudas y cobertura
Creado /ayudas con página ciudadana existente. /transparencia monta la página Panorama existente del observatorio, sin tocar vistas; /observatorio y sus ocho rutas se conservan. Actualizados navigation (navbar y menú), footer, hero, CTA territorial e impacto. Enlace público entre portales apunta /transparencia. Allowlist prefetch ya contiene /ayudas y /transparencia. No redirección Transparencia→Ayudas. Pendiente prueba directa/recarga/atrás y prefetch nueva URL.

## Bloque 12 — Filtros aplicados
Eliminado bloque y props/catálogos redundantes exclusivos de ConsultationSummary; controles de consulta conservados. Ningún servicio compartido eliminado.

## Bloque 13 — Mapa eliminado
OverviewPanel ya no importa ni inicializa HybridMap, Leaflet, leyendas, zoom, expansión ni controles cartográficos. Servicios/GeoJSON/mapa de Transparencia intactos. Conservados hooks API existentes y selección periodo/ciudad; datos anteriores no se presentan como nueva selección. Siguiente: gráfico simplificado.

## Bloque 14 — Gráficos
TerritorialComparison: barras SVG gruesas sin pistas, escala común y valores por ciudad; única métrica pública comparable disponible en el contrato compartido: personas atendidas. No se inventaron negocios/ayudas ni valores monetarios de ciudades ajenas. Dona condicionada a atendidos+por_atender=elegibles con todos los valores públicos numéricos y total positivo; cantidades, porcentajes y leyenda, sin reconstruir suprimidos. Sin dependencias. Conservados null/protected y ausencia de datos.

## Bloque 15 — API real WhatsApp
Contrato investigado e implementado por sesión WhatsApp coordinada: POST /public/whatsapp/consulta, tres campos de identificación; 201 devuelve código opaco y enlace temporal. Conectado hook useWhatsappConsultation, envío solo submit explícito, isMutating/fieldset, error genérico y 429, reintento manual, enlace seguro validado por schema y vencimiento local. No se afirma resultado de beneficiario antes de WhatsApp. Estado solo en memoria. Cambio de campo invalida enlace anterior. Ningún dato de identificación en URL/WhatsApp/storage. Pendiente pruebas con solicitudes interceptadas y pruebas focalizadas del proxy a cargo sesión WhatsApp.

Servidor 4321 listo y reiniciado pid 36384. Prefetch/CSP recargados. Información de privacidad: no certificar anonimización integral; API directa requiere corregir datos identificables. Texto de formulario debe describir el POST real cuando se integre, no mantener la afirmación anterior de que nada se envía.

## Hallazgos de revisión
Inputs y select de identificación medidos16px en320/390/768/1440; sin overflow en seis anchos (incluidos540/1024). Hero cero peticiones bajo768; imagen escritorio desde768. Tabs verificados tras hidratación: barras presentes en cuatro anchos, sin motor/mapa ni recursos cartográficos. Ajustado fieldset a space-y-5 para conservar separación real entre campos. Eliminada ilustración cartográfica decorativa de Inicio. Form201 en investigación: reset de selector nativo oculto podía activar onChange del form y borrar resultado; invalidación ahora solo en campos explícitos.

## Pruebas funcionales y seguridad focalizada
- Formulario interceptado (datos ficticios, nunca upstream): 0 solicitudes automáticas; incompleto 0 solicitudes y tres errores; 201 una solicitud y enlace de código opaco; 400/429/red un intento y sin enlace. Número/fecha vacíos al éxito, tipo no sensible conservado. URL sin documentos; localStorage/sessionStorage vacíos. Evidencia ciudadania-form-confirmed.txt. Corregida interacción de reset nativo de Radix usando resetField en campos personales.
- Rechazos proxy: Origin ausente/externo 403, JSON/campos inválidos 400, >1024 bytes 413, todos no-store. ciudadania-proxy-rejections.json. La sesión WhatsApp validó schema contra enlaces inseguros y TTL inválido.
- Responsive confirmado 320/390/768/1440: sin overflow, formulario único, orden correcto, tres controles16px, barras legibles tras hidratación; sin mapa ni cargas Leaflet/GeoJSON/tiles. 540/1024 también sin overflow en primera pasada.
- Imágenes: 0 peticiones hero bajo768; imagen escritorio/tablet se mantiene desde768.
- Capturas revisadas visualmente Inicio390 y Panorama320, comparadas con identidad SARA leída en Figma; no se editaron diseños.
- No se midieron Core Web Vitals, Lighthouse, accesibilidad integral ni pentest. No hay hardware iPhone/Android disponible; emulación Chrome no sustituye esos ensayos.

## Skeleton y navegación — comprobados
Slow4G aplicado a respuestas tras hidratación (JS de DEV excluido de esta medición): skeleton367.100px y datos367.100px, diferencia0px; aria-busy true durante carga y animation none con reduced-motion. CTA visible fuera formulario, oculto al llegar y con menú abierto; se añadió prevención del salto nativo para preservar foco explícito al primer control. Menú móvil /ayudas y /transparencia correctos. Prefetch /ayudas1; acceso directo /ayudas,/transparencia,/observatorio200; recarga y Atrás correctos. Evidencia ciudadania-skeleton-navigation-confirmed.txt.

## Coordinación modo real
CODEX-TRANSPARENCIA confirmó en COORDINATION.md que puede probarse modo real y dejar PUBLIC_DEMO_MODE=false conforme encargo. Actualizada únicamente variable local existente; .env no se versiona. Siguiente: recargar instancia y verificar GET públicos sin demo; nunca POST de identificación real.

Modo real verificado: GET /api/portal/panorama200, origen_datos reales,2ciudades disponibles, sin aviso demo y cifras renderizadas. No se inventaron ciudades ausentes. Impeccable detector focalizado devolvió[] (cero hallazgos mecánicos). Casos interceptados320: cero/null/protegido/cantidad999999999 y lista vacía, sin overflow, estados diferenciados. Ningún cambio a motores ni servicios cartográficos. AppLayout perdió aviso demo durante coordinación; retirados imports no usados dejados por ese cambio, no se restaura trabajo ajeno. Si se reactiva demo, debe conservar identificación de datos sintéticos según contrato. Solicitado a Transparencia.

## Archivos del alcance Ciudadanía
- astro.config.mjs: única opción prefetch coordinada; otros cambios globales pertenecen a Transparencia.
- src/layouts/app-layout.astro: módulo de navegación ciudadano.
- src/lib/portal/navigation.ts; src/components/shared/mobile-menu.tsx; src/components/shared/site-footer.astro; src/pages/impacto.astro: enlaces actualizados.
- src/pages/index.astro; src/pages/ayudas.astro (nuevo); src/pages/transparencia.astro: composición y separación de rutas.
- src/features/home/navigation/public-prefetch.ts (nuevo).
- src/features/home/components/home-statistics.tsx; home-faq.astro; home-hero.astro; home-territory.tsx; data-protection.astro (nuevo); consultation-shortcut.astro (nuevo).
- src/features/my-support/components/support-form.tsx.
- src/features/transparency/components/overview-panel.tsx; consultation-summary.tsx; transparency-explorer.tsx; territorial-comparison.tsx (nuevo). Esta feature histórica corresponde a Ayudas de Ciudadanía, no a las ocho vistas de features/observatory.
- .env local: valor de variables ya existentes, sin versionar ni secretos nuevos.
- CODEX-CIUDADANIA.md: progreso propio. Evidencia solo en output/playwright (ignorado).

## Componentes y conexiones reutilizados
Skeleton, Metric, QueryStatus, Field/FieldLabel/FieldError, Input, PortalSelect, PortalButton, PortalLink, menú Sheet existente, MobileFaq, iconos lucide. Astro prefetch nativo y SVG para gráficos, sin dependencias ni lockfiles nuevos.
Servicios públicos existentes: panorama, territorio, impacto, consulta agregada y catálogos por apiFetch/proxy/SWR/Zod. Contrato POST WhatsApp, hook, schema y ruta específica aportados por sesión coordinada CODEX-WHATSAPP; no se duplicaron clientes ni mapas.

## Pendientes de coordinación y límites
Check/build consolidado solicitado a CODEX-TRANSPARENCIA tras última corrección. Actualizar decisión de rutas en AGENTS13 para evitar restaurar colisión futura. Backend debe confirmar límites por IP del proxy y anonimización en origen; no se inventaron cabeceras de IP. La reutilización fromPrefetchCache no se observó en DEV; no se afirma caché de producción sin prueba. Hardware móvil, WhatsApp nativo y Web Vitals de usuarios no medidos.

## READY FOR FINAL CHECK / BUILD — sin más cambios funcionales
Última comprobación real: foco CTA=document-type y CTA oculto, gráfico real de Ayudas visible, mapa de Transparencia .leaflet-container=1, Sistema operativo200/noindex; evidencia ciudadania-final-real.txt. El test de overflow final corresponde a la página activa de Transparencia; los checks previos verificaron Inicio y Ayudas por separado.
Código congelado salvo corrección de fallo. CODEX-TRANSPARENCIA es responsable del check/build consolidado; solicitado por mensajes de coordinación. No se ejecutará otro build desde Ciudadanía.

## CIERRE — DONE (alcance Ciudadanía)
- pnpm astro check final ejecutado el 13/12/2026, 11:13:42 local: 149 archivos, 0 errores, 0 warnings y 0 hints.
- git diff --check focalizado sin errores; no hay modificaciones de package.json ni pnpm-lock.yaml por Ciudadanía.
- Build anterior coordinado resultó EXIT0, pero es anterior a las últimas correcciones de foco/reset/espaciado. NO se presenta como build consolidado del estado final. Solicitud final a CODEX-TRANSPARENCIA pendiente de resultado, documentada en COORDINATION.md. No se duplicó el build desde Ciudadanía.
- Navegador de pruebas propio cerrado. Se detiene únicamente el proceso API Astro propio del puerto4322, verificado por línea de comando; no se toca4321, reservado al usuario.
- No commits, push, merge, rebase, reset, stash, cambios de rama ni deploy.
- Limitaciones finales: hardware iOS/Android y app WhatsApp no disponibles; envío201/400/429/red probado con interceptación y datos ficticios, sin consulta real de identificación; caché de prefetch de producción y métricas Web Vitals no medidas. Estado general de entrega integral pendiente del build final de Transparencia; implementación Ciudadanía DONE.

## Cambio posterior al cierre — coordinación WhatsApp
La sesión CODEX-WHATSAPP informa aprobación posterior del usuario para cambiar únicamente support-form.tsx: sustituye la confirmación/enlace manual por window.location.assign del enlace validado tras POST explícito. Informa limpieza de documentos con resetField y token con mutation.reset, check sin errores y pruebas interceptadas iPhone/Android201/400/429/red/URL insegura. Esas verificaciones pertenecen a dicha sesión, no se repiten ni se atribuyen a Ciudadanía. Su build final está en curso según el mensaje de coordinación. La evidencia anterior de Ciudadanía describe el flujo manual anterior; no debe presentarse como prueba del comportamiento posterior. Ciudadanía no modifica ni revierte este cambio autorizado.4321 reservado al usuario; servidor4322 propio de Ciudadanía ya detenido.

## Correcciones focalizadas posteriores — IN PROGRESS
Encargo: centralizar Soporte externo y corregir contrato Ruta del dinero; sin backend, dependencias ni auditorías generales.
Coordinación: solicitud enviada a CODEX-TRANSPARENCIA para schemas.ts, money-route-view.tsx y enlace de portal-navigation.tsx; Git solo muestra trabajo ajeno en contracts/programs/resources/program-name/responsive-data-table, que no se toca. Último cierre de Transparencia indica sin cambios previstos en los archivos solicitados. Ciudadanía asume únicamente estos cambios puntuales y conserva todo trabajo concurrente.
Plan: constante compartida supportPortalUrl en lib/portal/navigation.ts, consumidores mobile-menu/portal-navigation/home-faq. No modificar consulta WhatsApp. Ampliar moneyRouteSchema según documentación backend, mantener proyección y sanitización. Vista: contador solo agregado, evidencia real con enlace seguro/fecha. Verificar las dos respuestas reales, proxy y render focalizado.
Documentos leídos en GitHub (no existen localmente): i-montes/govtech-backend docs/api.md línea142 y docs/front-cambios-2026-12-13-veridia.md sección7.1. Ambos modos backend200; programa filtrado es objeto, sin contadores. Respuestas guardadas en output/backend/money-route-current-{all,filtered}.json, ignoradas por Git.
