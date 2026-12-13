# govtech-frontend-users

Portal ciudadano de Verídia: consulta de ayudas, transparencia y alertas públicas.

🌐 **Producción:** https://govtech-frontend-users.i-montes.workers.dev

Se despliega automáticamente en Cloudflare Workers con cada push a `main`.

## Guía de uso

Verídia avisa por WhatsApp a cada persona cuando le registran una ayuda, le pregunta si la recibió completa y, si no, abre un caso que ven la Alcaldía y la veeduría.

Necesitas un computador y un celular con WhatsApp. Todos los datos son de prueba.

### Ciudadano: de la página a WhatsApp

1. Entra a https://govtech-frontend-users.i-montes.workers.dev y toca **Consultar mis ayudas**.
2. Llena **Tipo de identificación**, **No. de identificación** y **Fecha de expedición**, y toca **Consultar mis ayudas**.
3. Se abre WhatsApp con el mensaje `CONSULTAR <código>` ya escrito. Envíalo.
   > La página nunca dice si el documento existe: la respuesta solo llega al WhatsApp inscrito.
4. *(Opcional)* En el menú, toca **Visitar portal de transparencia**: ruta del dinero (elige Cali), programas, recursos, territorio, beneficiarios, contratos, control y alertas. Solo verás cifras agregadas, nunca nombres ni documentos.
5. En WhatsApp, escribe «hola» a **+1 (855) 507-7533**. Llega el menú con **Consultar mis ayudas** y **Reportar un problema**.
6. Pide al equipo que inscriba tu número; te darán una cédula y una fecha de prueba. Llega un mensaje de bienvenida.
7. Cuando llegue el aviso de un pago de prueba, prueba sus tres botones:
   - **Sí, completo**: queda confirmado.
   - **No o incompleto**: «Nada» abre un caso; «Una parte» te pide cuánto recibiste.
   - **Me pidieron algo**: crea un reporte de cobro indebido con prioridad alta.
8. **Consultar mis ayudas**: escribe la cédula y la fecha de prueba para ver tu lista de ayudas.
9. **Reportar un problema**: elige la ayuda y qué pasó («No llegó», «Llegó menos», «Me cobraron» u «Otro»). Recibes un número de caso (p. ej. `2026-0417`). Búscalo en **Alertas** del portal.

Comandos: «MENÚ» vuelve al inicio, «BAJA» deja de enviar mensajes. Si mandas un audio, el bot te pide que escribas.

### Operador: de la app del funcionario al semáforo

Repositorio: [govtech-frontend-admin](https://github.com/i-montes/govtech-frontend-admin). Funciona mejor en el celular.

1. Abre https://govtech-frontend-admin.i-montes.workers.dev/app
2. En **Inicia tu sesión** escribe la cédula `1000000001` y la fecha de expedición `14/05/2010`.
3. En **Ingresa el código** escribe `1234`.
4. En **Crea tu PIN**, elige un PIN de 4 dígitos (p. ej. `1234`) y confírmalo.
5. Espera **Preparando tu jornada**: así el semáforo funciona sin señal.
6. En **Jornada**, toca **Nueva entrega**.
7. En **¿A quién le vas a entregar?**, busca un documento (CC) y mira el semáforo:

| Documento | Semáforo | Qué hace el funcionario |
| :--- | :--- | :--- |
| `1012344567` | 🟢 Verde | Puede entregar |
| `52880921` | 🟡 Amarillo | Revisa antes: falta la regla de compatibilidad |
| `1144031290` | 🟡 Amarillo | Revisa antes: hay duda de identidad |
| `1130443310` | 🔴 Rojo | No entrega: ya recibió una ayuda incompatible |
| Cualquier otro | ⚪ Sin historial | Hace el prerregistro |

> El cruce no depende de la ciudad: un único registro sirve para todas las entidades y ciudades.

Guía completa para agentes automáticos: [guia-jurado.md](https://github.com/i-montes/govtech-backend/blob/master/docs/guia-jurado.md)

## Desarrollo

```sh
pnpm install
cp .env.example .env
pnpm dev
```

| Comando | Acción |
| :--- | :--- |
| `pnpm dev` | Servidor local en `localhost:4321` |
| `pnpm astro check` | Revisa tipos y diagnósticos |
| `pnpm build` | Build de producción |
| `pnpm preview` | Vista previa local del build |

Reglas del proyecto: [AGENTS.md](AGENTS.md).
