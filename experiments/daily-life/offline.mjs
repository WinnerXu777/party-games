// node offline.mjs SITE OUT: a built city as a folder that opens with a double click on index.html, without a server and without the network.
// A browser does not let a page opened from the disk fetch the files beside it, but it does run scripts. So every file goes into scripts, and fetch and <img> look there first.
import fs from 'node:fs'; import path from 'node:path';
const [site, out] = process.argv.slice(2).map(p => path.resolve(p)), PART = 6e6, files = [];
if (!site || !out || !fs.existsSync(site + '/index.html')) throw new Error('usage: node offline.mjs SITE OUT, where SITE is a built city');
const TYPE = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json', '.js': 'text/javascript', '.woff2': 'font/woff2' };
for (const f of fs.readdirSync(site, { recursive: true }).map(String).sort()) if (fs.statSync(path.join(site, f)).isFile() && !f.endsWith('.html') && f !== 'page.bundle.js') files.push(f);
fs.mkdirSync(out + '/city', { recursive: true }); const parts = []; let text = '';
const flush = () => { if (!text) return; const n = `city/part${String(parts.length + 1).padStart(2, '0')}.js`; fs.writeFileSync(path.join(out, n), text); parts.push(n); text = ''; };
for (const f of files) { text += `keep(${JSON.stringify(f.split(path.sep).join('/'))},${JSON.stringify(TYPE[path.extname(f)] || 'application/octet-stream')},"${fs.readFileSync(path.join(site, f)).toString('base64')}");\n`; if (text.length > PART) flush(); } flush();
fs.writeFileSync(out + '/city/open.js', `const kept = new Map(), inside = u => { try { return kept.get(decodeURIComponent(new URL(u, document.baseURI).href.split(/[?#]/)[0].slice(new URL('.', document.baseURI).href.length))); } catch { return null; } };
window.keep = (name, type, text) => { const b = atob(text), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); kept.set(name, new Blob([a], { type })); };
const far = window.fetch.bind(window); window.fetch = (u, o) => { const f = inside(u instanceof Request ? u.url : u); return f ? Promise.resolve(new Response(f)) : far(u, o); };
const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src'); Object.defineProperty(HTMLImageElement.prototype, 'src', { ...src, set(u) { const f = inside(u); src.set.call(this, f ? URL.createObjectURL(f) : u); } });
const Letters = window.FontFace; window.FontFace = class extends Letters { constructor(name, from, o) { super(name, typeof from === 'string' ? from.replace(/url\\((["']?)(.*?)\\1\\)/g, (all, q, u) => { const f = inside(u); return f ? 'url(' + URL.createObjectURL(f) + ')' : all; }) : from, o); } };
const Helper = window.Worker; window.Worker = class extends Helper { constructor(u, o) { const f = inside(u); super(f ? URL.createObjectURL(f) : u, o); } };
`);
// a browser opens no module from the disk, so a page whose script is one (the Han city) gets it written into the page
const tag = /<script( type="module")? src="page\.bundle\.js[^"]*"><\/script>/, script = (src, module) => module ? `<script type="module">${fs.readFileSync(site + '/page.bundle.js', 'utf8').replace(/<\/script/gi, '<\\/script')}</script>` : `<script src="${src}"></script>`; fs.copyFileSync(site + '/page.bundle.js', out + '/city/page.bundle.js');
for (const page of fs.readdirSync(site).filter(f => f.endsWith('.html'))) { const html = fs.readFileSync(path.join(site, page), 'utf8'); if (!tag.test(html)) throw new Error(page + ' has no page.bundle.js'); fs.writeFileSync(path.join(out, page), html.replace(tag, (_, module) => [...['city/open.js', ...parts].map(s => script(s)), script('city/page.bundle.js', module)].join('\n'))); }
console.log(`${files.length} files in ${parts.length} parts, ${(fs.readdirSync(out + '/city').reduce((s, f) => s + fs.statSync(out + '/city/' + f).size, 0) / 1e6).toFixed(0)} MB`);
