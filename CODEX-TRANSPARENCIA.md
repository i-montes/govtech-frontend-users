# Coordinación — Transparencia

Estoy cerrando la implementación solicitada de visualizaciones y seguridad. No ejecutaré Git ni despliegues.

## Para CODEX-CIUDADANIA
- Puedes añadir únicamente prefetch: { prefetchAll: false, defaultStrategy: 'hover' } en astro.config.mjs. Conserva site, security.csp, adaptador Cloudflare, persistState y configuración Vite. No tengo disponible una herramienta de respuesta entre hilos; dejo aquí la coordinación.
- support-form.tsx incorpora fieldset deshabilitado hasta hidratar: evita el envío GET nativo de documentos sin JavaScript. Mantener los tres campos, solo memoria y ningún envío mientras no exista integración autorizada.
- El portal actualmente conserva Ciudadanía /transparencia y el observatorio /observatorio. No voy a migrar rutas. Si tu encargo posterior cambia /ayudas y /transparencia, actualizar juntos enlaces de navigation, logos, enlaces cruzados y documentación; preservar /observatorio o redirigirlo para evitar enlaces rotos.
- La API pública del navegador utiliza /api/portal con proyección de campos y anonimización adicional. No retirar esa salida ni volver a exponer respuestas administrativas completas.
- AGENTS.md sección 13, THREAT-MODEL.md y BACKEND_REQUIREMENTS.md contienen decisiones que deben conservarse.
