// node lab/build.mjs SITE NODE_MODULES PEOPLE [era]: a bare floor with the people of a built city, to look at clothes and movements close up. SITE is a city made by cities/*/build.mjs (its kit/ and moves/ are used);
// MOVES_CODE names experiments/moves as for the cities. shots.mjs takes pictures of it, measure.mjs counts what goes wrong.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { CLOTHES } from '../kit-pack.mjs'; import { PEOPLE, edit } from '../cities/song/edits.mjs';
const [site, nm, people] = process.argv.slice(2, 5).map(p => path.resolve(p)), era = process.argv[5] || 'song', here = path.dirname(fileURLToPath(import.meta.url)), code = path.resolve(process.env.MOVES_CODE || path.join(here, '../../moves')), esbuild = createRequire(nm + '/x.js')('esbuild');
const wardrobe = { late: 'qing' }[era] || era, own = path.join(here, '../cities', era, 'places.json');
await esbuild.build({ entryPoints: [path.join(here, 'lab.js')], bundle: true, minify: false, format: 'iife', logLevel: 'warning', outfile: site + '/lab.bundle.js', nodePaths: [nm], define: { ERA: JSON.stringify(era), DYNASTY: JSON.stringify(wardrobe) }, plugins: [{ name: 'lab', setup(b) {
  b.onResolve({ filter: /^things(_work|_times)?\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^people\.js$/ }, a => ({ path: path.join(people, a.path) })); b.onResolve({ filter: /^wardrobe$/ }, () => ({ path: path.join(people, wardrobe + '.js') }));
  b.onResolve({ filter: /^places$/ }, () => fs.existsSync(own) ? { path: own } : { path: 'none', namespace: 'none' }); b.onLoad({ filter: /./, namespace: 'none' }, () => ({ contents: 'null', loader: 'json' }));
  b.onLoad({ filter: /people\.js$/ }, a => path.dirname(a.path) === people ? { contents: edit(fs.readFileSync(a.path, 'utf8'), [...CLOTHES, ...(era === 'song' ? PEOPLE : [])], 'people.js'), loader: 'js', resolveDir: people } : null);
} }] });
fs.writeFileSync(site + '/lab.html', '<!doctype html><meta charset="utf-8"><title>People, close up</title><style>body{margin:0;background:#999}canvas{display:block}</style><body><script src="lab.bundle.js"></script></body>\n');
