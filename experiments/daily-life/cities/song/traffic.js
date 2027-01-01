// What draws, carries and runs in the Song capital. After Meng Yuanlao’s memories of the city (Dongjing menghua lu, chapter 3 on carts and loads, chapter 2 on the pigs) and the scroll "Along the river at Qingming":
// the flat cart with one ox between the shafts and the yoke on its neck, led by a rope through the nose, which brings the wine shops their long barrels; the women's carriage, the same with a roof of palm fibre and curtains;
// the one-wheeled cart with a man before and a man behind and a donkey in front; pack donkeys; a few camels; pigs driven to the city in the evening. SOURCES.md says what was read where.
import * as THREE from 'three';
import { V, box, rod, move } from 'things.js';
import { all, ring, disc } from 'things_work.js';
import { VEHICLES, wheel, bow, plank, oxshafts, sack } from 'rides.js';
import { Herds, road, led, onCart } from '../../herds.js';
import { teams, man as men } from '../../teams.js';
const P = (m, ...g) => ({ m, g: all(...g) }), TAU = Math.PI * 2, tree = [-1, 1];

/** the flat cart: a low rail, and four rows of long wine barrels tied down */
const barrel = (x, y, z) => { const g = new THREE.CylinderGeometry(.155, .19, .72, 18, 1); g.rotateX(Math.PI / 2); return g.translate(x, y, z + .36); }, wineCart = () => {
  const L = 2.35, r = .72, B = []; for (const y of [-.78, -.36, .06, .48, .9]) for (const x of [-.36, .02, .40]) B.push([x - .02, y]);
  return { r, gauge: 1.56, half: .95, wheel: wheel(r, 16, { rim: .055, deep: .08, hub: .11, tyre: 'dark' }), body: [plank(1.2, -1.14, 1.2, .865, 8), oxshafts(L, .80), P('dark', [-1.08, -.3, .5, 1.12].map(y => box(1.24, .07, .06, 0, y, .825)), tree.flatMap(s => [rod(V(s * .59, -1.05, 1.16), V(s * .59, 1.16, 1.16), .02, .02, 8), ...[-1.05, -.5, .05, .6, 1.16].map(y => rod(V(s * .59, y, .86), V(s * .59, y, 1.17), .017, .015, 8))])), P('wood', rod(V(-.95, 0, r), V(.95, 0, r), .048, .048, 14)), P('barrel', B.map(([x, y]) => barrel(x, y, .885))), P('bamboo', B.flatMap(([x, y]) => [.14, .56].map(h => ring(.183 - h * .045, .009, 'z', x, y, .885 + h)))), P('dark', B.map(([x, y]) => disc(.13, .02, 'z', x, y, 1.61, 16)), B.map(([x, y]) => disc(.035, .05, 'z', x + .05, y, 1.635, 10))), P('rope', [-.57, .27, .69].map(y => bow([[-.6, y, 1.15], [-.5, y, 1.5], [-.3, y, 1.625], [.3, y, 1.625], [.5, y, 1.5], [.6, y, 1.15]], .011, .011, 18, 5)))] };
};
/** the women's carriage: like the flat cart, with a roof of palm fibre, a railing and curtains before and behind */
const ladies = () => { const K = VEHICLES.oxcarriage(); return { ...K, half: .95, long: [-.9, 0, .95], body: [...K.body, P('palm', Array.from({ length: 34 }, (_, i) => { const y = -1.36 + i * .0837; return tree.map(s => rod(V(s * (.70 + .03 * Math.sin(i * 2.7)), y, 1.75), V(s * .73, y + .02 * Math.sin(i * 5.1), 1.60 + .02 * Math.sin(i * 3.3)), .012, .004, 4)); }), [-1.4, 1.44].flatMap(y => Array.from({ length: 16 }, (_, i) => { const u = i / 7.5 - 1, z = 1.71 + .30 * Math.cos(u * 1.45); return rod(V(u * .72, y, z), V(u * .73, y * 1.012, z - .15), .012, .004, 4); })))] }; };
/** the one-wheeled cart: the wheel stands up through the middle, the load lies on both sides of it; shafts for a man before and a man behind */
const oneWheel = () => { const r = .50, f = i => Math.sin(i * 12.9) * .5; return { r, hubs: [[0, 0]], half: .62, long: [-1.2, 0, 1.2], wheel: wheel(r, 14, { rim: .05, deep: .075, hub: .085, long: .34, tyre: 'dark' }),
  body: [P('wood', tree.flatMap(s => bow([[s * .27, 2.05, .86], [s * .24, 1.3, .74], [s * .20, .7, .60], [s * .20, -.7, .60], [s * .24, -1.3, .74], [s * .27, -2.05, .86]], .032, .032, 26)), [-.7, .7].map(y => rod(V(-.52, y, .57), V(.52, y, .57), .028, .028, 8)), rod(V(-.24, 0, r), V(.24, 0, r), .03, .03, 10)), P('dark', tree.flatMap(s => [[-.72, .12], [.72, .12]].map(([y]) => rod(V(s * .10, y, .60), V(s * .10, y * .72, 1.24), .02, .02, 8))), tree.map(s => rod(V(s * .10, -.52, 1.24), V(s * .10, .52, 1.24), .02, .02, 8)), tree.flatMap(s => [-.45, -.15, .15, .45].map(y => rod(V(s * .10, y * 1.3, .62), V(s * .10, y, 1.23), .011, .011, 6))), tree.map(s => rod(V(s * .29, 1.02, .66), V(s * .33, 1.08, .06), .022, .026, 8))),
    P('bamboo', tree.flatMap(s => Array.from({ length: 13 }, (_, i) => { const row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : 3, k = [i, i - 5, i - 9, 0][row]; return rod(V(s * (.165 + k * .085 + row * .042), -1.12 - .09 * f(i), .64 + row * .075), V(s * (.165 + k * .085 + row * .042), 1.0 + .16 * f(i + 7), .64 + row * .075), .040, .034, 8); }))), P('rope', tree.flatMap(s => [-.55, .55].map(y => ring(.21, .011, 'y', s * .31, y, .73))))] }; };
const COLOUR = { wood: '#7a6047', dark: '#4a3828', barrel: '#8a6a48', palm: '#4c3522', hoodcloth: '#503a26', curtain: '#4f6a63', lacquer: '#5a2a1c', gauze: '#20211d', rope: '#9a865c', bamboo: '#a8954f', sackcloth: '#a3906b' };

/** the roads. In the town carts keep to the left: up the avenue on the west side, round the square before Fan Lou, down on the east side */
const N = -1.3, S = 1.7, LOOP = [[N, 88, 4], [-5.4, 94, 3.5], [-3.4, 99.4, 4], [3.6, 99.4, 4], [5.6, 94, 3.5], [S, 88, 4]];
export function traffic({ plan, camera, paint, cast, post, free, ground, phone, parked }) {
  const H = new Herds({ plan, camera, paint, cast, post, free, ground, near: phone ? 20 : 45, seen: phone ? 110 : 230 }), way = (pts, z) => road(pts, ground, z);
  // past the wine house by the low bridge in the west; on the south bank the field road and the bend of the boat builders
  const WEST = [[-153, -22.7], [-141, -22.5, 5], [-134.6, -18.2, 4], [-121, -18.2, 5], [-116, -17.6, 5]], FIELDS = [[-152, -75.8], [-137, -74.5, 8], [-125, -67.5, 8], [-113, -62.4, 8], [-101, -62, 8], [-90, -56.5, 8], [-78, -51, 8], [-66, -49.4, 6]], BEND = [[66, -49.6, 6], [80, -51, 8], [94, -53.6, 8], [108, -58.4, 8], [122, -61.4, 8], [136, -61.6, 8], [151, -59.3]];
  const main = way([...WEST, [N, -16.7, 5], ...LOOP, [S, 20, 6], [1.3, 12, 6], [1.3, -16.7, 5], [153, -18]]), bridge = way([...FIELDS, [-1.2, -49.2, 4], [-1.2, -14, 6], ...LOOP, [S, 20, 6], [1.3, 12, 6], [1.2, -14, 6], [1.2, -49.2, 4], ...BEND]), river = way([...WEST, [153, -18.4]]), lake = way([[-76, 87.5], [-77.6, 74, 5], [-77.2, 60, 5], [-77.8, 47]]);
  const OX = ['yellow', 'red', 'brown', 'yellow', 'black'], day = [4.8, 19.6];
  const oxen = (from, name, make, coat, o = {}) => H.team(main, { from, hours: day, wide: 1.9, cart: { name, make, paint: COLOUR }, animals: [{ kind: 'ox', ahead: 2.35, coat, wear: ['halter', 'yoke'] }], folk: [men({ ahead: 2.35 + 1.0, out: .80 })], tied: [led()], ...o });
  oxen(230, 'wine cart', wineCart, OX[0], { stops: [[main.long * .62, 14]] }); oxen(70, 'oxcart', () => ({ ...VEHICLES.oxcart(), half: .95 }), OX[1]); oxen(372, 'wine cart', wineCart, OX[2]); oxen(455, 'oxcart', () => ({ ...VEHICLES.oxcart(), half: .95 }), OX[4]);
  oxen(172, 'carriage', ladies, 'black', { folk: [men({ ahead: 3.55, out: .80 }), { woman: true, group: 'worker', ahead: -.4, out: 1.35, walks: ['walk_f', []], stands: ['stand', []], age: 24 }] });
  // a donkey pulls, one man holds the shafts before, one behind
  const single = (w, from) => H.team(w, { from, hours: day, wide: 1.3, cart: { name: 'one wheel', make: oneWheel, paint: COLOUR }, animals: [{ kind: 'donkey', ahead: 3.9, coat: from % 2 ? 'grey' : 'brown', wear: ['halter', 'pad'], cloth: '#6a5a44', trim: '#6a5a44' }], folk: [{ act: 'push_cart', ahead: -2.45, out: 0, walks: ['push_cart', []], stands: ['stand', []] }, { act: 'pull', ahead: 1.72, out: 0, walks: ['pull_rickshaw', []], stands: ['stand', []] }],
    tied: [1, -1].map(m => T => { const a = T.animals[0], K = a.K; return { points: [onCart(T, m * .27, -2.05, .86), K.point(a, 'Spine', [.27 * m, .30, .80]), K.point(a, 'Spine2', [.25 * m, -.28, .74]), K.point(a, 'Spine2', [0, -.50, .72])], sag: .02, r: .010 }; }) });
  single(main, 291); single(bridge, 120);
  // pack donkeys: charcoal in baskets, grain in cloth sacks; a boy leads, a man walks behind with a switch
  const T = teams(H, { hours: day, colour: COLOUR, phone }), coal = { wear: ['halter', 'pad', 'baskets'], cloth: '#211e1c' };
  T.pack(bridge, 262, 4, { ...coal, coat: ['grey', 'dark', 'brown'] }); T.pack(bridge, 30, 4, { coat: ['brown', 'grey'] }); T.pack(main, 128, 3, { coat: ['dark', 'grey', 'brown'] }); T.pack(bridge, 430, 3, { ...coal, coat: ['grey', 'brown'] });
  // a scholar on a donkey, a servant before
  T.ride(bridge, 205, [{ coat: 'dark', cloth: '#5c6b52', trim: '#8a7a58', who: { age: 44 } }], { beast: 'donkey', lead: { age: 17 }, hours: [7, 19], wide: 1.1 });
  T.ride(lake, 14, [{ coat: 'grey', cloth: '#8a5a4a', trim: '#8a7a58', who: { age: 30 } }], { beast: 'donkey', lead: { age: 20 }, hours: [7, 19], wide: 1.1 }); oxen(560, 'oxcart', () => ({ ...VEHICLES.oxcart(), half: .95 }), OX[3]); T.pack(bridge, 540, 3, { coat: ['dark', 'brown', 'grey'] }); single(bridge, 611);
  // three camels, as in the scroll: a rare sight, one train around noon
  T.pack(main, 20, 3, { beast: 'camel', wear: ['halter', 'pad', 'pack'], coat: ['sand', 'dark', 'pale'], cloth: null, first: men(), last: null, hours: [9, 14] });
  // pigs on the way to the gate for the butchers, from late afternoon on
  if (!phone) T.drove(river, 96, 'pig', 22, { coat: ['black', 'black', 'black', 'black', 'black', 'pied'], hours: [15.2, 20] });
  // the oxen at the parked carts
  for (const [i, [x, y, t]] of parked.entries()) T.parked(x, y, t, i % 2 ? 'oxcart' : ['wine cart', wineCart], OX[i % 5]);
  // dogs in the lanes, hens before the thatched houses and in the southern lanes, two goats by the river
  T.dogs([[-28, 34.6, 9, 'yellow'], [46, 34.8, 8, 'black'], [-9, -9, 5, 'pied'], [-49, 114.8, 7, 'yellow'], [-12, -53, 6, 'black'], [-96, 26.6, 5, 'yellow'], [-136, 27, 5, 'pied'], [112, 23.6, 8, 'black'], [122, 70, 7, 'yellow'], [-106, -65.6, 6, 'yellow'], [-88, -58.8, 5, 'black'], [112, -59.6, 7, 'pied'], [-100, -12.6, 4, 'yellow']]);
  T.hens([[-24, -57, 6], [38, -56.5, 5], [-46, 34.5, 4], [30, 35.6, 4], [-45, 115, 4], [-83, -58.6, 6], [-104, -66.4, 7], [-134, -79, 5], [84, 25.6, 4], [-146, 26.6, 5]]);
  for (const [x, y] of [[-39, -65], [-36, -64.6], [18, -65.2], [-95, -74], [-92, -73], [-124, -84], [-146, 60], [-145, 64]]) H.wander('goat', x, y, 3.5, { coat: x < 0 ? 'white' : 'black', lie: true });
  // the donkeys for hire opposite the temple of the pagoda
  for (const [i, [x, y]] of [[31.4, 89], [34, 91.4], [37, 89], [42, 91.8], [45.2, 89.4], [58.8, 90.2]].entries()) H.wander('donkey', x, y, 0.8, { coat: ['grey', 'brown', 'dark'][i % 3] });
  return H;
}
