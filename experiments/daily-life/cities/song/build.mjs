// node build.mjs SONG_FOLDER NODE_MODULES SITE MOVES PEOPLE KIT LINEN: the Song city with living people. The Song folder is only read, never changed.
// SONG_FOLDER is experiments/song-dynasty; MOVES holds clips.json of experiments/moves; PEOPLE is experiments/people, KIT its finished clothes and heads; LINEN a folder with
// rough_linen_diff.jpg and rough_linen_nor.jpg (Poly Haven, CC0). MOVES_CODE names experiments/moves while it is on a branch of its own. NODE_MODULES holds three@0.187.0 and esbuild.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { pack } from '../../moves-pack.mjs'; import { UNPACK, change, clothes } from '../../kit-pack.mjs'; import { CITY, PEOPLE, edit } from './edits.mjs';
const [song, nm, site, moves, people, kit, linen] = process.argv.slice(2, 9).map(p => path.resolve(p)), here = path.dirname(fileURLToPath(import.meta.url)), code = path.resolve(process.env.MOVES_CODE || path.join(here, '../../../moves')), esbuild = createRequire(nm + '/x.js')('esbuild');
const EDIT = { ...CITY, 'people.js': [UNPACK, ...PEOPLE] };
const mine = new Set(['crowd.js', 'main.js', 'light.js', 'cut.js', 'speed.js']), living = { name: 'living', setup(b) {
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^(people|song)\.js$/ }, a => ({ path: path.join(people, a.path) }));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => { const n = a.path.slice(2); if ((n === 'crowd.js' || n === 'cut.js') && a.resolveDir !== here) return { path: path.join(here, n) }; if (n === 'city-light.js') return { path: path.join(song, 'light.js') }; return a.resolveDir === here ? { path: path.join(mine.has(n) ? here : song, n) } : null; });
  b.onLoad({ filter: /\.js$/ }, a => { const n = path.basename(a.path), d = path.dirname(a.path), l = d === song && n !== 'people.js' || d === people ? EDIT[n] : null; return l ? { contents: edit(fs.readFileSync(a.path, 'utf8'), l, n), loader: 'js', resolveDir: d } : null; });
  b.onLoad({ filter: /places\.json$/ }, a => { const { walls, floors, ...c } = JSON.parse(fs.readFileSync(a.path, 'utf8')); return { contents: JSON.stringify(c), loader: 'json' }; });
} };
fs.mkdirSync(site, { recursive: true }); fs.cpSync(song + '/art', site + '/art', { recursive: true }); pack(moves, site + '/moves', 'song'); clothes(kit, linen, 'song', site);
await esbuild.build({ entryPoints: [path.join(here, 'main.js')], bundle: true, minify: true, format: 'iife', logLevel: 'warning', outfile: site + '/page.bundle.js', nodePaths: [nm], plugins: [living] });
const v = crypto.createHash('sha256').update(fs.readFileSync(site + '/page.bundle.js')).digest('hex').slice(0, 8);
fs.writeFileSync(site + '/index.html', change(fs.readFileSync(song + '/index.html', 'utf8'), [['page.bundle.js', 'page.bundle.js?v=' + v], ['<title>Song city: Bianjing, about 1100</title>', '<title>A living Song city: Bianjing, about 1100</title>']], 'index.html'));
fs.writeFileSync(site + '/speed-test.html', change(fs.readFileSync(site + '/index.html', 'utf8'), [['<script src="page.bundle.js', '<script>window.SPEED_TEST = true;</script>\n<script src="page.bundle.js'], ['<title>A living Song city: Bianjing, about 1100</title>', '<title>Speed test of the Song city</title>']], 'index.html'));
