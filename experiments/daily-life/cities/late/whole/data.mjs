// node data.mjs EXPERIMENTS NODE_MODULES OUT: draws the whole town once without a screen and writes down what the page needs before it can draw anything itself:
// town.json (the houses: rooms, floors, things in the way, lamps, places for people) and light.bin (the boxes that hold back light, six numbers each, in centimetres).
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads'; import path from 'node:path'; import fs from 'node:fs'; import os from 'node:os'; import zlib from 'node:zlib'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import { here, joined, kit } from './bundle.mjs';
const r = v => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : Array.isArray(v) ? v.map(r) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, r(x)])) : v), TEAM = Math.min(4, os.cpus().length);
if (!isMainThread) await one(workerData); else {
const [root, nm, out] = process.argv.slice(2).map(p => path.resolve(p)), { build } = createRequire(nm + '/x.js')('esbuild'), tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'town-')), 'town.mjs');
await build({ stdin: { contents: "import './still.js'; export * as plan from './plan.js'; export { collect, everyBox, forget } from '../canal-street/kit.js'; export * as notes from './notes.js';", resolveDir: here }, bundle: true, format: 'esm', platform: 'node', outfile: tmp, nodePaths: [nm], plugins: [joined(root), kit(root)], logLevel: 'error' });
const t0 = Date.now(), got = await Promise.all(Array.from({ length: TEAM }, (_, i) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { file: tmp, i } }); w.on('message', ok); w.on('error', no); })));
const sum = {}, list = [], parts = [], seen = new Set(), boxes = [], order = [...got.flatMap(g => g.parts)].sort((a, b) => a[0] - b[0]); for (const g of got) for (const [k, [v, f]] of Object.entries(g.sum)) { (sum[k] ||= [0, 0])[0] += v; sum[k][1] += f; }
for (const [, p, jobs, bx] of order) { parts.push(p); list.push(...jobs); for (const b of bx) { const q = b.map(v => Math.max(-32000, Math.min(32000, Math.round(v * 100)))), k = q.join(); if (!seen.has(k)) { seen.add(k); boxes.push(...q); } } }
fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, 'light.bin'), Buffer.from(Int16Array.from(boxes).buffer)); fs.writeFileSync(path.join(out, 'town.json'), JSON.stringify({ jobs: list, outside: got.flatMap(g => g.outside), parts, sum }));
console.log(`${parts.length} parts, ${list.length} houses and rooms, ${boxes.length / 6} boxes, ${((Date.now() - t0) / 1000).toFixed(0)} s; town.json ${(fs.statSync(path.join(out, 'town.json')).size / 1e6).toFixed(1)} MB (${(zlib.gzipSync(fs.readFileSync(path.join(out, 'town.json'))).length / 1e6).toFixed(2)} packed), light.bin ${(boxes.length * 2 / 1e6).toFixed(2)} MB`);
}
/** a quarter of the work: every fourth piece */
async function one({ file, i }) {
  const { plan, collect, everyBox, forget, notes } = await import(pathToFileURL(file)), sum = {}, parts = []; forget(); let n = 0;
  for (const [k, p] of plan.parts(0).entries()) { if (k % TEAM !== i) continue; notes.open(p.name); const m = collect(false, p.seed, p.make), bx = everyBox().slice(n); n = everyBox().length; let z = 0; for (const [k, s] of Object.entries(m.shapes)) { if (!s.f.length) continue; (sum[k] ||= [0, 0])[0] += s.k; sum[k][1] += s.f.length; for (let i = 2; i < s.k * 3; i += 3) z = Math.max(z, s.p[i]); }
    const jobs = notes.jobs(p.name).map((j, room) => { notes.build(j, false); const { name, seed, box, solid, low, high, at, angle, mirrored, reach, floors, bars, lamps, spots, goals } = j; return r({ part: p.name, room, name, seed, box, solid, low, high, at, angle, mirrored, reach, floors, bars, lamps, spots, goals }); }); parts.push([k, [p.name, r(p.box), Math.round(z * 10) / 10], jobs, bx]); }
  parentPort.postMessage({ sum, parts, outside: r(notes.outside()) });
}
