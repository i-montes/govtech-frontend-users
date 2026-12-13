# AGENTS.md

Reglas para cualquier agente (o persona) que trabaje en este proyecto: el frontend de usuarios de GovTech. Son obligatorias salvo que el usuario diga explícitamente lo contrario.

## 0. Forma de trabajo: plan → revisión → ejecución

**Antes de modificar código, el agente siempre:**

1. **Propone un plan**: qué va a cambiar, qué archivos crea o toca, qué dependencias agrega y cómo lo va a verificar. Señala supuestos y decisiones abiertas.
2. **Solicita revisión del plan** y espera la aprobación del usuario. No ejecuta nada que modifique el proyecto hasta recibirla (leer archivos e investigar sí está permitido).
3. **Ejecuta el plan aprobado.** Si durante la ejecución aparece algo que cambia el plan (otra dependencia, otro enfoque, un archivo inesperado), se detiene y vuelve a pedir revisión.
4. **Verifica y reporta**: corre las verificaciones de la sección 10 y resume qué hizo, qué quedó pendiente y qué falló.

## 1. Stack

| Capa | Herramienta | Notas |
| :--- | :--- | :--- |
| Framework | Astro 7 | Páginas `.astro`; interactividad con islas de React |
| Runtime / hosting | Cloudflare Workers (`@astrojs/cloudflare` 15) | Config en `cloudflare.config.ts`; CLI `cf`, **no** `wrangler` |
| UI | React 19 + shadcn/ui (estilo `radix-nova`) + Tailwind CSS v4 | Iconos `lucide-react` |
| Datos del servidor | SWR | A través de `src/lib/api/` |
| Estado de UI | Zustand | |
| Validación | Zod 4 | Formularios y respuestas de la API |
| Formularios | react-hook-form + `@hookform/resolvers/zod` | |
| Autenticación | Ninguna por ahora | Ver sección 7 |

No agregues otra librería que se solape con estas (otra de UI, de fetching, de estado, de validación o de estilos) sin aprobarlo en el plan.

## 2. Estructura del proyecto

```text
src/
├── pages/                 Rutas. Solo componen layouts y componentes; sin lógica de negocio.
├── layouts/               base-layout.astro (html, estilos globales), app-layout.astro
├── components/
│   ├── ui/                shadcn generado por CLI. NO editar a mano.
│   └── shared/            Componentes propios reutilizables en todo el proyecto
│                          (query-status, ...)
├── features/<feature>/    Un módulo por dominio del negocio
│   ├── api/queries.ts     Keys de SWR + hooks de consulta/mutación de la feature
│   ├── components/        Componentes propios de la feature
│   ├── schemas.ts         Schemas Zod y tipos inferidos
│   └── store.ts           (opcional) Zustand con estado de UI de la feature
├── hooks/                 Hooks genéricos (use-online-status, ...)
├── lib/
│   ├── api/client.ts      apiFetch + ApiError: único punto de salida HTTP
│   ├── api/swr.ts         useApiQuery / useApiMutation + política de reintentos
│   ├── env.ts             Variables de entorno públicas validadas con Zod
│   └── utils.ts           cn()
├── stores/                Stores globales de Zustand (ui-store, ...)
└── styles/global.css      Tailwind + tema de shadcn (variables CSS)
```

`src/features/users/` es un **ejemplo en borrador** del patrón completo; úsalo de plantilla y reemplázalo cuando exista el contrato real del backend. No está montado en ninguna página.

Reglas de ubicación:
- Algo usado por una sola feature vive dentro de esa feature. Cuando lo usa una segunda, se mueve a `components/shared/`, `hooks/` o `lib/`.
- Una feature no importa archivos internos de otra feature. Lo compartido sube a `shared/`, `hooks/` o `lib/`.
- Imports siempre con el alias `@/` (excepto imports relativos dentro de la misma feature).

## 3. Componentes y estilos

- **Todo componente visual se construye con shadcn/ui + Tailwind.** Antes de crear algo, revisa si existe en `components/ui/` o en el registro de shadcn (`pnpm dlx shadcn@latest add <componente>`).
- **No edites `src/components/ui/`.** Para variantes o composición, crea un componente en `components/shared/` que envuelva al de shadcn. (Así se puede actualizar shadcn sin perder cambios.)
- Solo clases de Tailwind. Nada de CSS suelto, `style={{}}`, CSS modules ni otras librerías de estilos. Combina clases con `cn()`.
- Usa los tokens del tema (`bg-background`, `text-muted-foreground`, `bg-primary`, `border`, ...), nunca colores fijos como `bg-[#123456]` o `bg-blue-500`. Los cambios de tema van en las variables de `global.css`.
- Formularios con los componentes `Field*` de shadcn (`components/ui/field.tsx`) + react-hook-form + Zod. Guía: https://ui.shadcn.com/docs/forms/react-hook-form
- Accesibilidad: cada input con su `label`, `aria-invalid` en errores, botones con texto o `aria-label`.

## 4. Islas de Astro

- Las páginas y layouts son `.astro` y se renderizan sin JavaScript. Usa React solo donde haya interactividad.
- Directiva de hidratación:
  - `client:load`: interactivo de inmediato (formularios visibles al cargar).
  - `client:visible`: debajo del pliegue.
  - `client:idle`: no urgente.
  - `client:only="react"`: depende de APIs del navegador (`localStorage`, estado persistido).
- Cada isla es un árbol de React independiente: **no hay providers compartidos entre islas**. Por eso la configuración de SWR va dentro de los hooks (`useApiQuery`) y no en un `<SWRConfig>`. La caché de SWR y los stores de Zustand sí se comparten, porque son módulos singleton.
- Agrupa en una sola isla los componentes que comparten estado local, en vez de crear muchas islas pequeñas.

## 5. Consultas al backend (SWR)

- **Prohibido usar `fetch` directo en componentes.** Toda llamada pasa por `apiFetch` (`lib/api/client.ts`), que:
  - antepone `PUBLIC_API_URL`;
  - envía cookies (`credentials: 'include'`);
  - convierte fallos HTTP y de red en `ApiError` (`status` 0 = sin conexión).
- Lectura: `useApiQuery(key, { schema, refreshInterval? })`. Escritura: `useApiMutation(path, method, { schema, revalidate: [keys] })`.
- **Toda respuesta se valida con un schema Zod** (`schema`). Los tipos se infieren del schema (`z.infer`), no se escriben a mano.
- Las keys se definen en `features/<feature>/api/queries.ts` (`usersKeys.list`, `usersKeys.detail(id)`), nunca como strings sueltos en componentes.
- Política por defecto (`defaultQueryConfig` en `lib/api/swr.ts`), que no se redefine por componente salvo motivo justificado:
  - reintento con backoff exponencial (1 s → 30 s, máx. 5 intentos);
  - sin reintento en 4xx (salvo 408 y 429);
  - sin polling mientras no hay conexión;
  - vuelve a consultar al reconectar y al volver el foco.
- Periodicidad: se define por consulta con `refreshInterval` (ms). Usa el mayor intervalo aceptable para el caso; documenta el porqué si es menor a 15 s.
- Estados: muestra carga, error y sin conexión con `<QueryStatus>` (`components/shared/query-status.tsx`). No reimplementes esos estados en cada componente.
- `key = null` deshabilita una consulta (para consultas que dependen de otro dato).

## 6. Estado (Zustand)

- **Zustand solo guarda estado de UI**: filtros, selección, menú abierto, pasos de un wizard. **Nunca datos del servidor**, que viven en la caché de SWR.
- Un store por dominio: `stores/` para lo global y `features/<feature>/store.ts` para lo local de una feature.
- Lee con selectores (`useStore((s) => s.campo)`), nunca el store completo.
- Acciones dentro del store; los componentes no hacen `setState` directo.
- `persist` solo para preferencias del usuario (y nunca para datos sensibles).

## 7. Autenticación

- **Por ahora este frontend no tiene autenticación.** No agregues librerías de auth, login ni guards sin aprobarlo en el plan.
- Si se agrega, se hará como en `govtech-frontend-admin`: cliente de Better Auth contra el servidor del backend, sin instanciar `betterAuth()` ni guardar secretos de auth aquí.
- Cualquier restricción de datos la aplica el backend, nunca el frontend.

## 8. Código

- TypeScript estricto. Prohibido `any`; usa `unknown` y luego valida o acota el tipo.
- Idioma: **interfaz en español**, **código en inglés** (nombres de variables, funciones, archivos). Los comentarios pueden ir en español.
- Nombres:
  - archivos en `kebab-case` (`users-list.tsx`);
  - componentes en `PascalCase`;
  - hooks como `useAlgo`;
  - schemas como `algoSchema`;
  - stores como `useAlgoStore`.
- Componentes como funciones con nombre y export nombrado. Export default solo donde Astro lo exige.
- Comentarios solo para el porqué; el qué lo debe contar el código.
- Sin código muerto ni `console.log` en commits.

## 9. Entorno y configuración

- Variables públicas: prefijo `PUBLIC_`, en `.env` (no se versiona) y documentadas en `.env.example`. Se validan en `lib/env.ts`; al agregar una, actualiza los tres archivos, `src/env.d.ts` y el bloque `env` de `.github/workflows/deploy.yml`.
- En CI, las variables `PUBLIC_` se leen de las **variables del repositorio** en GitHub (Settings → Secrets and variables → Actions → Variables).
- Las variables `PUBLIC_` terminan en el bundle del navegador: **nunca pongas secretos ahí**.
- Secretos del Worker en Cloudflare (`cf`) o `.dev.vars` local (no se versiona). Bindings en `cloudflare.config.ts`.
- Nunca commitees `.env`, `.dev.vars`, tokens ni credenciales.

## 10. Comandos y verificación

Servidor de desarrollo en segundo plano:

```sh
astro dev --background   # gestionar con: astro dev stop | status | logs
```

| Comando | Uso |
| :--- | :--- |
| `pnpm astro check` | Tipos y diagnósticos de Astro/TS |
| `pnpm build` | Build de producción |
| `npx cf deploy --dry-run` | Valida el despliegue sin subir nada |
| `pnpm deploy` | Despliega a Cloudflare (solo si el usuario lo pide) |
| `pnpm generate-types` | Regenera tipos del Worker |
| `pnpm dlx shadcn@latest add <x>` | Agrega componentes de shadcn |

Antes de dar una tarea por terminada: `pnpm astro check` y `pnpm build` sin errores. Si tocaste UI, revísala en el navegador.

## 11. Git y despliegue

- Commits en español, en imperativo y descriptivos. Un cambio lógico por commit.
- Commit, push y deploy **solo cuando el usuario lo pide**.
- **Un push a `main` despliega producción automáticamente** con GitHub Actions (`.github/workflows/deploy.yml`: `astro check` + `cf build` + `cf deploy`). Trátalo como un deploy: verifica antes y no hagas push a `main` sin aprobación explícita.
- Los pull requests solo validan (check, build y deploy en seco); no publican.
- Producción: https://govtech-frontend-users.i-montes.workers.dev
- El autor es solo el usuario: nada de `Co-Authored-By`, "Generated with…" ni similares.

## 12. Prohibido

- `fetch` directo en componentes o páginas.
- Datos del servidor en Zustand.
- Editar `src/components/ui/`.
- CSS fuera de Tailwind o colores fijos fuera del tema.
- Agregar autenticación sin plan aprobado.
- `wrangler.jsonc` / `wrangler.toml` (el adaptador no los lee).
- Ejecutar cambios sin plan aprobado.

## Documentación

- Astro: https://docs.astro.build ([routing](https://docs.astro.build/en/guides/routing/), [componentes](https://docs.astro.build/en/basics/astro-components/), [islas / frameworks](https://docs.astro.build/en/guides/framework-components/), [estilos](https://docs.astro.build/en/guides/styling/))
- shadcn/ui: https://ui.shadcn.com
- SWR: https://swr.vercel.app
- Zustand: https://zustand.docs.pmnd.rs
- Zod: https://zod.dev
- `cf` en CI: https://developers.cloudflare.com/cf/ci/

## 13. Decisiones del observatorio y seguridad (conservar)

- Ciudadanía utiliza /ayudas; Transparencia tiene su entrada en /transparencia y conserva sus ocho vistas en /observatorio. Sistema operativo permanece vacío y no indexable.
- Poppins y tema azul observatory-theme se aíslan de la identidad cálida de Ciudadanía. Se reutilizan tokens, shadcn y componentes compartidos; no agregar motores gráficos.
- Gráficos: ejes y escala comunes, barras gruesas sin pistas de progreso, ranking inicial de seis registros y acceso explícito a todos. Los conceptos financieros superpuestos nunca se apilan ni suman.
- Usar programName/programLabel de src/lib/program-names.ts. Priorizar nombre corto del contrato cuando exista; aliases únicamente por ID verificado. ProgramName conserva acceso por teclado al nombre oficial publicable. No abreviar arbitrariamente ni publicar textos identificables.
- Categorías de presentación solo mediante IDs revisados o campo documentado del backend; no inferirlas por coincidencias ambiguas.
- Donas solo para partes compatibles de un total, con cantidades y porcentajes calculados. No reconstruir grupos suprimidos a partir del total.
- No representar null/protegido como cero. Conservarlos en el detalle; aclaración centralizada. Distinguir no aplicable cuando el contrato lo indique.
- ResponsiveDataTable: 10 registros desde 1024 px, 3 debajo; paginación local o controlada por servidor, reinicio al cambiar filtros. Fichas móviles, montos completos y nombres oficiales desplegables.
- Roadmaps de más de tres etapas plegados bajo 1024 px; conservar orden y estados. Menú superior tipo cortina; sin navegación inferior redundante.
- API pública del navegador pasa por /api/portal y apiFetch; allowlist de rutas y parámetros, sin cookies, sin caché HTTP compartida. No crear un proxy de destinos arbitrarios.
- La filtración del frontend no reemplaza anonimización/autorización en backend. No registrar, persistir ni exportar identidad o documentos. WhatsApp mantiene sus tres campos solo en memoria mientras no exista integración autorizada.
- Los informes detallados de seguridad van en output/security (ignorado), nunca en public ni en documentación pública con datos sensibles.
- Mantener CSP y cabeceras defensivas; no agregar orígenes amplios para silenciar errores. Leaflet y Radix requieren estilos dinámicos; los scripts de producción se autorizan mediante hashes de Astro.
- Pruebas locales: /veridia-visual-checks, exclusivamente DEV y 404 en producción; casos 0, 1, 3, 4, 10, 11, cero, null, protección y cantidades grandes.
- Antes de entregar: pnpm astro check, pnpm build y navegador. Inspeccionar 320/390/768/1440 y anchos intermedios; no afirmar Lighthouse, accesibilidad integral o pentest sin medirlos.
