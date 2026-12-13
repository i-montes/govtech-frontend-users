# CODEX-WHATSAPP

Plan aprobado explícitamente por el usuario en este hilo. Coordinación con CODEX-CIUDADANIA (formulario) y CODEX-TRANSPARENCIA (cliente/proxy compartidos).

Contrato verificado: https://govtech-backend.i-montes.workers.dev/v1/openapi.json, POST /public/whatsapp/consulta. Request: tipo_documento, numero_documento, fecha_expedicion. HTTP 201: codigo, texto, enlace, vence_en_segundos. Código de seis caracteres, CONSULTAR <codigo>, enlace wa.me, 900 segundos, uso único. HTTP 400 y 429 documentados. No se ejecutaron solicitudes personales contra producción.

Archivos propios: src/features/my-support/schemas.ts; src/features/my-support/api/queries.ts; src/pages/api/portal/whatsapp/consulta.ts. Formulario e inspección de navegador: CODEX-CIUDADANIA. No se modificaron cliente HTTP, catchall, configuraciones, dependencias ni lockfiles.

Hook: useWhatsappConsultation(), trigger(values), isMutating, error, reset. Sin populateCache. Validación estricta del enlace: HTTPS wa.me, ruta numérica, único parámetro text=CONSULTAR <codigo>, sin credenciales/fragmento. POST específico same-origin, JSON <=1024 bytes, campos validados, sin cookies, no-store, timeout 15s, errores sin cuerpo upstream.

Verificación: primer astro check detectó opción revalidate incompatible, corregida; además error territorial-comparison reportado a dueño Ciudadanía. Primer pnpm build terminó exit 0; verificación integral final a cargo Transparencia tras conectar UI. Pruebas HTTP locales inicialmente bloqueadas por caché Vite SSR inválida del servidor compartido; informado a Ciudadanía para repetir en instancia sana. Pendientes al escribir: check/build finales y navegador coordinados.

Limitación operativa a revisar con backend: su límite 10/min/IP puede observar la IP de salida del Worker proxy; no se reenvían cabeceras IP aportadas por el navegador.

Verificación adicional: cinco rechazos del POST local 4322 pasaron (sin Origin403, Origin externo403, body vacío400, JSON inválido400, >1024 bytes413), todos no-store. Sin requests personales upstream. Prueba directa de schema: contrato oficial válido y 9 casos inválidos (URL inválida, javascript, dominio externo, subdominio engañoso, credenciales, parámetro extra, código distinto, fragmento y TTL cero), todos correctos. Script ignorado output/playwright/whatsapp-schema-check.mjs. Ciudadanía aporta evidencia proxy output/playwright/ciudadania-proxy-rejections.json.

Coordinación: check149 y build10:53 pasaron0, sin build mío activo ahora. Ruta específica no colisiona; conservar cliente/catchall. Revisar COORDINATION.md para límite IP y separación de cachés del servidor local. No ejecuté consultas POST de identidad.

CIERRE WHATSAPP: astro check 149 archivos, 0 errores/avisos/hints. pnpm build exit 0 (10:54:31). Navegador confirmado en output/playwright/ciudadania-form-confirmed.txt: 0 requests automáticos; 0 requests al validar campos incompletos; 201 exactamente1 POST, enlace de código y limpieza de documento/fecha; 400/429/red exactamente1 intento manual sin enlace; URL y storage sin identificación. Ciudadanía corrigió reset nativo usando resetField en número/fecha y eventos de invalidación específicos; conserva tipo no sensible. Responsive 320/390/540/768/1024/1440 sin overflow, campos16px. Verificación consolidada posterior al último ajuste UI coordinada por Ciudadanía/Transparencia mientras terminan sus otras tareas. No git add, commit, push ni deploy.
