// The tools for a new street of the Qin city: houses in many coats, yard walls, gates, and the lists that every quarter fills.
// A quarter is one file in districts/. It calls site() for a house, piece() for all else, open() for a place where people meet, and folk() for somebody who keeps a post.
// How to add one: ../chunqiu/STREETS.md. Nothing here is shared with another dynasty.
import { at, box, beam, rod, pot, sheet, trim, tiny, solid, floor, room, U, rnd, pick, mix } from './kit.js';
import { COL, roof, door, post, ground, wall } from './parts.js';
import { house } from './house.js';
import * as F from './furnish.js';

export const NEW = {}, PIECES = [], OPEN = [], FOLK = [], CARTS = {}, KEEP = [];        // KEEP: ground that stays bare: [x0, y0, x1, y1]
let count = 0;
/** anything that is made, lit and drawn on its own. Its chance numbers depend only on its place in the list, so a new one at the end changes no other */
export const piece = (name, make) => PIECES.push({ name, seed: 1000 + 7 * count++, make });
export const open = (kind, name, x, y, z = 0, more = {}) => OPEN.push([kind, name, x, y, z, more]);
export const folk = (role, act, x, y, a = 0, more = {}) => FOLK.push({ role, act, x, y, a, ...more });
export const bare = (...r) => KEEP.push(r);

// ---- what walls and roofs can look like
export const COAT = { ochre: ['daub', '#a98d66'], mud: ['daub', '#8f7450'], loess: ['earth', '#a98f68'], red: ['daub', '#8f5a40'], smoke: ['daub', '#6b5a4a'], grey: ['daub', '#8e8778'], warm: ['lime', '#c4b08a'], white: ['lime', '#d8cfba'], chalk: ['lime', '#e2dccb'], rose: ['lime', '#c69c84'] };
export const STRAW = { fresh: '#a8904f', dry: '#8f7a4a', grey: '#7d7360', dark: '#66573a', moss: '#747344' }, TILE = { blue: '#666b6d', old: '#5a5f60', brown: '#756a5c', pale: '#7f8380' };
const MUD = COAT.ochre, WHITE = COAT.white;
export const STYLE = {
  hut: { out: MUD, inn: ['daub', '#b89c74'], edge: 'earth', kind: 'straw', base: .16, h: 2.15, tint: COL.beam, over: .95, slope: .56 },
  plain: { out: MUD, inn: ['daub', '#b89c74'], edge: 'earth', kind: 'straw', base: .18, tint: COL.beam, over: .8 },
  town: { out: COAT.warm, inn: WHITE }, good: { out: WHITE, inn: WHITE, tint: COL.post, dado: 'band red', disc: 'eave cloud' }, army: { out: ['daub', '#a3906f'], inn: MUD, tint: COL.red, disc: 'eave whirl' },
  shed: { out: MUD, inn: MUD, edge: 'earth', base: .12, tint: COL.raw, kind: 'straw', over: .9 }, rich: { out: COAT.chalk, inn: WHITE, tint: COL.red, dado: 'band red', disc: 'eave deer', kind: 'hip', base: .5, rich: true, ring: true }
};
/** a house: its key, the middle of its front, where it looks (0 south, 1 east, 2 north, 3 west), its coat with changes, what stands in it. use: [kind of place, what people call it, more kinds] for the living people */
export function site(key, x, y, turn, o, inside) { if (NEW[key]) throw Error('two houses called ' + key); if (o.use && !o.rooms) o = { ...o, rooms: [{ name: o.name, note: o.note, use: o.use }] }; NEW[key] = { x, y, turn, z: o.z || 0, make: Object.assign(() => { house({ ...o, inside }); byDoor(o); }, { o }) }; piece(key, () => at(x, y, o.z || 0, NEW[key].make, { turn })); }

/** what stands beside a door. by: a word for each side, left and right, or none */
const BY = {
  jars: (x, y, q) => { F.jar(x, y, 0, U(.8, 1.05), { lid: true }); F.jar(x - q * .55, y + .05, 0, U(.5, .75)); }, greens: (x, y, q) => { F.basket(x, y, 0, .9, 'greens'); F.basket(x - q * .6, y, 0, .7, 'pears'); }, grain: (x, y, q) => { F.basket(x, y, 0, .9, 'millet'); F.sack(x - q * .55, y); },
  wood: (x, y) => { for (let i = 0; i < 18; i++) rod('bark', [x - .55, y - .16 + (i % 6) * .11, .07 + Math.floor(i / 6) * .11], [x + .55 + U(-.1, .1), y - .16 + (i % 6) * .11, .07 + Math.floor(i / 6) * .11], U(.045, .06), { sides: 6 }); solid(x - .6, y - .25, x + .6, y + .42, 0, .4); },
  tub: (x, y) => F.tub(x, y, 0, .34, .5, '#2c3a3a'), crate: (x, y) => { F.crate(x, y, 0, .9, .5, .45); F.crate(x + .1, y, .47, .6, .4, .3); }, coal: (x, y, q) => { F.basket(x, y, 0, 1, 'charcoal'); F.basket(x - q * .6, y, 0, .9, 'charcoal'); }, clay: (x, y, q) => { F.basket(x, y, 0, 1, 'clay'); F.jar(x - q * .6, y, 0, .9); }, broom: (x, y) => { rod('timber', [x, y + .3, 0], [x + .1, y + .5, 1.5], .016, { sides: 5 }); rod('thatch', [x - .02, y + .26, .02], [x + .02, y + .34, .5], .1, { r1: .03, sides: 7, tint: '#a08a50' }); }
};
function byDoor({ by, w, apron = .55, porch = 0 }) { if (by) trim(() => by.split(' ').forEach((k, i) => BY[k] && BY[k]((i ? 1 : -1) * (w / 2 - .55), -porch - apron - .42, i ? 1 : -1))); }

// ---- walls round yards
/** a wall of pounded earth or plastered, along x or y, with a coping. cap: 'straw', 'tile' or 'bare'; gaps: [from, to] along it */
export function yardWall(x0, y0, x1, y1, { h = 2.1, t = .42, coat = COAT.loess, cap = 'straw', gaps = [], tint = null } = {}) {
  const along = Math.abs(x1 - x0) >= Math.abs(y1 - y0), a = along ? Math.min(x0, x1) : Math.min(y0, y1), b = along ? Math.max(x0, x1) : Math.max(y0, y1), c = along ? y0 : x0; let s = a; const run = [];
  for (const g of [...gaps].sort((p, q) => p[0] - q[0])) { if (g[0] > s) run.push([s, g[0]]); s = g[1]; } if (s < b) run.push([s, b]);
  const go = () => { for (const [p, q] of run) { box(coat[0], p, -t / 2, -.1, q, t / 2, h, { tint: coat[1], skip: 'z- z+', seg: 1.1, r: .03 }); solid(p, -t / 2, q, t / 2, 0, h + .3, { hide: h });
    if (cap === 'bare') box('earth', p, -t / 2 + .04, h - .02, q, t / 2 - .04, h + .07, { tint: '#97815e', skip: 'z-', seg: 1.6, r: .04 });
    else { const straw = cap === 'straw', w = t / 2 + (straw ? .26 : .3), H = straw ? .26 : .24, n = Math.max(1, Math.ceil((q - p) / 1.3)); for (const e of [-1, 1]) sheet(straw ? 'thatch' : 'tile', (u, v) => [mix(p - .06, q + .06, v), e * w * (1 - u), h - .03 + H * u + (straw ? .03 * Math.sin(v * (q - p) * 3 + e) : 0)], straw ? 2 : 1, straw ? n * 2 : n, { tint: tint || (straw ? STRAW.dry : TILE.blue), flip: e > 0, uv: (u, v) => [mix(p, q, v), u * w] });
      box(straw ? 'thatch' : 'tile', p - .05, straw ? -.12 : -.08, h + H - .06, q + .05, straw ? .12 : .08, h + H + (straw ? .06 : .1), { tint: tint || (straw ? STRAW.dry : TILE.blue), k: .86, r: .03, seg: 2, grain: 0 }); for (const e of [-1, 1]) sheet(straw ? 'thatch' : 'tile', (u, v) => [mix(p, q, v), e * mix(w, t / 2, u), h - .03 - .02 * u], 1, 1, { tint: '#4c4030', normal: () => [0, 0, -1] });
      if (!straw) trim(() => { const m = Math.round((q - p) / .42); for (let i = 0; i < m; i++) { const x = p + (i + .5) * (q - p) / m; for (const e of [-1, 1]) rod('tile', [x, e * w, h + .02], [x, 0, h + H + .02], .07, { sides: 5, tint: tint || TILE.blue }); } }); } } };
  if (along) at(0, c, 0, go); else at(c, 0, 0, go, { turn: 1 });
}
/** a yard: four walls with their gaps. gaps: { s: [[from, to]], n, e, w } */
export function yard(x0, y0, x1, y1, more = {}) { const g = more.gaps || {}, o = k => ({ ...more, gaps: g[k] || [] }), no = more.no || ''; if (!no.includes('s')) yardWall(x0, y0, x1, y0, o('s')); if (!no.includes('n')) yardWall(x0, y1, x1, y1, o('n')); if (!no.includes('w')) yardWall(x0, y0, x0, y1, turned(o('w'))); if (!no.includes('e')) yardWall(x1, y0, x1, y1, turned(o('e'))); }
const turned = o => o;
/** a gate in a yard wall: posts, a lintel, leaves that stand open inwards and a small roof. It looks to -y; w is the way through */
export function gate(x, y, turn, { w = 1.4, h = 2.3, kind = 'straw', tint = COL.beam, leaf = '#4a3022', leaves = w > 1.6 ? 2 : 1, ring = false, d = 1.1, over = .35, tile, disc, sill = true } = {}) { at(x, y, 0, () => {
  for (const q of [-1, 1]) { box('lacquer', q * (w / 2 + .12) - .12, -.14, 0, q * (w / 2 + .12) + .12, .14, h + .2, { tint }); solid(q * (w / 2 + .12) - .12, -.2, q * (w / 2 + .12) + .12, .2, 0, h); } box('lacquer', -w / 2 - .45, -.12, h, w / 2 + .45, .12, h + .2, { tint, grain: 0 }); if (sill) box('timber', -w / 2, -.1, 0, w / 2, .1, .1, { tint: COL.beam, grain: 0 });
  for (const s of leaves === 2 ? [-1, 1] : [-1]) at(s * w / 2, .1, .08, () => { const W = w / leaves - .03; box('boards', 0, 0, 0, W, .06, h - .14, { tint: leaf, grain: 2 }); trim(() => { for (const z of [.3, h - .55]) box('timber', .03, .06, z, W - .03, .1, z + .1, { tint: COL.beam, grain: 0 }); }); }, { angle: (s < 0 ? 1 : -1) * 1.5, mirror: s > 0 }); void ring;
  for (const q of [-1, 1]) for (const e of [-1, 1]) beam('timber', [q * (w / 2 + .12), e * .1, h - .3], [q * (w / 2 + .12), e * (d / 2 - .05), h + .16], .08, .1, { tint }); roof(-w / 2 - .35, -d / 2, w / 2 + .35, d / 2, h + .3, { kind, over, out: .25, gable: null, rafters: false, tint: tile, disc, s: .6, slope: .5 }); }, { turn }); }
/** wooden palings */
export function fence(x0, y0, x1, y1, h = .95) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / .42)); for (let i = 0; i <= n; i++) rod('timber', [mix(x0, x1, i / n), mix(y0, y1, i / n), -.1], [mix(x0, x1, i / n) + U(-.03, .03), mix(y0, y1, i / n) + U(-.03, .03), h * U(.9, 1.1)], .024, { sides: 5, tint: COL.raw }); trim(() => { for (const z of [.25, .5, .75]) rod('timber', [x0, y0, z * h / .95], [x1, y1, z * h / .95], .02, { sides: 5, tint: '#8a744e' }); }); solid(Math.min(x0, x1) - .05, Math.min(y0, y1) - .05, Math.max(x0, x1) + .05, Math.max(y0, y1) + .05, 0, h); }
/** a way of trodden earth, bent as it likes: w wide, through the points */
export function way(w, pts, { m = 'dirt', tint = '#b09670', z = .014, ruts = false } = {}) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const T = L.at(-1), P = d => { let i = 1; while (i < pts.length - 1 && d > L[i]) i++; const u = (d - L[i - 1]) / (L[i] - L[i - 1]); return [mix(pts[i - 1][0], pts[i][0], u), mix(pts[i - 1][1], pts[i][1], u)]; }, at_ = d => { const a = P(Math.max(0, d - 1.6)), b = P(Math.min(T, d + 1.6)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, p = P(d), q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  const strip = (o, W, zz, t, edge = .2) => sheet(m, (a, b) => { const d = a * T, [x, y, nx, ny] = at_(d), e = (b - .5) * W * (1 + edge * (.5 * Math.sin(d * .7 + o) + .5 * Math.sin(d * .31))) + o; return [x + nx * e, y + ny * e, zz + .012 * Math.sin(b * Math.PI)]; }, Math.ceil(T / .9), Math.max(1, Math.ceil(W / 1.1)), { tint: t, normal: () => [0, 0, 1], uv: (a, b, p) => [p[0], p[1]], flip: true }); strip(0, w, z, tint); if (ruts) for (const o of [-.66, .66]) strip(o, .18, z + .012, '#84694a', 0); }
/** a puddle of darker, trodden mud */
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), blend = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); }, easy = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
/** how the ground looks at x, y: two colours in patches of some metres, as feet and rain leave them, in twelve steps */
const patchy = (x, y, [a, b]) => blend(a, b, Math.round(12 * easy(.5 + .42 * Math.sin(x * .47 + 1.7 * Math.sin(y * .31)) + .36 * Math.sin(y * .59 + 1.3 * Math.sin(x * .23 + 2)))) / 12);
/** the ground of a quarter in its own two colours. spots: [x, y, r, colour] fade out at their edge; ruts: y of worn lines along x */
export const earth = (x0, y0, x1, y1, two, { z = .01, cell = 1, spots = [], ruts = [], soft = null } = {}) => { const nx = Math.ceil((x1 - x0) / (ruts.length ? 2 : cell)), ny = Math.ceil((y1 - y0) / (ruts.length ? .3 : cell)); sheet('dirt', (a, b) => [mix(x0, x1, b), mix(y0, y1, a), z], ny, nx, { normal: () => [0, 0, 1], uv: (a, b, p) => [p[0], p[1]], tint: (a, b) => { const x = mix(x0, x1, b), y = mix(y0, y1, a); let c = patchy(x, y, two); for (const [X, Y, r, t] of spots) { const d = Math.hypot(x - X, y - Y) / r + .16 * Math.sin(x * 2.1 + Y) + .12 * Math.sin(y * 1.7 + X); if (d < 1) c = blend(c, t, Math.round(8 * easy((1 - d) * 1.7)) / 8); } for (const r of ruts) { const d = Math.abs(y - r - .12 * Math.sin(x * .21 + r)); if (d < .4) c = blend(c, '#6f5b40', .55 * Math.round(6 * easy(1 - d / .4)) / 6); } if (soft) { const e = Math.min(x - x0, x1 - x, y - y0, y1 - y) + .35 * Math.sin(x * 2.3 + y * 1.1) + .25 * Math.sin(y * 3.1 - x * 1.7); if (e < 1.3) c = blend(c, soft, Math.round(8 * (1 - easy(Math.max(0, e / 1.3)))) / 8); } return c; } }); floor(x0, y0, x1, y1, z); };
/** a wet or sooty spot; edge: the colour of the ground round it */
export const mud = (x, y, r, { tint = '#7a6346', q = 1, z = .02, edge = '#a98f69' } = {}) => sheet('dirt', (a, b) => { const g = b * 6.283, R = r * (1 + .18 * Math.sin(g * 3 + x) + .1 * Math.sin(g * 5 + y)) * a; return [x + Math.cos(g) * R, y + Math.sin(g) * R * q, z - .012 * a]; }, 5, 22, { tint: a => blend(tint, edge, Math.round(8 * easy((a - .35) / .65)) / 8), normal: () => [0, 0, 1], uv: (a, b, p) => [p[0], p[1]] });
/** what falls off a workbench: chips of wood, straw, shards */
export const litter = (x0, y0, x1, y1, n, tints, m = 'timber') => tiny(() => { for (let i = 0; i < n; i++) { const x = U(x0, x1), y = U(y0, y1), a = U(0, 3.1), l = U(.03, .09); sheet(m, (u, v) => [x + Math.cos(a) * l * (u - .5) * 2 - Math.sin(a) * l * .4 * (v - .5), y + Math.sin(a) * l * (u - .5) * 2 + Math.cos(a) * l * .4 * (v - .5), .03 + .02 * Math.sin(u * 3)], 2, 1, { tint: pick(tints) }); } });
/** an open shed on posts, its ground at the ground */
export function shed(x0, y0, x1, y1, h, { kind = 'straw', tint, posts = 3, wood = COL.raw, over = .7, back = null, r = .1, name, note, use, walls = '' } = {}) { for (const y of [y0 + .1, y1 - .1]) for (let i = 0; i <= posts; i++) post(mix(x0 + .1, x1 - .1, i / posts), y, 0, h, r, { tint: wood }); for (const y of [y0 + .1, y1 - .1]) box('timber', x0 - .2, y - .08, h - .02, x1 + .2, y + .08, h + .14, { tint: COL.beam, grain: 0 }); for (const x of [x0 + .1, x1 - .1]) box('timber', x - .08, y0 - .1, h - .02, x + .08, y1 + .1, h + .12, { tint: COL.beam, grain: 1 }); const zr = roof(x0, y0, x1, y1, h + .12, { kind, over, tint, gable: null, slope: .46, s: .7, rafters: true }); if (back) at(0, y1 - .22, 0, () => wall(x0, x1, 0, h, .18, { out: back, inn: back })); if (walls.includes('w')) at(x0 + .2, 0, 0, () => wall(y0, y1, 0, h, .16, { out: back, inn: back }), { turn: 1 }); if (walls.includes('e')) at(x1 - .02, 0, 0, () => wall(y0, y1, 0, h, .16, { out: back, inn: back }), { turn: 1 }); if (name) room(name, note, x0, y0, x1, y1, 0, zr, false, use); return zr; }
export { rnd, U, pick, mix, tiny, floor, door, ground };
