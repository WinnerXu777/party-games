// Who is in the city: people who keep their place, and people who walk the streets. Colours, steps and what is drawn from here.
import * as THREE from 'three';
import { collect, colour } from './kit.js';
import { FIGURES, TALL } from './people.js';
import { ANIMALS } from './animals.js';
import { WAYS, FLOCKS } from './city.js';
import { figures, plan, camera, phone } from './look.js';
const all = [], kinds = new Map(), NEAR = phone ? 6 : 13, MID = phone ? 20 : 42, FAR = phone ? 70 : 190;
const CLOTH = { scholar: ['#d9d3c2', '#b9c0b4', '#8d9aa0', '#cfc3a2', '#a9a08c'], townsman: ['#5b6f7d', '#7b5a4a', '#8b7d5c', '#4f6357', '#7d4b43', '#6a6673', '#a08a62'], worker: ['#8a7c62', '#6f7a80', '#9a8d74', '#5e6b72', '#7a6650'], lady: ['#c98a83', '#7fa08f', '#d8b77d', '#a7799a', '#86a3bb', '#c5ccb0', '#b9584f'], wife: ['#8f9c86', '#a8806c', '#7d8c9c', '#b39c6c', '#8c6f80'], monk: ['#a4713c', '#8d7a5a', '#9a6238'], child: ['#b8473a', '#c79a3f', '#5f8d7b', '#a86a86'] };
const EDGE = { scholar: ['#2f2c2a', '#3d4a52', '#4b4034'], townsman: ['#2d2a28', '#d1c6ab', '#3a3230'], worker: ['#4d4437', '#39464d', '#b3a583'], lady: ['#e3d9c1', '#c9d2c0', '#ddb8a6', '#93a9a2', '#b86a5c'], wife: ['#cfc4a8', '#8d7f69', '#a9b2a4'], monk: ['#6b4a2a', '#59472f'], child: ['#e0d4b6', '#33454d'] };
const LIKE = { porter: 'worker', boatman: 'worker', keeper: 'townsman', dancer: 'lady', sitter: 'townsman', sitScholar: 'scholar', sitWorker: 'worker', sitLady: 'lady' };
const BEAST = { ox: 1, cat: 1, drake: 1, duck: 1, goose: 1.5, crane: 1.15 };
const odd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, of = (l, v) => colour(l[Math.floor(v * l.length)]);
function born(kind, more) { const i = all.length, c = BEAST[kind] ? 'worker' : LIKE[kind] || kind, p = { kind, own: [...of(CLOTH[c], odd(i)), odd(i + 0.5)], trim: [...of(EDGE[c], odd(i + 0.25)), odd(i + 0.75)], size: (BEAST[kind] || TALL[kind] || 1) * (0.96 + 0.08 * odd(i + 0.4)), x: 0, y: 0, z: 0, turn: 0, step: odd(i) * 6, amp: 0, ...more }; all.push(p); if (!kinds.has(kind)) kinds.set(kind, { list: [] }); kinds.get(kind).list.push(p); return p; }

/** a closed way up one side and down the other, bent round everything that stands there */
function road(path, off, free, ground) {
  const line = []; for (let i = 0; i < path.length - 1; i++) { const [a, b] = path[i], [c, d] = path[i + 1], l = Math.hypot(c - a, d - b), n = Math.max(1, Math.round(l / 0.5)); for (let k = 0; k < n; k++) line.push([a + (c - a) * k / n, b + (d - b) * k / n, (c - a) / l, (d - b) / l]); } line.push([...path[path.length - 1], ...line[line.length - 1].slice(2)]);
  const go = [...line.map(([x, y, u, v]) => [x, y, v, -u]), ...line.slice().reverse().map(([x, y, u, v]) => [x, y, -v, u])]; let z = 0.3; const pts = [];
  for (const [x, y, nx, ny] of go) { let best = null; for (let k = 0; k < 22 && !best; k++) for (const s of [1, -1]) { const o = off + s * k * 0.2, a = x + nx * o, b = y + ny * o, h = ground(a, b, z); if (free(a, b, h, 0.42) && Math.abs(h - z) < 0.55) { best = [a, b, h]; break; } } if (!best) { if (pts.length) pts.push([...pts[pts.length - 1]]); continue; } z = best[2]; pts.push(best); }
  for (let r = 0; r < 14; r++) { const was = pts.map(p => [...p]); pts.forEach((p, i) => { const a = was[(i + pts.length - 1) % pts.length], b = was[(i + 1) % pts.length], x = (a[0] + b[0] + 2 * p[0]) / 4, y = (a[1] + b[1] + 2 * p[1]) / 4; if (free(x, y, p[2], 0.3)) { p[0] = x; p[1] = y; } }); }
  const far = [0]; for (let i = 0; i < pts.length; i++) far.push(far[i] + Math.hypot(pts[(i + 1) % pts.length][0] - pts[i][0], pts[(i + 1) % pts.length][1] - pts[i][1])); return { pts, far, long: far[pts.length] };
}
export function gather(staying, boats, free, ground) {
  for (const s of staying) born(s.kind, { x: s.at[0], y: s.at[1], z: s.at[2], turn: s.turn });
  boats.forEach(({ b, g }) => { if (b.drift) born('boatman', { boat: g, dx: -b.l * 0.37, dz: b.o.big ? 0.95 : 0.42 }); });
  for (const w of WAYS) { const lanes = Math.max(1, Math.min(4, Math.round(w.wide / 0.8))), roads = Array.from({ length: lanes }, (_, i) => road(w.path, w.wide * (i + 1) / lanes, free, ground)); for (let i = 0; i < (phone ? Math.ceil(w.many * 0.6) : w.many); i++) { const r = roads[i % lanes], kind = w.who[i % w.who.length]; born(kind, { road: r, go: (r.long * ((i + 0.6 * odd(i + 3)) / w.many) + 6) % r.long, pace: (kind === 'child' ? 1.25 : kind === 'porter' ? 1.35 : 0.85 + 0.35 * odd(i + 9)), at: 0 }); } }
  for (const f of FLOCKS) for (let i = 0; i < f.many; i++) born(f.who[i % f.who.length], { flock: f, at: i / f.many * (f.fly ? 2.2 : 6.28) + 0.5 * odd(i + f.at[0]), wide: 0.75 + 0.5 * odd(i * 3 + f.at[1]), high: f.fly ? 7 * odd(i + 5) : 0 });
  for (const [kind, k] of kinds) k.lod = [2, 1, 0].map(f => { const o = figures(collect(f, 3, FIGURES[kind] || ANIMALS[kind], true).solid, k.list.length); o.matrixAutoUpdate = false; o.name = 'folk ' + kind + f; plan.add(o); o.updateMatrixWorld(true); return o; });
  walk(0); return all.filter(p => !BEAST[p.kind]).length;
}
export const hide = v => { for (const k of kinds.values()) for (const o of k.lod) o.visible = !v && o.count > 0; };
/** is somebody in the way? */
export const met = (x, y, z, r = 0.42) => { for (const p of close) if (Math.abs(p.z - z) < 1 && (p.x - x) ** 2 + (p.y - y) ** 2 < r * r) return p; return null; };
let close = []; const ball = new THREE.Sphere(new THREE.Vector3(), 1.4), view = new THREE.Frustum(), pv = new THREE.Matrix4();
export function walk(dt, me = null) {
  for (const p of all) {
    if (p.road) { const { pts, far, long } = p.road; let want = 1; if (me && dt) { const dx = me.x - p.x, dy = me.y - p.y, l = Math.hypot(dx, dy); if (l < 1.5 && Math.abs(me.z - p.z) < 1.2 && dx * Math.sin(p.turn) - dy * Math.cos(p.turn) > 0.2 * l) want = 0; }
      p.amp += (want - p.amp) * Math.min(1, dt * 5 || 1); const s = p.pace * p.amp * dt; p.go = (p.go + s) % long; while (far[p.at + 1] <= p.go) p.at++; while (far[p.at] > p.go) p.at = p.at ? p.at - 1 : 0; const a = pts[p.at], b = pts[(p.at + 1) % pts.length], f = (p.go - far[p.at]) / (far[p.at + 1] - far[p.at] || 1); p.x = a[0] + (b[0] - a[0]) * f; p.y = a[1] + (b[1] - a[1]) * f; p.z = a[2] + (b[2] - a[2]) * f; p.step = (p.step + s / (1.36 * p.size) * 2 * Math.PI) % (2 * Math.PI);
      const c = pts[(p.at + 2) % pts.length], to = Math.atan2(c[0] - a[0], -(c[1] - a[1])); let d = to - p.turn; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; p.turn += dt ? d * Math.min(1, dt * 4) : d; }
    else if (p.flock) { const f = p.flock, [a, b] = f.round, v = f.fly || 0.22 * p.pace || 0.2; p.at += v * dt / (Math.hypot(a * Math.sin(p.at), b * Math.cos(p.at)) * p.wide); const c = Math.cos(p.at), s = Math.sin(p.at); p.x = f.at[0] + a * p.wide * c; p.y = f.at[1] + b * p.wide * s; p.z = f.z + p.high + (f.fly ? 1.5 * Math.sin(p.at * 3 + p.high) : -0.012); p.turn = Math.atan2(-a * s, -b * c); if (f.fly) { p.step = (p.step + dt * 5.2) % (2 * Math.PI); p.amp = 0.25 + 0.75 * THREE.MathUtils.smoothstep(Math.sin(p.at * 5 + p.high), -0.6, 0.2); } }
    else if (p.boat) { const g = p.boat; p.x = g.position.x + p.dx; p.y = g.position.y + 0.12; p.z = g.position.z + p.dz; p.turn = Math.PI / 2; }
  }
  // what the eye can use
  const cx = camera.position.x, cy = -camera.position.z, cz = camera.position.y; view.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); close = [];
  for (const k of kinds.values()) { const n = [0, 0, 0]; for (const p of k.list) { const l = Math.hypot(p.x - cx, p.y - cy, p.z + 1 - cz); if (l < 5 && !p.flock) close.push(p); if (l > (p.flock ? FAR * 2 : FAR)) continue; ball.center.set(p.x, p.z + 0.9, -p.y); ball.radius = l < 25 ? 5 : 1.4; if (!view.intersectsSphere(ball)) continue; const f = l < NEAR ? 0 : l < MID ? 1 : 2, o = k.lod[f], i = n[f]++, e = o.instanceMatrix.array, j = i * 16, c = Math.cos(p.turn) * p.size, s = Math.sin(p.turn) * p.size, A = o.geometry.attributes;
      e[j] = c; e[j + 1] = s; e[j + 2] = 0; e[j + 4] = -s; e[j + 5] = c; e[j + 6] = 0; e[j + 8] = e[j + 9] = 0; e[j + 10] = p.size; e[j + 12] = p.x; e[j + 13] = p.y; e[j + 14] = p.z; e[j + 15] = 1; A.own.array.set(p.own, i * 4); A.trim.array.set(p.trim, i * 4); A.gait.array.set([p.step, p.amp * Math.min(1.1, (p.pace || 1) * 0.95), 0.02 * p.amp, 0], i * 4); }
    k.lod.forEach((o, f) => { o.count = n[f]; o.visible = n[f] > 0; if (!n[f]) return; const A = o.geometry.attributes; for (const [b, w] of [[o.instanceMatrix, 16], [A.own, 4], [A.trim, 4], [A.gait, 4]]) { b.clearUpdateRanges(); b.addUpdateRange(0, n[f] * w); b.needsUpdate = true; } }); }
}
export const everyone = all;
