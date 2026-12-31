// node build.mjs SHANG_FOLDER NODE_MODULES SITE MOVES PEOPLE KIT LINEN: the Shang city with living people. The Shang folder (experiments/shang-dynasty, with ../canal-street and ../threejs-compare beside it) is only read, never changed.
// MOVES holds clips.json of experiments/moves; PEOPLE is experiments/people, KIT its finished clothes and heads; LINEN a folder with rough_linen_diff.jpg and rough_linen_nor.jpg. MOVES_CODE names experiments/moves while it is on a branch of its own.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { pack } from '../../moves-pack.mjs'; import { UNPACK, all, change, clothes } from '../../kit-pack.mjs';
const [shang, nm, site, moves, people, kit, linen] = process.argv.slice(2, 9).map(p => path.resolve(p)), here = path.dirname(fileURLToPath(import.meta.url)), code = path.resolve(process.env.MOVES_CODE || path.join(here, '../../../moves')), esbuild = createRequire(nm + '/x.js')('esbuild');
const EDIT = {
  // the houses note what they put where, and who stood there; those people make room, all but guards, the court and the king's guests
  'kit.js': [['folk: [], on: false };', `folk: [], town: [], on: false };
export function note(kind, x = 0, y = 0, z = 0, more = {}) { if (!notes.on) return; const d = aim([0, -1, 0]); notes.town.push({ kind, p: place([x, y, z]), a: Math.atan2(d[0], -d[1]), ...more }); }
const keeps = ([x, y, z], pose) => pose === 'guard' || abs(x) < 28 && y > 56 && y < 82 || abs(x) < 20 && y > 90 && y < 107 && z > 1.5 || abs(x - 2.7) < 1 && abs(y - 7.7) < 1 && z > 0.5;`],
    ['folk({ pose, rank, holds, size, dye: vary(robe) }); stop(-0.25, 0.25, -0.25, 0.25, 1.5);', "vary(robe); const kept = keeps(place([0, 0, 0]), pose); note('who', 0, 0, 0, { pose, rank, holds, kept }); if (kept) stop(-0.25, 0.25, -0.25, 0.25, 1.5);"],
    ["'potter', 'jade'][Math.floor(rnd() * 7)];", "'potter', 'jade'][Math.floor(rnd() * 7)]; note('room', 0, 0, 0, { of: kind, w, d });"], ['ground0(r * 1.5, r * 1.5, r);', "ground0(r * 1.5, r * 1.5, r); note('room', 0, 0, 0, { of: 'home', w: r * 1.6, d: r * 1.6 });"],
    ['w = 1.9, d = 1.1) => {', "w = 1.9, d = 1.1) => { note('bed', x, y, z, { w, d });"], ['const loom = (x, y, z) => {', "const loom = (x, y, z) => { note('loom', x, y, z);"], ['export function hearth(x, y, z = 0, cook = true) {', "export function hearth(x, y, z = 0, cook = true) { if (cook) note('stove', x, y, z);"],
    ['export function well() {', "export function well() { note('well');"], ['tint = 1 } = {}) { r = max(r, 1.45);', "tint = 1 } = {}) { note('granary'); r = max(r, 1.45);"], ['export function furnace(s = 1) {', "export function furnace(s = 1) { note('furnace', 0, 0, 0, { s });"]],
  // of the walkers only the dogs stay
  'folk.js': [['for (let i = 0; i < n; i++) { const dog = i % 14 === 13,', 'for (let i = 0; i < n; i++) { if (i % 14 !== 13) continue; const dog = true,']],
  // the shade in corners is worked out from a picture of the scene; the living people are drawn into it by a scene of their own
  'look.js': [['corner._visibilityCache.push(o); } }; composer.addPass(corner); }', 'corner._visibilityCache.push(o); } }; const paint = corner._renderOverride.bind(corner); corner._renderOverride = (r, m, target, ...more) => { paint(r, m, target, ...more); if (m !== corner.normalMaterial || !ghosts.children.length) return; const c = r.autoClear; r.autoClear = false; r.setRenderTarget(target); r.render(ghosts, camera); r.autoClear = c; }; composer.addPass(corner); }'],
    ['export const noShade = [];', 'export const ghosts = new THREE.Scene(), noShade = [];'], ['const ROOMS = 8;\nconst all = ', 'export const ROOMS = 8;\nexport const all = '], ['const HAZE = `', 'export const HAZE = `']],
  'page.js': [["import * as L from './look.js';", "import * as L from './look.js';\nimport * as living from './crowd.js';"], ['people(notes.folk, ask);', 'people(notes.folk.filter(f => f.kind), ask);'], ["if (b.man) ride(g, { x: -b.l * 0.34, y: 0, z: 0.1, a: Math.PI / 2, pose: 'carry', holds: 'pole', dye: [0.30, 0.22, 0.13], size: 1 });", 'if (b.man) living.boatman(g, -b.l * 0.34, 0.1);'],
    ['plant(TREES); shore();', 'plant(TREES); shore(); await living.settle(notes, { ground, free }); L.onStep(dt => living.live(dt, pos, foot));'], ['window.trial = {', 'window.trial = { L, eye: () => [pos, foot],']],
  'people.js': [UNPACK]
}, mine = new Set(['crowd.js', 'main.js', 'places.js', 'light.js']);
const living = { name: 'living', setup(b) {
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^(people|shang)\.js$/ }, a => ({ path: path.join(people, a.path) }));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if (n === 'crowd.js' && a.resolveDir !== here) return { path: path.join(here, n) }; return a.resolveDir === here ? { path: path.join(mine.has(n) ? here : shang, n) } : null; });
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path), d = path.dirname(a.path), l = d === shang || d === people ? EDIT[n] : null; return l ? { contents: change(fs.readFileSync(a.path, 'utf8'), l, n), loader: 'js', resolveDir: d } : null; });
} };
all(shang + '/tex', site + '/tex'); pack(moves, site + '/moves', 'shang', ['drive_chariot', 'hold_offering_vessel']); clothes(kit, linen, 'shang', site);
await esbuild.build({ entryPoints: { page: path.join(here, 'main.js'), maker: path.join(shang, 'maker.js') }, entryNames: '[name].bundle', bundle: true, minify: true, format: 'iife', logLevel: 'warning', outdir: site, nodePaths: [nm], plugins: [living] });
const v = crypto.createHash('sha256').update(fs.readFileSync(site + '/page.bundle.js')).update(fs.readFileSync(site + '/maker.bundle.js')).digest('hex').slice(0, 8);
fs.writeFileSync(site + '/index.html', change(fs.readFileSync(shang + '/index.html', 'utf8'), [['src="page.bundle.js"', `src="page.bundle.js?v=${v}"`], ['</style>', '#shade{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .25s}#shade.on{opacity:1}</style>'], ['<div id="wait">', '<div id="shade"></div><div id="wait">'], ['<title>The Great City Shang', '<title>Living in the Great City Shang']], 'index.html'));
