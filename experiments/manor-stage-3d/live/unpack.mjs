// For relight.py: takes a finished room.bin apart, and packs one new set of light.   NODE_MODULES_AT=N node unpack.mjs open ROOM.bin DIR   |   ... shut DIR/light HOW_MANY OUT.enc
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { createRequire } from 'module'; import { pathToFileURL } from 'url';
const at = createRequire(path.join(path.resolve(process.env.NODE_MODULES_AT), 'x.js')), { MeshoptDecoder: D, MeshoptEncoder: E } = await import(pathToFileURL(at.resolve('meshoptimizer')).href), [what, a, b, c] = process.argv.slice(2); await D.ready; await E.ready;
if (what === 'open') {
  let f = fs.readFileSync(a); if (f[0] === 0x1f && f[1] === 0x8b) f = zlib.gunzipSync(f); const n = f.readUInt32LE(0), h = JSON.parse(f.subarray(4, 4 + n)), part = k => new Uint8Array(f.subarray(4 + n + h.parts[k][0], 4 + n + h.parts[k][0] + h.parts[k][1]));
  fs.mkdirSync(b, { recursive: true }); for (const [k, s] of [['geo', 16], ['nor', 4]]) { const o = new Uint8Array(h.vertices * s); D.decodeVertexBuffer(o, h.vertices, s, part(k)); fs.writeFileSync(path.join(b, k), o); } const i = new Uint8Array(h.indices * 4); D.decodeIndexBuffer(i, h.indices, 4, part('idx')); fs.writeFileSync(path.join(b, 'idx'), i); fs.writeFileSync(path.join(b, 'head.json'), JSON.stringify(h));
} else fs.writeFileSync(c, E.encodeVertexBuffer(new Uint8Array(fs.readFileSync(a)), +b, 8));
