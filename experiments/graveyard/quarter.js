// Graveyard outside the East Gate: the list of what stands where. The engine is ../town-1910/town.js.
import * as look from './look.js';
import { bambooClump } from '../temple-quarter/temple-kit.js';
import { within } from '../canal-street/kit.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { row } from '../town-1910/rows.js';

const P = { mix: 'poor', bays: [2, 3] }, H = { mix: 'homes', bays: [2, 3] }, pine = (x, y, high, leanAngle, leanDist, seed, ribbons = false) => () => L.bentPine(x, y, { high, leanAngle, leanDist, seed, ribbons });
const WAYS = [[-15.2, -16.4, 15.2, 16.8], [-25.8, -26.6, 14, -17.4], [-1.55, -17.8, 1.55, -16.2], [-1.65, 16.5, 1.75, 20.8], [-32.2, -21.75, -25, -18.25], [-38.1, -39.6, -34.75, 13.6], [-38.1, -39.6, -31.9, -14.7], [-38.1, 4.1, -31.9, 13.6]];
const THINGS = [[-2.45, -17.7, -1.45, -16.3], [1.45, -17.7, 2.45, -16.3], [-1.35, -1.7, 1.35, 1.2], [5.6, 8.2, 12.2, 14.4], [-7.5, 1.5, -6.1, 2.9], [5.9, -3.3, 7.3, -1.9], [-30.15, -20.1, -29.35, -18], [-31.3, -22, -30.3, -21.5], [-15.2, -23.2, -13.8, -21.8], [10.8, -24.2, 12.2, -22.8], [-34.6, 4.9, -34, 5.5]];
const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
run({
  look, title: 'Graveyard', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-63, -71, 71, 85], seed: 9, hills: 1.1 }, hint: 'The road to the west leads through the East Gate and up to the wall.',
  parts: () => [
    ['terrain', [-24, -26, 24, 24], 301, L.hillsideTerrain], ['path', [-16, -24, 16, 20], 302, L.ringFlagstonePath], ['gateway', [-4, -19, 4, -15], 303, L.stoneGateway], ['sweptGrave', [-3, -4, 3, 2], 304, L.sweptNamelessGrave], ['richTomb', [4, 6, 14, 16], 305, L.richHorseshoeTomb], ['keeperHut', [-14, 6, -4, 15], 306, L.keeperHut], ['brokenWall', [-17, -18, 17, 18], 307, L.brokenPerimeterWall], ['mounds', [-16, -16, 16, 22], 308, L.graveyardMoundsField],
    ['pineW', [-11, -3, -2, 7], 311, pine(-6.8, 2.2, 8.8, -0.45, 2.8, 41, true)], ['pineE', [2, -7, 11, 2], 312, pine(6.6, -2.6, 8.2, 2.55, 2.4, 59, true)],
    ...[[-14.5, 22, 8.5, -0.3, 1.8, 71], [-5.8, 25.5, 9.2, 0.4, 1.6, 72], [6.5, 24.8, 8.8, 2.6, 1.9, 73], [16.8, 21.5, 8.2, 2.9, 2, 74], [21.5, 11, 8.6, 2.8, 2, 81], [22.5, -2.5, 9, 2.4, 2.2, 82], [20.5, -14.5, 8, 2.2, 1.8, 83], [-14.5, -22.5, 7.8, 0.6, 1.7, 84], [11.5, -23.5, 8.2, 2.1, 1.9, 85]].map(p => [`pine${p[5]}`, [p[0] - 4, p[1] - 4, p[0] + 4, p[1] + 4], 320 + p[5], pine(...p)]),
    ...[[-17.5, 16.5, 11], [17.5, 15, 12], [18.2, 4.5, 13], [18.5, -7.5, 14]].map(([x, y, s]) => [`bamboo${s}`, [x - 2, y - 2, x + 2, y + 2], 330 + s, () => within([x, y, L.hillZ(x, y) - 0.08], {}, () => bambooClump(5.4, s))]),
    ['eastWall', [-32, -136, -25, 96], 401, L.eastWall], ['eastTower', [-33, -28, -24, -12], 402, L.eastTower], ['eastStair', [-36, -15, -30, 6], 403, L.eastStair], ['eastWalk', [-32, -46, -25, 20], 404, L.eastWalk], ['eastPaving', [-39, -41, -25, 15], 405, L.eastPaving],
    ...row('road', 'north', -27, -22, 14, 91, P), ...row('lane', 'east', -38.5, -40, 14, 92, H), ...row('laneN', 'south', 14, -38.5, -31.6, 93, H), ...row('laneS', 'north', -40, -38.5, -31.6, 94, H)
  ],
  ways: WAYS, free: (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y)) && !L.MOUND_LIST.some(([a, b]) => (x - a) ** 2 + (y - b) ** 2 < 0.72), ground: L.hillZ, reach: 24,
  places: [['Gateway & Path', -0.6, -21.4, 0.03, 0.06], ['Swept Grave', -2.1, -5.8, 0.36, -0.04], ['Rich Tomb', 5.2, 4.6, 0.48, 0.05], ["Keeper's Hut", -7.2, 5.2, -0.4, 0.02], ['Inside the Hut', -9.3, 9.3, 0.9, -0.12, 2], ['Bent Pines', -2.4, -10.2, -0.26, 0.06], ['East Gate', -15.5, -20.6, -1.5, 0.12], ['On the Wall', -28.2, -9.6, 2.5, -0.06, 7], ['North Gap', 0.2, 18.2, Math.PI, -0.06], ['From above']], over: { a: 0.42, r: 62, h: 0.6, at: [-8, -4, 2] },
  lamps: [[0, -2.24, L.hillZ(0, -1.2) + 0.62, 14, 1.45, { color: 0xff9234, always: true }], [-2.17, -17.58, L.hillZ(0, -17) + 2.66, 9.5, 0.65, { color: 0xd8e2ee }], [2.17, -17.58, L.hillZ(0, -17) + 2.66, 9.5, 0.65, { color: 0xd8e2ee }], [-2.1, -13.4, L.hillZ(-2.1, -13.4) + 0.25, 5.5, 0.45, { color: 0xff5a1c }], [-28.4, -20, 3.85, 14, 1.2, { color: 0xff9438 }], [-25.4, -20, 10, 15, 1.1, { color: 0xff9d44 }], [-31.6, -20, 10, 15, 1.1, { color: 0xff9d44 }], [-34.8, 5.2, 2.6, 11, 0.8, { color: 0xff9840 }]],
  cast: { crowd: 12, talks: 1, who: { elder: 6, granny: 5, porter: 4, lady: 0, boy: 2 }, beasts: { dog: 1, cat: 1, hen: 6, cock: 1, sparrow: 14 } }
});
