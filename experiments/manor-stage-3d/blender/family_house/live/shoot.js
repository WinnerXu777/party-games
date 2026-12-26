// Pictures by lantern light, taken with the phone's own renderer. Needs Playwright with Chromium.
//
//     node live/shoot.js PHONE/whole OUTDIR live/pictures.json [names,with,commas] [width height sharpness [TEX]]
//
// PHONE/whole comes from phone.py --zones whole. A picture is { name, at: [x, y, z of the eye], to: [x, y, z], fov, set: { thing: state }, do: [[part, function, value]], lit: [thing] }, in house axes. `set` uses the states of objects.md ("house.lady.frontDoor": "open"), `do` a single part, `lit` lights a lamp or a candle. `with`: a script of a room, from this folder's parent ("living_room/live/eyes.js"), whose default function gets (room, objects.json, place of the eye, all fields of this picture) before the picture is taken.
// TEX: the folder made by sheets.py, for a room with pictures of its own.
// Every picture starts from the state in which the night begins. Without a graphics card a picture takes about 2 seconds at sharpness 1 and 5 at 2.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [web, out, spec, names = '', W = 1280, H = 720, Q = 1, tex = ''] = process.argv.slice(2), ROOT = path.join(__dirname, '..', '..', '..'), only = names && names !== 'all' ? names.split(',') : null;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.webp': 'image/webp' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]), f = u.startsWith('/room/') ? path.join(web, u.slice(6)) : u.startsWith('/tex/') ? path.join(tex, u.slice(5)) : path.join(ROOT, u);
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); });
}).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: +Q });
  p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && console.log('page:', m.text())); p.on('pageerror', e => console.log('error:', e.message));
  await p.goto(`http://localhost:${server.address().port}/live/trial.html?base=/room/&tex=${tex ? '/tex/' : '/web/tex/v1/'}&basis=/web/basis/&walk=/room/walk.json&things=/room/objects.json&still&q=${Q}`); await p.waitForFunction(() => window.T, null, { timeout: 120000 }); await p.addStyleTag({ content: '#say,#info{display:none!important}' }); fs.mkdirSync(out, { recursive: true });
  await p.evaluate(async () => { window.J = await (await fetch('/room/objects.json')).json(); window.lamps = new Map(window.J.objects.filter(o => o.light).map(o => [o.id, o])); });
  for (const s of JSON.parse(fs.readFileSync(spec)).filter(s => !only || only.includes(s.name))) {
    const missing = await p.evaluate(async s => {
      const T = window.T, R = T.room, bad = []; for (const [thing, kinds] of window.start || (window.start = [...R.states].map(([k, v]) => [k, { ...v }]))) for (const v of Object.values(kinds)) if (!['home'].includes(v)) R.set(thing, v, 0);
      for (const [thing, state] of Object.entries(s.set || {})) if (!R.set(thing, state, 0)) bad.push(thing); for (const [id, f, v] of s.do || []) { const q = R.part(id); q ? q[f](...[].concat(v), 0) : bad.push(id); }
      const glow = (o, on) => o.parts.forEach(q => R.part(q.node) && R.part(q.node).glow(on ? o.light.glow : 0, 0)), lit = (s.lit || []).map(id => window.lamps.get(id) || (bad.push(id), null)).filter(Boolean); window.lamps.forEach(o => glow(o, lit.includes(o))); R.others(lit.map(({ light: { at: [x, y, z], strength: w } }) => ({ x, y: z, z: -y, w })));
      if (s.with) (await import('/blender/' + s.with)).default(R, window.J, s.at, s); R.step(5000); Object.defineProperty(T.view, 'z', { configurable: true, get: () => s.at[2] - 1.65, set() {} }); T.camera.fov = s.fov || 62; T.camera.updateProjectionMatrix(); const [x, y, z] = [0, 1, 2].map(i => s.to[i] - s.at[i]), yaw = Math.atan2(x, y), pitch = Math.atan2(z, Math.hypot(x, y)); Object.assign(T.view, { x: s.at[0], y: s.at[1], yaw, pitch }); T.shot({ x: s.at[0], y: s.at[1], yaw, pitch }); return bad;
    }, s);
    await p.screenshot({ path: path.join(out, `${s.name}.png`) }); console.log(s.name, missing.length ? `not found: ${missing}` : '');
  }
  await b.close(); server.close();
});
