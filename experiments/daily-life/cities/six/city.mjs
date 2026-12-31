// How the city of 450 is read: the small changes made on the way, and where each file comes from. Used by build.mjs. The folder of the city (experiments/six-dynasties, pull request 13) is never changed.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
import { CLOTHES, change } from '../../kit-pack.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), after = (from, to) => [from, from + to], EDIT = {
  // the furniture notes where it was put
  'kit.js': [['/** makes something at a place;', `export const NOTE = [];
export function note(kind, more = {}, a = 0) { NOTE.push({ kind, p: place([0, 0, 0]), a: Math.atan2(T.s, T.c) + a, ...more }); }
/** makes something at a place;`],
    // how high somebody stands who was put on a couch, a ladder or a deck: the city itself forgets the floor below
    ['a: T.m < 0 ? q - a : q + a, ...more', 'a: T.m < 0 ? q - a : q + a, up: p[2], ...more']],
  'furnish.js': [["export function couch(w = 1.9,", "import { note } from './kit.js';\nexport function couch(w = 1.9,"], after("pad = '#c79a4a', matTint } = {}) {", " if (pad) note('couch', { w, d, h }, Math.PI);"), after("inner = '#d8c9a4', pic = 'silk clouds' } = {}) {", " note('bed', { w, d, h: .5 });"),
    after('export function stove(n = 2, { fire = 1, steam = true } = {}) {', " note('stove');"), after('export function forge() {', " note('forge');"), after("export function desk(w = 1.2, { pic = 'poem', tint = DEEP } = {}) {", " note('desk');")],
  // of the old figures only the animals and the gilt statues are drawn. The lists stay whole, because the worked-out light counts along them
  'people.js': [[/^const unpack = .*$/m, "const unpack = async name => { const { j, z } = await (await fetch(`crowd/${name}.json`)).json(), b = await new Response(new Blob([Uint8Array.from(atob(z), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); return { j, b }; };"],
    ['W.folk.forEach(add);', 'W.folk.forEach((f, i) => { if (f.beast || f.still) add(f, i); });'], ['WALKS.map((w, k) => { const o = add(', 'WALKS.map((w, k) => { if (!w.beast) return null; const o = add('], ['turn: null }); return o; });', 'turn: null }); return o; }).filter(Boolean);']],
  // the people stand in the city's light and throw shadows from near
  'look.js': [['const COMMON = ', 'export const COMMON = '], ['const LIGHT = ', 'export const LIGHT = '], ['renderer.setRenderTarget(to); renderer.clear(true, true, false);', 'if (api.folk) api.folk.visible = to === near; renderer.setRenderTarget(to); renderer.clear(true, true, false);'], ['beat % 4 === 0', 'beat % 2 === 0']],
  'page.js': [["import { crowd } from './people.js';", "import { crowd } from './people.js';\nimport * as living from './crowd.js';"], ['L.mesh(sort, s, b, tier); }', "if (light && sort === 'all' && tier === 'big') living.ground(s, b); L.mesh(sort, s, b, tier); }"],
    ["'Waking the people'));", "'Waking the people')); await living.settle({ L, walk, W, WALKS, small });"], ['people.tick(t, dt, me); L.moving = !small && people.near;', 'people.tick(t, dt, me); living.live(dt, me); L.moving = !small;'], ['L.snapEye(d); L.dirty(); L.draw(t, d, .01);', 'L.snapEye(d); L.dirty(); living.live(.0001, me); L.draw(t, d, .01);'],
    ["b.addEventListener('click', () => { setMood(b.dataset.m); b.blur(); })", 'void 0'], ['window.trial = { L,', 'window.trial = { redraw: () => { L.dirty(); L.draw(t, walk.where(me.x, me.y, me.z)[1], .01); }, L,']],
  'kit_people.js': CLOTHES
}, MINE = new Set(['crowd.js', 'main.js', 'places.js', 'light.js']), edit = (text, list, n) => { const plain = []; for (const [a, b] of list) if (a instanceof RegExp) { if (!a.test(text)) throw new Error(`${n} has changed, cannot find: ${a}`); text = text.replace(a, () => b); } else plain.push([a, b]); return change(text, plain, n); };
export const reader = ({ city, people, code }) => ({ name: 'living', setup(b) {
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^(people|six)\.js$/ }, a => ({ path: path.join(people, a.path) }));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if (n === 'crowd.js') return { path: path.join(here, n) }; if (a.resolveDir !== here && a.resolveDir !== city) return null; return { path: path.join(a.resolveDir === here && MINE.has(n) ? here : city, n) }; });
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path), d = path.dirname(a.path), l = d === city ? EDIT[n] : d === people && n === 'people.js' ? EDIT['kit_people.js'] : null; return l ? { contents: edit(fs.readFileSync(a.path, 'utf8'), l, n), loader: 'js', resolveDir: d } : null; });
} });
/** the city's own figures for the site: the animals whole, and of the people only what the gilt statues need. One file of text each */
export function figures(city, site) {
  fs.mkdirSync(site + '/crowd', { recursive: true }); const read = n => [JSON.parse(fs.readFileSync(`${city}/crowd/${n}.json`, 'utf8')), fs.readFileSync(`${city}/crowd/${n}.bin`)], write = (n, j, z) => fs.writeFileSync(`${site}/crowd/${n}.json`, JSON.stringify({ j, z: z.toString('base64') })); write('beasts', ...read('beasts'));
  const [j, z] = read('people'), b = zlib.gunzipSync(z), out = []; let size = 0; const move = (at, bytes) => { const cut = b.subarray(at[0], at[0] + at[1] * bytes), was = size; out.push(cut); size += cut.length; const pad = -size & 7; out.push(Buffer.alloc(pad)); size += pad; return [was, at[1]]; };
  for (const r of Object.values(j.rigs)) if (r.cloth) r.cloth = move(r.cloth, 2);
  j.clips = Object.fromEntries(Object.entries(j.clips).filter(([k]) => k === 'F/salute' || k === 'F/stand').map(([k, c]) => [k, { ...c, q: move(c.q, 2), p: move(c.p, 2), ...(c.c ? { c: move(c.c, 2) } : {}) }]));
  j.meshes = Object.fromEntries(['outfit/lady', 'head/lan', 'hat/cross bun'].map(k => { const m = { ...j.meshes[k] }; for (const [f, bytes] of [['P', 2], ['N', 1], ['U', 2], ['K', 1], ['I', 2], ['W', 1], ['T', 2]]) m[f] = move(m[f], bytes); return [k, m]; })); write('people', j, zlib.gzipSync(Buffer.concat(out), { level: 9 }));
}
