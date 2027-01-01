// The whole town of 1910 in one walk.
import * as look from 'LOOK:old-town';
import { M as harbour } from 'LOOK:harbour'; import { M as market } from 'LOOK:market'; import { M as temple } from 'LOOK:temple-quarter'; import { M as lanes } from 'LOOK:back-lanes'; import { M as court } from 'LOOK:courthouse'; import { M as manor } from 'LOOK:manor-approach'; import { M as exam } from 'LOOK:exam-ground'; import { M as gate } from 'LOOK:gate-tower'; import { M as graves } from 'LOOK:graveyard';
import { run } from 'TOWN';
import * as P from './plan.js';
import { draw, lit, strength, wet, through } from './lampmap.js';
import { ready, live, herds } from '../crowd.js';
const $ = id => document.getElementById(id), cloths = { harbour, market, 'temple-quarter': temple, 'back-lanes': lanes, courthouse: court, 'manor-approach': manor, 'exam-ground': exam, 'gate-tower': gate, graveyard: graves }, ask = document.currentScript.src.split('?')[1] || '', get = f => fetch(`${f}?${ask}`).then(r => { if (!r.ok) throw new Error(`${f}: ${r.status}`); return r; });
const data = Promise.all([get('town.json').then(r => r.json()), get('light.bin').then(r => r.arrayBuffer()).then(b => new Int16Array(b))]);

/** two rows: the parts of the town, and the places in the one that is chosen */
function menu(places, go) {
  const rows = $('places'), top = $('areas'), group = p => p[0].split(' · ')[1] || 'The streets between', short = p => p[0].split(' · ')[0].replace(/ \(.*?\)/g, ''), groups = [...new Set(places.map(group))]; let at = null;
  const button = (t, f) => { const b = document.createElement('button'); b.textContent = t; b.onclick = f; return b; }, open = g => { if (g === at) return; at = g; rows.replaceChildren(...places.filter(p => group(p) === g).map(p => button(short(p), () => go(p)))); for (const b of top.children) b.setAttribute('aria-pressed', b.textContent === g); };
  for (const g of groups) top.append(button(g, () => go(places.find(p => group(p) === g)))); return name => { const p = places.find(p => p[0] === name); if (p) open(group(p)); for (const b of rows.children) b.setAttribute('aria-pressed', !!p && b.textContent === short(p)); };
}
/** what only some quarters have, and what shines */
data.then(([d]) => draw(P.lamps, d.jobs.map(j => j.reach))); for (const M of [look.M, ...Object.values(cloths)]) for (const m of Object.values(M)) if (m?.isMeshStandardMaterial && m.transparent !== true) lit(m);
wet(look.inner.canalWater.material);
/** can any of this water be seen from here, or do houses stand before all of it? Worked out again after every metre */
const walls = []; data.then(([d]) => walls.push(...d.jobs.map(j => j.reach))); let stood = '', known = new Map();
look.inner.seen = (x0, y0, x1, y1) => { const c = look.camera.position, x = c.x, y = -c.z; if (c.y > 5 || !walls.length) return true; const at = Math.round(x) + ',' + Math.round(y); if (at !== stood) { stood = at; known = new Map(); } const key = x0 + ',' + y0; if (known.has(key)) return known.get(key);
  const near = walls.filter(b => x > b[0] - 60 && x < b[2] + 60 && y > b[1] - 60 && y < b[3] + 60 && !(x > b[0] && x < b[2] && y > b[1] && y < b[3])), open = (px, py) => Math.hypot(px - x, py - y) < 60 && !near.some(b => through(b, x, y, px - x, py - y) > 0.01); let yes = false;
  for (let px = x0 + 0.4; !yes && px < x1; px += Math.min(3, (x1 - x0) / 4)) for (let py = y0 + 0.4; !yes && py < y1; py += Math.min(3, (y1 - y0) / 4)) yes = open(px, py); known.set(key, yes); return yes; };
function moods(name) { strength({ day: 0, evening: 7, night: 12 }[name]); const v = { day: [0.02, 0.1], evening: [0.9, 1.1], night: [1.4, 1.6] }[name], mat = look.M.mat; mat.emissiveMap ||= mat.map; mat.emissive.set(0xc8a070); mat.emissiveIntensity = { day: 0.42, evening: 0.06, night: 0 }[name]; mat.needsUpdate ||= !mat.userData.shines; mat.userData.shines = true; for (const M of Object.values(cloths)) { for (const [k, i] of [['oiledPaper', 0], ['whiteLamp', 1]]) if (M[k]?.emissiveIntensity !== undefined) M[k].emissiveIntensity = v[i]; } }
/** the sounds of the quarter one is in */
const audio = (() => { let on = false, now = null; const at = (x, y) => P.quarterAt(x, y) || P.quarters.reduce((b, q) => { const d = Math.hypot(q.at[0] - x, q.at[1] - y); return d < b[1] ? [q, d] : b; }, [null, 1e9])[0]; return { toggle() { on = !on; now?.cfg.audio?.toggle(); return on; }, update(x, y, z, mood, t) { const q = at(x, y); if (q !== now) { if (on) { now?.cfg.audio?.toggle(); q.cfg.audio?.toggle(); } now = q; } if (on) now.cfg.audio?.update(...now.back(x, y), z, mood, t); } }; })();

/** the ways of the people, found by a worker of its own while the visitor already walks */
const net = data.then(([d, light]) => new Promise((done, fail) => { const w = new Worker(`worker.bundle.js?${ask}`), p = P.places[0]; w.onmessage = ({ data: { net: n, failed } }) => { w.terminate(); if (failed) { fail(new Error(failed)); return; } const near = Array.from({ length: n.size }, (_, i) => n.near.subarray(i * 8, i * 8 + 8)), cells = new Map(); n.cells.forEach((c, i) => { const l = cells.get(c); if (l) l.push(i); else cells.set(c, [i]); }); const N = { ...n, near, cells, fields: new Map() }; N.at = atOf(N); done(N); }; w.onerror = fail; w.postMessage({ boxes: light }); w.postMessage({ id: 1, net: { jobs: d.jobs, ways: P.ways, seed: [p[1], p[2], P.ground(p[1], p[2]) ?? 0] } }); }));
import { atOf } from '../../../nav.js';
/** what people do where: every quarter for itself, then the streets between */
async function places({ places: find, jobs, net, far, indoors, rest }) {
  const [d] = await data, out = [], inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3], areas = [...P.quarters.map(q => ({ name: q.name, cfg: { title: q.title, places: q.places, cast: q.cast }, has: (x, y) => inside(q.box, x, y) })), { name: 'streets', cfg: { title: P.title, places: P.streetPlaces, cast: { water: [{ box: [69.6, -17, 75.6, 180] }, { box: [-104, 28, -57, 34] }, { box: [92, -152, 118, -130] }] } }, has: (x, y) => !P.quarterAt(x, y) }];
  for (const a of areas) { const mine = far.slice(); for (let n = 0; n < net.size; n++) if (mine[n] !== 65535 && !a.has(net.X[n], net.Y[n])) mine[n] = 65535; out.push(find({ cfg: a.cfg, jobs: jobs.filter(j => j.part.startsWith(a.name + '/')), outside: d.outside.filter(s => a.has(s.p[0], s.p[1])), net, far: mine, indoors })); await rest(); }
  // people come and go only at the gates of the town
  const all = out.flatMap((c, i) => c.places.map(p => (p.kind === 'edge' && i < out.length - 1 ? { ...p, kind: 'square', name: p.name.replace('the street to', 'the lane to') } : p))); return { name: P.title, start: out.at(-1).start, places: all };
}
run({ look, cloths, plan: P, worker: `worker.bundle.js?${ask}`, data, title: P.title, free: P.free, ground: P.ground, ways: P.ways, things: [], places: P.places, lamps: P.lamps, cast: P.cast, audio, menu, moods, sun: 5.4, whole: { net, places, paint: lit, people: look.phone ? 300 : 900 } });

let mood = 'day'; const wait = setInterval(() => { const T = window.trial; if (!T) return; clearInterval(wait);
  window.city = { ready: () => ready, herds: () => herds?.H, camera: T.camera, time: m => T.mood(mood = m), info: () => ({ moodName: mood, ...T.info() }), free: (x, y, z) => T.stand(x, y, z) !== null, three: T.three, go: k => { T.go(k); T.eye(); }, live, step: () => {}, draw: () => { T.eye(); T.shade(); T.draw(); }, settle: T.settle, pose: (x, y, z, yaw, pitch) => { T.at(x, y, yaw, pitch, z - 1.6); T.eye(); } };
  import('../../../panel.js');
}, 100);
