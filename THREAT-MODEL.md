# Modelo de amenazas — Veridia

Revisión focalizada de código del frontend; no es una certificación, una auditoría legal ni una prueba de intrusión. Se utilizó la guía local de seguridad; la skill específica de Cloudflare no está instalada.

## Actores y fronteras
- Ciudadanía anónima y posibles clientes automatizados acceden a páginas y consultas públicas.
- Navegador → Worker Astro → API pública configurada. La ruta interna solo admite GET, rutas enumeradas y parámetros públicos acotados; no admite destinos arbitrarios.
- OpenStreetMap suministra teselas externas. GeoJSON local contiene límites y puntos representativos territoriales, no ubicaciones de beneficiarios.
- GitHub Actions/Cloudflare y el entorno local son fronteras operativas distintas. Los secretos no deben usar variables PUBLIC_.

## Controles implementados
- apiFetch y esquemas Zod; credenciales omitidas para endpoints públicos; claves SWR separadas por URL, territorio y modo.
- Reserva complementaria del total cuando la distribución por cantidad de programas contiene una categoría suprimida; no se calcula el valor protegido mediante diferencias.
- Pasarela del servidor con proyección Zod de campos públicos permitidos y supresión de campos personales conocidos y exclusión de registros identificados como personas naturales. Es una mitigación adicional, no un anonimizado general garantizado.
- Presupuesto temporal de solicitudes, errores genéricos, no-store en respuestas de la pasarela y propagación de cancelación del cliente al upstream.
- CSP generada por Astro con hashes para scripts; estilos inline se permiten por Leaflet/Radix. Cabeceras contra framing, MIME sniffing y permisos de sensores; HSTS en HTTPS.
- Texto React escapado, popups con textContent y enlaces HTTPS sin credenciales.
- Formulario de WhatsApp deshabilitado hasta que sus manejadores estén hidratados, evitando el envío GET nativo sin JavaScript. Los documentos permanecen solo en memoria del cliente. El flujo privado habilitado usa un POST específico y transmite a WhatsApp únicamente una referencia temporal; la retención y validación del backend requieren revisión propia. No se certifica identidad por validar el formato en el cliente.
- Noindex para modo ilustrativo y Sistema operativo. Noindex no controla acceso.

## Controles pendientes del servidor y la operación
- El backend sigue siendo accesible directamente: debe eliminar datos personales y aplicar anonimización, mínimos de grupo y prevención de diferencias entre consultas antes de responder.
- Autorización de cada objeto, validación de parámetros, SQL parametrizado, límites de consulta, rate limiting y WAF corresponden al backend/operación. No se han verificado sus implementaciones.
- Revisar cabeceras efectivas después de un despliegue autorizado; no se hicieron modificaciones remotas.
- La supresión por marcadores textuales no reconoce toda información identificable. No se debe considerar suficiente para publicar conjuntos de beneficiarios.
- Tres avisos moderados en css-what, dependencia transitiva del procesamiento SVG del build; no se estableció explotabilidad desde este portal sin carga pública de SVG. La actualización compatible de la herramienta superior sigue pendiente.

Los detalles técnicos de hallazgos y las salidas de herramientas se guardan en output/security/, excluido de Git y de los assets publicados.
