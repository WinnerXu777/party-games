// Keeps the town in pieces round the visitor. The workers (worker.js) draw a piece when it is wanted, and this file puts it into the long buffers (pool.js), shows it and throws it away again.
// A piece has three levels: 0 close by, 1 further off, 2 on the horizon. The rooms of a house come when the visitor is near the house.
import * as THREE from 'three';
import { tileShapes } from '../canal-street/kit.js';
import { Eye, Pool } from './pool.js';
const FLAT = new Set(['mud', 'ao', 'dye', 'net', 'ash', 'paper', 'earthGround', 'whitePaper', 'pavers', 'fields', 'print', 'signs', 'glass', 'flame', 'threads', 'mat', 'grainy']), UNSHADED = new Set(['ao', 'ember', 'flame']);
const back = j => { const c = Math.cos(j.angle), s = Math.sin(j.angle), m = j.mirrored ? -1 : 1; return (x, y) => { const dx = x - j.at[0], dy = y - j.at[1]; return [m * (c * dx + s * dy), -s * dx + c * dy]; }; }, away = (b, x, y) => Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]));
export function store({ look, plan: P, cloths, reach, still, shade, asset, folk }) {
  const { three, plan, M, phone } = look, eye = new Eye(), pools = new Map(), kinds = tileShapes(), missing = new Set(), facts = { ms: 0, rooms: 0, slowest: 0, made: [0, 0, 0], late: 0 }, FAR = phone ? 45 : 75, SHOW = phone ? 9 : 17;
  const parts = P.parts(0).map((p, i) => ({ ...p, i, q: p.name.split('/')[0], has: [null, null, null], asked: [], on: -1 })), byName = new Map(parts.map(p => [p.name, p])), jobs = []; let team = [], number = 0, inbox = [], wants = [], sums = {}, here = null;
  const surface = (q, k) => { if (M[k]) return [k, M[k]]; if (cloths[q]?.[k]) return [`${q}:${k}`, cloths[q][k]]; for (const o in cloths) if (cloths[o][k]) return [`${o}:${k}`, cloths[o][k]]; missing.add(k); return null; };
  function pool(q, k) { const s = surface(q, k); if (!s) return null; let p = pools.get(s[0]); if (!p) { const [v, f] = sums[k] || [0, 0]; pools.set(s[0], p = new Pool(s[1], eye, Math.max(6000, Math.round(v * 0.45)), Math.max(9000, Math.round(f * 0.45)))); p.castShadow = !FLAT.has(k); p.receiveShadow = !UNSHADED.has(k); if (k === 'ao') p.renderOrder = 2; p.name = k; plan.add(p); } return p; }
  const shapeOf = s => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(s.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(s.n, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(s.t, 2)); g.setAttribute('tint', new THREE.BufferAttribute(s.c, 4, true)); g.setIndex(new THREE.BufferAttribute(s.f, 1)); g.computeBoundingSphere(); return g; }, tileShape = Object.fromEntries(Object.entries(kinds).map(([k, m]) => [k, look.shape(m)]));
  /** puts what a worker sent into the buffers. A boat floats, so it keeps shapes of its own */
  function put(made, q, float) {
    const b = made.box, o = eye.add({ on: false, c: [(b[0] + b[3]) / 2, (b[2] + b[5]) / 2, -(b[1] + b[4]) / 2], r: Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]) / 2 + (float ? 0.2 : 0), items: [], tiles: [], tri: 0 });
    if (float) { o.group = new THREE.Group(); o.group.position.set(...float.at); o.group.visible = false; plan.add(o.group); }
    for (const s of made.shapes) { o.tri += s.f.length / 3; if (float) { const m = surface(q, s.k); if (!m) continue; const e = new THREE.Mesh(shapeOf(s), m[1]); e.position.set(...float.at.map(v => -v)); e.castShadow = !FLAT.has(s.k); e.receiveShadow = !UNSHADED.has(s.k); if (s.k === 'ao') e.renderOrder = 2; e.name = s.k; o.group.add(e); } else { const p = pool(q, s.k); if (p) o.items.push(p.add(s, o)); } }
    for (const t of made.tiles) { const base = tileShape[t.k], g = new THREE.BufferGeometry(); for (const n in base.attributes) g.setAttribute(n, base.attributes[n]); g.setIndex(base.index); g.boundingSphere = base.boundingSphere; g.setAttribute('own', new THREE.InstancedBufferAttribute(t.own, 4, true)); const e = new THREE.InstancedMesh(g, M.tile, t.m.length / 16); e.instanceMatrix = new THREE.InstancedBufferAttribute(t.m, 16); e.castShadow = e.receiveShadow = true; e.computeBoundingSphere(); e.visible = false; plan.add(e); o.tiles.push(e); o.tri += e.count * base.index.count / 3; }
    return o;
  }
  function drop(o) { if (!o) return; for (const i of o.items) i.pool.free(i); for (const e of o.tiles) { plan.remove(e); for (const n of ['position', 'normal', 'uv', 'tint']) e.geometry.deleteAttribute(n); e.geometry.setIndex(null); e.geometry.dispose(); e.dispose(); } if (o.group) { plan.remove(o.group); o.group.traverse(e => e.geometry?.dispose()); } eye.drop(o); eye.version++; }
  const show = (o, on) => { if (!o || o.on === on) return; o.on = on; for (const e of o.tiles) e.visible = on; if (o.group) o.group.visible = on; eye.version++; };

  // ---- the workers
  async function open(data, light) {
    sums = data.sum; for (const d of data.jobs) { const j = { ...d, back: back(d), group: null, on: false, p: byName.get(d.part) }; jobs.push(j); } for (const [name, box, top] of data.parts) Object.assign(byName.get(name) || {}, { box: name.endsWith('country') || name.endsWith('earthTown') || name.endsWith('ring_paving') ? byName.get(name).box : box, top });
    const n = phone ? 2 : Math.max(2, Math.min(6, (navigator.hardwareConcurrency || 4) - 2)); team = Array.from({ length: n }, () => { const w = new Worker(asset); w.busy = 0; w.onmessage = ({ data: d }) => { const a = w.asks.get(d.id); w.asks.delete(d.id); w.busy--; if (d.failed) console.warn('not drawn:', d.failed); else inbox.push([a, d]); }; w.asks = new Map(); w.postMessage({ boxes: light }); return w; });
  }
  const send = (w, m, a) => { const id = ++number; w.asks.set(id, a); w.busy++; w.postMessage({ ...m, id }); };
  /** hands out the most pressing work; what belongs to one house always goes to the same worker, which then knows it already */
  function hand() { for (const [i, w] of team.entries()) while (w.busy < 2) { let best = null; for (const a of wants) if (!a.sent && a.p.i % team.length === i && (!best || a.need < best.need)) best = a; if (!best) break; best.sent = true; if (best.j) { best.j.asked = true; send(w, { part: best.p.name, room: best.j.room }, best); } else { best.p.asked[best.level] = true; send(w, { part: best.p.name, level: best.level }, best); } } }
  /** takes in what has come, a little for each picture so that none of them stutters */
  function take(most = 70000) { const t = performance.now(); let tri = 0, n = 0; while (inbox.length && (n === 0 || (tri < most && performance.now() - t < 3))) { const [a, d] = inbox.shift(); n++; if (a.j) { a.j.asked = false; a.j.group = put(d, a.p.q); a.j.group.visible = false; facts.rooms++; tri += a.j.group.tri; folk()?.arrive(a.j); } else { a.p.asked[a.level] = false; const o = a.p.has[a.level] = put(d, a.p.q, a.p.at ? a.p : null); facts.made[a.level]++; tri += o.tri; } } if (n) facts.slowest = Math.max(facts.slowest, performance.now() - t); return n; }

  function choose(x, y, z, t, most) {
    take(most); wants = []; let changed = false; const high = Math.max(0, z - 13);
    for (const p of parts) { const e = Math.hypot(away(p.box, x, y), high); let l = p.back ? 1 : e < reach.v + (p.on === 0 ? 2 : 0) ? 0 : e < FAR + (p.on === 1 ? 3 : 0) ? 1 : 2; p.e = e; if (p.at && l === 2) l = -1;
      if (l >= 0) { if (!p.has[l] && !p.asked[l]) wants.push({ p, level: l, need: l === 0 ? e : l === 1 ? 12 + e : 60 + e * 0.4 }); if (!p.back && !p.at && !p.has[2] && !p.asked[2] && l !== 2) wants.push({ p, level: 2, need: 400 + e }); }
      const s = l < 0 ? -1 : [l, l === 1 ? 2 : 1, l === 0 ? 2 : 0].find(k => p.has[k]) ?? -1; if (s !== p.on) { show(p.has[p.on], false); show(p.has[s], true); p.on = s; if (e < 70) changed = true; } else if (s >= 0) show(p.has[s], true);
      if (p.has[0] && s !== 0 && e > reach.v + 19) { drop(p.has[0]); p.has[0] = null; } if (p.has[1] && s !== 1 && e > FAR + 40 && !p.back) { drop(p.has[1]); p.has[1] = null; }
      if (p.at) for (const o of p.has) if (o?.group) { o.group.position.z = p.at[2] + 0.018 * Math.sin(t * 0.9 + p.bob * 2.1); o.group.rotation.x = 0.012 * Math.sin(t * 0.72 + p.bob * 1.4); } }
    here = null; for (const j of jobs) { const d = away(j.reach, x, y), up = z < j.at[2] + 14; j.off = d; if (!j.group) { if (d < SHOW + 6 && up && !j.asked) wants.push({ p: j.p, j, need: 4 + d }); } else { const on = d < SHOW + (j.on ? 1.5 : 0) && up; if (on !== j.on) { j.on = j.group.visible = on; show(j.group, on); } if (d > 42) { drop(j.group); j.group = null; j.on = false; } } if (d === 0 && z > j.at[2] + j.low && z < j.at[2] + j.high) { const [u, v] = j.back(x, y); if (u > j.box[0] && u < j.box[2] && v > j.box[1] && v < j.box[3]) here = j; } }
    facts.late = wants.length; hand(); if (changed) shade(); return here;
  }
  /** only the house round a lamp, while its shadows are drawn */
  function lone(x, y, draw) { const was = []; for (const p of parts) if (p.on >= 0) { const o = p.has[p.on], [a, b, c, d] = p.box; was.push(o); show(o, p.on === 0 && x > a - 0.5 && x < c + 0.5 && y > b - 0.5 && y < d + 0.5 && (c - a) * (d - b) < 700); } const rooms = []; for (const j of jobs) if (j.group) { rooms.push([j.group, j.on]); show(j.group, away(j.reach, x, y) < 0.1); } draw(); for (const o of was) show(o, true); for (const [o, on] of rooms) show(o, on); }
  /** what the corner-darkening pass must not see */
  const clear = () => [...pools.values()].filter(p => p.name === 'glass' || p.name === 'threads');
  /** draws until everything that belongs to a place is there. far: how much of the horizon has to be there too */
  async function settle(x, y, z, tell, far = 1e9) { for (let all = 0; ;) { choose(x, y, z, 0, 1e9); const left = wants.filter(w => !w.sent && w.need < far).length + team.reduce((n, w) => n + [...w.asks.values()].filter(a => a.need < far).length, 0) + inbox.length; all = Math.max(all, left); tell?.(all - left, all); if (!left) return; await new Promise(r => setTimeout(r, 15)); } }
  return { open, choose, lone, clear, settle, parts, jobs, facts, missing, pools, eye, team, off: (j, x, y) => away(j.reach, x, y), info: () => ({ late: facts.late, inbox: inbox.length, held: [0, 1, 2].map(l => parts.filter(p => p.has[l]).length), rooms: jobs.filter(j => j.group).length, buffers: Math.round([...pools.values()].reduce((s, p) => s + p.sized[0] * 28 + p.sized[1] * 4, 0) / 1e6) + ' MB' }) };
}
