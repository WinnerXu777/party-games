// The animals and carts of experiments/moves in a built city: beastFiles() puts the shapes, pictures and movements of the wanted kinds into the site, beasts() lets esbuild find the code and changes the copy it works on. The folder itself is only read.
import fs from 'node:fs'; import path from 'node:path'; import { change, copy } from './kit-pack.mjs';
export function beastFiles(from, to, kinds) {
  fs.mkdirSync(to, { recursive: true }); const all = JSON.parse(fs.readFileSync(path.join(from, 'beasts.json'))); fs.writeFileSync(path.join(to, 'beasts.json'), JSON.stringify(Object.fromEntries(kinds.map(k => { if (!all[k]) throw new Error('no such animal: ' + k); return [k, all[k]]; }))));
  for (const k of kinds) { fs.writeFileSync(path.join(to, `beast_${k}.json`), JSON.stringify(fs.readFileSync(path.join(from, `beast_${k}.bin.gz`)).toString('base64'))); for (const n of [`beast_${k}.jpg`, `beast_${k}_n.jpg`]) copy(path.join(from, n), path.join(to, n)); } copy(path.join(from, 'LICENSE-Rocketbox.md'), path.join(to, 'LICENSE-Rocketbox.md'));
}
const HELP = ['wheel', 'bow', 'rail', 'plank', 'sack', 'shafts', 'oxshafts', 'umbrella'], EDIT = { 'rides.js': HELP.map(n => [`\nconst ${n} = `, `\nexport const ${n} = `]), 'horses.js': [["import { open } from './moves.js';", "import { open } from 'beast-open';"]], 'beasts.js': [["import { open } from './moves.js';", "import { open } from 'beast-open';"]] };
/** text instead of .gz, because some places serve no .gz files */
const OPEN = "export async function open(url) { const r = await fetch(url.replace('.bin.gz', '.json')); if (!r.ok) throw new Error(url + ' ' + r.status); const b = Uint8Array.from(atob(await r.json()), c => c.charCodeAt(0)); return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }";
export const beasts = code => ({ name: 'beasts', setup(b) {
  b.onResolve({ filter: /^(beasts|horses|rides)\.js$/ }, a => ({ path: path.join(code, a.path) })); b.onResolve({ filter: /^beast-open$/ }, a => ({ path: a.path, namespace: 'open' })); b.onLoad({ filter: /./, namespace: 'open' }, () => ({ contents: OPEN, loader: 'js' }));
  b.onLoad({ filter: /[\\/](beasts|horses|rides)\.js$/ }, a => path.dirname(a.path) === code ? { contents: change(fs.readFileSync(a.path, 'utf8'), EDIT[path.basename(a.path)], path.basename(a.path)), loader: 'js', resolveDir: code } : null);
} });
