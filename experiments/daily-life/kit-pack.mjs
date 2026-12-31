// The finished clothes and heads of experiments/people for one dynasty, in a page's folder. The many small files come in three boxes of text, which every host will serve;
// UNPACK is the change to people.js that opens them.
import fs from 'node:fs'; import path from 'node:path';
export const UNPACK = ['async function unzip(url) {', `const boxes = {}, fetch = async url => { const n = url.split('/').pop(), box = /^face_/.test(n) ? n.slice(0, 6) : /^head_|\\.json$|\\.gz$/.test(n) ? 'clothes' : null; if (!box) return globalThis.fetch(url); const all = await (boxes[box] ||= globalThis.fetch(url.slice(0, -n.length) + box + '.box.json').then(r => { if (!r.ok) throw new Error(url); return r.json(); })); if (!all[n]) throw new Error(url); return new Response(Uint8Array.from(atob(all[n]), c => c.charCodeAt(0))); };\nasync function unzip(url) {`];
export const copy = (a, b) => { if (!fs.existsSync(b) || fs.statSync(b).size !== fs.statSync(a).size) { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); } };
export const all = (a, b, ok = () => true) => { for (const e of fs.readdirSync(a, { withFileTypes: true })) e.isDirectory() ? all(path.join(a, e.name), path.join(b, e.name), ok) : ok(e.name) && copy(path.join(a, e.name), path.join(b, e.name)); };
export const change = (text, list, file) => { for (const [a, b] of list) { if (text.split(a).length !== 2) throw new Error(`${file} has changed, cannot find: ${a.slice(0, 60)}`); text = text.replace(a, () => b); } return text; };
/** kit: the finished kit; linen: a folder with rough_linen_diff.jpg and rough_linen_nor.jpg (Poly Haven, CC0) */
export function clothes(kit, linen, dynasty, site) {
  fs.mkdirSync(site + '/kit', { recursive: true }); const names = fs.readdirSync(kit);
  for (const [box, ok] of [['face_M', /^face_M/], ['face_F', /^face_F/], ['clothes', new RegExp(`^head_|^${dynasty}_`)]]) fs.writeFileSync(`${site}/kit/${box}.box.json`, JSON.stringify(Object.fromEntries(names.filter(n => ok.test(n)).map(n => [n, fs.readFileSync(path.join(kit, n)).toString('base64')]))));
  for (const n of names.filter(n => /^base_/.test(n))) copy(path.join(kit, n), path.join(site, 'kit', n)); for (const n of ['rough_linen_diff.jpg', 'rough_linen_nor.jpg']) copy(path.join(linen, n), path.join(site, 'kit', n)); copy(path.join(kit, '../LICENSE-Rocketbox.md'), site + '/kit/LICENSE-Rocketbox.md');
}
