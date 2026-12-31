// node build.mjs SONG_FOLDER NODE_MODULES SITE: the Song city with living people. The Song folder is only read, never changed.
// NODE_MODULES holds three@0.187.0 and esbuild; SONG_FOLDER is experiments/song-dynasty (pull request 6).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const [song, nm, site] = process.argv.slice(2).map(p => path.resolve(p)), here = path.dirname(fileURLToPath(import.meta.url)), esbuild = createRequire(nm + '/x.js')('esbuild');
const change = (text, list, file) => { for (const [a, b] of list) { if (text.split(a).length !== 2) throw new Error(`${file} has changed, cannot find: ${a.slice(0, 60)}`); text = text.replace(a, () => b); } return text; };
const EDIT = {
  // arms that can be raised (gait.w), and things in the hands that go with them (part 3)
  'look.js': [['float d = max(0.0, 1.36 - p.z), a = 0.40 * amp * st;', 'float d = part > 2.5 ? 1.36 - p.z : max(0.0, 1.36 - p.z), a = 0.40 * amp * st + gait.w * (part > 2.5 || p.x > 0.0 ? 1.0 : 0.7);'], ['p.z = 1.36 + min(0.0, q.y) + max(0.0, p.z - 1.36);', 'p.z = part > 2.5 ? 1.36 + q.y : 1.36 + (gait.w > 0.02 ? q.y : min(0.0, q.y)) + max(0.0, p.z - 1.36);']],
  'people.js': [['export const TALL', 'export { cloth, robe, crossed, round, belt, legs, feet, arm, arms, head, lady, seated, HANG, WORK, FOLD, POLE };\nexport const TALL']]
};
const living = { name: 'living', setup(b) {
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if (a.resolveDir !== here && a.resolveDir !== song) return null; return { path: ['crowd.js', 'figures.js', 'main.js'].includes(n) ? path.join(here, n) : path.join(song, n) }; });
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path); return path.dirname(a.path) === song && EDIT[n] ? { contents: change(fs.readFileSync(a.path, 'utf8'), EDIT[n], n), loader: 'js' } : null; });
  b.onLoad({ filter: /places\.json$/ }, a => { const { walls, floors, ...c } = JSON.parse(fs.readFileSync(a.path, 'utf8')); return { contents: JSON.stringify(c), loader: 'json' }; });
} };
fs.mkdirSync(site, { recursive: true }); fs.cpSync(song + '/art', site + '/art', { recursive: true });
await esbuild.build({ entryPoints: [here + '/main.js'], bundle: true, minify: true, format: 'iife', logLevel: 'warning', outfile: site + '/page.bundle.js', nodePaths: [nm], plugins: [living] });
const v = crypto.createHash('sha256').update(fs.readFileSync(site + '/page.bundle.js')).digest('hex').slice(0, 8);
fs.writeFileSync(site + '/index.html', change(fs.readFileSync(song + '/index.html', 'utf8'), [['page.bundle.js', 'page.bundle.js?v=' + v], ['<title>Song city: Bianjing, about 1100</title>', '<title>A living Song city: Bianjing, about 1100</title>']], 'index.html'));
