// Plays through the tour in a simulated phone browser: node experiments/manor-stage-3d/check.js [folder for the pictures]
// First visit, every button, walking, the map, a second visit without downloads, the older pictures, and what happens when the 3D cannot be loaded. Needs playwright. Without a graphics card one picture takes a second or two, so give it five minutes.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '../..'), OUT = process.argv[2], TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.wasm': 'application/wasm' };
const net = { log: [], block: null }, bad = [], ok = (is, what) => { console.log(is ? 'ok  ' : 'FAIL', what); if (!is) bad.push(what); };
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); let f = path.join(ROOT, p); if (f.endsWith('/')) f += 'index.html';
  if (net.block && net.block.test(p)) { r.writeHead(503); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } net.log.push([p, b.length]); r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b); });
});
const bytes = re => net.log.filter(x => re.test(x[0])).reduce((a, x) => a + x[1], 0) / 1e6;
server.listen(0, async () => {
  const at = `http://localhost:${server.address().port}/experiments/manor-stage-3d/`, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errors = [], visit = async (c, q = '') => {
    const p = await c.newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_|status of 503/.test(m.text())) errors.push(m.text()); });
    net.log = []; await p.goto(at + q); await p.waitForFunction(() => window.__tour && __tour.started, null, { timeout: 240000, polling: 300 }); await p.waitForTimeout(2500); return p;
  };
  const shot = async (p, n) => { if (OUT) { fs.mkdirSync(OUT, { recursive: true }); await p.screenshot({ path: path.join(OUT, n + '.png'), timeout: 120000 }); } };
  const until = (p, f, a) => p.waitForFunction(f, a, { timeout: 60000, polling: 200 }).then(() => true, () => false), me = p => p.evaluate(() => [__tour.me.x, __tour.me.y, __tour.view.yaw]);
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 0.6, hasTouch: true, isMobile: true });
    let p = await visit(c); ok(await p.evaluate(() => !!__tour.manor), 'the first visit shows the real 3D'); ok(!net.log.some(x => /panos/.test(x[0])), 'and loads none of the old pictures'); console.log(`     ${bytes(/web\//).toFixed(1)} MB of 3D files`); await shot(p, 'gate');

    ok(await until(p, () => __tour.hall), 'the Ancestral Hall arrives while you walk about');
    const way = await p.evaluate(() => { const T = __tour, S = 0.12, key = (i, j) => i + ',' + j, seen = new Set([key(0, 0)]), q = [[0, 0]]; while (q.length) { const [i, j] = q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = key(i + a, j + b); if (!seen.has(k) && T.standable((i + a) * S, -3 + (j + b) * S)) { seen.add(k); q.push([i + a, j + b]); } } } const at = (x, y) => seen.has(key(Math.round(x / S), Math.round((y + 3) / S))); return { gate: at(30.2, 1.8), yard: at(32, -2), hall: at(39.3, 1.8), altar: at(41, 5.5), lane: at(46, 8.5), door: at(38.3, 0.4) }; });
    ok(way.gate && way.yard && way.hall && way.altar, 'one can walk from the courtyard through the round gate into the hall ' + JSON.stringify(way)); ok(!way.lane && !way.door, 'and not through a shut door');
    const chips = await p.$$eval('#chips .btn', l => l.map(x => x.dataset.id));
    for (const id of chips) {
      await p.evaluate(i => document.querySelector(`#chips .btn[data-id="${i}"]`).click(), id); const there = await until(p, i => { const n = __tour.NODES.find(n => n.id === i); return !__tour.me.glide && Math.hypot(__tour.me.x - n.p[0], __tour.me.y - n.p[1]) < 0.1; }, id);
      ok(there, `button: ${id}`); await p.waitForTimeout(1500); await shot(p, id);
    }
    await p.evaluate(() => { const T = __tour; T.me.x = 0; T.me.y = -6; T.view.yaw = 0; }); const a = await me(p); await p.focus('#c'); await p.keyboard.down('w'); await p.waitForTimeout(5000); await p.keyboard.up('w'); const z = await me(p); ok(z[1] - a[1] > 0.5, `walking forward: ${(z[1] - a[1]).toFixed(1)} m in 5 seconds`);
    await p.evaluate(() => { const T = __tour; T.me.x = 19; T.me.y = 1.8; T.view.yaw = 0; }); await p.keyboard.down('w'); await p.waitForTimeout(6000); await p.keyboard.up('w'); const w = await me(p); ok(w[1] < 2.75, `the railing of the bridge holds: y ${w[1].toFixed(2)}`);
    await p.evaluate(() => { const T = __tour; T.me.x = 29; T.me.y = 1.8; T.view.yaw = Math.PI / 2; }); await p.keyboard.down('w'); ok(await until(p, () => __tour.me.x > 31.5), 'walking through the round gate'); await p.keyboard.up('w'); await shot(p, 'yard');
    const box = await (await p.$('#map')).boundingBox(), old = await me(p); await p.touchscreen.tap(box.x + box.width * 27 / 76, box.y + box.height * 0.61)      /* the middle of the courtyard */; ok(await until(p, o => !__tour.me.glide && Math.hypot(__tour.me.x - o[0], __tour.me.y - o[1]) > 3, old), 'a tap on the map goes there');
    ok(await p.evaluate(() => { const m = __tour.manor; return m.slower() && m.slower() && !m.slower(); }), 'a slow phone can save twice'); await p.waitForTimeout(3000); await shot(p, 'saving'); await p.close();

    p = await visit(c); ok(bytes(/web\/(?!basis)/) < 0.2, `a second visit downloads ${bytes(/web\/(?!basis)/).toFixed(2)} MB of 3D files again`); await p.close();
    p = await visit(c, '?look=pictures'); ok(await p.evaluate(() => !__tour.manor) && net.log.some(x => /panos/.test(x[0])), '?look=pictures shows the old pictures'); await shot(p, 'pictures'); await p.close();
    p = await visit(c); ok(await p.evaluate(() => !__tour.manor), 'and the page remembers it'); await p.close(); await c.close();

    const d = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 0.6 }); net.block = /web\/garden\/v1\/room\.bin/; p = await visit(d); ok(await p.evaluate(() => !__tour.manor), 'without its files the page falls back to the pictures'); await shot(p, 'fallback'); net.block = null; await p.close();
    p = await visit(d); ok(await p.evaluate(() => !!__tour.manor), 'and comes back to the 3D at the next visit'); await p.close(); await d.close();
    const h = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 0.6 }); net.block = /web\/hall\/v1\/room\.bin/; p = await visit(h); await p.waitForTimeout(6000); ok(await p.evaluate(() => !!__tour.manor && !__tour.hall && !__tour.standable(30.2, 1.8) && __tour.manor.room.blocks.some(b => b.userData.plug)), 'without the hall the tour goes on and its wall is shut'); net.block = null;
  } catch (e) { ok(false, String(e.stack || e).slice(0, 600)); }
  ok(!errors.length, errors.length ? 'errors on the page: ' + [...new Set(errors)].slice(0, 5).join(' | ') : 'no errors on the page'); await b.close(); console.log(bad.length ? `${bad.length} failed` : 'all passed'); process.exit(bad.length ? 1 : 0);
});
