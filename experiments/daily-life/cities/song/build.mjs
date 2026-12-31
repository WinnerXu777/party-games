// node build.mjs SONG_FOLDER NODE_MODULES SITE MOVES [try.js]: the Song city with living people. The Song folder is only read, never changed.
// NODE_MODULES holds three@0.187.0 and esbuild; SONG_FOLDER is experiments/song-dynasty (pull request 6);
// MOVES holds clips.json and its neighbours from experiments/moves. try.js shows the people alone, for checking them.
// The tools come from things.js of experiments/moves; MOVES_CODE names that folder while it is still on a branch of its own.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { pack } from '../../moves-pack.mjs';
const [song, nm, site, moves] = process.argv.slice(2, 6).map(p => path.resolve(p)), entry = process.argv[6] || 'main.js', code = path.resolve(process.env.MOVES_CODE || path.join(path.dirname(fileURLToPath(import.meta.url)), '../../../moves')), here = path.dirname(fileURLToPath(import.meta.url)), esbuild = createRequire(nm + '/x.js')('esbuild');
const change = (text, list, file) => { for (const [a, b] of list) { if (text.split(a).length !== 2) throw new Error(`${file} has changed, cannot find: ${a.slice(0, 60)}`); text = text.replace(a, () => b); } return text; };
const EDIT = {
  // arms that can be raised (gait.w), and things in the hands that go with them (part 3)
  'look.js': [['float d = max(0.0, 1.36 - p.z), a = 0.40 * amp * st;', 'float d = part > 2.5 ? 1.36 - p.z : max(0.0, 1.36 - p.z), a = 0.40 * amp * st + gait.w * (part > 2.5 || p.x > 0.0 ? 1.0 : 0.7);'], ['p.z = 1.36 + min(0.0, q.y) + max(0.0, p.z - 1.36);', 'p.z = part > 2.5 ? 1.36 + q.y : 1.36 + (gait.w > 0.02 ? q.y : min(0.0, q.y)) + max(0.0, p.z - 1.36);'],
    // a second kind of figure: on the shared skeleton, moved by the recordings
    ["${folk ? MOVE : ''}", "${folk ? folk.glsl || MOVE : ''}"], ["m.customProgramCacheKey = () => 'song' + leafy + folk;", "m.customProgramCacheKey = () => 'song' + leafy + (folk.glsl ? 'moved' : folk);"], ['vInfo.yz = vec2(dye > 3.5 ? 4.0', 'vInfo.yz = dye > 9.5 ? vec2(0.0, 1.0) : vec2(dye > 3.5 ? 4.0'],
    ['export function geometry(s) {', 'export function geometry(s) { if (s.isBufferGeometry) return s;'], ['{ cols: { value: cols }', '{ ...folk.uniforms, cols: { value: cols }'],
    ['// ---- sky', `const movedBy = {};
export function moved(s, count, sex, glsl, tMoves, bind) { const o = mesh(s, false, count), g = bind(o.geometry); g.deleteAttribute('uv'); for (const n of ['trim', 'clip']) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.boundingSphere = null;
  if (!movedBy[sex]) { const d = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), full = 'attribute vec4 trim;\\n' + glsl; d.onBeforeCompile = s => { s.uniforms.tMoves = tMoves; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\\n' + glsl).replace('#include <begin_vertex>', '#include <begin_vertex>\\nvec3 nn = vec3(0.0, 0.0, 1.0); alive(transformed, nn, 0.0, 0.0);'); }; d.customProgramCacheKey = () => 'song moved shade'; movedBy[sex] = [wear(new THREE.MeshStandardMaterial({ metalness: 0, shadowSide: THREE.DoubleSide }), false, { glsl: full, uniforms: { tMoves } }), d]; }
  [o.material, o.customDepthMaterial] = movedBy[sex]; return o; }
// ---- sky`]],
  'people.js': [['export const TALL', 'export { cloth, robe, strip, crossed, round, belt, legs, feet, arm, arms, head, lady, seated, HANG, WORK, FOLD, POLE };\nexport const TALL']]
};
const living = { name: 'living', setup(b) {
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) }));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if (n === 'crowd.js' && a.importer.endsWith('panel.js')) return { path: path.join(here, n) }; if (a.resolveDir !== here && a.resolveDir !== song || n === 'try.js') return null; return { path: ['crowd.js', 'figures.js', 'main.js', 'cast.js'].includes(n) ? path.join(here, n) : path.join(song, n) }; });
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path); return path.dirname(a.path) === song && EDIT[n] ? { contents: change(fs.readFileSync(a.path, 'utf8'), EDIT[n], n), loader: 'js' } : null; });
  b.onLoad({ filter: /places\.json$/ }, a => { const { walls, floors, ...c } = JSON.parse(fs.readFileSync(a.path, 'utf8')); return { contents: JSON.stringify(c), loader: 'json' }; });
} };
fs.mkdirSync(site, { recursive: true }); fs.cpSync(song + '/art', site + '/art', { recursive: true });
if (moves) pack(moves, site + '/moves', 'song');
await esbuild.build({ entryPoints: [path.join(here, entry)], bundle: true, minify: true, format: 'iife', logLevel: 'warning', outfile: site + '/page.bundle.js', nodePaths: [nm], plugins: [living] });
const v = crypto.createHash('sha256').update(fs.readFileSync(site + '/page.bundle.js')).digest('hex').slice(0, 8);
fs.writeFileSync(site + '/index.html', change(fs.readFileSync(song + '/index.html', 'utf8'), [['page.bundle.js', 'page.bundle.js?v=' + v], ['<title>Song city: Bianjing, about 1100</title>', '<title>A living Song city: Bianjing, about 1100</title>']], 'index.html'));
