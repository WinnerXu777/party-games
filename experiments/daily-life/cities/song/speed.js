// The speed test: speed-test.html is the city with window.SPEED_TEST set. It walks up the shop avenue by day and at night, with calm and full streets, each time with and without the savings of cut.js,
// and shows the pictures per second as a table that can be copied. Nothing is sent anywhere.
import { three, scene, camera, world, draw, tick, resize, work } from './look.js';
import { choose, float, groundAt } from './stage.js';
import { walk, skip, herd } from './crowd.js';
import { FEEL } from '../../feel.js';
import { cut, CUT } from './cut.js';
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }, frame = () => new Promise(requestAnimationFrame), rest = ms => new Promise(r => setTimeout(r, ms)), one = v => v.toFixed(v < 10 ? 1 : 0);
const FROM = [-1.6, 16.5], PACE = 3.7, EYE = 1.62, px = new Uint8Array(4), gl = three.getContext();
/** the walks in the new quarters: from where, which way one walks and which way one looks (degrees, 0 north, 90 east) */
const WALKS = { 'the golden pool': [-88, 84, 262, 228], 'Sweet Water Lane': [-74, 23, 270, 272], 'the night market': [-74, -11.5, 270, 268] }; let route = null;
/** the visitor after t seconds of walking up the avenue, or along one of those walks */
function stand(t) {
  if (route) { const [a, b, way, look] = route, g = way * Math.PI / 180, x = a + Math.sin(g) * PACE * t, y = b + Math.cos(g) * PACE * t, z = Math.max(0, groundAt(x, y, 0.6)); camera.position.copy(world(x, y, z + EYE)); camera.rotation.set(0.03, -look * Math.PI / 180 + 0.12 * Math.sin(t * 0.7), 0, 'YXZ'); return { x, y, z }; }
  const y = FROM[1] + PACE * t; camera.position.copy(world(FROM[0], y, EYE + 0.02)); camera.rotation.set(0.03, -0.09 + 0.12 * Math.sin(t * 0.7), 0, 'YXZ'); return { x: FROM[0], y, z: 0.02 }; }
function picture(t, dt) { const me = stand(t); tick(dt); float(); choose(); walk(dt, me); draw(true); }
/** real pictures on the screen for some seconds: how many a second, and how many in the slowest twentieth */
async function onScreen(seconds) {
  const gaps = []; let js = 0, last = await frame(), t = 0; const t0 = last; for (;;) { const a = performance.now(); picture(t, Math.min(0.06, gaps.length ? gaps.at(-1) / 1000 : 0.016)); js += performance.now() - a; const now = await frame(); gaps.push(now - last); last = now; t = (now - t0) / 1000; if (t > seconds) break; }
  const sum = gaps.reduce((a, b) => a + b, 0), slow = [...gaps].sort((a, b) => b - a).slice(0, Math.max(1, Math.round(gaps.length / 20))); return { fps: 1000 * gaps.length / sum, low: 1000 * slow.length / slow.reduce((a, b) => a + b, 0), js: js / gaps.length };
}
/** pictures as fast as the computer can, without waiting for the screen: milliseconds for one */
async function flatOut(ms) { let n = 0; await frame(); picture(0, 0.016); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const a = performance.now(); while (n < 1 || performance.now() - a < ms) { picture(0.5 + n * 0.02 % 4, 0.016); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); n++; if (n >= 400) break; } return (performance.now() - a) / n; }
async function screenRate() { const g = []; let last = await frame(); for (let i = 0; i < 40; i++) { const n = await frame(); g.push(n - last); last = n; } g.sort((a, b) => a - b); return 1000 / g[20]; }
export async function speed(page, own) {
  const quick = new URLSearchParams(location.search).get('quick'), SECONDS = quick ? 0.1 : 6, FLAT = quick ? 1 : 1200;
  document.head.append(Object.assign(el('style'), { textContent: `#top,#places,#say,#life,#count,#credits{display:none!important}#test{position:fixed;inset:0;overflow:auto;display:grid;place-items:center;padding:24px;background:rgba(18,22,20,.86);-webkit-user-select:text;user-select:text}#test.small{inset:auto auto 16px 16px;padding:12px 16px;border-radius:4px;display:block}#test>div{max-width:46em;display:grid;gap:14px}#test h1{margin:0;font-size:1.6rem;font-weight:600}#test p{margin:0}#test table{border-collapse:collapse;font-variant-numeric:tabular-nums}#test th,#test td{padding:6px 14px 6px 0;text-align:left;border-bottom:1px solid rgba(243,234,214,.18);font-weight:400}#test th{color:#c9bfa8}#test td.ok{color:#a9d69a}#test td.no{color:#f0a78f}#test textarea{width:100%;height:9em;font:12px/1.4 ui-monospace,Consolas,monospace;background:rgba(0,0,0,.3);color:inherit;border:0;border-radius:4px;padding:10px}#test button{justify-self:start;background:#a63a26;color:#fff4df}` }));
  const box = el('div'), inner = el('div'); box.id = 'test'; box.append(inner); document.body.append(box); own.held = true;
  const info = gl.getExtension('WEBGL_debug_renderer_info'), card = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER), soft = /swiftshader|llvmpipe|software|basic render/i.test(card);
  const go = el('button', 'Start the test'); inner.append(el('h1', 'Speed test of the Song city'), el('p', 'It walks up the shop avenue by day and at night, first with a calm street and then with a full one, and then along three of the new streets. That takes about three minutes.'), el('p', 'Make this window as large as you normally would, close other games and videos, and leave the mouse and keyboard alone until the table comes. On a laptop, plug in the charger.'));
  if (soft) inner.append(el('p', `This browser is drawing without the graphics card (${card}), so the numbers will say little. Please switch on "Use graphics acceleration when available" in the browser's settings, start the browser again and open this page once more.`)); inner.append(go); if (!quick) await new Promise(r => { go.onclick = r; });
  const say = el('p'); inner.replaceChildren(say); box.className = 'small'; resize(innerWidth, innerHeight, 1); let hidden = false, sized = false; const gone = () => { hidden ||= document.hidden; }, grown = () => { sized = true; resize(innerWidth, innerHeight, 1); }; document.addEventListener('visibilitychange', gone); addEventListener('resize', grown);
  say.textContent = 'Getting ready'; await rest(300); const hertz = await screenRate(), rows = [], c = three.domElement;
  for (const [mood, hour] of [['day', 10], ['night', 21]]) {
    if (quick && quick !== mood && (quick !== 'walks' || mood !== 'day')) continue;      // for a check without a graphics card: ?quick=day, night, walks or parts
    skip(hour); await page.time(mood); for (const v of [false, true]) { cut(v); for (const t of quick ? [0] : [0, 3, 6]) { stand(t); choose(true); picture(t, 0.016); } await frame(); }      // everything has been drawn once before the clock runs
    if (quick !== 'walks') for (const [street, people] of [['calm', 0.2], ['full', 1]]) for (const after of [false, true]) {
      FEEL.people = people; cut(after); say.textContent = `${rows.length + 1} of 14: ${mood}, ${street} street, ${after ? 'after' : 'before'}`; stand(0); choose(true); for (let i = 0; i < (quick ? 1 : 20); i++) { picture(0, 0.016); await frame(); }
      const r = await onScreen(SECONDS), { triangles, calls } = work(), ms = await flatOut(FLAT); rows.push({ mood, street, after, ...r, ms, triangles, calls, seen: scene.children.filter(o => o.people).reduce((n, o) => n + o.headM.n + o.headF.n + o.farM.n + o.farF.n, 0) });
    }
    for (const street in quick && quick !== 'walks' ? {} : WALKS) {
      route = WALKS[street]; FEEL.people = 1; cut(true); say.textContent = `${mood}, ${street}`; for (const t of [0, 3, 6]) { stand(t); choose(true); picture(t, 0.016); } stand(0); choose(true); for (let i = 0; i < (quick ? 1 : 20); i++) { picture(0, 0.016); await frame(); }
      const r = await onScreen(SECONDS), { triangles, calls } = work(), ms = await flatOut(FLAT); rows.push({ mood, street, after: true, ...r, ms, triangles, calls, seen: scene.children.filter(o => o.people).reduce((n, o) => n + o.headM.n + o.headF.n + o.farM.n + o.farF.n, 0) });
    } route = null;
  }
  const parts = {};
  // what the time goes to: the full street by day, with one thing left out at a time
  const costs = async () => {
    skip(10); await page.time('day'); FEEL.people = 1; cut(true); stand(0); choose(true); const crowd = scene.children.filter(o => o.people); parts.all = await flatOut(FLAT); const sun = scene.children.find(o => o.isSunLight);
  sun.castShadow = false; for (let i = 0; i < 3; i++) picture(0, 0.016); parts['without shadows'] = await flatOut(FLAT); sun.castShadow = true;
  const wild = herd(); wild.visible = false; wild.on = false; parts['without animals and carts'] = await flatOut(FLAT); wild.on = true;
  for (const o of crowd) for (const m of o.children) { m.layers.mask <<= 10; } parts['without people'] = await flatOut(FLAT); for (const o of crowd) for (const m of o.children) m.layers.mask >>= 10;
  resize(innerWidth, innerHeight, 0.7); parts['with half the points'] = await flatOut(FLAT); resize(innerWidth, innerHeight, 1); for (const k of ['shade', 'mirror', 'plain', 'order', 'corners', 'wide', 'hold', 'spread']) { CUT[k] = false; choose(true); parts['saving off: ' + k] = await flatOut(FLAT / 2); CUT[k] = true; } choose(true);
  };
  say.textContent = 'Last part: what takes the time'; if (!quick || quick === 'parts') await costs();
  document.removeEventListener('visibilitychange', gone); removeEventListener('resize', grown);
  const lines = [`Song city speed test`, `graphics: ${card}`, `browser: ${navigator.userAgent}`, `window ${innerWidth}x${innerHeight}, points ${c.width}x${c.height}, screen ${one(hertz)} Hz, ${navigator.hardwareConcurrency || '?'} threads`, ...(soft ? ['NOTE: drawn without the graphics card'] : []), ...(hidden ? ['NOTE: the window was hidden for a while'] : []), ...(sized ? ['NOTE: the window changed its size'] : []), 'time, street, version: pictures a second | slowest twentieth | ms for one, flat out | ms of the processor | million triangles | calls | people drawn', ...rows.map(r => `${r.mood}, ${r.street}, ${r.after ? 'after' : 'before'}: ${r.fps.toFixed(1)} | ${r.low.toFixed(1)} | ${r.ms.toFixed(1)} | ${r.js.toFixed(1)} | ${(r.triangles / 1e6).toFixed(2)} | ${r.calls} | ${r.seen}`), 'day, full, after, ms for one: ' + Object.entries(parts).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', ')];
  const table = el('table'), head = el('tr'), note = el('p'); for (const t of ['Street', 'Before', 'After', 'Slowest moments, after']) head.append(el('th', t)); table.append(head); let low = false;
  for (const mood of ['day', 'night']) for (const street of ['calm', 'full', ...Object.keys(WALKS)]) { const [a, b] = [false, true].map(v => rows.find(r => r.mood === mood && r.street === street && r.after === v)); if (!b) continue; const tr = el('tr'), ok = v => v > 58.5 ? 'ok' : 'no'; low ||= b.fps <= 58.5; tr.append(el('td', `${mood === 'day' ? 'Day' : 'Night'}, ${street}`), a ? el('td', one(a.fps), ok(a.fps)) : el('td', ''), el('td', one(b.fps), ok(b.fps)), el('td', one(b.low))); table.append(tr); }
  note.textContent = low ? 'At least one street stays below 60 pictures a second.' : 'Every street reaches 60 pictures a second.'; const out = el('textarea'), copy = el('button', 'Copy the numbers'); out.readOnly = true; out.value = lines.join('\n'); copy.onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(out.value); ok = true; } catch { out.select(); ok = document.execCommand('copy'); } copy.textContent = ok ? 'Copied' : 'Select the text and copy it'; };
  box.className = ''; inner.replaceChildren(el('h1', 'Pictures per second'), table, note, el('p', `The screen itself shows ${one(hertz)} pictures a second at most. Please copy the numbers and send them to Claude.`), copy, out); window.speedResult = { rows, parts, lines, hertz };
}
