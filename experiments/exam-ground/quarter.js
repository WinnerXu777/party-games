// Exam Ground (58 x 48 m), empty since the examinations ended in 1905: the list of what stands where. The engine is ../town-1910/town.js.
import * as look from './look.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { ring, lanes } from '../town-1910/rows.js';

const RING = [-32.6, -36, 32.6, 30.2], C = { color: 0xff9a42 };
run({
  look, title: 'Exam Ground', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-37, -40, 37, 34.2], seed: 5 }, hint: 'The stairs of the lookout tower go up to both galleries.',
  parts: () => [
    ['groundWalls', [-30, -28, 30, 26], 501, L.examGroundAndWalls], ['dragonGate', [-7, -26, 7, -20], 502, L.dragonGate], ['mingyuanTower', [-4, -5, 4, 2], 503, L.mingyuanTower], ['cellsSW', [-22, -19, -4, -4], 504, () => L.examCellQuadrant(-1, 0, 5)], ['cellsSE', [4, -19, 22, -4], 505, () => L.examCellQuadrant(1, 0, 5)], ['cellsNW', [-22, 2, -4, 12], 506, () => L.examCellQuadrant(-1, 5, 8)], ['cellsNE', [4, 2, 22, 12], 507, () => L.examCellQuadrant(1, 5, 8)], ['laneLamps', [-5, -18, 5, 14], 508, L.examLaneLamps], ['clerksHall', [-21, 14, 21, 25], 509, L.clerksHallAndStore],
    ...ring('town', RING, 50, { mix: 'market', bays: [2, 4] })
  ],
  ways: [...lanes(RING, 4.8), [-32, -35.5, 32, -26], [-1.65, -26.4, 1.65, -21], [-3.85, -22.2, 3.85, 18.4], [-26, 12.4, 26, 18.4], [-26, 12, -21.2, 23], [21.2, 12, 26, 23], [-1.1, 17.6, 1.1, 19.2], [-5.2, 18.5, 5.2, 23.2], [-22.5, -21.5, 22.5, -18.8], [-26.4, -21.5, -21.4, 14], [21.4, -21.5, 26.4, 14], [-22.5, -4.4, 22.5, 2.8], ...L.ROW_YS.map(y => [-21.8, y - 1.5, 21.8, y - 0.18])],
  things: [[-2.55, -4.05, -1.1, -2.6], [1.1, -4.05, 2.55, -2.6], [-2.55, -0.4, -1.1, 1.05], [1.1, -0.4, 2.55, 1.05], [-5, -25.6, -1.85, -21.4], [1.85, -25.6, 5, -21.4], [-2.75, 20.1, 1.95, 21.5], [1.85, 20, 2.85, 21], [-5.1, 22.9, 5.1, 23.8], [-12.2, 14.8, -8.8, 18.2], [8.8, 14.8, 12.2, 18.2]],
  ground: (x, y) => (y > 17.5 && Math.abs(x) < 6 && y < 24.5 ? 0.24 : 0),
  places: [['Central Lane', -1.4, -18.8, 0.08, 0.14], ['Exam Passage (#37)', -4.5, -13.12, -Math.PI / 2, -0.02], ['Lit Exam Cell', -8.8, -13.38, -0.42, -0.14], ['Mingyuan Tower', -3.3, -10.8, 0.3, 0.24], ['Top of the tower', -0.3, -2.0, 1.75, -0.1, 6.21], ["Clerks' Hall", 0, 12.2, 0, 0.08], ['Paper Store Inside', -2.55, 19.55, 0.86, -0.04], ['Dragon Gate', 0, -29.2, 0, 0.09], ['From above']], over: { a: 0.44, r: 58, h: 0.68 },
  lamps: [[-9.2, -11.74, 1.04, 10.5, 1.45, { color: 0xff9234, always: true }], [12.16, 3.76, 1.04, 7.5, 0.9, { color: 0xff9234, always: true }], [0, -1.5, 2.95, 13.5, 1.15, C], [0, -3.5, 5.55, 14, 1.1, C], [2.35, 20.5, 1.02, 7.5, 0.95, { color: 0xff5c18, always: true }], [0, -23.5, 3.3, 12, 1, C], [-3.7, -17, 2.75, 11.5, 0.9, C], [3.7, -8, 2.75, 11.5, 0.9, C], [0, 17, 2.75, 12.5, 1.05, C]],
  cast: { crowd: 22, talks: 4, who: { clerk: 9, elder: 5, porter: 4, lady: 1, granny: 1 }, beasts: { dog: 1, cat: 2, hen: 0, cock: 0, sparrow: 21 } }
});
