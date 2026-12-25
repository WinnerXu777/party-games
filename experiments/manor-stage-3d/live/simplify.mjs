// node simplify.mjs JOB.json : reduce triangle counts with meshoptimizer. JOB = [{ file, nv, nt, error, uvw }]; FILE holds pos(3f) nor(3f) uv(2f) rnd(f) edge(f) per vertex, then tri(3i) mat(i) per face.
import fs from 'fs'; import { createRequire } from 'module';
const { MeshoptSimplifier: S } = await import(createRequire(process.env.NODE_MODULES_AT + '/x.js').resolve('meshoptimizer/simplifier')); await S.ready;
for (const j of JSON.parse(fs.readFileSync(process.argv[2]))) {
  const b = fs.readFileSync(j.file), V = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + j.nv * 40)), T = new Uint32Array(b.buffer.slice(b.byteOffset + j.nv * 40, b.byteOffset + j.nv * 40 + j.nt * 16)), byMat = new Map();
  for (let i = 0; i < j.nt; i++) { const m = T[j.nt * 3 + i]; if (!byMat.has(m)) byMat.set(m, []); byMat.get(m).push(T[i * 3], T[i * 3 + 1], T[i * 3 + 2]); }
  const P = new Float32Array(j.nv * 3), A = new Float32Array(j.nv * 5); for (let i = 0; i < j.nv; i++) { P.set(V.subarray(i * 10, i * 10 + 3), i * 3); A.set(V.subarray(i * 10 + 3, i * 10 + 8), i * 5); }
  const tri = [], mat = []; for (const [m, idx] of byMat) { const loose = j.loose?.[m] || 1, nw = loose > 1 ? 0 : j.nw ?? 0.02;      // loose: carvings whose depth is in their picture
    const [r] = S.simplifyWithAttributes(new Uint32Array(idx), P, 3, A, 5, [nw, nw, nw, j.uvw ?? 0, j.uvw ?? 0], null, 0, j.error * loose, ['ErrorAbsolute', ...(j.prune || loose > 1 ? ['Prune'] : [])]);
    for (const x of r) tri.push(x); for (let i = 0; i < r.length / 3; i++) mat.push(m); }
  fs.writeFileSync(j.file + '.out', Buffer.concat([Buffer.from(new Uint32Array(tri).buffer), Buffer.from(new Uint32Array(mat).buffer)])); console.log(j.name, j.nt, '->', mat.length);
}
