// What build.mjs changes in the Chunqiu city while it reads it (experiments/chunqiu, pull request 12). The city's own folder stays as it is.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { CLOTHES, change } from '../../kit-pack.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
export const EDIT = {
  // the houses note where their beds, hearths and furnaces stand, and what each room is
  'kit.js': [['folk: [], beasts: [] };', "folk: [], beasts: [], town: [] };\nexport const note = (kind, x = 0, y = 0, z = 0, more = {}) => { const [a, b, c] = spot(x, y, z); notes.town.push({ kind, p: [a, b, c], a: heading(), ...more }); };"]],
  'houses.js': [["import { C, PI, U,", "import { notes, C, PI, U,"], ["typeof kind === 'function' ?", "Object.assign(notes.rooms.at(-1), { of: typeof kind === 'function' ? '' : kind, house: name }); typeof kind === 'function' ?"]],
  'things.js': [["export const bed = (x, y, z, a, k = 0) => at(x, y, z, a, () => {", "import { note } from './kit.js';\nexport const bed = (x, y, z, a, k = 0) => at(x, y, z, a, () => { note('bed');"], ["export const hearth = (x, y, z, over = 'ding') => at(x, y, z, 0, () => {", "export const hearth = (x, y, z, over = 'ding') => at(x, y, z, 0, () => { note('hearth');"]],
  'works.js': [["export const well = (x, y, z) => at(x, y, z, .4, () => {", "import { note } from './kit.js';\nexport const well = (x, y, z) => at(x, y, z, .4, () => { note('well');"]],
  // of the old figures only herons and cranes are drawn; all other animals come from traffic.js
  'folk.js': [['const BONES = 12,', 'export const leads = []; const BONES = 12,'], ['for (const p of PATHS) {', 'for (const p of PATHS) { continue;'], ['o.i = i; const l =', 'o.i = i; if (!o.beast) { leads.push(o); continue; } const l =']],
  'look.js': [['const LIGHT = `', 'export const LIGHT = `']],
  'page.js': [["import { ways } from './walk.js';", "import { ways } from './walk.js';\nimport { mood as moodNow } from './look.js';\nimport * as living from './crowd.js';"], ['people(notes, PATHS,', 'people({ ...notes, folk: [], beasts: notes.beasts.filter(b => !living.REAL.has(b.kind)) }, PATHS,'],
    ["light('day')]);", "light('day')]); $('say').textContent = 'The people wake up'; await living.settle(notes, W, PATHS, high);"], ['stepFolk(dt, pos, ground); step(dt); draw(); n++;', 'stepFolk(dt, pos, ground); living.live(dt, pos); step(dt); draw(); n++;'],
    // doors open for everybody, but one hears only the own
    ['want = still ? d.open : n || d.hold ? 1 : 0; if (want === 1 &&', 'want = still ? d.open : n || d.hold || living.at(d.mx, d.my, d.z) ? 1 : 0; if (n && want === 1 &&'], ['if (!p) break; pos[0] = p[0];', 'if (!p || living.beast(p, pos)) break; pos[0] = p[0];'], ['window.trial = { go,', 'window.trial = { moodName: () => moodNow, camera, go,']],
  'people.js': CLOTHES
}, OWN = new Set(['crowd.js', 'main.js', 'places.js', 'light.js', 'traffic.js']);
export const reader = ({ city, people, code }) => ({ name: 'living', setup(b) {
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^(people|chunqiu)\.js$/ }, a => ({ path: path.join(people, a.path) }));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if (n === 'crowd.js' && a.resolveDir !== here) return { path: path.join(here, n) }; return a.resolveDir === here ? { path: path.join(OWN.has(n) ? here : city, n) } : null; });
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path), d = path.dirname(a.path), l = d === city || d === people && n === 'people.js' ? EDIT[n] : null; return l ? { contents: change(fs.readFileSync(a.path, 'utf8'), l, n), loader: 'js', resolveDir: d } : null; });
} });
