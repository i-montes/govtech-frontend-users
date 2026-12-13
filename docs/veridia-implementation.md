# VERIDIA: implementación y verificación

## Entrega
Cinco rutas públicas: /, /transparencia, /alertas, /alertas/[reference], /impacto.
La ruta /veridia-checks solo sirve contenido en desarrollo; responde 404 en producción.

Se incorporaron Poppins local (400, 500, 600, 700), el SVG original vigente Veridia-Ciudadania 1 del nodo 333:1398, las dos composiciones fotográficas y los mapas originales. El hero usa picture y getImage de Astro para descargar únicamente la composición correspondiente a cada viewport, optimizada en WebP.

Las páginas y el contenido editorial permanecen en Astro. React se usa para menú, formulario, filtros, consultas, resultados, selectores, indicadores dinámicos y acordeones móviles. Se conservan el adaptador de Cloudflare, la política SWR y el ejemplo users existente.

## Datos e integración
PUBLIC_DATA_MODE=demo: fixtures Zod con aviso visible; no se hacen solicitudes al backend.
PUBLIC_DATA_MODE=api: API mediante apiFetch y SWR, sin fallback a fixtures; requiere PUBLIC_API_URL.
Los indicadores ausentes se normalizan a null y muestran “Información no disponible”.
Los semáforos se reciben como estados públicos; no hay reglas de compatibilidad en el navegador.
Los documentos se mantienen únicamente en la memoria del formulario; no se envían ni persisten en esta entrega.
El envío privado queda pendiente de un contrato confirmado y de una referencia temporal generada por backend.

No se encontró OpenAPI ni contrato del backend en este repositorio. Por tanto, los siguientes adaptadores están preparados pero no se certifica su integración con un servicio real:

- GET /v1/estadisticas/resumen
- GET /v1/catalogos/ciudades
- GET /v1/catalogos/comunas?ciudad=...
- GET /v1/catalogos/programas
- GET /v1/catalogos/periodos
- GET /v1/catalogos/tipos-alerta
- GET /v1/catalogos/tipos-documento
- GET /v1/transparencia/consulta
- GET /v1/transparencia/panorama
- GET /v1/alertas
- GET /v1/alertas/{referencia}
- GET /v1/impacto
- POST /v1/mi-apoyo/consulta (adaptador sin activación de envío)

Los envelopes esperados están en los schemas por feature. Se deben contrastar con el contrato real antes de activar el modo API en producción. Las comunas, programas y periodos provienen de catálogos; el panorama conserva ciudad y periodo independientemente.

## Diseño y skills
Se leyó AGENTS.md y se aplicaron impeccable, emil-design-eng, mobile-native, figma-design-to-code, break-ui y playwright. El launcher de contexto de impeccable no produjo salida utilizable; se leyeron directamente sus referencias. No se encontró una skill específica de Astro o accesibilidad en el catálogo; se aplicaron las convenciones del repositorio y auditoría con axe.

Se consultaron los veinte frames SARA indicados, sus capturas y contexto. Se contrastaron las capturas de implementación en los cuatro anchos. No se utilizó SARA 2.
Los identificadores móviles de estados 231:3030, 231:5279, 239:1278 y 239:1542 no son válidos; sus destinos históricos también devolvieron selección inválida. Las variantes interactivas se basan en las pantallas móviles vigentes y los componentes de escritorio/tablet accesibles. No se afirma una comparación exacta de esos estados móviles desaparecidos.
Se ajustó el color de los números de la línea temporal a un token con contraste suficiente.
Se adaptaron los textos de las FAQ sobre datos demo y semáforo a los requisitos públicos actuales.

## Verificaciones ejecutadas
- pnpm astro check: 0 errores, 0 advertencias y 0 hints en la pasada final.
- pnpm build: producción compilada y seis variantes WebP generadas.
- npx cf deploy --dry-run: el launcher npm falló por resolución de un módulo local en Windows.
- pnpm exec cf deploy --dry-run: completado correctamente, sin publicación.
- pnpm exec cf deploy --dry-run --prebuilt: completado correctamente sobre el build validado.
- Chromium/Playwright: cinco rutas en 320, 390, 768 y 1440; 28 combinaciones incluyendo panorama y resultados, sin overflow, imágenes rotas ni errores de consola o hidratación.
- 36 pruebas funcionales: filtros aplicados, ciudad/comuna dependiente, persistencia de periodo/ciudad, búsqueda, semáforo, 404, expedientes sin detalle, menú, Escape, foco, formulario y privacidad, FAQ, offline, schemas, estados vacíos, textos largos y paginación de 1.000 registros.
- Modo API aislado: error de red, reintento y desconexión visibles; sin fixtures de respaldo.
- Axe 4.14.1: cinco rutas a 390 y 1440. Se corrigieron contraste de la línea temporal y referencias ARIA a errores inexistentes. El resultado final se conserva en output/playwright/accessibility-results.txt.
- Contraste manual sobre fondos del hero y textos SVG: 6,24:1 o superior para los pares comprobados; la numeración de la línea temporal queda en 6,99:1. Axe no determina automáticamente todos los contrastes sobre gradientes y SVG.

No se dispone de un teléfono físico ni se certifica conformidad WCAG completa o igualdad de píxeles. La emulación no verifica teclado de iOS, safe areas físicas ni gestos de un dispositivo real. No hay integraciones backend reales confirmadas.

## Repetir revisión local
Ejecutar pnpm dev y abrir http://localhost:4321.
Para datos reales, configurar PUBLIC_API_URL y PUBLIC_DATA_MODE=api en .env.
La demostración no sustituye errores de producción por datos inventados.

Los scripts scripts/review-portal.js y scripts/review-interactions.js son callbacks del CLI de Playwright:

    npx --yes @playwright/cli --session veridia open http://localhost:4321
    npx --yes @playwright/cli --session veridia run-code --filename scripts/review-portal.js
    npx --yes @playwright/cli --session veridia run-code --filename scripts/review-interactions.js

La auditoría de accesibilidad requiere extraer axe-core en output/playwright/package (herramienta temporal, no dependencia del producto).
Las capturas y resultados están en output/playwright y excluidos de Git y del chequeo de tipos.
No se ejecutó git add, commit, push, merge ni despliegue.


Comprobaciones adicionales finales: anchos 500 y 1024, cuatro títulos de tablet contrastados con sus tamaños de Figma y casos extremos con texto al 200 %, sin desbordamiento. Fecha máxima de documento y validación calculadas en America/Bogota para no aceptar el día siguiente al cambiar UTC. git diff --check quedó sin errores tras limpiar saltos finales.
