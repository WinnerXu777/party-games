// The people of the Song city, living. Takes the place of the city's own crowd.js (build.mjs swaps the two) and has the same exports.
// Townspeople come from ../../dressed.js in their Song clothes; the animals and the birds are still those of the city.
import * as THREE from 'three';
import { SONG } from 'song.js';                                                       // the wardrobe, from experiments/people
import { collect, colour } from './kit.js';
import { ANIMALS } from './animals.js';
import { FLOCKS, PARKED } from './city.js';
import { traffic } from './traffic.js';
import { figures, scene, plan, camera, phone, three } from './look.js';
import { open, walk as live, town, everyone, post, skip, pace, met, meshes } from '../../dressed.js';
import { paint } from './light.js';
import { sun, plainer } from './look.js';
import { CUT } from './cut.js';
import { hold, MOVE, DEEP } from './hold.js';
import CITY from './places.json';
export { town, everyone, skip, pace, met };
const { sin, cos, PI, hypot } = Math, TAU = PI * 2, NEAR = phone ? 6 : 13, MID = phone ? 20 : 42, FAR = phone ? 140 : 380, WORKER = ['#8a7c62', '#6f7a80', '#9a8d74', '#5e6b72'], BEAST = { cat: 1, drake: 1, duck: 1, goose: 1.5, crane: 1.15 }, odd = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, of = v => colour(WORKER[Math.floor(v * WORKER.length)]);
export let ready = false; const kinds = new Map(), beasts = [], crew = []; let folk = null, herds = null;
/** the seats as dressed.js wants them: a sleeper lies with the head away from where the city's own figures had their feet; whatever a room needs is already there, but not what performers and sellers bring */
const places = () => ({ ...CITY, places: CITY.places.map(p => ({ ...p, slots: p.slots.map(s => s.act === 'sleep' ? { ...s, x: s.x - 0.4 * cos(s.turn), y: s.y - 0.4 * sin(s.turn), turn: s.turn + PI, top: 0.46 } : ['show', 'sell', 'pray', 'print'].includes(s.act) ? { ...s } : { ...s, bare: true }) })) });
function kind(name, make, count) { const k = { name, count, n: [0, 0, 0], lod: [2, 1, 0].map(f => { const s = collect(f, 3, make, true).solid; if (!s.f.length) return null; const m = figures(s, count); m.matrixAutoUpdate = false; m.name = 'folk ' + name + f; m.layers.enable(MOVE); plan.add(m); m.updateMatrixWorld(true); return m; }) }; kinds.set(name, k); }
const beast = (kind, o) => { const i = beasts.length + 500; return { kind, own: [...of(odd(i)), odd(i + 0.5)], size: (BEAST[kind] || 1) * (0.96 + 0.08 * odd(i + 0.4)), x: 0, y: 0, z: 0, turn: 0, step: odd(i) * 6, amp: 0, ...o }; };
export function gather(staying, drifting, free, ground) {
  for (const s of staying) if (BEAST[s.kind]) beasts.push(beast(s.kind, { x: s.at[0], y: s.at[1], z: s.at[2], turn: s.turn }));
  for (const f of FLOCKS) for (let i = 0; i < f.many; i++) beasts.push(beast(f.who[i % f.who.length], { flock: f, at: i / f.many * (f.fly ? 2.2 : TAU) + 0.5 * odd(i + f.at[0]), wide: 0.75 + 0.5 * odd(i * 3 + f.at[1]), high: f.fly ? 7 * odd(i + 5) : 0 }));
  for (const n of new Set(beasts.map(b => b.kind))) kind(n, ANIMALS[n], beasts.filter(b => b.kind === n).length);
  for (const { b, g } of drifting) if (b.drift) crew.push({ g, dx: -b.l * 0.37, dz: b.o.big ? 0.95 : 0.42, p: post({ group: 'worker', act: 'scull_boat', x: 0, y: 0, z: 0, turn: PI / 2 }) });
  herds = traffic({ plan, camera, paint, post, free, ground, phone, parked: PARKED, cast: (o, form) => { o.castShadow = !phone; o.layers.enable(MOVE); if (form === 2) o.layers.enable(DEEP); o.renderOrder = CUT.order ? 4 : 0; const deep = sun.shadow.getCamera(1); o.onBeforeShadow = (r, q, cam, eye) => { o.full = o.count; if (CUT.shade && form < 2 && eye === deep) o.count = 0; }; o.onAfterShadow = () => { o.count = o.full; }; } });
  open({ lane: (x, y) => herds.lane(x, y), city: places(), spots: { free, ground }, era: 'song', dynasty: 'song', wardrobe: SONG, scene, plan, camera, people: phone ? 300 : 840, seen: phone ? 55 : 150, far: phone ? [4, 14] : [9, 28], chairs: true, seatTop: 0.05, paint }).then(async c => { await herds.load(); folk = c; ready = true; shades(c); dispatchEvent(new Event('people')); }).catch(e => console.error('the people could not come', e));
  return phone ? 300 : 840;
}
/** who casts a shadow where: into the near half of the shadow picture everybody as far as it reaches, into the far half only those who are far away, from lists of their own */
function shades(c) {
  const deep = sun.shadow.getCamera(1), own = meshes(), cast = (m, far) => { m.castShadow = !phone; m.layers.enable(far ? DEEP : MOVE); m.renderOrder = CUT.order ? 3 : 0; m.onBeforeShadow = (r, o, cam, eye) => { m.full = m.geometry.instanceCount; if ((eye === deep) !== far) { if (CUT.shade || far) m.geometry.instanceCount = 0; } else if (!CUT.shade) { if (far) m.geometry.instanceCount = 0; } else if (!far) m.geometry.instanceCount = m.close ?? m.full; }; m.onAfterShadow = () => { m.geometry.instanceCount = m.full; }; };
  // the mirror does without those farther than 28 metres
  plainer.push(() => { const off = [c.farM, c.farF, ...Object.values(c.kinds).map(k => k.near[2]), ...[...herds.kinds?.values() || []].flatMap(k => [k.lod[1].o, k.lod[2].o])].filter(m => m?.visible); off.forEach(m => { m.visible = false; }); return () => off.forEach(m => { m.visible = true; }); });
  for (const m of own) cast(m, false); if (!phone) { for (const m of c.farShade()) cast(m, true); hold(three, sun, scene); }
}
export const herd = () => herds;
export const hide = v => { if (folk) folk.visible = !v; herds.visible = !v; for (const k of kinds.values()) for (const o of k.lod) if (o) o.visible = !v && o.count > 0; };
let time = 0;
function set(k, f, p) {
  let o = k.lod[f] || k.lod[1] || k.lod[0]; if (!k.lod[f]) f = k.lod[1] ? 1 : 0; const i = k.n[f]; if (!o || i >= k.count) return; k.n[f]++; const e = o.instanceMatrix.array, j = i * 16, c = cos(p.turn) * p.size, s = sin(p.turn) * p.size, A = o.geometry.attributes, q = i * 4;
  e[j] = c; e[j + 1] = s; e[j + 4] = -s; e[j + 5] = c; e[j + 2] = e[j + 3] = e[j + 6] = e[j + 7] = e[j + 8] = e[j + 9] = e[j + 11] = 0; e[j + 10] = p.size; e[j + 12] = p.x; e[j + 13] = p.y; e[j + 14] = p.z; e[j + 15] = 1; A.own.array.set(p.own, q); A.trim.array.set(p.own, q); A.gait.array.set([p.step, p.amp * 0.95, 0.02 * p.amp, 0], q);
}
export function walk(dt, me = null) {
  time += dt; if (folk) folk.visible = true; const cx = camera.position.x, cy = -camera.position.z, cz = camera.position.y; for (const k of kinds.values()) k.n = [0, 0, 0];
  for (const p of beasts) {
    if (p.flock) { const f = p.flock, [a, b] = f.round, v = f.fly || 0.2; p.at += v * dt / (hypot(a * sin(p.at), b * cos(p.at)) * p.wide); const c = cos(p.at), s = sin(p.at); p.x = f.at[0] + a * p.wide * c; p.y = f.at[1] + b * p.wide * s; p.z = f.z + p.high + (f.fly ? 1.5 * sin(p.at * 3 + p.high) : -0.012); p.turn = Math.atan2(-a * s, -b * c); if (f.fly) { p.step = (p.step + dt * 5.2) % TAU; p.amp = 0.25 + 0.75 * THREE.MathUtils.smoothstep(sin(p.at * 5 + p.high), -0.6, 0.2); } }
    const l = hypot(p.x - cx, p.y - cy, p.z + 1 - cz); if (l < FAR) set(kinds.get(p.kind), l < NEAR ? 0 : l < MID ? 1 : 2, p);
  }
  for (const k of kinds.values()) k.lod.forEach((o, f) => { if (!o) return; const n = k.n[f]; o.count = n; o.visible = n > 0; if (!n) return; const A = o.geometry.attributes; for (const b of [o.instanceMatrix, A.own, A.trim, A.gait]) b.needsUpdate = true; });
  for (const { g, dx, dz, p } of crew) { p.x = g.position.x + dx; p.y = g.position.y + 0.12; p.z = g.position.z + dz; } if (ready) { herds.step(Math.min(dt, 0.1), town, me); live(dt, me); herds.draw(); }
}
