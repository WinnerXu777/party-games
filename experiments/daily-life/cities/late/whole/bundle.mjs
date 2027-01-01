// How the files of the joined town are read (esbuild): the ten quarters and town-1910 from EXPERIMENTS, never changed; streets.js, pieces.js, plan.js and gather.js from here. Used by build.mjs and test.mjs.
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url'; import { change } from '../../../kit-pack.mjs'; import { EDIT } from '../city.mjs';
export const here = path.dirname(fileURLToPath(import.meta.url));
/** quiet: without a screen and without sound, for the worker and for the test in node */
export const joined = (root, { quiet = true } = {}) => ({ name: 'joined', setup(b) {
  b.onResolve({ filter: /town-1910\/town\.js$/ }, () => ({ path: path.join(here, 'gather.js') }));
  b.onResolve({ filter: /^\.\.\/[\w-]+\/[\w-]+\.js$/ }, a => (a.resolveDir === here ? { path: path.join(root, a.path.slice(3)) } : null));
  b.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, a => (a.resolveDir === here && !fs.existsSync(path.join(here, a.path)) ? { path: path.join(root, 'town-1910', a.path) } : null));
  b.onLoad({ filter: /[\\/](back-lanes|courthouse|exam-ground|gate-tower|graveyard|harbour|manor-approach|market|old-town|temple-quarter)[\\/]look\.js$/ }, a => (a.suffix ? null : { contents: 'module.exports = new Proxy({}, { get: (t, k) => (k === "__esModule" ? false : {}) })', loader: 'js' }));
  b.onLoad({ filter: /town-1910[\\/]furnish\.js$/ }, a => ({ contents: change(fs.readFileSync(a.path, 'utf8'), EDIT['furnish.js'], 'furnish.js'), loader: 'js' }));
  if (quiet) b.onLoad({ filter: /audio\.js$/ }, () => ({ contents: 'export const toggleAudio = () => false, updateAudio = () => {};' }));
} });
/** what is changed in the drawing kit on the way: two more versions (near, but with roofs of long bars instead of single tiles; and a plain one for the horizon), and the boxes that hold back light come from a file instead of from a first round of drawing */
const once = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('the kit has changed, cannot find: ' + a.slice(0, 60)); return s.replace(a, () => b); };
export const kit = root => ({ name: 'kit', setup(b) { b.onLoad({ filter: /canal-street[\\/]kit\.js$/ }, a => { let s = fs.readFileSync(a.path, 'utf8');
  s = once(s, 'export function solid(x0, x1, y0, y1, z0, z1) {', `let shut = false, plain = false, lanes = false; const keep = b => { boxes.push(b); for (let i = Math.floor((b[0] - REACH) / CELL); i <= Math.floor((b[3] + REACH) / CELL); i++) for (let j = Math.floor((b[1] - REACH) / CELL); j <= Math.floor((b[4] + REACH) / CELL); j++) { const k = i * 4096 + j; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(b); } };
export const everyBox = () => boxes, forgetLight = () => { known = new Map(); }, close = l => { forget(); for (let i = 0; i < l.length; i += 6) keep([...l.subarray(i, i + 6)].map(v => v / 100)); shut = true; }, at = (level, make) => { plain = level === 3; lanes = level === 1; try { return make(); } finally { plain = lanes = false; } };
export function solid(x0, x1, y0, y1, z0, z1) { if (shut) return;`);
  s = once(s, 'if (!fine && !keep && order[1] < 0.07) return;', 'if (!fine && !keep && order[1] < 0.07 || plain && order[1] < 0.13) return;');
  s = once(s, 'if (Math.max(r0, r1) < 0.035 && !keep) return;', 'if (Math.max(r0, r1) < 0.035 && !keep || plain && Math.max(r0, r1) < 0.06) return; if (plain) { sides = Math.min(sides, 4); rows = Math.min(rows, 2); }');
  s = once(s, 'const n = Math.max(1, Math.round((u1 - u0) / PITCH)), pitch', 'if (plain) return sheet(P, u0, u1, len, { keep, tint, under }); const n = Math.max(1, Math.round((u1 - u0) / PITCH)), pitch');
  s = once(s, 'const lane = U(0.92, 1.06) * tint; if (fine) {', 'const lane = U(0.92, 1.06) * tint; if (fine && !lanes) {');
  return { contents: s + `
/** a roof for the horizon: a plain sheet in strips of a metre */
function sheet(P, u0, u1, len, { keep, tint, under }) { const n = Math.max(1, Math.round((u1 - u0) / (keep ? 0.6 : 1.6))), m = mesh('lane'); for (let i = 0; i < n; i++) { const ua = u0 + (u1 - u0) * i / n, ub = u0 + (u1 - u0) * (i + 1) / n, um = (ua + ub) / 2; let a = 0, b = len; if (keep) { while (a < len && !keep(um, a)) a += 0.15; b = a; while (b < len && keep(um, b)) b += 0.15; } if (b - a < 0.15) continue; const first = m.k, lane = U(0.95, 1.04) * tint * 0.5; for (let k = 0; k <= 2; k++) { const s = mix(a, b, k / 2), c = clamp(s, 0.05, len - 0.05), S = add(P(um, c + 0.05), P(um, c - 0.05), -1), X = add(P(um + 0.05, c), P(um - 0.05, c), -1); let N = unit(cross(X, S)); if (N[2] < 0) N = N.map(v => -v); for (const u of [ua, ub]) m.point(add(P(u, s), N, 0.09), N, u, s, [lane, lane, lane]); } const S = add(P(um, len / 2 + 0.05), P(um, len / 2 - 0.05), -1), X = add(P(um + 0.05, len / 2), P(um - 0.05, len / 2), -1); m.grid(first, 3, 2, X[0] * S[1] - X[1] * S[0] > 0); } }
`, loader: 'js' }; }); } });
