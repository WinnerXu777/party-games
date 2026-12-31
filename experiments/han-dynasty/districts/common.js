// What the new streets of the Han city share: how a room is named for the living town, walls and fences, poor houses, and what stands in and before them.
import { box, beam, rod, pot, sheet, plate, painted, net, trim, tiny, at, floor, solid, room, smoke, flame, cast, jointed, hangs, note, worker, U, rnd, pick, mix, clamp, picture, roundel } from '../kit.js';
import { house, tower, sides, side, cover } from '../house.js';
import { wall, mound, ground, platform, column, gable, hip, stairs, rail, deck, doors, shopFlag, mast, nameBoard, RED, DEEP, BLACK, WOOD, PALE, WHITE, CREAM, OCHRE, GREY } from '../parts.js';
import * as F from '../furnish.js';
import { WALL, battlement, yardWall } from '../buildings.js';
import { SCULPT } from '../sculpt.js';
import { tree, tufts } from '../trees.js';
import { land } from '../frame.js';
import { G } from '../act.js';

/** for places.js: name of a room -> [kind of place, what people call it, more kinds] */
export const SPOKEN = {};
/** open places of the new streets: [kind, name, x, y, z, more] */
export const OPEN = [];
/** names a room and says what kind of place it is */
export const say = (name, kind, also = [], spoken) => { SPOKEN[name] = [kind, spoken || name[0].toLowerCase() + name.slice(1), also]; return name; };
export const open = (kind, name, x, y, o = {}) => OPEN.push([kind, name, x, y, o.z || 0, o]);
export const some = (n, f) => { for (let i = 0; i < n; i++) f(i); };
export const EARTH = '#b49a72', PI = Math.PI, NORTH = PI, EAST = PI / 2, WEST = -PI / 2;

/** a string through points */
export const thread = (P, r = .009, tint = '#8f8468', m = 'linen') => { for (let i = 1; i < P.length; i++) rod(m, P[i - 1], P[i], r, { sides: 3, tint, cap: false }); };
/** ground of another colour, with a wandering edge */
export const patch = (x, y, rx, ry, tint, z = .012, m = 'dirt') => { const f = U(0, 6), k = a => 1 + .1 * Math.sin(a * 3 + f) + .07 * Math.sin(a * 5 - f) + .03 * Math.sin(a * 11 + f); sheet(m, (u, v) => { const a = v * 6.28319; return [x + Math.cos(a) * rx * u * k(a), y + Math.sin(a) * ry * u * k(a), z]; }, 3, 44, { tint, normal: () => [0, 0, 1], uv: (u, v, p) => [p[0], p[1]] }); };
// ---- walls, fences and gates of the lanes
/** a wall of pounded earth under a cap of straw, along x; way: [[x0, x1], ...] left open */
export function earthWall(x0, x1, h = 2.6, { t = .5, tint = '#b39468', way = [], cap = 'thatch' } = {}) {
  let a = x0; for (const [p, q] of [...way, [x1, x1]]) { if (p - a > .15) { at(0, -t / 2, 0, () => wall(a, p, 0, h, t, { out: ['earth', tint], ends: true })); const n = Math.ceil((p - a) / 1.4), f = U(0, 9), A = a, P = p; sheet(cap, (u, v) => { const x = mix(A - .1, P + .1, v), k = u * 2 - 1; return [x, k * (t / 2 + .28), h + .26 * (1 - k * k) - .05 + .03 * Math.sin(x * 2.3 + f)]; }, 4, n, { tint: cap === 'thatch' ? '#8d7850' : GREY, uv: (u, v, p) => [p[0], u * 1.3] }); } a = q; }
}
/** a wattle fence along x */
export function wattle(x0, x1, h = 1.15, { way = [], tint = '#7d6440' } = {}) {
  let a = x0; for (const [p, q] of [...way, [x1, x1]]) { if (p - a > .2) { const A = a, P = p, L = P - A; sheet('mat', (u, v) => { const x = mix(A, P, v); return [x, .035 * Math.sin(x * 9), mix(.05, h, u)]; }, 1, Math.ceil(L * 3), { both: true, tint, uv: (u, v, p) => [p[2] * 1.5, p[0] * .7] }); for (let x = A; x <= P + .01; x += L / Math.max(1, Math.round(L / .9))) rod('timber', [x, 0, -.1], [x + U(-.03, .03), 0, h + U(.05, .22)], .032, { sides: 5, tint: '#5b4630' }); solid(A, -.08, P, .08, 0, h); } a = q; }
}
/** post and rail, for beasts */
export function pale(x0, x1, h = 1.3, { way = [] } = {}) { let a = x0; for (const [p, q] of [...way, [x1, x1]]) { if (p - a > .2) { const n = Math.max(1, Math.round((p - a) / 2.2)); for (let i = 0; i <= n; i++) rod('timber', [mix(a, p, i / n), 0, -.2], [mix(a, p, i / n), 0, h + .12], .075, { sides: 7, tint: '#6b543a' }); for (const z of [.45, .85, h]) rod('timber', [a - .15, .05, z + U(-.02, .02)], [p + .15, .05, z + U(-.02, .02)], .05, { sides: 6, tint: '#77603f' }); solid(a, -.1, p, .1, 0, h); } a = q; } }
/** a little roofed door in a yard wall, x = 0 its middle; straw or tile */
export function wicket({ w = 1.5, h = 2.15, straw = false, leaf = true, tint = '#4b3526' } = {}) {
  for (const s of [-1, 1]) { box('timber', s * (w / 2 + .1) - .1, -.18, 0, s * (w / 2 + .1) + .1, .18, h + .1, { tint }); solid(s * (w / 2 + .1) - .1, -.2, s * (w / 2 + .1) + .1, .2, 0, h); } box('timber', -w / 2 - .35, -.14, h, w / 2 + .35, .14, h + .2, { tint, grain: 0 });
  gable([-w / 2 - .55, -.75, w / 2 + .55, .75], h + .2, h + .75, { straw, ridgeSize: .42, rafters: false, tint: straw ? '#93805a' : undefined }); if (leaf) for (const s of [-1, 1]) at(s * w / 2, .1, 0, () => box('boards', 0, -.03, .06, w / 2 - .04, .03, h - .05, { tint: DEEP }), { angle: s < 0 ? 1.45 : PI - 1.45 });
}
/** a gate through the city wall, in the measures of WALL: one way through, a hall on top. half: how far its body goes on both sides */
export function sideGate({ w = 5, h = 4.5, half = 7.5, name, note: text, hall = {}, inside, board } = {}) {
  const { y0, y1, z } = WALL, b0 = y0 - 1.5, b1 = y1 + 1.5, p = -w / 2, q = w / 2, T = '#4a3527';
  mound(-half, b0, p, b1, 0, z, 0, { sides: 'snw', top: false, wear: .05 }); mound(q, b0, half, b1, 0, z, 0, { sides: 'sne', top: false, wear: .05 }); mound(p, b0, q, b1, h, z, 0, { sides: 'sn', top: false, block: false, wear: .05 });
  for (const [x, s] of [[p, 1], [q, -1]]) { sheet('earth', (u, v) => [x, mix(b0, b1, v), mix(0, h, u)], 4, 9, { normal: () => [s, 0, 0], uv: (u, v, p) => [p[1], p[2]] }); some(9, i => { const y = mix(b0 + .25, b1 - .25, i / 8); box('timber', x + (s > 0 ? 0 : -.24), y - .13, 0, x + (s > 0 ? .24 : 0), y + .13, h - .3, { tint: T }); }); solid(Math.min(x, x + s * .3), b0, Math.max(x, x + s * .3), b1, 0, 3); }
  some(9, i => { const y = mix(b0 + .25, b1 - .25, i / 8); box('timber', p, y - .15, h - .36, q, y + .15, h, { tint: T, grain: 0 }); }); sheet('boards', (u, v) => [mix(p, q, v), mix(b0, b1, u), h - .01], 9, 3, { normal: () => [0, 0, -1], uv: (u, v, p) => [p[1], p[0]], tint: WOOD });
  for (const y of [b0 - .12, b1 - .02]) { box('timber', p - .5, y, h - .02, q + .5, y + .14, h + .42, { tint: T, grain: 0 }); for (const x of [p - .3, q]) box('timber', x, y, 0, x + .3, y + .14, h, { tint: T }); }
  for (const s of [-1, 1]) at(s * (w / 2 - .28), y0 + 1.4, .06, () => { box('boards', 0, -.09, 0, w / 2 - .4, .06, h - .45, { tint: DEEP }); trim(() => { for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) rod('bronze', [(c + .5) * (w / 2 - .4) / 4, -.09, .4 + r * .75], [(c + .5) * (w / 2 - .4) / 4, -.13, .4 + r * .75], .06, { prof: [[0, .07], [.5, .055], [1, .01]], sides: 7 }); }); }, { angle: 1.5, mirror: s > 0 });
  ground('slab', p, b0, q, b1, .025, { tint: '#7d766a', walk: false }); ground('brick', -half, b0, half, b1, z, { tint: '#78756c' }); battlement(-half, half, b0 + .25, z); rail([-half + .2, b1 - .15], [half - .2, b1 - .15], z);
  at(0, y0 + .9, z, () => house({ w: half * 2 - 4, d: 6, h: 3.3, base: .25, codes: ['XXDXX', 'SDS', 'XXDXX', 'SDS'], brackets: .8, jut: .3, board, boardW: 2.2, back: true, stepW: 2, name, note: text, inside: inside || (({ w, d }) => { F.rack(-w / 2 + 1.6, d - .5, 0, 2.2, 7); F.armour(w / 2 - .8, d - .9, 0); F.brazier(1.4, 2.8, 0); F.mat(2.6, 1.6, 0, 1.6, 1); F.lampTree(-1.4, 3.6, 0); F.drum(w / 2 - 1.2, 1.3, 0, .5, {}); some(3, i => F.shield(-w / 2 + .8 + i * .7, .4, 0, PI)); }), roof: { size: .95, q: .85, ...hall } }));
}

// ---- what stands about
export const well = (x, y, { m = 'timber', roof = false } = {}) => { F.wellMouth(x, y, 0); solid(x - .7, y - .7, x + .7, y + .7, 0, .8); if (roof) { for (const s of [-1, 1]) for (const t of [-1, 1]) rod(m, [x + s * 1.1, y + t * 1.1, 0], [x + s * 1.1, y + t * 1.1, 2.3], .07, { sides: 7 }); hip([x - 1.6, y - 1.6, x + 1.6, y + 1.6], 2.25, [x, y, x, y], 3.1, { ridgeSize: .5, rafters: false }); } else { for (const s of [-1, 1]) box(m, x + s * .8 - .06, y - .06, 0, x + s * .8 + .06, y + .06, 2, {}); rod(m, [x - .95, y, 1.85], [x + .95, y, 1.85], .08, { sides: 9 }); rod('linen', [x, y, 1.8], [x, y, .8], .012, { sides: 5 }); } };
/** a heap of things: what: list of functions (x, y) */
export const heap = (x, y, n, what, r = 1, tall = .5) => at(x, y, 0, () => { some(n, () => pick(what)(U(-r, r), U(-r * .7, r * .7))); solid(-r - .1, -r * .7 - .1, r + .1, r * .7 + .1, 0, tall); });
export const JARS = [(x, y) => F.jar('weng', x, y, 0, { s: U(.5, .85) }), (x, y) => F.jar('guan', x, y, 0, { s: U(.8, 1.2) })], GRAIN = [(x, y) => F.sack(x, y, 0), (x, y) => F.basket(x, y, 0, U(.25, .36), U(.2, .3), pick(['#c9a85a', '#9a6a3a', '#7a8a3a']))];
/** a stack of split wood, or of anything round, lying along y; w wide, h high */
export function logs(x, y, w = 2, h = 1, l = 1, { r = .07, m = 'bark', tint = '#6d5946', rough = 1 } = {}) { const R = r * 2.05; for (let j = 0; j * R * .88 < h; j++) for (let i = 0; i < Math.floor(w / R) - j % 2; i++) { const X = x - w / 2 + r + (i + j % 2 / 2) * R, z = r + j * R * .88, o = U(-.06, .06) * rough; rod(m, [X, y - l / 2 + o, z], [X, y + l / 2 + o, z], r * U(.85, 1.05), { sides: 6, tint }); } solid(x - w / 2, y - l / 2, x + w / 2, y + l / 2, 0, h); }
/** sawn planks, stacked */
export function planks(x, y, z, l = 4, w = 1, n = 5, along = 'x', tint = '#a07f55') { for (let i = 0; i < n; i++) { const o = U(-.06, .06), a = l / 2, b = w / 2; along === 'x' ? box('boards', x - a + o, y - b, z + i * .09, x + a + o, y + b, z + i * .09 + .065, { tint, grain: 0 }) : box('boards', x - b, y - a + o, z + i * .09, x + b, y + a + o, z + i * .09 + .065, { tint, grain: 1 }); } solid(x - (along === 'x' ? l : w) / 2, y - (along === 'x' ? w : l) / 2, x + (along === 'x' ? l : w) / 2, y + (along === 'x' ? w : l) / 2, z, z + n * .09); }
/** a hayrick */
export function rick(x, y, r = 1.3, h = 2.4) { pot('thatch', x, y, 0, [[r * .8, 0], [r, h * .25], [r * .95, h * .5], [r * .55, h * .82], [r * .12, h], [.03, h + .2]], { sides: 16, tint: '#b39a5a' }); solid(x - r * .8, y - r * .8, x + r * .8, y + r * .8, 0, h * .7); }
/** clothes on a pole between two posts, along x */
export function washing(x0, x1, y, h = 2, dyes = ['#8a7a5c', '#5a6a78', '#b8a880', '#6b4a3a']) { for (const x of [x0, x1]) rod('timber', [x, y, 0], [x, y, h + .15], .045, { sides: 6 }); rod('timber', [x0 - .2, y, h], [x1 + .2, y, h], .028, { sides: 6 }); const n = Math.floor((x1 - x0 - .3) / .85); some(n, i => { const a = x0 + .25 + i * (x1 - x0 - .3) / n, w = U(.5, .75), l = U(.7, 1.25), f = U(0, 6); sheet('linen', (u, v) => [a + v * w, y + .05 * Math.sin(v * 7 + f) * u + .012, h - u * l], 3, 4, { both: true, tint: pick(dyes) }); }); }
/** long wet cloth over high poles: the dyer's */
export function cloths(x, y, h, l, list, gap = 1.05) { const w = list.length * gap; for (const s of [-1, 1]) { rod('timber', [x + s * w / 2, y, 0], [x + s * w / 2, y, h + .2], .075, { sides: 7, tint: '#6b543a' }); solid(x + s * w / 2 - .08, y - .08, x + s * w / 2 + .08, y + .08, 0, h); } rod('timber', [x - w / 2 - .3, y, h], [x + w / 2 + .3, y, h], .05, { sides: 7, tint: '#6b543a' }); list.forEach((c, i) => { const a = x - w / 2 + i * gap + .12, f = U(0, 6), b = l * U(.85, 1); for (const s of [-1, 1]) sheet('silk', (u, v) => [a + v * (gap - .24), y + s * (.05 + .1 * u) + .07 * Math.sin(v * 5 + f + u * 3) * u, h + .05 - u * (s < 0 ? b : b * .8)], 7, 4, { both: true, tint: c, k: .9 }); }); }
/** beds of vegetables */
export function beds(x0, y0, x1, y1, kinds = ['grass'], step = 1.5) { for (let y = y0; y < y1; y += step) { sheet('dirt', (a, b) => [mix(x0, x1, b), mix(y, y + step * .7, a), .17 * Math.sin(PI * a) + .01], 4, Math.ceil((x1 - x0) / 1.4), { tint: '#7a5c40', uv: (a, b, p) => [p[0], p[1]] }); for (let x = x0 + .3; x < x1; x += .6) tufts(pick(kinds), x - .05, y + step * .32, x + .05, y + step * .38, 1, .15, { s: U(.32, .46) }); } }
/** a trough of stone or a hollow trunk, along x */
export const trough = (x, y, l = 2, m = 'timber', full = '#3f4a44') => { for (const s of [-1, 1]) { box(m, x - l / 2, y + s * .27 - .06, .1, x + l / 2, y + s * .27 + .06, .55, { grain: 0 }); box(m, x + s * (l / 2 - .06) - .06, y - .27, .1, x + s * (l / 2 - .06) + .06, y + .27, .55); } box(m, x - l / 2, y - .27, .05, x + l / 2, y + .27, .16, { grain: 0 }); box('glaze', x - l / 2 + .05, y - .23, .3, x + l / 2 - .05, y + .23, .42, { tint: full }); solid(x - l / 2, y - .35, x + l / 2, y + .35, 0, .6); };
/** ruts of wheels along a road: way [[x, y], ...], gauge as Han carts have it */
export function ruts(way, { gauge = 1.55, tint = '#846c50', w = .2, z = .014 } = {}) { for (let i = 1; i < way.length; i++) { const [a, b] = [way[i - 1], way[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], f = U(0, 9); for (const s of [-1, 1]) sheet('dirt', (u, v) => { const q = s * gauge / 2 + (u - .5) * w * (1 + .5 * Math.sin(v * L * .9 + f)) + .1 * Math.sin(v * L * .17 + f); return [mix(a[0], b[0], v) - d[1] * q, mix(a[1], b[1], v) + d[0] * q, z]; }, 1, Math.ceil(L / 1.5), { tint, normal: () => [0, 0, 1], uv: (u, v, p) => [p[0], p[1]] }); } }
/** a wooden wheel in the plane of x and z, leaning back by lean */
export function rim(x, y, z, r = .68, { lean = 0, turn = 0, spokes = 16, tint = '#7a5c3a' } = {}) { at(x, y, z, () => { const P = (g, q) => [Math.cos(g) * q, Math.sin(lean) * (Math.sin(g) * q + r), Math.cos(lean) * (Math.sin(g) * q + r)]; some(18, i => beam('timber', P(i / 18 * 6.2832, r), P((i + 1) / 18 * 6.2832, r), .06, .075, { tint })); some(spokes, i => rod('timber', P(i / spokes * 6.2832, .07), P(i / spokes * 6.2832, r - .02), .017, { sides: 4, tint, cap: false })); const c = P(0, 0); rod('timber', [c[0], c[1] - .13, c[2]], [c[0], c[1] + .13, c[2]], .09, { sides: 9, tint }); }, { angle: turn }); }
/** a boat hull upside down or on trestles is made in south.js and river.js */
export const stump = (x, y, r = .28, h = .5) => { rod('bark', [x, y, 0], [x, y, h], r, { sides: 11 }); solid(x - r, y - r, x + r, y + r, 0, h); };
export const torch = (x, y, h = 1.9) => { rod('timber', [x, y, 0], [x, y, h], .05, { sides: 6, tint: '#3a2a1e' }); pot('iron', x, y, h, [[.05, 0], [.15, .12], [.17, .2]], { sides: 9 }); flame(x, y, h + .24, 4, { size: .1, day: 0 }); };

// ---- how people live: the insides of small houses. w wide, d deep
const base = ({ w, d }, bed = '#6b5a3c') => { F.stove(-w / 2 + 1.05, d - .95, 0, { w: 1.4, d: 1 }); F.bed(w / 2 - 1.2, d - .85, 0, { w: 2, d: 1.2, tint: bed }); F.jar('weng', -w / 2 + .5, d - 2.1, 0, { s: .9, lid: true }); F.lamp(.1, d * .55, 0, { h: .6, power: 2.2 }); };
export const LIFE = {
  weaver(o) { const { w, d } = o; base(o); at(w * .18, d * .36, 0, () => F.loom(0, 0, 0), { turn: 2 }); F.wheel(-w * .22, d * .3, 0); F.basket(-w * .04, .7, 0, .25, .2, '#d8cfb8'); },
  meal(o) { const { w, d } = o; base(o, '#7a4a3a'); F.meal(-w * .1, d * .3, 0, .1); F.hung(-w / 2 + .3, 0, d * .72, 2.05, 'herb'); F.chest(w / 2 - .6, .9, 0, .5, .8, .5); },
  scholar(o) { const { w, d } = o; F.bed(w / 2 - 1.2, d - .85, 0, { w: 2, d: 1.2, tint: '#4f5a64' }); F.shelf(-w / 2 + 1.2, d - .35, 0, 1.9, 1.8, .4, (r, a) => F.books(0, 0, 0, a - .2, 3)); F.table(-w * .12, d * .42, 0, 1.4, .55, .32, { load: () => { F.openBook(-.2, 0, 0, .7, .05); F.inkStone(.45, 0, 0); } }); F.mat(-w * .12, d * .42 + .75, 0, 1.4, .8); worker(-w * .12, d * .42 + .75, 0, 0, 'write'); F.lamp(.55, d * .5, 0, { h: .6, power: 2 }); F.stove(w / 2 - .8, .9, 0, { w: 1, d: .8 }); },
  old(o) { const { w, d } = o; base(o); F.liubo(-w * .05, d * .32, 0); for (const s of [-1, 1]) { F.cushion(-w * .05 + s * .6, d * .32, 0); worker(-w * .05 + s * .6, d * .32, 0, -s * EAST, 'dice'); } F.jar('hu', w / 2 - .5, .6, 0, { m: 'glaze' }); },
  spinner(o) { const { w, d } = o; base(o, '#5a4a3a'); F.wheel(w * .15, d * .34, 0); worker(w * .15, d * .34 + .6, 0, 0, 'spin', { woman: true }); some(3, i => F.basket(-w * .2 + i * .55, .65, 0, .26, .2, ['#d8cfb8', '#b8a880', '#8a7a5a'][i])); },
  miller(o) { const { w, d } = o; base(o); F.millstone(w * .15, d * .34, 0); worker(w * .15, d * .34 + .8, 0, 0, 'turn'); some(4, i => F.sack(-w * .2 + (i % 2) * .5, .6 + Math.floor(i / 2) * .5, 0)); },
  sandals(o) { const { w, d } = o; base(o, '#5a4a3a'); F.mat(0, d * .3, 0, 1.6, 1); worker(0, d * .3 + .2, 0, 0, 'show'); some(9, i => plate('mat', [[-.05, -.13], [.05, -.13], [.06, .1], [0, .14], [-.06, .1]], 0, .03, { tint: '#b08f52' })); some(8, i => box('mat', -.9 + (i % 4) * .22, .35 + Math.floor(i / 4) * .32, 0, -.8 + (i % 4) * .22, .62 + Math.floor(i / 4) * .32, .035, { tint: '#b08f52' })); some(3, i => rick0(w / 2 - .6, .6 + i * .35)); },
  crowded(o) { const { w, d } = o; F.stove(-w / 2 + .9, d - .8, 0, { w: 1.2, d: .9 }); F.bed(w / 2 - 1.1, d - .7, 0, { w: 1.9, d: 1.1, tint: '#5a4a34' }); F.mat(w / 2 - 1, d * .35, 0, 1.7, 1.1, { cloth: '#4a3f34' }); F.jar('weng', -w / 2 + .45, d * .4, 0, { s: .8 }); F.meal(-w * .1, d * .3, 0, .2); F.lamp(.05, d * .62, 0, { h: .5, power: 1.8 }); F.hung(-w / 2 + .3, w / 2 - .3, d * .55, 1.95, 'herb'); }
};
const rick0 = (x, y) => { rod('thatch', [x, y, 0], [x + .1, y, .95], .13, { r1: .2, sides: 7, tint: '#b39a5a' }); };
/** a poor house of earth under straw. w x d, front at y = 0 */
export function hut({ w = 6, d = 4.4, h = 2.3, codes, name, note: text, life = 'meal', tint = EARTH, slope = .66, over = .95, thatch = '#93805a', base: b = .18, ...o } = {}) {
  house({ w, d, h, base: b, codes: codes || ['WDS', 'SH', 'SHS', 'HS'], out: ['earth', tint], inn: ['earth', '#b8a27c'], col: '#4b3526', cols: false, paint: 'band black', floorOf: 'dirt', topTint: '#94785a', stepW: 1.6, strips: false, name, note: text, apron: .5, plinth: 'ashlar', doorH: 2.0, doorW: 1.5, ring: false, leaf: '#5d4630', roof: { kind: 'straw', slope, over, tint: thatch }, inside: typeof life === 'function' ? life : LIFE[life], ...o });
}
/** a plain town house under tiles, whitewashed or of brick-coloured earth, one door */
export function home({ w = 8, d = 5, h = 2.8, codes, name, note: text, life = 'meal', tint = '#cdbc96', m = 'plaster', kind = 'gable', col = '#5a3626', base: b = .3, roof = {}, ...o } = {}) {
  house({ w, d, h, base: b, codes: codes || ['WDW', 'SH', 'SHS', 'HS'], out: [m, tint], inn: ['plaster', '#c4b28c'], col, paint: 'band black', strips: false, name, note: text, apron: .6, stepW: 1.8, doorH: 2.2, leaf: '#4a2c1e', roof: { kind, size: .6, fill: [m, tint], over: .95, ...roof }, inside: typeof life === 'function' ? life : LIFE[life], ...o });
}
/** a roof on posts: w along x, open on the sides named by codes 'O', shut by 'S' */
export function shed({ w = 6, d = 4, h = 2.7, kind = 'straw', codes = ['OOO', 'O', 'SSS', 'O'], name, note: text, inside, tint = '#8f7a55', slope = .5, col = '#5b4630', out = ['boards', '#8a6c48'], base: b = .08, z1, floorOf = 'dirt', ...o } = {}) {
  house({ w, d, h, base: b, apron: .3, codes, out, inn: out, col, paint: 'band black', strips: false, r: .11, name, note: text, inside, stepW: 0, steps: 0, floorOf, topTint: '#8d7355', plinth: 'timber', roof: { kind, slope, over: .8, tint, size: .5, n: codes[0].length, fill: out, side: .4 }, ...o });
}
/** the wall of a yard under tiles, seen from the street */
export { yardWall, tree, tufts, F, SCULPT, G, house, tower, sides, side, cover, wall, mound, ground, platform, column, gable, hip, stairs, rail, deck, doors, shopFlag, mast, nameBoard, RED, DEEP, BLACK, WOOD, PALE, WHITE, CREAM, OCHRE, GREY, land, WALL, battlement };
export * from '../kit.js';
