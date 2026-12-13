async (page) => {
 const results = [];
 const routes = ['/', '/transparencia', '/alertas', '/alertas/REC-0248', '/impacto'];
 for (const width of [390,1440]) {
  await page.setViewportSize({ width, height: 900 });
  for (const route of routes) {
   await page.goto('http://localhost:4321' + route);
   await page.waitForLoadState('networkidle');
   const height = await page.evaluate(() => document.documentElement.scrollHeight);
   for (let y = 0; y < height; y += 700) { await page.evaluate(value => scrollTo(0,value), y); await page.waitForTimeout(80); }
   await page.evaluate(() => scrollTo(0,0));
   await page.addScriptTag({ path: 'output/playwright/package/axe.min.js' });
   const audit = await page.evaluate(async () => {
    const result = await window.axe.run({ exclude: [['astro-dev-toolbar']] }, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21aa','wcag22aa'] } });
    return { violations: result.violations.map(item => ({ id: item.id, impact: item.impact, description: item.description, nodes: item.nodes.map(node => ({ target: node.target, summary: node.failureSummary })) })), incomplete: result.incomplete.map(item => item.id), passedRules: result.passes.length };
   });
   results.push({ route, width, ...audit });
  }
 }
 return results;
}
