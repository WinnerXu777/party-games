// Lighter versions of the townspeople for people further away: keeps the points and leaves out triangles, so every movement still fits.
// node people-lod.mjs FOLDER_WITH_PEOPLE MESHOPTIMIZER_FOLDER: writes NAME.lod.bin.txt and lod.json beside them,
// and turns NAME.bin.gz into NAME.bin.gz.txt: our site only hands out known kinds of files, so the pages read these as text (base64)
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [dir, lib] = process.argv.slice(2), { MeshoptSimplifier: S } = await import(pathToFileURL(path.resolve(lib, 'meshopt_simplifier.js'))); await S.ready; const all = {};
const WANT = [0.22, 0.05], BAD = [0.012, 0.05], KEEP = { head: [1.3, 1.6], cloth: [1, 1], skin: [0.6, 0.6], things: [0.8, 0.8], hair: [4, 4] };
for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.bin.gz'))) {
  const name = file.slice(0, -7), h = JSON.parse(fs.readFileSync(path.join(dir, name + '.json'))), raw = zlib.gunzipSync(fs.readFileSync(path.join(dir, file))), buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length), mean = new Float32Array(buf, h.mean, h.points * 3), out = [], levels = []; let at = 0;
  for (const [l, share] of WANT.entries()) { const parts = {}; for (const [k, [o, n]] of Object.entries(h.parts)) { const index = new Uint32Array(buf, o, n), target = Math.max(96, Math.floor(n * share * KEEP[k][l] / 3) * 3); let small = target < n ? S.simplify(index, mean, 3, target, BAD[l])[0] : index; if (small.length > target * 1.5) small = S.simplifySloppy(index, mean, 3, null, target, 0.1)[0]; if (!small.length) small = index; parts[k] = [at, small.length]; out.push(Buffer.from(small.buffer, small.byteOffset, small.byteLength)); at += small.byteLength; } levels.push(parts); }
  fs.writeFileSync(path.join(dir, name + '.lod.bin.txt'), Buffer.concat(out).toString('base64')); fs.writeFileSync(path.join(dir, file + '.txt'), fs.readFileSync(path.join(dir, file)).toString('base64')); fs.rmSync(path.join(dir, file)); all[name] = levels; console.log(name, levels.map(p => Object.values(p).reduce((a, q) => a + q[1] / 3, 0)).join(' '), JSON.stringify(levels[1]));
}
fs.writeFileSync(path.join(dir, 'lod.json'), JSON.stringify(all));
