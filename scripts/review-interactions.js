async (page) => {
 const checks = [];
 const pageErrors = [];
 page.on('pageerror', error => pageErrors.push(error.message));
 function assert(value, name) { if (!value) throw new Error(name); checks.push(name); }
 async function open(path) { await page.goto('http://localhost:4321' + path); await page.waitForLoadState('networkidle'); }
 async function select(label, name) { await page.getByRole('combobox', { name: label, exact: true }).click(); await page.getByRole('option', { name, exact: true }).click(); }
 await page.setViewportSize({ width: 390, height: 844 });
 await open('/transparencia');
 await select('Ciudad', 'Cali');
 assert((await page.locator('#consulta-resultados').innerText()).includes('2.480'), 'Editar filtros no aplica la consulta');
 await select('Comuna', 'Comuna 13');
 await page.getByRole('button', { name: 'Ver resultados', exact: true }).click();
 await page.locator('#consulta-resultados').getByText('480', { exact: true }).waitFor();
 assert(true, 'Ciudad y comuna modifican resultados al aplicar');
 await select('Ciudad', 'Pereira');
 assert((await page.getByRole('combobox', { name: 'Comuna', exact: true }).innerText()).includes('Todas las comunas'), 'Cambiar ciudad limpia la comuna');
 await page.getByRole('combobox', { name: 'Comuna', exact: true }).click();
 assert(await page.getByRole('option', { name: 'Centro', exact: true }).isVisible(), 'Catálogo de comunas depende de ciudad');
 assert(await page.getByRole('option', { name: 'Comuna 13', exact: true }).count() === 0, 'No conserva comunas de otra ciudad');
 await page.keyboard.press('Escape');
 await page.getByRole('tab', { name: 'Ver panorama general', exact: true }).click();
 await page.getByRole('button', { name: 'Ago', exact: true }).click();
 await page.getByRole('button', { name: 'Pereira', exact: true }).click();
 await page.getByText('156', { exact: true }).first().waitFor();
 assert(await page.getByRole('button', { name: 'Ago', exact: true }).getAttribute('aria-pressed') === 'true', 'Cambiar ciudad conserva el mes');
 await page.getByRole('button', { name: 'Dic', exact: true }).click();
 await page.getByText('780', { exact: true }).first().waitFor();
 assert(await page.getByRole('button', { name: 'Pereira', exact: true }).getAttribute('aria-pressed') === 'true', 'Cambiar mes conserva ciudad');
 await open('/alertas');
 await page.getByRole('button', { name: 'Buscar', exact: true }).click();
 await page.getByRole('heading', { name: 'Resultados · 3 alertas' }).waitFor();
 assert(true, 'Búsqueda inicial muestra las tres alertas');
 await page.getByRole('textbox', { name: 'Referencia pública', exact: true }).fill('REC-0248');
 await page.getByRole('button', { name: 'Buscar', exact: true }).click();
 await page.getByRole('heading', { name: 'Resultados · 1 alerta' }).waitFor();
 assert(true, 'Filtro por referencia pública');
 await page.getByRole('link', { name: 'Ver detalle de REC-0248', exact: true }).click();
 await page.getByRole('heading', { name: 'El recorrido de una alerta', exact: true }).waitFor();
 assert(await page.getByRole('heading', { name: 'Historial de revisión', exact: true }).count() === 1, 'Detalle y línea temporal disponibles');
 assert(await page.getByText('Revisión en curso', { exact: true }).count() === 1, 'Estado de revisión independiente del estado de entrega');
 let response = await page.goto('http://localhost:4321/alertas/NO-EXISTE');
 assert(response.status() === 404, 'Referencia inexistente devuelve HTTP 404');
 response = await page.goto('http://localhost:4321/alertas/REC-0312');
 assert(response.status() === 200 && (await page.locator('main').innerText()).includes('no tiene detalle público'), 'Expediente existente sin detalle público');
 await open('/alertas');
 await page.getByRole('textbox', { name: 'Referencia pública', exact: true }).fill('NO-EXISTE');
 await page.getByRole('button', { name: 'Buscar', exact: true }).click();
 await page.getByRole('heading', { name: 'No encontramos alertas con estos filtros', exact: true }).waitFor();
 assert(true, 'Estado vacío de la búsqueda');
 await page.getByRole('button', { name: 'Limpiar filtros', exact: true }).click();
 await select('Estado', 'Entrega bloqueada');
 await page.getByRole('button', { name: 'Buscar', exact: true }).click();
 await page.getByRole('heading', { name: 'Resultados · 1 alerta' }).waitFor();
 assert((await page.getByRole('region', { name: 'Resultados · 1 alerta' }).innerText()).includes('REC-0510'), 'Filtro por semáforo recibido');
 await open('/');
 await page.getByRole('button', { name: 'Menú', exact: true }).click();
 await page.getByRole('dialog').waitFor();
 await page.keyboard.press('Tab');
 assert(await page.evaluate(() => !!document.activeElement.closest('[role=dialog]')), 'Foco contenido en menú móvil');
 await page.keyboard.press('Escape'); await page.getByRole('dialog').waitFor({ state: 'hidden' });
 assert(await page.getByRole('dialog').count() === 0, 'Escape cierra el menú');
 assert(await page.getByRole('button', { name: 'Menú', exact: true }).evaluate(element => element === document.activeElement), 'Cierre devuelve foco al activador');
 await page.getByRole('button', { name: 'Menú', exact: true }).click();
 await page.getByRole('dialog').getByRole('link', { name: 'Impacto', exact: true }).click();
 await page.waitForURL('**/impacto');
 assert(true, 'Seleccionar enlace cierra menú y navega');
 await open('/');
 await page.getByRole('button', { name: 'Continuar en WhatsApp', exact: true }).click();
 await page.getByText('Selecciona tu tipo de documento.', { exact: true }).waitFor();
 assert(await page.getByRole('textbox', { name: 'Número de identificación', exact: true }).getAttribute('aria-invalid') === 'true', 'Errores del formulario accesibles');
 await select('Tipo de identificación', 'Cédula de ciudadanía');
 await page.getByRole('textbox', { name: 'Número de identificación', exact: true }).fill('0000000000');
 await page.getByLabel('Fecha de expedición', { exact: true }).fill('2020-01-01');
 await page.getByRole('checkbox', { name: 'He revisado mis datos y autorizo su uso para esta consulta.', exact: true }).check();
 const privateRequests = [];
 page.on('request', request => { if (request.url().includes('/mi-apoyo/')) privateRequests.push(request.method()); });
 await page.getByRole('button', { name: 'Continuar en WhatsApp', exact: true }).click();
 await page.locator('form').getByRole('status').waitFor();
 assert((await page.locator('form').getByRole('status').innerText()).includes('No se ha enviado tu información'), 'Servicio privado ausente sin simular éxito');
 assert(privateRequests.length === 0, 'No envía datos privados sin servicio confirmado');
 assert(await page.evaluate(() => !JSON.stringify(localStorage).includes('0000000000') && !location.href.includes('0000000000')), 'Documento no persiste en localStorage ni URL');
 await page.locator('main').getByRole('heading', { name: 'Lo que necesitas saber.', exact: true }).scrollIntoViewIfNeeded();
 await page.waitForTimeout(300);
 await page.getByRole('button', { name: '¿Necesito registrarme?', exact: true }).click();
 await page.getByText('No. La consulta de información pública está diseñada para ser abierta.', { exact: true }).filter({ visible: true }).waitFor();
 assert(true, 'Acordeón móvil funcional');
 await page.context().setOffline(true);
 await page.getByText('Sin conexión', { exact: true }).first().waitFor();
 assert(true, 'Estado sin conexión visible');
 await page.context().setOffline(false);
 await page.waitForTimeout(300);
 const schemaChecks = await page.evaluate(async () => {
  const form = await import('/src/features/my-support/schemas.ts');
  const data = await import('/src/lib/portal/fixtures.ts');
  const common = await import('/src/lib/portal/schemas.ts');
  const valid = { tipo_documento: 'CC', numero_documento: '0000000000', fecha_expedicion: '2020-01-01', consentimiento: true };
  return { valid: form.supportFormSchema.safeParse(valid).success, futureRejected: !form.supportFormSchema.safeParse({ ...valid, fecha_expedicion: '2099-01-01' }).success, invalidDateRejected: !form.supportFormSchema.safeParse({ ...valid, fecha_expedicion: '2026-02-31' }).success, noConsentRejected: !form.supportFormSchema.safeParse({ ...valid, consentimiento: false }).success, totalConsistent: data.demoHome.distribucion.reduce((sum,item) => sum + item.total_atendidos,0) === data.demoSummary.total_atendidos, missingIndicator: common.summarySchema.parse({}).monto_confirmado === null };
 });
 for (const [name, passed] of Object.entries(schemaChecks)) assert(passed, 'Schema: ' + name);
 for (const state of ['worst', 'empty', 'one', 'many']) {
  await open('/veridia-checks?data=' + state);
  await page.setViewportSize({ width: 320, height: 844 });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Casos extremos sin overflow: ' + state);
  if (state === 'many') { await page.getByRole('button', { name: 'Siguiente', exact: true }).click(); await page.getByText('Página 2 de 100', { exact: true }).waitFor(); assert(true, 'Paginación de mil registros'); }
  await page.screenshot({ path: 'output/playwright/stress-' + state + '-320.png', fullPage: true, style: 'astro-dev-toolbar { display: none !important; }' });
 }
 if (pageErrors.length) throw new Error(pageErrors.join('; '));
 return { passed: checks.length, checks, pageErrors };
}



