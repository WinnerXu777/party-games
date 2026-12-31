// The coarse heads of people farther than nine metres. The list that comes with the kit (experiments/people/far_heads.py) had lost the ring where the neck ends and a few small faces at the ears,
// so that one looked through everybody's throat. Here the open edges stay where they are, and no piece may turn over or grow thin.
import { Buffer } from 'node:buffer';
/** head: head_M.json as text, bin: head_M.bin as Buffer. Gives both back with a new `far` list */
export function farHeads(head, bin, most = 1000) {
  const h = JSON.parse(head); if (h.far) bin = bin.subarray(0, h.far[0]); const part = (k, T) => new T(bin.buffer.slice(bin.byteOffset + h[k][0], bin.byteOffset + h[k][0] + h[k][1] * T.BYTES_PER_ELEMENT));
  const x = part('at', Float32Array), T = part('tris', Uint32Array), same = part('same', Uint32Array), n = x.length / 3, count = new Uint32Array(n), fixed = new Uint8Array(n); for (const s of same) count[s]++; for (let i = 0; i < n; i++) if (count[same[i]] > 1) fixed[i] = 1;
  const edges = new Map(); for (let t = 0; t < T.length; t += 3) for (let k = 0; k < 3; k++) { const a = same[T[t + k]], b = same[T[t + (k + 1) % 3]], e = a < b ? a * n + b : b * n + a; edges.set(e, (edges.get(e) || 0) + 1); }
  const open = new Set(); for (const [e, c] of edges) if (c === 1) { open.add(Math.floor(e / n)); open.add(e % n); } for (let i = 0; i < n; i++) if (open.has(same[i])) fixed[i] = 1;
  const tris = new Map(), near = Array.from({ length: n }, () => new Set()); for (let t = 0; t < T.length; t += 3) { tris.set(t, [T[t], T[t + 1], T[t + 2]]); for (let k = 0; k < 3; k++) near[T[t + k]].add(t); }
  const cross = ([p, q, r]) => { const a = [0, 1, 2].map(i => x[q * 3 + i] - x[p * 3 + i]), b = [0, 1, 2].map(i => x[r * 3 + i] - x[p * 3 + i]); return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a);
  let front = Infinity; for (let i = 0; i < n; i++) front = Math.min(front, x[i * 3 + 1]);
  const cost = (a, c) => { const d = [0, 1, 2].map(i => x[c * 3 + i] - x[a * 3 + i]); let e = 0; for (const t of near[a]) { const m = cross(tris.get(t)); e = Math.max(e, Math.abs(dot(d, m)) / (len(m) + 1e-12)); } return (e + 0.06 * len(d)) * (x[a * 3 + 1] < front + 0.05 ? 3.5 : 1); };
  const best = new Map(), look = a => { best.delete(a); if (fixed[a] || !near[a].size) return; const l = new Set(); for (const t of near[a]) for (const c of tris.get(t)) if (c !== a) l.add(c); let b = null; for (const c of l) { if (!fits(a, c)) continue; const e = cost(a, c); if (!b || e < b[0]) b = [e, c]; } if (b) best.set(a, b); };
  function fits(a, c) {
    // the two may share just the two neighbours of their edge, else the skin is pinched
    const ring = v => { const s = new Set(); for (const t of near[v]) for (const q of tris.get(t)) if (q !== v) s.add(q); return s; }, A = ring(a), C = ring(c); let both = 0; for (const q of A) if (C.has(q)) both++; if (both > 2) return false;
    for (const t of near[a]) { const v = tris.get(t); if (v.includes(c)) continue; const w = v.map(q => q === a ? c : q), m = cross(v), k = cross(w), l = len(k); if (l < 1e-9 || dot(m, k) < 0.3 * len(m) * l) return false; const long = Math.max(...[0, 1, 2].map(i => Math.hypot(...[0, 1, 2].map(j => x[w[i] * 3 + j] - x[w[(i + 1) % 3] * 3 + j])))); if (l / (long * long) < 0.06) return false; } return true;
  }
  for (let a = 0; a < n; a++) look(a);
  while (tris.size > most) { let a = -1, b = null; for (const [k, v] of best) if (!b || v[0] < b[0]) { a = k; b = v; } if (!b) break; const c = b[1]; if (!fits(a, c)) { look(a); continue; } for (const t of [...near[a]]) { const v = tris.get(t); if (v.includes(c)) { tris.delete(t); for (const q of v) near[q].delete(t); } else { tris.set(t, v.map(q => q === a ? c : q)); near[a].delete(t); near[c].add(t); } } best.delete(a); const again = new Set([c]); for (const t of near[c]) for (const q of tris.get(t)) again.add(q); for (const q of again) look(q); }
  const out = Uint32Array.from([...tris.values()].flat()), pad = Buffer.alloc((4 - bin.length % 4) % 4); h.far = [bin.length + pad.length, out.length]; return { head: JSON.stringify(h), bin: Buffer.concat([bin, pad, Buffer.from(out.buffer)]) };
}
