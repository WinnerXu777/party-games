// Order triangles and vertices for the graphics chip and compress them. Called by pack.py.
import { readFileSync, writeFileSync } from 'fs';
import { createRequire } from 'module';
const { MeshoptEncoder: E, MeshoptSimplifier: S } = createRequire(process.env.NODE_MODULES_AT + '/')('meshoptimizer'); await E.ready; await S.ready;
const dir = process.argv[2], job = JSON.parse(readFileSync(dir + '/job.json')), raw = f => { const b = readFileSync(dir + '/' + f); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
const idx = new Uint32Array(raw('idx')), next = new Uint32Array(idx.length), to = new Uint32Array(job.n).fill(0xffffffff); let used = 0;
for (let c = 0; c + 1 < job.cuts.length; c++) {
  const a = job.cuts[c] * 3, b = job.cuts[c + 1] * 3, map = new Map(), local = new Uint32Array(b - a), back = []; for (let i = a; i < b; i++) { let k = map.get(idx[i]); if (k === undefined) { k = back.length; back.push(idx[i]); map.set(idx[i], k); } local[i - a] = k; }
  const [remap] = E.reorderMesh(local, true, true), inv = new Uint32Array(back.length); remap.forEach((v, k) => { if (v !== 0xffffffff) inv[v] = back[k]; });
  for (let i = 0; i < local.length; i++) { const g = inv[local[i]]; if (to[g] === 0xffffffff) to[g] = used++; next[a + i] = to[g]; }
}
if (used !== job.n) throw new Error(`${job.n - used} vertices belong to no triangle`);
// a second, rougher set of triangles over the same points, for blocks further away and for shadows
const P = new Float32Array(raw('lodpos')), A = new Float32Array(raw('lodatt')), na = A.length / job.n, P2 = new Float32Array(P.length), A2 = new Float32Array(A.length); for (let i = 0; i < job.n; i++) { P2.set(P.subarray(i * 3, i * 3 + 3), to[i] * 3); A2.set(A.subarray(i * na, i * na + na), to[i] * na); }
const all = [next], far = []; let at = next.length; for (let c = 0; c + 1 < job.cuts.length; c++) { const [r] = S.simplifyWithAttributes(next.slice(job.cuts[c] * 3, job.cuts[c + 1] * 3), P2, 3, A2, na, new Array(na).fill(1), null, 0, job.far, ['ErrorAbsolute', 'Prune']), [m] = [new Uint32Array(r)]; E.reorderMesh(m.slice(), true, true); all.push(m); far.push([at, m.length]); at += m.length; }
const both = new Uint32Array(at); let o = 0; for (const a of all) { both.set(a, o); o += a.length; } writeFileSync(dir + '/far.json', JSON.stringify(far));
writeFileSync(dir + '/idx.enc', E.encodeIndexBuffer(new Uint8Array(both.buffer), both.length, 4));
for (const [k, s] of Object.entries(job.streams)) { const v = new Uint8Array(raw(k)), out = new Uint8Array(v.length); for (let i = 0; i < job.n; i++) out.set(v.subarray(i * s, i * s + s), to[i] * s); writeFileSync(`${dir}/${k}.enc`, E.encodeVertexBuffer(out, job.n, s)); }
