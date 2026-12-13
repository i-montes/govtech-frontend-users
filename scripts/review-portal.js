async (page) => {
 const checks = [];
 const errors = [];
 page.on('pageerror', error => errors.push(error.message)); page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
 const capture = { fullPage: true, animations: 'disabled', style: 'astro-dev-toolbar { display: none !important; }' };
 const routes = [['inicio', '/'], ['transparencia', '/transparencia'], ['alertas', '/alertas'], ['detalle', '/alertas/REC-0248'], ['impacto', '/impacto']];
 async function settle() {
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => { await document.fonts.ready; });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 600) { await page.evaluate(value => window.scrollTo(0, value), y); await page.waitForTimeout(90); }
  await page.evaluate(() => window.scrollTo(0,0));
  await page.waitForTimeout(200);
 }
 async function assertLayout(name) {
  const result = await page.evaluate(() => ({
   width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
   brokenImages: Array.from(document.images).filter(image => image.getBoundingClientRect().width > 0 && (!image.complete || image.naturalWidth === 0)).map(image => image.getAttribute('src')),
   headings: document.querySelectorAll('h1').length,
   font: getComputedStyle(document.body).fontFamily
  }));
  if (result.scrollWidth > result.width || result.brokenImages.length || result.headings !== 1 || !result.font.includes('Poppins')) throw new Error(name + ': ' + JSON.stringify(result));
  checks.push({ name, ...result });
 }
 for (const width of [320,390,768,1440]) {
  await page.setViewportSize({ width, height: 900 });
  for (const [name, path] of routes) {
   const response = await page.goto('http://localhost:4321' + path);
   if (response.status() !== 200) throw new Error(path + ': HTTP ' + response.status());
   await settle();
   await assertLayout(name + '-' + width);
   await page.screenshot({ path: 'output/playwright/' + name + '-' + width + '.png', ...capture });
   if (name === 'transparencia') {
    await page.getByRole('tab', { name: 'Ver panorama general', exact: true }).click();
    await settle(); await assertLayout('panorama-' + width);
    await page.screenshot({ path: 'output/playwright/panorama-' + width + '.png', ...capture });
   }
   if (name === 'alertas') {
    await page.getByRole('button', { name: 'Buscar', exact: true }).click();
    await page.getByRole('heading', { name: 'Resultados · 3 alertas' }).waitFor();
    await settle(); await assertLayout('resultados-' + width);
    await page.screenshot({ path: 'output/playwright/resultados-' + width + '.png', ...capture });
   }
  }
 }
 if (errors.length) throw new Error('Errores de navegador: ' + errors.join('; ')); return { checks, pageErrors: errors };
}


