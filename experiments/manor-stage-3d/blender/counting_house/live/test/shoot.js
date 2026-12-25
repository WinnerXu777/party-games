// node shoot.js OUT_PREFIX W H DPR 'name:x,y,yaw,pitch[;js]' ...
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const [out, W, H, D, ...views] = process.argv.slice(2); const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.webp': 'image/webp' };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join('/tmp/live/site', decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0); const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: +D }); p.on('pageerror', e => console.log('PAGE', e.message)); p.on('console', m => { if (['error', 'warning'].includes(m.type())) console.log(m.type(), m.text().slice(0, 1500)); });
  const t0 = Date.now(); await p.goto(`http://localhost:${port}/?still&q=${process.env.QQ || 1}&${process.env.QS || ''}`); await p.waitForFunction('window.T', null, { timeout: 180000 }); console.log('loaded', Date.now() - t0);
  for (const v of views) { const [head, ...js] = v.split(';'), [name, n] = head.split(':'), [x, y, yaw, pitch] = n.split(',').map(Number); const t = Date.now();
    const r = await p.evaluate(([v, js]) => { if (js) (0, eval)(js); T.shot(v); T.shot(v); const c = document.getElementById('c'); const i = T.shot(v); return { i, url: c.toDataURL('image/jpeg', 0.92) }; }, [{ x, y, yaw, pitch }, js.join(';')]); fs.writeFileSync(`${out}_${name}.jpg`, Buffer.from(r.url.split(',')[1], 'base64')); console.log(name, JSON.stringify(r.i), Date.now() - t); }
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
