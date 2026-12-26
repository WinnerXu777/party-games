// Makes the built figures small enough for a phone: fewer triangles where nobody sees them, then packed numbers.
//   npm i --no-save @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer      (in games/toomany)
//   node art/people/pack.mjs player|guest|friend|blank|bare|crown RAW.glb OUT.glb      (friend: build.py; crown, both headdresses: headdress.py; blank, the Stand-In, and bare, what is under the cloth of the one who is no friend: build_blank.py; 0 leaves a part out)
import { NodeIO, Logger } from '@gltf-transform/core'; import { KHRONOS_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { quantize, reorder, compactPrimitive } from '@gltf-transform/functions'; import { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
const TRIS = {                                                                    // how many triangles each part may keep
  player: { robe: 6600, under: 160, under2: 160, collar: 200, collar2: 220, sash: 420, end0: 100, end1: 100, hands: 2300, shoeL: 300, shoeR: 300, face: 2300, eyes: 168, hat: 900, hat1: 900, hat2: 900, hat3: 850, straw: 1700, veil: 2300 },
  guest: { robe: 2900, under: 80, under2: 80, collar: 110, collar2: 120, sash: 200, hands: 760, shoeL: 130, shoeR: 130, head: 1500, bun: 90 },
  friend: { under: 160, under2: 160, sash: 1100, knot: 400, end0: 260, hands: 3600, shoeL: 260, shoeR: 260, mask: 3600, hood: 2600 },
  blank: { robe: 7100, face: 8200, under: 160, under2: 160, back: 800, teeth: 2800, gums: 800, hands: 3600 },
  bare: { face: 5000, cloth: 2600, band: 1100 },
  crown: { cap: 700, gold: 3000, silk: 900, plume: 720, wing: 420 }
};
const FAR = {                                                                     // the same points with fewer triangles, for more than 8 metres away; 0: left out there
  friend: { robe: 2200, under: 60, under2: 60, sash: 260, knot: 90, end0: 50, hands: 700, shoeL: 60, shoeR: 60, mask: 700, hood: 420 },
  crown: { cap: 240, gold: 620, silk: 160, plume: 360, wing: 120 },
  blank: { robe: 2600, under: 60, under2: 60, face: 1300, back: 160, hands: 700, hair: 3600 }
};
const [,, who, from, to] = process.argv; await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);
const io = new NodeIO().registerExtensions([...KHRONOS_EXTENSIONS, EXTMeshoptCompression]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }), doc = await io.read(from); doc.setLogger(new Logger(Logger.Verbosity.ERROR)); let sum = 0;
for (const n of doc.getRoot().listNodes()) if (n.getMesh() && TRIS[who][n.getMesh().getName()] === 0) { n.getMesh().dispose(); n.dispose(); }
for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) {
  const name = mesh.getName(), idx = new Uint32Array(p.getIndices().getArray()), keep = TRIS[who][name], pos = p.getAttribute('POSITION').getArray(), n = pos.length / 3; let out = idx;
  if (keep && keep * 3 < idx.length) {                                            // a corner counts by its shape, its normal, its shading, and by where it goes in the other poses
    let lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], pos[i * 3 + k]); hi[k] = Math.max(hi[k], pos[i * 3 + k]); } const size = Math.max(...hi.map((h, k) => h - lo[k]));
    const shapes = p.listTargets().filter((_, i) => ['raise', 'offer', 'reach', 'sit', 'walk0', 'walk2', 'walk5', 'blow', 'wail', 'breath', 'slip3', 'slip7'].includes(mesh.getExtras().targetNames[i])).map(t => t.getAttribute('POSITION').getArray()), nor = p.getAttribute('NORMAL').getArray(), k = 3 + shapes.length * 3, at = new Float32Array(n * k);
    for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) { at[i * k + j] = nor[i * 3 + j]; shapes.forEach((s, m) => { at[i * k + 3 + m * 3 + j] = s[i * 3 + j]; }); } }
    out = MeshoptSimplifier.simplifyWithAttributes(idx, new Float32Array(pos), 3, at, k, [0.06, 0.06, 0.06, ...Array(k - 3).fill(0.45 / size)], null, keep * 3, 1, [])[0];
  }
  p.getIndices().setArray(n < 65535 ? new Uint16Array(out) : out); compactPrimitive(p); sum += out.length / 3; console.log(name.padEnd(9), idx.length / 3, '->', out.length / 3);
}
await doc.transform(reorder({ encoder: MeshoptEncoder, target: 'size' }), quantize({ quantizationVolume: 'scene', quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 })); doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
if (FAR[who]) {
  let far = 0; const buf = doc.getRoot().listBuffers()[0];
  for (const node of doc.getRoot().listNodes()) {
    const mesh = node.getMesh(), keep = mesh && FAR[who][mesh.getName()]; if (!keep) continue; const p = mesh.listPrimitives()[0], a = p.getAttribute('POSITION'), n = a.getCount(), P = new Float32Array(n * 3), N = new Float32Array(n * 3), el = []; for (let k = 0; k < n; k++) { a.getElement(k, el); P.set(el, k * 3); p.getAttribute('NORMAL').getElement(k, el); N.set(el, k * 3); }
    const idx = new Uint32Array(p.getIndices().getArray()); let out;
    if (mesh.getName() === 'hair') { const left = []; let run = 0; for (let q = 0; q < idx.length; q += 3) { left.push(Math.min(idx[q], idx[q + 1], idx[q + 2])); } const root = new Int32Array(n).map((_, k) => k), find = k => { while (root[k] !== k) k = root[k] = root[root[k]]; return k; }; for (let q = 0; q < idx.length; q += 3) { root[find(idx[q])] = find(idx[q + 1]); root[find(idx[q + 1])] = find(idx[q + 2]); } const locks = new Map(); for (let q = 0; q < idx.length; q += 3) { const k = find(idx[q]); if (!locks.has(k)) locks.set(k, locks.size); } out = Uint32Array.from([...idx].filter((_, q) => locks.get(find(idx[Math.floor(q / 3) * 3])) % Math.round(idx.length / 3 / keep) === 0)); }      // whole locks are left out
    else out = MeshoptSimplifier.simplifyWithAttributes(idx, P, 3, N, 3, [0.05, 0.05, 0.05], null, keep * 3, 1, [])[0];
    const f = doc.createPrimitive().setIndices(doc.createAccessor().setType('SCALAR').setArray(n < 65535 ? new Uint16Array(out) : out).setBuffer(buf)).setMaterial(p.getMaterial()); for (const s of p.listSemantics()) f.setAttribute(s, p.getAttribute(s)); for (const q of p.listTargets()) f.addTarget(q);
    const m = doc.createMesh(mesh.getName() + '_far').addPrimitive(f).setExtras(mesh.getExtras()).setWeights(mesh.getWeights()), nd = doc.createNode(mesh.getName() + '_far').setMesh(m).setSkin(node.getSkin()); (node.getParentNode() || doc.getRoot().listScenes()[0]).addChild(nd); far += out.length / 3;
  }
  console.log(who, 'far', far, 'triangles');
}
await io.write(to, doc); const { statSync } = await import('fs'); console.log(who, sum, 'triangles', Math.round(statSync(to).size / 1024), 'KB');
