// Draws the pieces of the town beside the picture, so that walking stays smooth. Asked for one piece at a time: { id, part, level } or { id, part, room }. level: 0 close, with every tile, 1 near, 2 far, 3 at the horizon.
import './still.js';
import { parts as all, free, ground } from './plan.js';
import { collect, openness, close, at, forgetLight } from '../canal-street/kit.js';
import * as notes from './notes.js';
import { makeNet } from '../../../nav.js';
import { footing } from '../places.js';
const parts = all(0), index = new Map(parts.map((p, i) => [p.name, i])), told = new Set(); let used = 0;
const know = p => { if (told.has(p.name)) return; told.add(p.name); notes.open(p.name); collect(false, p.seed, p.make); };
const pack = made => { const move = [], shapes = Object.entries(made.shapes).filter(([, m]) => m.f.length).map(([k, m]) => { const s = { k, p: m.p.slice(0, m.k * 3), n: m.n.slice(0, m.k * 4), t: m.t.slice(0, m.k * 2), c: m.c.slice(0, m.k * 4), f: Uint32Array.from(m.f) }; move.push(s.p.buffer, s.n.buffer, s.t.buffer, s.c.buffer, s.f.buffer); return s; }), tiles = Object.entries(made.tiles).filter(([, l]) => l.length).map(([k, l]) => { const m = new Float32Array(l.length * 16), own = new Uint8Array(l.length * 4); l.forEach(({ m: q, c, n }, i) => { m.set([q[0], q[1], q[2], 0, q[3], q[4], q[5], 0, q[6], q[7], q[8], 0, q[9], q[10], q[11], 1], i * 16); own.set([c[0] * 160, c[1] * 160, c[2] * 160, openness([q[9], q[10], q[11] + 0.04], n) * 255].map(v => Math.min(255, v)), i * 4); }); move.push(m.buffer, own.buffer); return { k, m, own }; }); 
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], see = (a, i, m) => { for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], a[i + k] - m); hi[k] = Math.max(hi[k], a[i + k] + m); } }; for (const s of shapes) for (let i = 0; i < s.p.length; i += 3) see(s.p, i, 0); for (const t of tiles) for (let i = 12; i < t.m.length; i += 16) see(t.m, i, 0.5);
  return [{ shapes, tiles, box: [...lo, ...hi] }, move]; };
onmessage = ({ data: d }) => {
  if (d.boxes) { close(d.boxes); return; }
  if (d.net) { const jobs = d.net.jobs.map(j => ({ ...j, back: back(j) })), F = footing({ notes, town: { free, ground }, cfg: { ways: d.net.ways }, jobs }), t = performance.now(), net = makeNet({ ...F, seeds: [d.net.seed], wide: 0.2 }), near = new Int32Array(net.size * 8); net.near.forEach((l, i) => near.set(l, i * 8)); const cells = new Int32Array(net.size); for (const [c, l] of net.cells) for (const n of l) cells[n] = c; postMessage({ id: d.id, net: { X: net.X, Y: net.Y, Z: net.Z, near, cost: net.cost, cells, W: net.W, x0: net.x0, y0: net.y0, size: net.size }, ms: performance.now() - t }, [net.X.buffer, net.Y.buffer, net.Z.buffer, near.buffer, net.cost.buffer, cells.buffer]); return; }
  const p = parts[index.get(d.part)], t = performance.now(); if (used++ % 24 === 0) forgetLight(); let made; try { if (d.room !== undefined) { know(p); made = notes.build(notes.jobs(p.name)[d.room], true); } else { told.add(p.name); notes.open(p.name); made = at(d.level, () => collect(d.level < 2, p.seed, p.make)); } } catch (e) { postMessage({ id: d.id, failed: `${d.part} ${d.room ?? d.level}: ${e.stack}` }); return; }
  const [out, move] = pack(made); postMessage({ id: d.id, ...out, ms: performance.now() - t }, move);
};
const back = j => { const c = Math.cos(j.angle), s = Math.sin(j.angle), m = j.mirrored ? -1 : 1; return (x, y) => { const dx = x - j.at[0], dy = y - j.at[1]; return [m * (c * dx + s * dy), -s * dx + c * dy]; }; };
