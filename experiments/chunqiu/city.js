// The river town of Wu and Yue, about 500 BCE: where everything stands. Metres; x east, y north.
// South bank with a fishing village and rice; the river with a wooden bridge; the wall with its land gate and water gate; the court with the war chariot; the high terrace
// with bells and hall; the village on piles in the lagoon; the bronze works and boatyard; the lane of the workshops; the house of the lady; the back lane.
import { C, PI, U, abs, at, bar, beam, beast, box, clamp, cloud, cos, folk, ground, max, min, mix, pole, rnd, round, sheet, sin, small, smooth, stop, trunk, turned } from './kit.js';
import { boards, earth, fence, flag, post, railing, steps, torch } from './parts.js';
import { house } from './houses.js';
import { meal, treasure } from './rooms.js';
import * as T from './things.js'; import * as P from './plants.js'; import * as K from './works.js';
// ---- the ground: how high it is
const box01 = (x, y, x0, y0, x1, y1, s) => { const d = max(x0 - x, x - x1, y0 - y, y - y1); return smooth(s, -s, d); }, wob = (x, y, k = 1.2) => (cloud(x * .17 + 40, y * .17 + 9, 2) - .5) * 2 * k;
export const LAGOON = [-46.5, -7, -16.2, 29.5], POND = [23.6, 23.8, 30.4, 30.2];
const FIELDS = []; for (const [x0, x1] of [[-40, -27], [-26, -15], [-14, -4], [0, 11], [12, 24], [25, 38]]) for (const [y0, y1] of [[-62.5, -55], [-71, -63.5]]) FIELDS.push([x0, y0, x1, y1]);
export function high(x, y) {
  const w = wob(x, y); let z = (cloud(x * .4 + 3, y * .4, 2) - .5) * .16; const far = max(abs(x) - 62, y - 50, -78 - y); if (far > 0) z += smooth(0, 60, far) * (9 + 12 * cloud(x * .02 + 5, y * .02 + 3, 3)); if (max(abs(x) - 54, y - 42) > 0 && y > -17) z += .0;
  const river = smooth(9.6, 7.4, abs(y + 33 + w * .35 + 1.2 * sin(x * .05) * smooth(20, 60, abs(x)))) ; z = mix(z, -2.2, river); z = mix(z, -1.9, box01(x, y, 7.75, -27, 16.25, 15.8, .3)); z = mix(z, -1.25, box01(x + w * .7, y + w * .7, ...LAGOON, 1.3)); z = mix(z, -1.1, box01(x + w * .4, y + w * .4, ...POND, .7)); for (const f of FIELDS) if (x > f[0] - 1 && x < f[2] + 1 && y > f[1] - 1 && y < f[3] + 1) z = mix(z, -.56, box01(x, y, f[0], f[1], f[2], f[3], .28)); return z;
}
/** what covers it: grass and mud, 0..1 */
const ROADS = [[-3.6, -13, -.4, 3], [-4, -62, 0, -42], [-36, -46.2, 34, -43.4], [-14, -13, 7, 4], [16.5, -7, 38, -1.5], [37.6, -12, 42.6, 42], [-46, 30.6, 18, 33], [17, 20.6, 38, 23], [-15.6, 5, -13.2, 32], [-24, -22.5, 28, -18.6], [23, 0, 37, 9], [17, 13.5, 26, 21]];
const cover = (x, y) => { const r = max(...ROADS.map(([a, b, c, d]) => box01(x + wob(x, y, .6), y + wob(y, x, .6), a, b, c, d, 1.1))), z = high(x, y); let g = .86 - r * .95; if (max(abs(x), y) > 58 || y < -53) g = 1; const m = max(smooth(-.05, -.45, z) * 1.1, r * .20 * smooth(.45, .75, cloud(x * .5, y * .5 + 7, 2))); return [g, m]; };
const LOW = -.55;
export const feet = (x, y) => { if (abs(x) > 53.6 || y < -72 || y > 42.8) return null; const z = high(x, y); return z < LOW ? null : z; };
const land = (x0, y0, x1, y1, s) => { const nx = round((x1 - x0) / s), ny = round((y1 - y0) / s); for (let j = 0; j < ny; j += 40) sheetGround(x0, y0, s, nx, j, min(ny, j + 40)); };
const sheetGround = (x0, y0, s, nx, j0, j1) => { sheet('ground', (u, v) => { const x = x0 + u * nx * s, y = y0 + (j0 + v * (j1 - j0)) * s; return [x, y, high(x, y)]; }, nx, j1 - j0, { uv: (u, v, p) => [p[0], p[1]], mark: p => cover(p[0], p[1]) }); };
const clear = (x, y, r = .5) => high(x, y) > -.2 && !ROADS.some(([a, b, c, d]) => x > a - r && x < c + r && y > b - r && y < d + r) && !HOUSES.some(h => abs(x - h[0]) < h[2] + r && abs(y - h[1]) < h[3] + r);
const HOUSES = [];
const H = (x, y, a, o, z = 0) => { const w = o.rooms.reduce((s, r) => s + r[1], 0), side = abs(sin(a)) > .7, d = (o.d ?? 5) / 2 + (o.porch ?? 1.1) + .6; HOUSES.push([x, y, side ? d : w / 2 + .6, side ? w / 2 + .6 : d]); return { at: [x, y], r: w / 2 + 3, make: () => at(x, y, z || max(0, high(x, y)) * 0, a, () => house(o)) }; };
const pile = { lift: 1.45, piles: 3, skin: 'wattle', doorKind: 'wattle', stair: [.92, .8], d: 5, porch: 1.1 }, S = PI, E = PI / 2, W = -PI / 2;

const pieces = [], piece = (name, x, y, r, make) => pieces.push({ name, at: [x, y], r, make });
const homes = [
  // ---- the village on piles: the six houses that were there, and three more on the north walk
  ['stilt1', H(-20.6, 8.6, 0, { ...pile, name: 'The fisher’s house', rooms: [['fisher', 3.6], ['home', 3.2]], enter: [0], straw: [1.05, 1, .92] })],
  ['stilt2', H(-31, 8.6, 0, { ...pile, name: 'The weaver’s house', rooms: [['sleep', 3.1], [(w, d) => { ROOM.weave(w, d); treasure(w / 2 - .5, .55, 0, 'silk'); }, 3.6]], enter: [1], skin: 'bamboo' })],
  ['stilt3', H(-41.4, 8.4, E, { ...pile, name: 'The potter’s house', rooms: [['pottery', 3.7], ['home', 3]], enter: [0], skin: 'daub', straw: [.92, .92, .95] })],
  ['stilt4', H(-20.6, -2.6, S, { ...pile, name: 'The house of rice wine', rooms: [['wine', 3.4], [(w, d) => { T.hearth(0, d * .24, 0, 'pot'); meal(-w * .3, d * .05, PI / 2); meal(w * .3, d * .05, -PI / 2); T.jar(w / 2 - .4, d / 2 - .4, 0); T.jar(w / 2 - 1, d / 2 - .4, 0); T.shelf(-w / 2 + .75, d / 2 - .35, 0, 0, 1.1, 'cups'); folk(-w * .3 - .5, d * .05, .02, E, 'farmer', 'sit'); folk(w * .3 + .5, d * .05, .02, W, 'boatman', 'sit'); }, 3.6]], enter: [1], tint: [1, .95, .9] })],
  ['stilt5', H(-31, -2.6, S, { ...pile, name: 'The house of herbs and signs', rooms: [[(w, d) => { ROOM.healer(w, d); treasure(w / 2 - .5, .6, 0, 'signs'); }, 3.9], ['sleep', 2.9]], enter: [0], skin: 'bamboo', straw: [.9, .92, .9] })],
  ['stilt6', H(-41.4, -1.8, E, { ...pile, name: 'The rice store on piles', rooms: [['grain', 3.6], ['basketry', 3.2]], enter: [0], skin: 'wattle' })],
  ['stilt7', H(-20.6, 24.7, 0, { ...pile, name: 'The boatman’s house', rooms: [['home', 3.5], ['boat', 3.3]], enter: [0], skin: 'daub' })],
  ['stilt8', H(-31, 24.7, 0, { ...pile, name: 'The basket maker’s house', rooms: [['basketry', 3.6], ['sleep', 3.1]], enter: [0], straw: [1.04, 1, .9] })],
  ['stilt9', H(-41.4, 18.9, E, { ...pile, name: 'The salt fish house', rooms: [['salt', 3.6], ['home', 3.1]], enter: [0], skin: 'bamboo', tint: [.95, .95, .95] })],
  // ---- wall and court
  ['guards', H(-13.9, -10.6, S, { name: 'The guards’ house', rooms: [['guard', 3.6], ['barracks', 4.6]], enter: [0], d: 4.6 })],
  ['arms', H(-9.3, 7.4, 0, { name: 'The store of arms', rooms: [['arms', 7.2]], enter: [0], d: 3.7, porch: 1, doorKind: 'lacquer', roof: 'hip', rise: 1.5, h: 2.5, skin: 'daub' })],
  ['players', H(4.1, 7.4, 0, { name: 'The players’ house', rooms: [['instruments', 5.8]], enter: [0], d: 3.7, porch: 1, doorKind: 'lacquer', roof: 'hip', rise: 1.5, h: 2.5, skin: 'daub' })],
  // ---- bronze and boats
  ['smith', H(30, 11.4, 0, { name: 'The master’s casting house', rooms: [[(w, d) => { ROOM.smith(w, d); treasure(-w * .1, d / 2 - .5, 0, 'sword'); }, 4.8], ['polish', 4.2]], enter: [0, 1], d: 4.4, porch: .9 })],
  ['shed', H(34, -9.7, S, { name: 'The boat builders’ house', rooms: [['boat', 4.4], ['home', 4]], enter: [0], d: 4.4 })],
  ['kilnhouse', H(30.6, 17.5, S, { name: 'The kiln keeper’s house', rooms: [['pottery', 4.4], ['home', 4]], enter: [0], d: 4, porch: .9 })],
  // ---- the lane of the workshops, all looking west
  ['polisher', H(47.2, -8.5, W, { name: 'The sword polisher’s house', rooms: [['sleep', 3.4], ['polish', 4]], enter: [1] })],
  ['ore', H(47.2, .8, W, { name: 'The house of ore and coal', rooms: [['ore', 4.2], ['home', 3.3]], enter: [0], skin: 'wattle' })],
  ['armour', H(47.2, 10.1, W, { name: 'The armourer’s house', rooms: [['arms', 4.4], ['sleep', 3.2]], enter: [0], straw: [.92, .92, .92] })],
  ['barracks', H(47.2, 19.4, W, { name: 'The soldiers’ house', rooms: [['barracks', 4.8], ['guard', 2.9]], enter: [0, 1] })],
  ['jade', H(47.2, 28.7, W, { name: 'The jade cutter’s house', rooms: [['jade', 4.2], ['home', 3.4]], enter: [0], skin: 'daub', tint: [1.06, 1.04, 1] })],
  ['lacquer', H(47.2, 37.6, W, { name: 'The lacquer painter’s house', rooms: [['lacquer', 4.2], ['sleep', 3.2]], enter: [0], straw: [1.05, 1, .92] })],
  // ---- the house of the lady (people say Xi Shi lived in such a one)
  ['lady', H(27.4, 36.7, 0, { name: 'The lady’s house', rooms: [['chamber', 4.6], ['hall', 6], ['music', 5.4]], enter: [1], d: 5.6, h: 3, porch: 1.6, roof: 'tiled', rise: 2.4, doorKind: 'lacquer', lift: .45, stair: [.02, .7] })],
  ['silkwing', H(18.9, 27.2, E, { name: 'The lady’s silk rooms', rooms: [['silk', 4.3], ['reel', 4.1]], enter: [0, 1], d: 4.4, porch: 1.2, roof: 'hip', rise: 2, doorKind: 'lacquer' })],
  ['cookwing', H(35, 27.2, W, { name: 'The lady’s kitchen and books', rooms: [['kitchen', 4.4], ['scribe', 4]], enter: [0, 1], d: 4.0, porch: 1.1, roof: 'hip', rise: 2, doorKind: 'lacquer' })],
  // ---- the back lane under the north wall
  ['shrine', H(-41, 36.9, 0, { name: 'The shrine of the bird', rooms: [['shrine', 7]], enter: [0], d: 5.4, h: 2.8, roof: 'hip', rise: 3, doorKind: 'lacquer', bird: true })],
  ['silk', H(-30, 36.9, 0, { name: 'The silkworm house', rooms: [['silk', 4.3], ['reel', 3.9]], enter: [0], skin: 'wattle' })],
  ['dye', H(-19.4, 36.9, 0, { name: 'The dyer’s house', rooms: [['dye', 4.2], ['weave', 4.2]], enter: [0], straw: [.95, .95, .95] })],
  ['kitchen', H(-8.6, 36.9, 0, { name: 'The great kitchen', rooms: [['kitchen', 5.6], ['wine', 3.6]], enter: [0], h: 2.8, rise: 2.5 })],
  ['store', H(1.8, 36.9, 0, { name: 'The king’s rice store', rooms: [['grain', 4.4], ['salt', 3.8]], enter: [0], skin: 'wattle', lift: .9, piles: .6, stair: [.02, 1.4] })],
  ['tally', H(11.9, 36.9, 0, { name: 'The scribe’s house', rooms: [['scribe', 4.2], ['sleep', 3.4]], enter: [0] })],
  // ---- the village on the south bank, looking north to the river
  ['south1', H(-31, -49.6, S, { name: 'The net maker’s house', rooms: [['fisher', 3.8], ['sleep', 3.2]], enter: [0], d: 4.6, skin: 'wattle' })],
  ['south2', H(-20.8, -49.6, S, { name: 'A farmer’s house', rooms: [['home', 4], ['grain', 3.4]], enter: [0], d: 4.6 })],
  ['south3', H(-10.6, -49.6, S, { name: 'The old ferryman’s house', rooms: [['home', 3.8], ['boat', 3.4]], enter: [0], d: 4.6, straw: [.9, .9, .92] })],
  ['south4', H(7.6, -49.6, S, { name: 'The hemp weaver’s house', rooms: [['weave', 4.2], ['home', 3.4]], enter: [0], d: 4.6, skin: 'bamboo' })],
  ['south5', H(18, -49.6, S, { name: 'The salt boiler’s house', rooms: [['salt', 4], ['sleep', 3.2]], enter: [0], d: 4.6 })],
  ['south6', H(28.4, -49.6, S, { name: 'The duck keeper’s house', rooms: [['basketry', 3.8], ['home', 3.6]], enter: [0], d: 4.6, skin: 'wattle', straw: [1.05, 1, .9] })],
];
import { ROOMS as ROOM } from './rooms.js';
for (const [n, h] of homes) piece(n, ...h.at, h.r, h.make);

// ---- the bridge of logs over the river
piece('bridge', -2, -33, 12, () => {
  const n = 9, Z = t => .12 + .85 * sin(t * PI); for (let i = 0; i < n; i++) K.walkway([-2, mix(-42.6, -23.4, i / n)], [-2, mix(-42.6, -23.4, (i + 1) / n)], 5.4, Z(i / n), Z((i + 1) / n), 3); for (const s of [-1, 1]) for (let i = 0; i < n; i++) railing([-2 + s * 2.6, mix(-42.6, -23.4, i / n), Z(i / n)], [-2 + s * 2.6, mix(-42.6, -23.4, (i + 1) / n), Z((i + 1) / n)], { block: true, step: 2.2 }); for (const s of [-1, 1]) { torch(-2 + s * 3.7, -22.6, 0); torch(-2 + s * 3.7, -43.6, 0); flag(-2 + s * 3.4, -20.2, 0, 5.4, 1); }
});
// ---- the wall: beaten earth, a palisade on top, the gate, the water gate
const WH = 4.4; const palisade = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), n = round(l / .27); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = mix(x0, x1, t), y = mix(y0, y1, t), h = WH + U(1.25, 1.55); bar('log', [[x, y, WH - .3], [x, y, h - .22], [x, y, h]], [.125, .12, .015], { sides: 7, tint: C.log.map(v => v * U(.7, 1.05)) }); } at(x0, y0, 0, Math.atan2(y1 - y0, x1 - x0), () => { for (const z of [.55, 1.05]) pole('log', [0, .16, WH + z], [l, .16, WH + z], .06); stop(0, -.15, l, .15, WH, WH + 1.5); }); };
const rampart = (x0, x1, y0, y1, side) => { earth(x0, x1, y0, y1, -.3, WH, side === 'x' ? [.5, .9, 0, 0] : [0, 0, .7, .7], { cell: 1.3 }); const [a, b] = side === 'x' ? [y0 + .5, y1 - .9] : [y0, y1], [c, d] = side === 'x' ? [x0, x1] : [x0 + .7, x1 - .7]; ground(c, a, d, b, WH); stop(x0, y0 + (side === 'x' ? .1 : 0), x1, y1 - (side === 'x' ? .15 : 0), -1, WH - .1); };
for (const [i, [a, b]] of [[-56, -44], [-44, -32], [-32, -20], [-20, -4.7]].entries()) piece('wallSW' + i, (a + b) / 2, -16.2, 8, () => { rampart(a, b, -18.4, -14, 'x'); palisade(a, -17.6, b, -17.6); if (i === 2) { at(-24, -15.6, WH, 0, () => torch(0, 0, 0, 1.4, 1.3)); folk(-28, -16.2, WH, 0, 'soldier', 'guard'); } if (i === 0) flag(-50, -15.7, WH, 4.6, 0); });
piece('wallS1', 4.2, -16.2, 5, () => { rampart(.7, 7.6, -18.4, -14, 'x'); palisade(1.9, -17.6, 7.4, -17.6); });
for (const [i, [a, b]] of [[16.4, 30], [30, 43], [43, 56]].entries()) piece('wallSE' + i, (a + b) / 2, -16.2, 8, () => { rampart(a, b, -18.4, -14, 'x'); palisade(a + (i ? 0 : .2), -17.6, b, -17.6); if (i) { flag(a + 6, -15.6, WH, 4.6, 2); folk(a + 3, -16.3, WH, 0, 'soldier', 'guard'); } });
for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = -18.4 + i * 12.9, b = a + 12.9; piece((s < 0 ? 'wallW' : 'wallE') + i, s * 56, (a + b) / 2, 8, () => { rampart(s * 56 - 2.1, s * 56 + 2.1, a, b, 'y'); palisade(s * 57, s > 0 ? a : b, s * 57, s > 0 ? b : a); }); }
for (let i = 0; i < 9; i++) { const a = -56 + i * 112 / 9, b = a + 112 / 9; piece('wallN' + i, (a + b) / 2, 45, 8, () => { rampart(a, b, 43, 47.2, 'x'); palisade(b, 46.3, a, 46.3); if (i % 3 === 1) { flag((a + b) / 2, 44.6, WH, 4.6, i % 2); folk((a + b) / 2 + 2, 45, WH, S, 'soldier', 'guard'); } }); }
piece('gate', -2, -16, 9, () => {
  // the way through, faced with logs, and the watch house over it
  for (const s of [-1, 1]) { for (let i = 0; i < 13; i++) trunk('log', [-2 + s * 2.62, -18.2 + i * .34, -.3], [-2 + s * 2.62, -18.2 + i * .34, WH + .02], .165, { sides: 8, rows: 2 }); stop(-2 + s * 2.62 - .2, -18.4, -2 + s * 2.62 + .2, -13.9, 0, WH); for (const y of [-18.1, -16, -13.9]) post(-2 + s * 2.35, y, 0, WH, .16, C.dark); at(-2 + s * 2.3, -17.9, .05, s < 0 ? PI / 2 + .12 : PI / 2 - .12, () => { for (let i = 0; i < 7; i++) box('timber', .02 + i * .31, -.05, 0, .32 + i * .31, .05, 3.3, { grain: 2, tint: C.log.map(v => v * U(.7, 1)) }); for (const z of [.4, 1.7, 2.9]) box('timber', 0, -.1, z, 2.2, .1, z + .2, { tint: C.dark }); small(() => { for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) turned('bronze', .25 + i * .34, .1, .5 + r * 1.25, [[.045, -.045], [.05, 0], [.045, .045]], { sides: 8, tint: C.bronze }); }); }); stop(-2 + s * 2.3 - .12, -17.9, -2 + s * 2.3 + .12, -15.7, 0, 3.4); }
  for (const y of [-18.1, -16, -13.9]) beam('log', [-5, y, WH + .02], [1, y, WH + .02], .28, .3, { tint: C.dark }); at(-2, -16.1, 0, S, () => house({ name: 'The watch house over the gate', rooms: [[(w, d) => { T.rack(-w * .25, d / 2 - .35, 0, 0, 'halberd', 4); T.drum(w / 2 - .5, .3, 0, .36); T.brazier(-w / 2 + .5, .1, 0, .8); T.bench(w * .16, d / 2 - .4, 0, 0); T.bow(-w / 2 + .1, -.6, 1.1, 0); treasure(-w * .02, .55, 0, 'token'); T.jar(-w / 2 + .4, -d / 2 + .4, 0); folk(.9, .1, 0, S, 'soldier', 'stand'); }, 6.2]], enter: [0], d: 3.7, porch: 1.1, lift: 4.62, piles: -4.4, roof: 'hip', rise: 2.2, h: 2.3, skin: 'wattle', stair: true, rail: false, bird: true }));
  at(-2, -13.2, 0, 0, () => { railing([-2.2, 0, 4.62], [3, 0, 4.62], { block: true }); railing([3.05, -.1, 4.62], [3.05, -1.2, 4.62], { block: true }); }); stairUp(-6.9, -8.2); boards(-6, -15.4, -4.9, -13.2, 4.52, {}); railing([-5.95, -13.8, 4.52], [-5.1, -13.25, 4.52], { block: true }); folk(-4, -19.2, 0, 0, 'soldier', 'guard'); folk(0, -19.2, 0, 0, 'soldier', 'guard'); torch(-4.9, -19.6, 0); torch(.9, -19.6, 0);
});
const stairUp = (x, y) => { at(x, y, 0, S, () => { ground(-.95, 6.3, .95, 7, WH); steps(0, 0, 6.4, 0, WH, 1.9, { mat: 'rammed' }); for (const s of [-1, 1]) stop(s * 1.0 - .05, 1.2, s * 1.0 + .05, 5.6, 0, 1.2); }); };
piece('watergate', 12, -16.2, 9, () => {
  for (const x of [7.7, 16.3]) { for (let i = 0; i < 14; i++) trunk('log', [x, -18.4 + i * .34, -2], [x, -18.4 + i * .34, WH], .17, { sides: 8, rows: 2 }); for (const y of [-18.2, -14.1]) post(x < 12 ? 8.1 : 15.9, y, -2.2, WH + .1, .2, C.dark); } for (const y of [-18.2, -14.1]) beam('log', [7.3, y, WH], [16.7, y, WH], .32, .36, { tint: C.dark });
  for (let i = 0; i < 16; i++) { const x = 8.5 + i * 7 / 15; pole('log', [x, -18.45, 1.5], [x, -18.45, 4.6], .075, { sides: 7, tint: C.dark }); } for (const z of [1.7, 2.7, 3.7]) beam('log', [8.4, -18.45, z], [15.6, -18.45, z], .1, .14, { tint: C.dark }); for (const x of [10, 14]) pole('hemp', [x, -18.3, 3.8], [x, -18.3, 4.7], .03);
  at(12, -16.2, 0, S, () => house({ name: 'The winch room over the water gate', rooms: [[(w, d) => { for (const s of [-1, 1]) { beam('log', [-w * .02 + s * 1.5, .75, 0], [-w * .02 + s * 1.5, .75, 1.25], .2, .2, { tint: C.dark }); T.rope(-w * .02 + s * 1.9, 1.05, 0); } pole('log', [-1.8, .75, 1.0], [1.7, .75, 1.0], .17, { sides: 12, tint: C.log }); for (const x of [-1, .9]) { bar('hemp', Array.from({ length: 50 }, (_, i) => [x + i * .006, .75 + cos(i * .7) * .2, 1 + sin(i * .7) * .2]), .025, { sides: 5 }); } for (let i = 0; i < 4; i++) { const g = i * .785 + .3; pole('log', [-.05, .75 - cos(g) * .7, 1 - sin(g) * .7], [-.05, .75 + cos(g) * .7, 1 + sin(g) * .7], .035); } stop(-1.9, .4, 1.8, 1.1, 0, 1.2); T.jar(-w / 2 + .4, d / 2 - .4, 0); T.brazier(w / 2 - .5, .2, 0, .8); T.bench(-w / 2 + .5, .2, 0, E, .8); folk(.5, .1, 0, S, 'porter', 'stand'); }, 5.6], ['guard', 3.4]], enter: [0], d: 3.7, porch: 1.1, lift: 4.62, piles: -4.4, h: 2.3, rise: 1.9, skin: 'wattle', stair: true, rail: false }));
  at(12, -13.25, 0, 0, () => railing([-4.2, 0, 4.62], [4.2, 0, 4.62], { block: true })); stairUp(18, -8.2); boards(16.3, -15.4, 17.1, -13.2, 4.52, {}); railing([16.4, -13.25, 4.52], [17.05, -13.8, 4.52], { block: true });
});
// ---- the court and the high terrace
piece('court', -2, -3, 14, () => { K.chariot(-9.5, -2.5, 0, .36); for (const x of [-7.1, 3.1]) { box('stone', x - .75, 2.05, -.1, x + .75, 3.55, .28, { r: .05 }); T.ding(x, 2.8, .28, .3, 2.3); stop(x - .75, 2.05, x + .75, 3.55, 0, 1.6); } for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) flag(-2 + s * 3.5, -10.6 + i * 3.6, 0, 5.8, [1, 0, 2][i]); torch(-2 + s * 3.7, 1.4, 0, 1.6, 1.1); } folk(-4.5, 1.2, 0, 0, 'soldier', 'guard'); folk(.5, 1.2, 0, 0, 'soldier', 'guard'); folk(-9.9, -.6, 0, .3, 'soldier', 'stand'); folk(4.3, -3.0, 0, W, 'lord', 'talk'); folk(3.0, -3.1, 0, E, 'scribe', 'talk'); K.well(5.4, -9, 0); });
piece('terrace', -2, 18, 14, () => {
  const t = [[-13, 9, 9.6, 30.2, 0, 1.95], [-11.8, 7.8, 11.2, 29, 1.95, 3.8], [-10.6, 6.6, 12.8, 27.8, 3.8, 5.6]]; t[0][1] = 7.2; t[1][1] = 6.6; t[2][1] = 6.0; for (const [a, b, c, d, z0, z1] of t) { earth(a, b, c, d, z0 - (z0 ? .05 : .3), z1, [.22, .22, .22, .22]); ground(a + .22, c + .22, b - .22, d - .22, z1); stop(a + .05, c + .1, b - .05, d - .1, z0 - 1, z1 - .1); for (const [p, q] of [[[a, c], [b, c]], [[b, c], [b, d]], [[b, d], [a, d]], [[a, d], [a, c]]]) { const n = round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 1.6); for (let i = 0; i < n; i++) { const e = (i + .5) / n, x = mix(p[0], q[0], e), y = mix(p[1], q[1], e); small(() => pole('log', [mix(x, -2, .02), mix(y, 20, .02), z1 - .55], [x + (x - -2) * .015, y + (y - 20) * .015, z1 - .55], .06, { sides: 7, tint: C.dark })); } } }
  steps(-2, 2.5, 13.15, 0, 5.6, 4.6, { mat: 'rammed' }); for (const s of [-1, 1]) { sheet('rammed', (u, v) => { const y = mix(2.3, 13.1, u), z = clamp((y - 2.3) / 10.7) * 5.6 + .32; return [-2 + s * 2.72, y, v * z]; }, 10, 4, { flip: s > 0, uv: (u, v, p) => [p[1], p[2]] }); beam('timber', [-2 + s * 2.52, 2.3, .3], [-2 + s * 2.52, 13.1, 5.92], .5, .14, { tint: C.log }); at(-2 + s * 2.52, 0, 0, 0, () => { for (let i = 0; i < 8; i++) stop(-.25, 2.5 + i * 1.32, .25, 2.5 + (i + 1) * 1.32, -.5, (i + 1) * .7 + .35); }); }
  // the crown: a rail around, bells before the hall
  const e = [[-10.2, 13.3], [5.6, 13.3], [5.6, 27.4], [-10.2, 27.4]]; railing([e[0][0], e[0][1], 5.6], [-4.9, 13.3, 5.6], { block: true }); railing([.9, 13.3, 5.6], [e[1][0], e[1][1], 5.6], { block: true }); for (const [p, q] of [[1, 2], [2, 3], [3, 0]]) railing([...e[p], 5.6], [...e[q], 5.6], { block: true }); T.bells(-2, 15.6, 5.6, 0, 4.4); T.drum(-6.4, 15.2, 5.6, .44); T.chime(3, 15.4, 5.6, 0); folk(-2.7, 16.15, 5.6, 0, 'musician', 'bells'); folk(-6.4, 14.1, 5.6, S, 'musician', 'drum'); folk(3.1, 15.95, 5.6, 0, 'musician', 'bells'); for (const s of [-1, 1]) { flag(-2 + s * 7.1, 14, 5.6, 5.2, 1); torch(-2 + s * 4.1, 14.1, 5.6, 1.5, 1); } folk(-7.2, 16.7, 5.6, -.4, 'lady', 'stand'); folk(1.4, 16.9, 5.6, .3, 'noble', 'stand');
});
piece('hall', -2, 22.3, 9, () => at(-2, 22.4, 5.6, 0, () => house({ name: 'The hall on the terrace', rooms: [['chamber', 3.7], ['hall', 7], [(w, d) => { ROOM.treasury(w, d); treasure(0, .5, 0, 'jade'); }, 3.5]], enter: [1], d: 7, h: 3.2, porch: 1.7, roof: 'tiled', rise: 3, doorKind: 'lacquer', lift: .26, tint: [1.05, 1.02, 1] })));
// ---- the walks of the village on piles, and boats between the houses
piece('walks', -28, 8, 18, () => { const z = .92; K.walkway([-14.6, 3], [-17, 3], 2.4, .05, z); K.walkway([-17, 3], [-37, 3], 2.4, z); K.walkway([-26, 4.2], [-26, 18.7], 1.6, z); K.walkway([-36.2, 4.2], [-36.2, 22.4], 1.6, z); K.walkway([-36.2, 1.8], [-36.2, -5], 1.6, z); K.walkway([-37, 19.5], [-16.9, 19.5], 1.6, z); K.walkway([-16.9, 19.5], [-14.6, 19.5], 1.6, z, .05); for (const x of [-17.6, -26, -35]) for (const y of [1.95]) torch(x, y + (x === -26 ? 0 : 0), z, 1.3, .8); K.dugout(-28.6, 14.6, -.55, .3, 5.4, { load: 3 }); K.dugout(-22.4, 14.2, -.55, 2.7, 5, { load: 1 }); K.dugout(-38.6, 13.6, -.55, 1.5, 4.6, { load: 2 }); T.cloth([-27.2, 5.6, 2.9], [-27.2, 11, 2.9], 4); K.rackOfFish(-37.6, 13.2, .9, E, 0.01); });
// ---- bronze works, boatyard, kiln
piece('foundry', 30, 4.2, 8, () => { K.shed(30, 4.6, 0, 0, 10, 6.4, 3.3, { rise: 2 }); at(30, 4.6, .08, 0, () => { K.furnace(0, .9, 0, 0); T.wood(-3.9, 2, 0, 0); T.basket(-3, 1.6, 0, 0, 1.3); T.basket(3.3, 2.1, 0, 0, 1.3); T.bench(3.2, -.4, 0, E); T.mould(3.1, -2.3, 0, 0); T.mould(-2.4, -2.2, 0, .3); T.rack(-4.4, -.4, 0, E, 'sword'); T.jar(4.3, 1.2, 0); folk(2.2, .9, 0, -E, 'smith', 'bellows'); folk(-1.1, -2.1, 0, E * .8, 'smith', 'hammer'); folk(3.9 - 1.4, -.4, 0, E, 'smith', 'grind'); }); });
piece('yard', 24, -8.2, 8, () => { K.newboat(24.4, -9.6, 0, .03); for (let i = 0; i < 4; i++) T.log(23.5, -5.2 + i * .38, i === 3 ? .3 : 0, .05, 5, .19); stop(21, -5.4, 26, -3.8, 0, .6); folk(22.4, -7.7, 0, 0, 'boatman', 'chop'); folk(25.8, -7.7, 0, .2, 'boatman', 'hammer'); torch(18.8, -1.4, 0); T.bench(26.4, -4.6, 0, 0); });
piece('kiln', 20.8, 16.4, 7, () => { K.kiln(20.8, 17.2, 0, 0, 7); T.wood(18.4, 14, 0, 0); T.wood(18.4, 14.8, 0, .1); for (let i = 0; i < 6; i++) T.jar(23.6 + (i % 2) * .7, 15 + (i >> 1) * .7, 0); folk(21.8, 12.8, 0, S * .9, 'potter', 'stir'); });
// ---- the edges of the canal, its two bridges, boats
piece('canal', 12, 0, 18, () => { for (const x of [7.6, 16.4]) { for (let i = 0; i < 40; i++) post(x, -13.6 + i * .75, -2.2, .12 + U(0, .2), .1); for (const z of [-.1, -.42, -.75, -1.1]) beam('timber', [x + (x < 12 ? -.09 : .09), -13.8, z], [x + (x < 12 ? -.09 : .09), 16, z], .07, .3, { tint: C.dark }); } for (let i = 0; i < 12; i++) post(7.8 + i * .75, 16, -2.2, .15 + U(0, .2), .1); for (const z of [-.1, -.42, -.75]) beam('timber', [7.6, 16.1, z], [16.4, 16.1, z], .07, .3, { tint: C.dark });
  for (const [y, w] of [[-4.2, 3], [2.6, 2.1]]) { const Z = t => .05 + 1.05 * sin(t * PI); for (let i = 0; i < 6; i++) { K.walkway([mix(6.4, 17.6, i / 6), y], [mix(6.4, 17.6, (i + 1) / 6), y], w, Z(i / 6), Z((i + 1) / 6), 2.6); for (const s of [-1, 1]) railing([mix(6.4, 17.6, i / 6), y + s * w * .47, Z(i / 6)], [mix(6.4, 17.6, (i + 1) / 6), y + s * w * .47, Z((i + 1) / 6)], { block: true, step: 2 }); } }
  K.dugout(9.2, 8.8, -.55, E, 6.4, { load: 1 }); K.dugout(13.3, 8, -.55, -E, 6, { load: 2 }); K.dugout(12, -9.6, -.55, E, 6.6, { who: 'boatman', load: 3 }); K.landing(15.2, 5.4, .05, 0, 4, 1.6); });
// ---- the river: the great ship, small boats, landings
piece('river', -20, -30, 14, () => { K.warship(-19.5, -30.6, -.95, .05); K.landing(-14, -23.9, .35, S, 3.9, 2.2, 3); });
piece('boats', 18, -34, 14, () => { K.dugout(19, -35.5, -.55, -.1, 7, { who: 'boatman', load: 1 }); K.dugout(6.8, -39.9, -.55, .1, 6, { load: 3 }); K.dugout(-12.6, -39.6, -.55, 3, 6.4, { who: 'fisher', load: 3 }); K.dugout(30, -29.8, -.55, 2.9, 6.5, { load: 2 }); K.landing(10, -43, .1, 0, 3.6, 1.6, 3); K.landing(-16, -43, .1, 0, 3.6, 1.6, 3); K.landing(26, -23.6, .1, S, 3.4, 1.8, 3); K.rackOfFish(14, -44.4, 0, .05); K.rackOfFish(-25, -44.6, 0, -.05); });
piece('market', 0, -21, 24, () => { K.stall(-13, -21.3, 0, S, 'fish'); K.stall(-19, -21.3, 0, S, 'pots', 'potter'); K.stall(29.4, -21.2, 0, S, 'cloth'); K.stall(22, -21.3, 0, S, 'greens'); folk(-13.6, -18.3 - .2, 0, 0, 'woman', 'stand'); T.basket(-9.8, -20.6, 0); T.basket(-9.9, -20, 0); });
// ---- the lady's court, yards, fields
piece('ladycourt', 27, 28, 11, () => { fence([16.6, 41.6, 0], [16.6, 32.4, 0], 1.7); fence([16.6, 21.6, 0], [24.6, 21.6, 0], 1.7); fence([29.6, 21.6, 0], [37.2, 21.6, 0], 1.7); fence([37.2, 32, 0], [37.2, 41.6, 0], 1.7); fence([37.2, 41.6, 0], [16.6, 41.6, 0], 1.7); for (const s of [-1, 1]) torch(27.1 + s * 2.9, 22.2, 0); K.walkway([27, 31.4], [27, 28.4], 1.3, .12, .12, 1.4); boards(25.6, 25.6, 28.4, 28.5, .12, {}); at(27, 27, .12, 0, () => { K.shed(0, 0, 0, 0, 2.8, 2.8, 2.2, { rise: 1.3, roof: 'hip', floor: false }); T.mat(0, .3, 0, 0, 1.6, .9); T.zither(0, .1, .02, 0); folk(0, .55, .02, 0, 'lady', 'zither'); }); beast(25, 31.8, 0, 1, 'crane', {}); for (let i = 0; i < 9; i++) P.lotus(24.8 + (i % 3) * 2.2 + U(-.5, .5), 24.6 + (i / 3 | 0) * .75 + (i > 5 ? 3.3 : 0), .8); });
piece('yards', -40, 32, 16, () => { K.pen(-50.6, 34.5, 0, 6, 6, 'pig', 5); K.pen(-50.8, 22, 0, 5, 5, 'pig', 3); T.cloth([-24.2, 32.9, 2.1], [-15.2, 33.0, 2.1], 7); for (const x of [-24.2, -15.2]) pole('log', [x, 32.95, 0], [x, 32.95, 2.15], .05); T.wood(-3.4, 33.4, 0, 0); T.jar(-13.4, 33.6, 0); T.mortar(-26, 33.4, 0, 0); folk(-26, 32.75, 0, S, 'woman', 'pound'); for (const s of [-1, 1]) torch(-41 + s * 4.6, 33.4, 0); });
piece('fields', 0, -60, 40, () => { for (const [x0, y0, x1, y1] of FIELDS) { const s = .52, late = rnd(); for (let x = x0 + .4; x < x1 - .3; x += s) for (let y = y0 + .4; y < y1 - .3; y += s) if (rnd() > .04) P.rice(x + U(-.08, .08), y + U(-.08, .08), -.56, .8 + late * .3); } });
// ---- green: trees, bamboo, reeds, lotus, grass
const TREES = [['camphor', [[-51, 8, 1.2], [-50, -6, 1], [19.8, 6.6, .95], [36.6, 14.4, .8], [35.2, -5, .8], [-24.5, 40.4, .9], [52.6, 24, 1], [-14, 1.8 + 24.6, 0], [11.9, 26.8, .9], [-36, -54, 1.1], [35, -52, 1.2], [13, -54.6, .9], [6.8, 41.6, .7], [52, 5.4, .9]]], ['willow', [[-6.6, -44.6, 1], [4.4, -43.7, .95], [20.4, -23.2, 1], [-29, -22.6, 1.1], [-17.6, -7.6 + 1, .8], [6.1, -.7, .7], [17.9, 11.6, .9], [33.4, -23.4, 1], [-47.6, 14.6, 1], [-16, 28.8, .9], [-41, -22.8, 1], [-15.4, 13.6, .7]]], ['mulberry', [[-35.4, 40.6, 1], [-33.4, 41.2, .9], [-26.4, 40.9, 1], [-46.6, 40.8, 1], [-14.2, 40.9, 1.1], [17.2, 35.5, .8], [37.2, 34.4, .8], [-25.6, -53, 1], [23.2, -53.2, 1]]], ['bamboo', [[-52, 0, 1], [-52.6, 3, .9], [-52, 14, 1.1], [-52.4, 28, 1], [-50, 40, 1], [52.8, 33.4, .9], [52.6, 14.8, .9], [37.6 - .9, 39.8, .6], [-38, -50, 1], [35.6, -48, 1], [12.8, -47.6, .5], [-4.8, 41.2, .8], [-52.4, -10, 1], [52.4, -4, .9], [6.6, 32.6 + 7.6, .5]]]];
// a tree beside a house is kept small enough that its crown does not grow into the roof
const REACH = { camphor: [3.2, 1], willow: [2.6, .4], mulberry: [1.1, .5], bamboo: [1.5, .4] };
const fits = (k, x, y, s) => { const [r, over] = REACH[k]; for (const h of HOUSES) s = min(s, (max(abs(x - h[0]) - h[2], abs(y - h[1]) - h[3]) + over) / r); return s; };
for (const [k, l] of TREES) for (const [i, [x, y, s]] of l.entries()) { const f = fits(k, x, y, s); if (f > .42) piece('tree', x, y, 3, () => P[k](x, y, max(-.1, high(x, y)), f)); }
for (let gx = -56; gx < 56; gx += 16) for (let gy = -78; gy < 48; gy += 16) piece('green', gx + 8, gy + 8, 11, () => { for (let i = 0; i < 230; i++) { const x = gx + U(0, 16), y = gy + U(0, 16), z = high(x, y); if (z < -.12 && z > -1.0) { if (z > -.95 && rnd() < (abs(y + 33) < 11 ? .5 : .16) && !(x > 7 && x < 17 && y > -20) && !(abs(x + 2) < 4 && abs(y + 33) < 13) && y > -53 && !near(x, y) && !PLACES.some(p => Math.hypot(p.at[0] - x, p.at[1] - y) < 5)) P.reeds(x, y, z, U(.7, 1.1)); } else if (z > -.12 && clear(x, y, .1) && !inTerrace(x, y) && cover(x, y)[0] > .4) P.tuft(x, y, z, U(.7, 1.5)); else if (z < -1.05 && rnd() < .05 && x > LAGOON[0] && x < LAGOON[2] && y > 11.8 && y < 29 && !near(x, y)) P.lotus(x, y, U(.8, 1.1)); } });
const inTerrace = (x, y) => x > -13.3 && x < 7.6 && y > 2 && y < 30.6, WALKS = [[-38, 1.4, -14, 4.6], [-27.2, 4, -24.8, 19], [-37.4, -5.4, -35, 23], [-38, 18.3, -14, 20.7], [-18, -28, -10, -23], [24.6, -28, 27.4, -23], [24, 25, 30, 32]], near = (x, y) => WALKS.some(([a, b, c, d]) => x > a - .4 && x < c + .4 && y > b - .4 && y < d + .4) || HOUSES.some(h => abs(x - h[0]) < h[2] + .3 && abs(y - h[1]) < h[3] + .3);
// ---- far away: a grey-green edge of woods on the hills
piece('land', 0, 0, 400, () => { land(-64, -80, 64, 52, .8); for (const [a, b, c, d] of [[-224, -80, -64, 52], [64, -80, 224, 52], [-224, 52, 224, 212], [-224, -240, 224, -80]]) land(a, b, c, d, 8); });
piece('woods', 0, 0, 400, () => { for (let i = 0; i < 1000; i++) { const a = U(0, 6.2832), r = U(74, 175), x = cos(a) * r, y = sin(a) * r * .95 + 0, z = high(x, y); if (z < .3 || (abs(x) < 64 && y > -80 && y < 52)) continue; P.farTree(x, y, z - .2, U(1.2, 2.1)); } });
// ---- people and animals on their ways; where they go is kept here, how they look is in folk.js
export const PATHS = [
  { who: 'porter', does: 'carry', way: [[-3.4, -60], [-3.2, -44], [-3.2, -23], [-2.6, -12], [-4.6, -5.8], [-13.6, -6], [-14.3, 2.6], [-26, 3.2], [-35, 3.2]] },
  { who: 'woman', does: 'carry', way: [[24, -45.4], [4, -45.4], [-1.2, -43], [-1.2, -23], [-10, -19.2], [-22, -19.4]] },
  { who: 'soldier', does: 'march', n: 4, way: [[-1, -13], [-1, -1], [5.6, -4.2], [18.6, -4.2], [20, -2.4], [38, -2], [40, 8], [40, 40]] },
  { who: 'farmer', does: 'carry', way: [[-30, -45.6], [-8, -45.6], [-2, -47], [-2, -61.5]] },
  { who: 'lord', does: 'walk', way: [[-2, -10], [-2, 1.6], [-2, 13.8], [-4.4, 13.95], [-5.2, 14.8], [-5.2, 16.6]] },
  { who: 'lady', does: 'walk', n: 2, way: [[27.2, 22.7], [22.6, 23.2], [22.6, 31.1], [31.3, 31.1], [31.3, 23.4]] },
  { who: 'elder', does: 'walk', way: [[-36.2, 21.8], [-36.2, 3], [-26, 3], [-26, 19.5], [-18, 19.5], [-14.4, 19.8]] },
  { who: 'child', does: 'run', n: 3, way: [[-14.4, 31.6], [-26, 31.4], [-38, 31.6], [-44, 32]] },
  { who: 'smith', does: 'carry', way: [[24, -1.6], [36, -2], [39, .8], [41.6, .8]] },
  { who: 'woman', does: 'walk', way: [[-14.4, 22], [-14.4, 31.6], [4, 31.8], [15, 31.8], [15, 21.12], [36.8, 21.12], [40, 21]] },
  { who: 'potter', does: 'carry', way: [[24.6, 13.8], [22.9, 11.2], [18.8, 9], [18.4, 2.6], [5.6, 2.6], [5.2, -6]] },
  { who: 'scribe', does: 'walk', way: [[40, 36], [40, 12], [40, -9]] },
  { who: 'fisher', does: 'carry', way: [[-16, -40], [-16, -45.4], [-28, -45.4]] },
  { who: 'child', does: 'run', n: 2, way: [[6, -45.2], [20, -45], [30, -44.8]] },
  { who: 'farmer', does: 'walk', with: 'buffalo', way: [[-2.8, -46.5], [-2.8, -61.8]] },
];
export const STAND = () => { for (const [x, y, a, who, does] of [[-5.6, -46, -.6, 'woman', 'talk'], [-6.6, -46.6, 2.2, 'elder', 'talk'], [15, -45.6, 1, 'fisher', 'mend'], [-24, -45.6, 0, 'woman', 'stir'], [39, 15, .3, 'soldier', 'talk'], [39.4, 14, 2.9, 'soldier', 'talk'], [41.2, 28.4, E, 'woman', 'talk'], [42.2, 28.3, W, 'elder', 'talk'], [-9, 32.6, 1, 'cook', 'talk'], [-8, 32.4, -1.4, 'porter', 'talk'], [-30.4, 32.3, 0, 'woman', 'plait'], [16.9, 5, E, 'porter', 'stand'], [-41, 32.8, S, 'elder', 'bow'], [12.6, -44.6, 0, 'fisher', 'stand'], [-26, 14, 0, 'child', 'stand'], [-26.4, 13, S, 'child', 'stand'], [-20, -61, 0, 'farmer', 'hoe'], [-9, -58, 1, 'farmer', 'hoe'], [6, -59, 2, 'woman', 'hoe'], [17, -60, .4, 'farmer', 'hoe']]) { const z = feet(x, y); folk(x, y, z === null ? (y < -53 ? -.56 : .92) : z, a, who, does); }
  for (const [k, x, y, n, r] of [['duck', 5, -41, 6, 2.5], ['duck', -24, 15.6, 5, 2], ['duck', 30, -39, 5, 3], ['duck', 27, 24.9, 3, 1.2], ['hen', -24, -46.8, 5, 1.6], ['hen', 24, -46.2, 4, 1.6], ['hen', -35, 32.8, 5, 1.6], ['hen', 43, -3.5, 3, 1], ['dog', -8, -45.4, 1, 1.5], ['dog', 38.6, 5, 1, 1.5], ['dog', -12, 32.4, 1, 1.5], ['dog', 14, -21, 1, 1.5], ['egret', -20, -58, 2, 4], ['egret', 8, -66, 2, 4], ['egret', -44, 26, 1, 1.5], ['egret', 33, -40.5, 1, 1.5], ['buffalo', -33, -59, 1, 1], ['buffalo', 31, -66, 1, 1], ['ox', 36.4, 11, 1, .3]]) for (let i = 0; i < n; i++) beast(x + U(-r, r) * .6, y + U(-r, r) * .6, k === 'duck' ? -.42 : feet(x, y) ?? -.56, U(0, 6.3), k, { roam: r }); };
piece('people', 0, 0, 400, () => STAND());
export const PIECES = pieces;
/** the places on the buttons: eye x, y, z, way it looks (0 north, to the right), up or down */
export const PLACES = [
  { name: 'Water and land gates', at: [10, -40.3, .1], yaw: -.34, pitch: .06, hint: 'The wall of beaten earth, the watch house over the land gate, and the water gate for the war boats' },
  { name: 'High terrace', at: [-2, -8.6, 0], yaw: 0, pitch: .13, hint: 'Three steps of beaten earth carry the hall. The great bronze cauldrons are new, so they shine like gold' },
  { name: 'Bronze bells', at: [-5.6, 13.9, 5.6], yaw: .95, pitch: -.02, hint: 'Sixteen bells on a rack. Each one gives two notes, struck in the middle or at the side' },
  { name: 'Village on piles', at: [-17.4, 3, .92], yaw: -1.5, pitch: 0, hint: 'Nine houses over the water. Every door opens when you walk up to it' },
  { name: 'Sword works', at: [24.4, -1.2, 0], yaw: .72, pitch: .04, hint: 'Copper and tin are melted in the tall furnace. The swords of Wu and Yue were famous in all the states' },
  { name: 'War chariot', at: [-12.4, -7, 0], yaw: .52, pitch: -.02, hint: 'A war chariot for three men: the driver, the archer, and the one with the halberd' },
  { name: 'The lady’s house', at: [31.2, 22.7, 0], yaw: -.42, pitch: .04, hint: 'People say that Xi Shi, the lady from Yue, played the zither in a house like this' },
  { name: 'Fishing village', at: [-2.6, -55.6, 0], yaw: .3, pitch: .02, hint: 'Rice stands in water behind the houses of the south bank' },
  { name: 'From above', at: [-46, -60, 31], yaw: .62, pitch: -.42, hint: 'The whole town. W, A, S, D to fly' },
];
/** what lies in the five chests */
export const CHESTS = {
  token: ['A bronze token of command', 'Two halves of cast bronze. Only when both halves meet may the guards lead out the army.'], jade: ['Rings of jade and a belt hook', 'Gifts for a prince: pale jade cut with sand and string, and a hook of gilded bronze.'], silk: ['Three rolls of silk', 'Red, blue and yellow, with small rhombs woven in.'], signs: ['Turtle shells with cracks', 'The diviner burns a small pit in the shell, and reads the crack that opens.'], sword: ['A sword of Yue', 'Dark rhombs run over the blade and the edge is still sharp. Such swords were wrapped and kept like jade.'],
};
