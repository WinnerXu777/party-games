// How the Qin city's own files are read: the small changes made on the way, and where each file comes from. Used by build.mjs. The Qin folder itself is never changed.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { CLOTHES, change } from '../../kit-pack.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), noted = (from, to) => [from, from + to], EDIT = {
  // the furniture notes where it was put
  'kit.js': [['/** runs make and gives back what it made.', `export const NOTE = [];
export function note(kind, more = {}, p = [0, 0, 0], a = 0) { const d = aim([Math.sin(a), -Math.cos(a), 0]); NOTE.push({ kind, p: place(p), a: Math.atan2(d[0], -d[1]), ...more }); }
/** runs make and gives back what it made.`]],
  'furnish.js': [["// ---- sitting and sleeping", "import { note } from './kit.js';\n// ---- sitting and sleeping"], noted("export const seat = (x, y, a = 0, tint = '#b8a068') =>", " (note('seat', {}, [x, y, 0], a), 0) ||"), noted("quilt = null, h = .24 } = {}) {", " note(quilt ? 'bed' : 'couch', { w, d, h }, [0, 0, 0], quilt ? Math.PI : 0);"),
    noted('export const sleep = (x, y, a = 0, tint) =>', " (note('bed', { w: 1.9, d: .84, h: 0 }, [x, y, 0], a - Math.PI / 2), 0) ||"), noted("export function stove(w = 1.5, { pots = 2, lit = true } = {}) {", " note('stove', { w });"), noted("export function loom(cloth = '#b8a47c') {", " note('loom');"), noted('export function forge() {', " note('forge');"), noted('export const desk = (w = 1.1) =>', " (note('desk'), 0) ||")],
  'work.js': [['export function sty(w = 3, d = 2.8) {', "import { note } from './kit.js';\nexport function sty(w = 3, d = 2.8) { note('sty', { w, d }, [0, d / 2, 0]);"]],
  // the people stand in the city's light and throw their shadows where its own people did
  'look.js': [['const COMMON = ', 'export const COMMON = '], ['const LIGHT = ', 'export const LIGHT = '], ['U.uFolkOn.value = near_.length ? 1 : 0; if (near_.length) {', 'U.uFolkOn.value = near_.length || api.folk ? 1 : 0; if (near_.length || api.folk) {'], ['return Object.assign(api, { THREE,', 'return Object.assign(api, { shadeFolk, THREE,']],
  'page.js': [["import { company } from './figures.js';", "import * as living from './crowd.js';"], ['L.mesh(sort, s, b, tier); }', "if (light && sort === 'all' && tier === 'big') living.ground(s, b); L.mesh(sort, s, b, tier); }"], ['const folk = company(L,', 'const folk = await living.company({ L, walk, W, small },'], ["b.addEventListener('click', () => { setMood(b.dataset.m); b.blur(); })", 'void 0']],
  'kit_people.js': CLOTHES
}, MINE = new Set(['crowd.js', 'main.js', 'places.js', 'light.js', 'traffic.js', 'ways.js']);
export const reader = ({ qin, people, code }) => ({ name: 'living', setup(b) {
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^(people|qin)\.js$/ }, a => ({ path: path.join(people, a.path) }));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if (n === 'crowd.js') return { path: path.join(here, n) }; if (a.resolveDir !== here && a.resolveDir !== qin) return null; if (a.resolveDir === qin && MINE.has(n) && n !== 'light.js') return null; return { path: path.join(a.resolveDir === here && MINE.has(n) ? here : qin, n) }; });
  b.onResolve({ filter: /^\.\/districts\/[\w-]+\.js$/ }, a => a.resolveDir === here ? { path: path.join(qin, a.path) } : null);
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path), d = path.dirname(a.path), l = d === qin ? EDIT[n] : d === people && n === 'people.js' ? EDIT['kit_people.js'] : null; return l ? { contents: change(fs.readFileSync(a.path, 'utf8'), l, n), loader: 'js', resolveDir: d } : null; });
} });
