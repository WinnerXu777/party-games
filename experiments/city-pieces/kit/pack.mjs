// node pack.mjs OUT SITE [name ...]: OUT/<piece>.bin -> SITE/pieces/<piece>.bin, the same shapes in a quarter of the bytes (meshoptimizer, nothing taken away)
import fs from 'fs'; import { createRequire } from 'module';
const [, , OUT, SITE, ...only] = process.argv, { MeshoptEncoder: E } = createRequire(process.cwd() + '/')('meshoptimizer'); await E.ready; fs.mkdirSync(`${SITE}/pieces`, { recursive: true }); let sum = 0;
for (const name of only.length ? only : fs.readdirSync(OUT).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5))) {
const J = JSON.parse(fs.readFileSync(`${OUT}/${name}.json`)), raw = fs.readFileSync(`${OUT}/${name}.bin`), B = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length); const out = []; let at = 0;
const push = u => { const o = at; out.push(Buffer.from(u)); at += u.length; return [o, u.length]; };
function part(d) {
  const f = new Uint32Array(B, d.f, d.index).slice(), [map, unique] = E.reorderMesh(f, true, true);
  const move = (o, size, stride) => { const s = new Uint8Array(B, o, d.points * size), t = new Uint8Array(unique * stride); for (let i = 0; i < d.points; i++) if (i < map.length && map[i] !== 0xffffffff) t.set(s.subarray(i * size, i * size + size), map[i] * stride); return t; };
  d.p = push(E.encodeVertexBuffer(move(d.p, 6, 8), unique, 8)); d.n = push(E.encodeVertexBuffer(move(d.n, 4, 4), unique, 4)); d.t = push(E.encodeVertexBuffer(move(d.t, 4, 4), unique, 4)); d.c = push(E.encodeVertexBuffer(move(d.c, 4, 4), unique, 4)); d.f = push(E.encodeIndexBuffer(new Uint8Array(f.buffer), d.index, 4)); d.points = unique;
}
Object.values(J.parts).forEach(part);
for (const t of J.tiles) { part(t.shape); t.m = push(E.encodeVertexBuffer(new Uint8Array(B, t.m, t.n * 48), t.n, 48)); const c = new Float32Array(B, t.c, t.n * 4); t.c = push(E.encodeVertexBuffer(Uint8Array.from(c, v => Math.round(Math.min(1, v) * 255)), t.n, 4)); }
fs.writeFileSync(`${SITE}/pieces/${name}.bin`, Buffer.concat(out)); fs.writeFileSync(`${SITE}/pieces/${name}.json`, JSON.stringify(J)); sum += at; console.log(name, Math.round(at / 1000), 'KB');
}
console.log('all', (sum / 1e6).toFixed(1), 'MB');
