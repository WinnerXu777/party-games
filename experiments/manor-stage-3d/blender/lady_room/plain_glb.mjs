// Unpacks a .glb whose buffers are squeezed with meshopt, so that Blender can read it.   node plain_glb.mjs NODE_MODULES_PARENT in.glb out.glb
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const [npm, src, dst] = process.argv.slice(2), { MeshoptDecoder: D } = await import(pathToFileURL(path.join(npm, 'node_modules', 'meshoptimizer', 'meshopt_decoder.mjs'))); await D.ready;
const d = fs.readFileSync(src), n = d.readUInt32LE(12), j = JSON.parse(d.subarray(20, 20 + n)), bin = d.subarray(20 + n + 8), out = []; let at = 0; const EXT = 'EXT_meshopt_compression';
for (const v of j.bufferViews) {
  const e = v.extensions?.[EXT]; let b;
  if (e) { b = new Uint8Array(e.count * e.byteStride); D.decodeGltfBuffer(b, e.count, e.byteStride, new Uint8Array(bin.subarray(e.byteOffset || 0, (e.byteOffset || 0) + e.byteLength)), e.mode, e.filter); delete v.extensions; } else b = bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength);
  v.buffer = 0; v.byteOffset = at; v.byteLength = b.length; out.push(b, new Uint8Array(-b.length & 3)); at += b.length + (-b.length & 3);
}
j.buffers = [{ byteLength: at }]; for (const k of ['extensionsUsed', 'extensionsRequired']) if (j[k] && !(j[k] = j[k].filter(q => q !== EXT)).length) delete j[k];
let t = Buffer.from(JSON.stringify(j)); t = Buffer.concat([t, Buffer.alloc(-t.length & 3, 32)]); const h = Buffer.alloc(20); h.write('glTF'); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + t.length + at, 8); h.writeUInt32LE(t.length, 12); h.write('JSON', 16); const c = Buffer.alloc(8); c.writeUInt32LE(at, 0); c.writeUInt32LE(0x004E4942, 4); fs.writeFileSync(dst, Buffer.concat([h, t, c, ...out]));
