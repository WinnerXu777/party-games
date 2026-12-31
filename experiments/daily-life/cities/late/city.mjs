// How a quarter of 1910 is read: the small changes made on the way, and where each file comes from. Used by build.mjs. The folders of the town (experiments/town-1910 and the quarters, pull request 14) are never changed.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { CLOTHES, change } from '../../kit-pack.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)); export const EDIT = {
  // the beds say where they are; seats, stoves, looms and counters do so already
  'furnish.js': [["def('canopyBed', 2.15, 1.45, 2.3, () => {", "def('canopyBed', 2.15, 1.45, 2.3, () => { spot(0.6, -0.66, 0, Math.PI / 2, 'bed', 'sleep');"], ["def('plankBed', 2.0, 1.0, 0.9, () => {", "def('plankBed', 2.0, 1.0, 0.9, () => { spot(0.54, -0.46, 0, Math.PI / 2, 'bed', 'sleep');"]],
  'town.js': [["import { peopleOf } from './folk.js';", "import { peopleOf } from './crowd.js';"], ['b.onclick = () => setMood(b.dataset.mood);', 'void 0;']]
}, MINE = new Set(['crowd.js', 'main.js', 'places.js', 'traffic.js']);
export const reader = ({ root, quarter, people, code }) => { const town = path.join(root, 'town-1910'); return { name: 'living', setup(b) {
  b.onResolve({ filter: /^QUARTER$/ }, () => ({ path: path.join(root, quarter, 'page.js') }));
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^(people|qing)\.js$/ }, a => ({ path: path.join(people, a.path) }));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if (n === 'crowd.js' && (a.resolveDir === town || a.resolveDir === path.resolve(here, '../..'))) return { path: path.join(here, n) }; return a.resolveDir === here ? { path: path.join(MINE.has(n) ? here : town, n) } : null; });
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path), d = path.dirname(a.path);
    // of folk.js only the shadows that move are wanted
    if (d === town && n === 'folk.js') { const m = fs.readFileSync(a.path, 'utf8').match(/^function movingShadows[\s\S]*?^}/m); if (!m) throw new Error('folk.js has changed, cannot find: movingShadows'); return { contents: "import * as THREE from 'three';\nexport " + m[0], loader: 'js', resolveDir: d }; }
    const l = d === town ? EDIT[n] : d === people && n === 'people.js' ? CLOTHES : null; return l ? { contents: change(fs.readFileSync(a.path, 'utf8'), l, n), loader: 'js', resolveDir: d } : null; });
} }; };
