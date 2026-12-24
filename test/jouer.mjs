// Gros bouton « Jouer » de la frise d'histoire (24/12/2026).
// Usage : node test/jouer.mjs   (depuis la racine du dépôt ; aucun serveur à lancer ; SHOTS=<dossier> pour les captures)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
import assert from 'assert';
const { chromium } = createRequire(import.meta.url)('playwright');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  let f = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(path.join(process.cwd(), path.normalize(f)), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});
await new Promise(k => srv.listen(0, k));
const U = 'http://localhost:' + srv.address().port, b = await chromium.launch(), errs = [];
async function page(url, avant, w = 390) {
  const c = await b.newContext({ viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), p = await c.newPage();
  p.on('pageerror', e => errs.push(String(e))); await p.route(u => u.hostname !== 'localhost', r => r.abort());
  if (avant) await p.addInitScript(o => { for (const k in o) localStorage.setItem(k, JSON.stringify(o[k])); }, avant);
  await p.goto(U + url); return p;
}
const petit = p => p.textContent('#vite small');
const shot = async (p, n) => { if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/' + n + '.png' }); };
const etat = p => p.evaluate(() => { const s = window.__frise.etat(); return { mode: s.mode, i: s.i, ch: s.ch, n: s.q && s.q.length, c: s.q && [...new Set(s.q.map(q => q.k && q.k.split('|')[0]))].sort() }; });
const best = o => ({ 'wg-frise-p1': { erreurs: {}, best: o, notes: [] } }), PASS = { 'wg-code': 'FR-AAHS8-2UTEY' };

await Promise.all([
  (async () => { // premier passage : le Moyen Âge en un toucher, puis le bouton disparaît
    const p = await page('/'); await shot(p, 'frise-depart');
    assert.strictEqual(await petit(p), 'Le Moyen Âge · Frise'); assert.strictEqual((await etat(p)).c, null, 'rien ne démarre avant le toucher');
    await p.click('#vite'); const e = await etat(p); assert.deepStrictEqual([e.mode, e.i, e.ch], ['frise', 0, 'moyen-age']);
    assert.ok(!(await p.$('#vite'))); assert.ok(await p.isVisible('#compte')); await shot(p, 'frise-jeu');
  })(),
  (async () => { // la suite : Dates, puis Ordre, puis étoiles manquantes ; jamais une période verrouillée ni Noël
    let p = await page('/', best({ 'moyen-age:frise': 30 })); assert.strictEqual(await petit(p), 'Le Moyen Âge · Dates');
    await p.click('#vite'); let e = await etat(p); assert.deepStrictEqual([e.mode, e.c], ['dates', ['moyen-age']]);
    p = await page('/', best({ 'moyen-age:frise': 30, 'moyen-age:dates': 30 })); assert.strictEqual(await petit(p), 'Le Moyen Âge · Ordre');
    await p.click('#vite'); assert.strictEqual((await etat(p)).mode, 'ordre');
    assert.strictEqual(await petit(await page('/', best({ 'moyen-age:frise': 30, 'moyen-age:dates': 12, 'moyen-age:ordre': 9 }))), 'Le Moyen Âge · Dates');
    assert.ok(/^Le Moyen Âge · /.test(await petit(await page('/', best({ 'moyen-age:frise': 30, 'moyen-age:dates': 30, 'moyen-age:ordre': 9 })))));
    assert.strictEqual(await petit(await page('/', PASS)), 'Avant la France · Frise');
    assert.strictEqual(await petit(await page('/', { 'wg-frise-periodes': ['guerres', '1789'] })), 'Le Moyen Âge · Frise', 'périodes verrouillées ignorées');
  })(),
  (async () => { // plusieurs périodes cochées : il joue leurs dates
    const p = await page('/', { ...PASS, 'wg-frise-periodes': ['guerres', '1789'] }); assert.strictEqual(await petit(p), 'Mes 2 périodes cochées');
    await p.click('#vite'); const e = await etat(p); assert.strictEqual(e.mode, 'dates'); assert.deepStrictEqual(e.c, ['1789', 'guerres']);
  })(),
  (async () => { // depuis l'écran de départ : période, période verrouillée, mode
    let p = await page('/'); await p.click('#periodes [data-c="moyen-age"]'); assert.strictEqual((await etat(p)).ch, 'moyen-age'); assert.ok(!(await p.$('#vite')));
    p = await page('/'); await p.click('#periodes [data-c="guerres"]'); assert.ok(await p.isVisible('.modal .offre.pass')); assert.strictEqual((await etat(p)).c, null);
    p = await page('/'); await p.click('#modes [data-m="ordre"]'); assert.strictEqual((await etat(p)).mode, 'ordre');
  })(),
  (async () => { // lien direct : la partie démarre comme avant ; 320 px : rien ne déborde
    const p = await page('/#moyen-age'); assert.strictEqual((await etat(p)).i, 0); assert.ok(!(await p.$('#vite')));
    const q = await page('/', null, 320); assert.ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '320 px'); await shot(q, 'frise-320');
  })()
]);
await b.close(); srv.close();
assert.deepStrictEqual(errs, []); console.log('jouer OK');
