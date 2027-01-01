// The ground plan of the whole city, and the tools every district is laid out with. Metres; x east, y north.
// A district (districts/*.js) is a list of streets, waters and houses. It writes them down here, and everything else reads them from here: the shape of the ground, where grass grows, where feet can go,
// where the living people find their homes and work. So a new street is only a few lines of text: see STREETS.md.
import { C, PI, U, abs, at, bar, beam, clamp, cloud, cos, folk, ground, hypot, max, min, mix, pole, rnd, round, sheet, sin, small, smooth, stop, trunk } from './kit.js';
import { boards, earth, flag, hip as hipRoof, post, railing, torch } from './parts.js';
import { house } from './houses.js'; import { ROOMS } from './rooms.js';
import * as P from './plants.js'; import * as K from './works.js'; import * as T from './things.js';

// ---- how far it all goes
export const TOWN = [-116, -72, 116, 125.6];                                          // where feet can go at most
export const EDGE = [-132, -80, 132, 136];                                            // fine ground up to here, hills beyond
/** what every district adds to. waters: [x0, y0, x1, y1, bottom, how soft the bank is, how crooked]; open: places in the open for the living people [kind, name, x, y, more] */
export const FIELDS = [], ROADS = [], WATERS = [], HOUSES = [], MOUNDS = [], PIECES = [], WALKS = [], OPEN = [], PLACES = [], PATHS = [], DISTRICTS = [];
let now = null; const DISTRICT = new Map();
/** everything that is laid out inside `make` belongs to this district. box: [x0, y0, x1, y1] */
export const district = (name, box, make) => { now = name; DISTRICTS.push({ name, box }); try { make(); } finally { now = null; } };
export const piece = (name, x, y, r, make) => { PIECES.push({ name, at: [x, y], r, make, of: now, seed: now ? PIECES.length * 31 + 7 : 6e5 + common++ * 31 }); }; let common = 0;   // grass, ground and woods count for themselves, so a new street at the end changes nothing else
/** a bent lane through points [x, y], w wide */
export const lane = (w, ...pts) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], n = max(1, round(hypot(b[0] - a[0], b[1] - a[1]) / 1.6)); for (let k = 0; k <= n; k++) { const x = mix(a[0], b[0], k / n), y = mix(a[1], b[1], k / n); ROADS.push([x - w / 2, y - w / 2, x + w / 2, y + w / 2]); } } };
/** wet or trodden ground: [x0, y0, x1, y1, how dark 0..1] */
export const MUD = []; export const mud = (...l) => MUD.push(...l);
export const road = (...boxes) => ROADS.push(...boxes), water = (...boxes) => WATERS.push(...boxes), open = (...l) => OPEN.push(...l.map(o => [...o, now]));

// ---- the ground: how high it is
export const box01 = (x, y, x0, y0, x1, y1, s) => { const d = max(x0 - x, x - x1, y0 - y, y - y1); return smooth(s, -s, d); }, wob = (x, y, k = 1.2) => (cloud(x * .17 + 40, y * .17 + 9, 2) - .5) * 2 * k;
const inBox = (x, y, b, m) => x > b[0] - m && x < b[2] + m && y > b[1] - m && y < b[3] + m;
export function high(x, y) {
  const w = wob(x, y); let z = (cloud(x * .4 + 3, y * .4, 2) - .5) * .16; const far = max(abs(x) - 124, y - 134, -78 - y); if (far > 0) z += smooth(0, 60, far) * (9 + 12 * cloud(x * .02 + 5, y * .02 + 3, 3));
  for (const [a, b, r, h] of MOUNDS) { const d = hypot(x - a, y - b) / r; if (d < 1) z += h * (.5 + .5 * cos(d * PI)) ** .8; }
  z = mix(z, -2.2, smooth(9.6, 7.4, abs(y + 33 + w * .35 + 1.2 * sin(x * .05) * smooth(20, 60, abs(x)))));
  for (const q of WATERS) { const s = q[5] ?? .3, k = q[6] ?? 0; if (inBox(x, y, q, s + k * 1.5)) z = mix(z, q[4], box01(x + w * k, y + w * k, q[0], q[1], q[2], q[3], s)); }
  for (const f of FIELDS) if (inBox(x, y, f, 1)) z = mix(z, -.56, box01(x, y, f[0], f[1], f[2], f[3], .28)); return z;
}
/** what covers it: grass and mud, 0..1 */
export const cover = (x, y) => { const X = x + wob(x, y, .6), Y = y + wob(y, x, .6); let r = 0; for (const [a, b, c, d] of ROADS) if (X > a - 1.2 && X < c + 1.2 && Y > b - 1.2 && Y < d + 1.2) r = max(r, box01(X, Y, a, b, c, d, 1.1)); const z = high(x, y); let g = .86 - r * .95; if (max(abs(x) - 120, y - 129) > 0 || y < -73) g = 1; const m = max(smooth(-.05, -.45, z) * 1.1, r * .20 * smooth(.45, .75, cloud(x * .5, y * .5 + 7, 2))); let d = 0; for (const [a, b, c, e, k] of MUD) if (x > a - 2 && x < c + 2 && y > b - 2 && y < e + 2) d = max(d, k * box01(X, Y, a, b, c, e, 1.6) * smooth(.3, .62, cloud(x * .33 + 5, y * .33, 3))); return [g * (1 - d * .8), max(m, d)]; };
/** streets with a ground of their own (drawn by GROUND in look.js): own(kind, [x0, y0, x1, y1, how much 0..1], ...). Where two kinds meet a strip of plain earth lies between them */
export const OWN = [], GROUNDS = { shell: 1, pebble: 2, sherd: 3, cinder: 4, straw: 5, moss: 6, ash: 7, clay: 8, green: 9 }; export const own = (kind, ...l) => OWN.push(...l.map(b => [GROUNDS[kind], ...b]));
const ownAt = (x, y) => { let a = 0, k = 0, b = 0, near_ = 9; const X = x + wob(x, y, .5), Y = y + wob(y, x, .5); for (const [q, x0, y0, x1, y1, h = 1] of OWN) { const d = max(x0 - X, X - x1, y0 - Y, Y - y1); if (d > 3) continue; const v = h * smooth(.7, -.7, d); if (q === k) a = max(a, v); else if (v > a || (!k && d < near_)) { b = a; a = v; k = q; near_ = d; } else b = max(b, v); } return [max(0, a - b), k / 16]; };
const LOW = -.55;
export const feet = (x, y) => { if (x < TOWN[0] || x > TOWN[2] || y < TOWN[1] || y > TOWN[3]) return null; const z = high(x, y); return z < LOW ? null : z; };
export const land = (x0, y0, x1, y1, s) => { const nx = round((x1 - x0) / s), ny = round((y1 - y0) / s); sheet('ground', (u, v) => { const x = x0 + u * nx * s, y = y0 + v * ny * s; return [x, y, high(x, y)]; }, nx, ny, { uv: (u, v, p) => [p[0], p[1]], mark: p => [...cover(p[0], p[1]), ...ownAt(p[0], p[1])] }); };
export const clear = (x, y, r = .5) => high(x, y) > -.2 && !ROADS.some(([a, b, c, d]) => x > a - r && x < c + r && y > b - r && y < d + r) && !HOUSES.some(h => abs(x - h[0]) < h[2] + r && abs(y - h[1]) < h[3] + r);
export const near = (x, y) => WALKS.some(([a, b, c, d]) => x > a - .4 && x < c + .4 && y > b - .4 && y < d + .4) || HOUSES.some(h => abs(x - h[0]) < h[2] + .3 && abs(y - h[1]) < h[3] + .3);

// ---- houses
export const LOOK = { south: 0, north: PI, east: PI / 2, west: -PI / 2 };
/** one house: x, y its middle, a the way its front looks, o as in houses.js */
export const H = (x, y, a, o, z = 0) => { const w = o.rooms.reduce((s, r) => s + r[1], 0), side = abs(sin(a)) > .7, d = (o.d ?? 5) / 2 + (o.porch ?? 1.1) + .6; HOUSES.push([x, y, side ? d : w / 2 + .6, side ? w / 2 + .6 : d]); return { at: [x, y], r: w / 2 + 3, make: () => at(x, y, z, a, () => house(o)) }; };
export const put = (name, h) => piece(name, ...h.at, h.r, h.make);
/** how wide a room of each kind is if nobody says otherwise */
const WIDE = { home: 3.6, sleep: 3.2, fisher: 3.7, weave: 4.2, dye: 4.2, pottery: 4, wine: 3.6, healer: 3.9, grain: 3.8, kitchen: 4.4, smith: 4.4, polish: 4, ore: 4.2, barracks: 4.6, arms: 4.2, hall: 6, chamber: 4.2, music: 5.2, instruments: 4.4, treasury: 3.6, boat: 4, jade: 4.2, lacquer: 4.2, basketry: 3.7, silk: 4.2, reel: 4, shrine: 6, scribe: 4, guard: 3.4, salt: 3.8, tavern: 5.4, butcher: 4, measures: 5, guest: 4.6, mould: 4.2, rope: 4, ancestors: 6.6 };
export const rooms = s => s.split(' ').map(t => { const [, k, w] = t.match(/^([a-z]+)([\d.]*)$/); if (!ROOMS[k]) throw Error('no room ' + k); return [k, w ? +w : WIDE[k]]; });
const SKINS = ['daub', 'wattle', 'daub', 'bamboo', 'daub', 'wattle'], odd = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
/** straw from this harvest, dried, weathered grey, black from smoke, green with moss; walls of bare clay, washed white with shell lime, of red and of grey mud */
export const STRAW = { fresh: [1.16, 1.06, .82], dry: [1.02, .98, .9], grey: [.74, .75, .77], smoke: [.52, .47, .43], moss: [.72, .82, .6] }, WALL = { clay: [1, 1, 1], white: [1.32, 1.32, 1.3], red: [1.06, .74, .56], grey: [.76, .76, .74], dark: [.6, .54, .5] };
/** a row of houses along a street. x or y: the line their middles stand on; from: where the first one begins; look: where the fronts look; list: [name, rooms, more]. A number in the list is an empty space of so many metres.
 *  No two neighbours are the same: walls, straw, depth and height of the roof change from house to house, unless `more` says how it has to be. more.end: the gable with the door stands at the street and the house runs back from it;
 *  more.set: so many metres back from the street; more.bare: nothing before the house */
export function row({ x = null, y = null, from, look, gap = 1.7, back = 1.1, list, id }) {
  let p = from; const a0 = LOOK[look]; list.forEach((e, i) => { if (typeof e === 'number') { p += e; return; } const [name, what, more = {}] = e, r = Array.isArray(what) ? what : rooms(what), w = r.reduce((s, q) => s + q[1], 0), k = i + id.length * 7 + (x ?? y) * .13, high_ = odd(k + .6) > .72, S = Object.values(STRAW), W = Object.values(WALL);
    const o = { name, rooms: r, enter: [0], skin: SKINS[Math.floor(odd(k) * SKINS.length)], straw: S[Math.floor(odd(k + .3) * 3.4)].map(v => v * (.94 + .12 * odd(k + .7))), tint: W[Math.floor(odd(k + .35) * 4)], d: 4.4 + .8 * odd(k + .9), rise: 1.8 + 1.2 * odd(k + .1), h: 2.35 + .55 * odd(k + .2), ...(odd(k + .4) > .74 ? { roof: 'hip' } : {}), ...(high_ ? { lift: .42, stair: [.02, .65] } : {}), ...more };
    const long = o.end ? o.d + (o.porch ?? 1.1) : w, a = o.end ? a0 + PI / 2 : a0, set = (o.set ?? back * odd(k + .8)) + (o.end ? w / 2 - o.d / 2 - .6 : 0), c = p + long / 2 + (o.end ? (o.porch ?? 1.1) / 2 * (look === 'east' || look === 'south' ? -1 : 1) : 0), h = H(x === null ? c : x + set * -sin(a0), y === null ? c : y + set * cos(a0), a, o), make = h.make, [X, Y] = h.at;
    // something stands before many of the houses: jars, baskets, a bundle, fish drying under the roof
    if (!o.end && !o.bare) h.make = () => { make(); at(X, Y, o.lift ?? .16, a, () => { const Q = -o.d / 2 - .34; for (const [n, s] of [[k + .15, 1], [k + .35, -1]]) { const v = odd(n), q = s * (w / 2 - .4); if (o.enter.includes(s > 0 ? r.length - 1 : 0) && r[s > 0 ? r.length - 1 : 0][1] < 3) continue; if (v < .16) T.jar(q, Q, 0); else if (v < .32) T.basket(q, Q, 0); else if (v < .44) T.bundle(q, Q, 0, 0); else if (v < .56) T.hoe(q, Q + .1, 0, 0); } const v = odd(k + .55); if (v < .4) T.hang(w * .18, Q - .2, 2.2, v < .16 ? 'fish' : v < .3 ? 'gourds' : 'meat', w * .36); }); };
    put(id + i, h); p += long + gap + (odd(k + .45) - .5) * 1.3; });
  return p;
}
export const PILE = { lift: 1.45, piles: 3, skin: 'wattle', doorKind: 'wattle', stair: [.92, .8], d: 5, porch: 1.1 };
export const FINE = { doorKind: 'lacquer', roof: 'hip', rise: 2.1, porch: 1.2, skin: 'daub' };
export const GREAT = { d: 5.6, h: 3, porch: 1.6, roof: 'tiled', rise: 2.4, doorKind: 'lacquer', lift: .45, stair: [.02, .7] };

// ---- walls: beaten earth, a palisade on top, gates for feet and for boats
export const WH = 4.4;
export const palisade = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), n = round(l / .27); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = mix(x0, x1, t), y = mix(y0, y1, t), h = WH + U(1.25, 1.55); bar('log', [[x, y, WH - .3], [x, y, h - .22], [x, y, h]], [.125, .12, .015], { sides: 7, tint: C.log.map(v => v * U(.7, 1.05)) }); } at(x0, y0, 0, Math.atan2(y1 - y0, x1 - x0), () => { for (const z of [.55, 1.05]) pole('log', [0, .16, WH + z], [l, .16, WH + z], .06); stop(0, -.15, l, .15, WH, WH + 1.5); }); };
export const rampart = (x0, x1, y0, y1, side) => { earth(x0, x1, y0, y1, -.3, WH, side === 'x' ? [.5, .9, 0, 0] : [0, 0, .7, .7], { cell: 1.3 }); const [a, b] = side === 'x' ? [y0 + .5, y1 - .9] : [y0, y1], [c, d] = side === 'x' ? [x0, x1] : [x0 + .7, x1 - .7]; ground(c, a, d, b, WH); stop(x0, y0 + (side === 'x' ? .1 : 0), x1, y1 - (side === 'x' ? .15 : 0), -1, WH - .1); };
/** a straight piece of wall with openings. out: which side is outside, 1 or -1 (north or east is 1). holes: [middle, half width] */
export function rampartLine({ x = null, y = null, from, to, out, holes = [], id, flags = true }) {
  let p = from; const cuts = [...holes.map(([m, h]) => [m - h, m + h]), [to, to]]; let n = 0;
  for (const [a, b] of cuts) { const parts = max(1, round((a - p) / 13)); if (a - p > .3) for (let i = 0; i < parts; i++) { const s = mix(p, a, i / parts), e = mix(p, a, (i + 1) / parts), k = n++, mid = (s + e) / 2;
    if (x === null) piece(id + k, mid, y, 8, () => { rampart(s, e, y - 2.1, y + 2.1, 'x'); const q = y + out * 1.3; out > 0 ? palisade(e, q, s, q) : palisade(s, q, e, q); if (flags && k % 3 === 1) { flag(mid, y - out * .4, WH, 4.6, k % 2); folk(mid + 2, y, WH, out > 0 ? PI : 0, 'soldier', 'guard'); } });
    else piece(id + k, x, mid, 8, () => { rampart(x - 2.1, x + 2.1, s, e, 'y'); const q = x + out * 1; out > 0 ? palisade(q, s, q, e) : palisade(q, e, q, s); if (flags && k % 3 === 1) { flag(x - out * .5, mid, WH, 4.6, (k + 1) % 3); folk(x, mid + 2, WH, out > 0 ? PI / 2 : -PI / 2, 'soldier', 'guard'); } }); } p = b; }
}
/** a gate in a wall for feet and carts. a: which way is out (0 south). A way through faced with logs, two leaves, and a roof for the watch on top */
export const gateway = (x, y, a, id, { w = 2.5, guards = true } = {}) => piece(id, x, y, 8, () => at(x, y, 0, a, () => {
  for (const s of [-1, 1]) { for (let i = 0; i < 13; i++) trunk('log', [s * w, -2.1 + i * .35, -.3], [s * w, -2.1 + i * .35, WH + .02], .165, { sides: 8, rows: 2 }); stop(s * w - .2, -2.2, s * w + .2, 2.3, 0, WH); for (const e of [-1.9, .1, 2.2]) post(s * (w - .27), e, 0, WH, .15, C.dark);
    at(s * (w - .3), -1.7, .05, s < 0 ? PI / 2 + .1 : PI / 2 - .1, () => { for (let i = 0; i < 7; i++) beam('timber', [.16 + i * .30, 0, 0], [.16 + i * .30, 0, 3.3], .29, .1, { tint: C.log.map(v => v * U(.7, 1)), up: [0, 1, 0] }); for (const z of [.4, 1.7, 2.9]) beam('timber', [0, 0, z], [2.15, 0, z], .2, .2, { tint: C.dark }); }); stop(s * (w - .3) - .12, -1.7, s * (w - .3) + .12, .4, 0, 3.4); }
  for (const e of [-2, .1, 2.2]) beam('log', [-w - .4, e, WH - .16], [w + .4, e, WH - .16], .28, .3, { tint: C.dark }); boards(-w - .3, -2, w + .3, 2.2, WH + .06, {}); at(0, 0, 0, 0, () => palisadeOver(-w - .2, w + .2, -1.3));
  at(0, .3, WH + .06, 0, () => { for (const s of [-1, 1]) for (const e of [-1, 1]) post(s * (w - .1), e * 1.35, 0, 2.5, .1, C.log); for (const e of [-1, 1]) beam('log', [-w - .2, e * 1.35, 2.5], [w + .2, e * 1.35, 2.5], .15, .17, { tint: C.dark }); hipRoof(w * 2, -1.35, 1.35, 2.5, 1.6); }); railing([-w, 2.15, WH + .06], [w, 2.15, WH + .06], { block: true });
  for (const s of [-1, 1]) { torch(s * (w + .9), -3.4, 0); if (guards) folk(s * (w - .5), -3.1, 0, 0, 'soldier', 'guard'); flag(s * (w + 1.9), -3.1, 0, 5.4, s > 0 ? 1 : 2); } if (guards) folk(0, -.2, WH + .06, 0, 'soldier', 'guard');
}));
const palisadeOver = (x0, x1, y) => { const n = round((x1 - x0) / .27); for (let i = 0; i < n; i++) { const x = mix(x0, x1, (i + .5) / n), h = WH + U(1.25, 1.55); bar('log', [[x, y, WH - .1], [x, y, h - .22], [x, y, h]], [.125, .12, .015], { sides: 7, tint: C.log.map(v => v * U(.7, 1.05)) }); } stop(x0, y - .15, x1, y + .15, WH, WH + 1.5); };
/** a gate for boats: w half the width of the water; a grille that hangs from the bridge over it */
export const boatgate = (x, y, a, id, { w = 3.8 } = {}) => piece(id, x, y, 9, () => at(x, y, 0, a, () => {
  for (const s of [-1, 1]) { for (let i = 0; i < 14; i++) trunk('log', [s * (w + .2), -2.2 + i * .34, -2], [s * (w + .2), -2.2 + i * .34, WH], .17, { sides: 8, rows: 2 }); for (const e of [-2, 2.1]) post(s * (w - .15), e, -2.2, WH + .1, .2, C.dark); stop(s * (w + .2) - .2, -2.2, s * (w + .2) + .2, 2.3, -1, WH); }
  for (const e of [-2, 0, 2.1]) beam('log', [-w - .7, e, WH - .16], [w + .7, e, WH - .16], .3, .34, { tint: C.dark }); boards(-w - .5, -2, w + .5, 2.2, WH + .06, {}); palisadeOver(-w - .4, w + .4, -1.3); railing([-w - .3, 2.15, WH + .06], [w + .3, 2.15, WH + .06], { block: true });
  const n = round(w * 2 / .46); for (let i = 0; i < n; i++) { const q = mix(-w + .4, w - .4, i / (n - 1)); pole('log', [q, -2.25, 1.6], [q, -2.25, 4.5], .075, { sides: 7, tint: C.dark }); } for (const z of [1.8, 2.8, 3.8]) beam('log', [-w + .3, -2.25, z], [w - .3, -2.25, z], .1, .14, { tint: C.dark }); folk(-1, .2, WH + .06, 0, 'soldier', 'guard'); torch(w - .8, 1.2, WH + .06, 1.4, 1);
}));

// ---- water in the town: banks of logs, bridges
/** a bank held by logs and planks, from a to b; the water lies to the right of the way from a to b. gaps: [from, to] in metres along it, for landings */
export const bank = (a, b, id, { gaps = [] } = {}) => { const l = hypot(b[0] - a[0], b[1] - a[1]), n = max(1, round(l / 16)); for (let k = 0; k < n; k++) { const s = k * l / n, e = (k + 1) * l / n, m = (s + e) / 2 / l; piece(id + k, mix(a[0], b[0], m), mix(a[1], b[1], m), 9, () => at(a[0], a[1], 0, Math.atan2(b[1] - a[1], b[0] - a[0]), () => {
  for (let q = s + .37; q < e; q += .75) if (!gaps.some(g => q > g[0] && q < g[1])) post(q, 0, -2.2, .12 + U(0, .2), .1); for (const z of [-.1, -.42, -.75, -1.1]) beam('timber', [s, .09, z], [e, .09, z], .07, .3, { tint: C.dark }); })); } };
/** a bridge of logs between two banks; w wide, up how high it rises in the middle */
export const bridge = (a, b, w, id, { up = 1.05, z = .05 } = {}) => { const l = hypot(b[0] - a[0], b[1] - a[1]), n = max(4, round(l / 1.9)), Z = t => z + up * sin(t * PI), at_ = t => [mix(a[0], b[0], t), mix(a[1], b[1], t)], s0 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; WALKS.push([min(a[0], b[0]) - w / 2 * abs(s0[0]), min(a[1], b[1]) - w / 2 * abs(s0[1]), max(a[0], b[0]) + w / 2 * abs(s0[0]), max(a[1], b[1]) + w / 2 * abs(s0[1])]);
  piece(id, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, l / 2, () => { for (let i = 0; i < n; i++) { K.walkway(at_(i / n), at_((i + 1) / n), w, Z(i / n), Z((i + 1) / n), 2.8); for (const s of [-1, 1]) { const o = p => [p[0] + s * s0[0] * w * .47, p[1] + s * s0[1] * w * .47]; railing([...o(at_(i / n)), Z(i / n)], [...o(at_((i + 1) / n)), Z((i + 1) / n)], { block: true, step: 2.2 }); } } }); };
/** a wooden walk that is noted for the reeds and the boats, so that nothing grows through it */
export const walk = (a, b, w, z0, z1 = z0) => { WALKS.push([min(a[0], b[0]) - w / 2, min(a[1], b[1]) - w / 2, max(a[0], b[0]) + w / 2, max(a[1], b[1]) + w / 2]); return () => K.walkway(a, b, w, z0, z1); };

// ---- green. A tree beside a house is kept small enough that its crown does not grow into the roof
const REACH = { camphor: [3.2, 1], willow: [2.6, .4], mulberry: [1.1, .5], bamboo: [1.5, .4] };
const fits = (k, x, y, s) => { const [r, over] = REACH[k]; for (const h of HOUSES) s = min(s, (max(abs(x - h[0]) - h[2], abs(y - h[1]) - h[3]) + over) / r); return s; };
/** l: [x, y, size] of each. To be called after the houses of the district */
export const trees = (k, l) => { for (const [x, y, s = 1] of l) { const f = fits(k, x, y, s); if (f > .42) piece('tree', x, y, 3, () => P[k](x, y, max(-.1, high(x, y)), f)); } };
/** trees in lines: x0, y0 to x1, y1, so many metres apart */
export const orchard = (k, x0, y0, x1, y1, step, s = 1) => { const l = []; for (let x = x0; x <= x1 + .01; x += step) for (let y = y0; y <= y1 + .01; y += step) l.push([x + .8 * (odd(x * 3 + y) - .5), y + .8 * (odd(x + y * 7) - .5), s * (.8 + .3 * odd(x + y))]); trees(k, l); };
export const ricefields = (...boxes) => { FIELDS.push(...boxes); for (const [x0, y0, x1, y1] of boxes) piece('fields', (x0 + x1) / 2, (y0 + y1) / 2, 10, () => { const s = .52, late = rnd(); for (let x = x0 + .4; x < x1 - .3; x += s) for (let y = y0 + .4; y < y1 - .3; y += s) if (rnd() > .04) P.rice(x + U(-.08, .08), y + U(-.08, .08), -.56, .8 + late * .3); }); };
/** animals that stand and walk about: [kind, x, y, how many, how far they stray, where they live] ; read by the living city */
export const HERDS = [], STANDS = []; export const herd = (...l) => HERDS.push(...l);
void clamp; void small;
/** the ways of the ox carts, each from one end of the town to the other, [x, y, how round the corner is]. They come in by a gate or a road and leave by another; 2 m on every way have to be free (tools/reach.mjs looks) */
export const CARTS = {
  south: [[-128, -45.2], [128, -45.2]],
  // over the second bridge, through the farmers' lane, along the moat to the great street and out at the east gate
  west: [[-88, -84], [-88, -15, 3], [-90.4, -4, 5], [-85.6, 9, 5], [-88.8, 20, 4], [-88.2, 27, 4], [-71, 27, 3], [-71, 84.4, 5], [91, 84.4, 5], [91, 37.5, 5], [132, 37.5]],
  back: [[132, 38.2], [70, 38.2, 4], [70, 82.3, 5], [-68.9, 82.3, 3], [-68.9, 29.1, 3], [-86.1, 29.1, 4], [-86.7, 20, 4], [-83.5, 9, 5], [-88.3, -4, 5], [-85.9, -15, 3], [-85.9, -45.2, 4], [-128, -45.2]],
  // from the great north gate down the avenue, past the market and to the road by the lake
  north: [[1.2, 146], [1.2, 59.4, 5], [-62.5, 59.4, 5], [-62.5, 84.4, 4], [-87, 84.4, 4], [-87, 98.4, 4], [-130, 98.4]]
};
