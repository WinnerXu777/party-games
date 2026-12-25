// Makes the built figures small enough for a phone: fewer triangles where nobody sees them, then packed numbers.
//   npm i --no-save @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer      (in games/toomany)
//   node art/people/pack.mjs player|guest|stand_in|friend|ghost RAW.glb OUT.glb      (friend, ghost: the figures of build.py; 0 leaves a part out)
import { NodeIO, Logger } from '@gltf-transform/core'; import { KHRONOS_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { quantize, reorder, compactPrimitive } from '@gltf-transform/functions'; import { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
const TRIS = {                                                                    // how many triangles each part may keep
  player: { robe: 6600, under: 160, under2: 160, collar: 200, collar2: 220, sash: 420, end0: 100, end1: 100, hands: 2300, shoeL: 300, shoeR: 300, face: 2300, eyes: 168, hat: 900, hat1: 900, hat2: 900, hat3: 850, straw: 1700, veil: 2300 },
  guest: { robe: 2900, under: 80, under2: 80, collar: 110, collar2: 120, sash: 200, hands: 760, shoeL: 130, shoeR: 130, head: 1500, bun: 90 },
  stand_in: { robe: 5600, under: 160, under2: 160, collar: 200, collar2: 220, sash: 400, hands: 2300, shoeL: 300, shoeR: 300, head: 4600, eyes: 364, hair: 2400, sleeveL: 1500, sleeveR: 1500 },
  friend: { under: 160, under2: 160, sash: 1100, knot: 400, end0: 200, end1: 200, hands: 2600, shoeL: 260, shoeR: 260, hat: 900, veil: 4400, eyeL: 200, eyeR: 200 },
  ghost: { under: 180, under2: 180, wet: 0, eyeL: 200, eyeR: 200 }
};
const [,, who, from, to] = process.argv; await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);
const io = new NodeIO().registerExtensions([...KHRONOS_EXTENSIONS, EXTMeshoptCompression]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }), doc = await io.read(from); doc.setLogger(new Logger(Logger.Verbosity.ERROR)); let sum = 0;
for (const n of doc.getRoot().listNodes()) if (n.getMesh() && TRIS[who][n.getMesh().getName()] === 0) { n.getMesh().dispose(); n.dispose(); }
for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) {
  const name = mesh.getName(), idx = new Uint32Array(p.getIndices().getArray()), keep = TRIS[who][name], pos = p.getAttribute('POSITION').getArray(), n = pos.length / 3; let out = idx;
  if (keep && keep * 3 < idx.length) {                                            // a corner counts by its shape, its normal, its shading, and by where it goes in the other poses
    let lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], pos[i * 3 + k]); hi[k] = Math.max(hi[k], pos[i * 3 + k]); } const size = Math.max(...hi.map((h, k) => h - lo[k]));
    const shapes = p.listTargets().filter((_, i) => ['raise', 'offer', 'reach', 'sit', 'walk0', 'walk2', 'walk5', 'blow'].includes(mesh.getExtras().targetNames[i])).map(t => t.getAttribute('POSITION').getArray()), nor = p.getAttribute('NORMAL').getArray(), k = 3 + shapes.length * 3, at = new Float32Array(n * k);
    for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) { at[i * k + j] = nor[i * 3 + j]; shapes.forEach((s, m) => { at[i * k + 3 + m * 3 + j] = s[i * 3 + j]; }); } }
    out = MeshoptSimplifier.simplifyWithAttributes(idx, new Float32Array(pos), 3, at, k, [0.06, 0.06, 0.06, ...Array(k - 3).fill(0.45 / size)], null, keep * 3, 1, [])[0];
  }
  p.getIndices().setArray(n < 65535 ? new Uint16Array(out) : out); compactPrimitive(p); sum += out.length / 3; console.log(name.padEnd(9), idx.length / 3, '->', out.length / 3);
}
await doc.transform(reorder({ encoder: MeshoptEncoder, target: 'size' }), quantize({ quantizationVolume: 'scene', quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 })); doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
await io.write(to, doc); const { statSync } = await import('fs'); console.log(who, sum, 'triangles', Math.round(statSync(to).size / 1024), 'KB');
