// node lab/shots.mjs SITE OUT JOBS.json: pictures of the people close up, without a graphics card. A job: { name, w, h, people: [...] as in lab.js, gap, views: [{ angle, high, at }] }; the views of a job come in one picture, one above the other.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), type = { html: 'text/html', js: 'text/javascript', json: 'application/json', jpg: 'image/jpeg', png: 'image/png' };
export async function page(site, file = 'lab.html', ready = 'window.lab?.ready') {
  const srv = http.createServer((q, r) => fs.readFile(path.join(site, decodeURIComponent(q.url.split('?')[0])), (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[q.url.split('?')[0].split('.').pop()] || 'application/octet-stream' }); r.end(b); })); await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1600, height: 900 } }); p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|swiftshader|GL Driver/i.test(m.text()) && console.log(m.type(), m.text().slice(0, 1500))); p.on('pageerror', e => { console.log('ERR', e.stack || e.message); setTimeout(() => process.exit(1), 300); });
  await p.goto(`http://localhost:${srv.address().port}/${file}`); await p.waitForFunction(ready, null, { timeout: 50000 }); return { p, close: async () => { await b.close(); srv.close(); } };
}
if (process.argv[1]?.endsWith('shots.mjs')) {
  const [site, out, list] = process.argv.slice(2), jobs = JSON.parse(fs.readFileSync(list)); fs.mkdirSync(out, { recursive: true }); const { p, close } = await page(site);
  for (const j of jobs) { const t = Date.now(), d = await p.evaluate(j => { const L = window.lab, w = j.w || 1600, h = j.h || 420, V = j.views || [{ angle: 0 }, { angle: 90 }, { angle: 180 }], c = document.createElement('canvas'); c.width = w; c.height = h * V.length; const x = c.getContext('2d'); L.size(w, h); L.stage(j.people, j.gap); V.forEach((v, i) => { L.draw(v); x.drawImage(L.three.domElement, 0, i * h); }); return c.toDataURL('image/jpeg', .9); }, j); fs.writeFileSync(`${out}/${j.name}.jpg`, Buffer.from(d.split(',')[1], 'base64')); console.log(j.name, Date.now() - t, 'ms'); }
  await close();
}
