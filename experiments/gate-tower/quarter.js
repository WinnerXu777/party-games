// City Gate and Gate Tower: the list of what stands where. One can go through the gate, up the stair to the wall, along the wall and up into the tower. The engine is ../town-1910/town.js.
import * as look from './look.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { row } from '../town-1910/rows.js';

const O = { mix: 'market', bays: [2, 4] }, H = { mix: 'homes', bays: [2, 4] }, P = { mix: 'poor', bays: [2, 3] }, C = { color: 0xff9840 }, T = { color: 0xff9d44 };
run({
  look, title: 'City Gate', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-54, -46, 54, 42], seed: 7, canal: [-118, 7.6, 118, 22.4] }, hint: 'The stair left of the gate leads up to the wall and the tower.',
  parts: () => [
    ['cityWall', [-78, -4, 78, 4], 401, L.cityWallAndArch], ['gateTower', [-8, -4, 8, 4], 402, L.gateTowerBuilding], ['rampartStair', [-26, -7, -5, -2], 403, L.rampartStair], ['rampartProps', [-44, -3, 44, 3], 413, L.rampartProps], ['innerPlaza', [-26, -40, 26, -2], 404, L.innerGatePlazaAndHouses], ['outerMoat', [-32, 3, 32, 44], 405, L.outerMoatBridgeAndBank],
    ...row('west', 'east', -12.5, -35.8, -15.4, 71, O), ...row('east', 'west', 12.5, -35.8, -15.4, 72, O), ...row('cornerW', 'north', -10.7, -21.2, -12.6, 73, { ...O, deep: 4.5 }), ...row('cornerE', 'north', -10.7, 12.6, 21.2, 74, { ...O, deep: 4.5 }), ...row('wallW', 'north', -10.7, -44.6, -21.4, 75, H), ...row('wallE', 'north', -10.7, 21.4, 44.6, 76, H),
    ...row('backW', 'south', -36, -44.6, -21, 77, H), ...row('backE', 'south', -36, 21, 44.6, 78, H), ...row('south', 'north', -40.3, -49, 49, 79, O), ...row('endW', 'east', -49, -40, -3.6, 80, H), ...row('endE', 'west', 49, -40, -3.6, 81, H), ...row('roadW', 'south', 29, -31, -3.4, 82, P), ...row('roadE', 'south', 29, 3.4, 31, 83, P)
  ],
  ways: [[-12.1, -40, 12.1, -3.2], [-48.6, -10.3, -5.4, -6.35], [-48.6, -10.3, -24.7, -3.4], [5, -10.3, 48.6, -3.4], [-48.6, -40, 48.6, -36.3], [-48.6, -40, -45, -3.4], [45, -40, 48.6, -3.4], [-1.75, -3.6, 1.75, 7.6], [-11.5, 3.3, 11.5, 7.4], [-2, 6.2, 2, 24], [-33, 22.8, 33, 28.7], [-2.6, 22.8, 2.6, 40]],
  things: [[6.9, -7.2, 14.3, -2.8], [-10.2, -13.9, -8.2, -11.3], [8.4, -15.2, 12, -11.6], [-2, -1.65, 0.1, -0.85], [1.5, -2.7, 2, -1.7], ...[-5.6, 5.6].flatMap(x => [-9.5, -18.5].map(y => [x - 0.35, y - 0.35, x + 0.35, y + 0.35])), ...[-6.8, 6.8].flatMap(x => [-10.5, -22.5].map(y => [x - 0.25, y - 0.25, x + 0.25, y + 0.25])), [-25.5, -6.6, -24.9, -6], [-3.65, 24.15, -3.15, 24.65], [3.1, 24.1, 3.7, 25.3], ...[[-9.2, 23.4], [10.4, 23.6], [22.5, 23.8], [-24, 23.5]].map(([x, y]) => [x - 0.6, y - 0.6, x + 0.6, y + 0.6])],
  ground: (x, y) => (Math.abs(x) < 2.4 && y > 6.3 && y < 23.7 ? L.moatBridgeAt(y) : 0), reach: 24,
  places: [['Inner Gate Plaza', -3.2, -20.5, 0.14, 0.16], ['Moat Bridge', 6.4, 24.4, Math.PI + 0.28, 0.14], ['Gate Arch & Doors', 0.4, -7.8, -0.04, 0.08], ['Rampart & Tower', -12.8, -0.4, 1.48, 0.06, 7], ['Hall of the Watch', 3.6, -0.8, -1.45, 0.02, 7.37], ['Drum & Bell', 0.2, -0.9, -1.2, 0, 10.85], ['Guardhouse', 2.8, -14.2, 0.62, 0.08], ['Rampart Stairs', -27.6, -7.4, 1.42, 0.14], ['From above']], over: { a: 0.48, r: 74, h: 0.62, at: [0, -6, 2] },
  lamps: [[0, 0.1, 3.85, 14, 1.35, { color: 0xff9438, always: true }], [-10.4, 1.45, 8.25, 16, 1.45, { color: 0xff6e24 }], [10.4, 1.45, 8.25, 16, 1.45, { color: 0xff6e24 }], [0, -3.1, 10, 15, 1.25, T], [0, 3.1, 10, 15, 1.25, T], [0, -2.5, 12.6, 14, 1.05, T], [9, -7.6, 2.55, 12, 1.05, C], [-6.4, -10.5, 2.6, 11, 0.85, C], [6.4, -22.5, 2.6, 11, 0.85, C], [-6.4, -22.5, 2.6, 11, 0.85, C], [0, 24, 2.6, 13, 0.95, C], [-24, -6.8, 2.6, 11, 0.8, C]],
  cast: { crowd: 40, talks: 6, who: { porter: 9, keeper: 3 }, beasts: { dog: 3, cat: 2, hen: 6, cock: 1, sparrow: 14 }, water: [{ kind: 'duck', n: 6, box: [6, 10, 34, 20], z: -1.05 }] }
});
