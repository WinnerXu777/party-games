// County Courthouse and Jail (74 x 48 m) with the lanes round it: the list of what stands where. The engine is ../town-1910/town.js.
import * as look from './look.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { ring, lanes } from '../town-1910/rows.js';

const RING = [-42.6, -44.2, 42.6, 29.8], C = { color: 0xff9a40 };
run({
  look, title: 'County Courthouse', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-47, -48.5, 47, 34], seed: 4 }, hint: 'Through the gate to the court; the jail is on the left, the six offices are on the right.',
  parts: () => [
    ['groundWalls', [-38, -34, 38, 25], 601, L.compoundGroundAndWalls], ['courthouseGate', [-10, -28, 10, -17], 602, L.courthouseGate], ['grandCourtroom', [-14, 1, 14, 23], 603, L.grandCourtroom], ['clerksOffices', [16, -15, 28, 10], 604, L.clerksOffices], ['walledJail', [-37, -16, -16, 10], 605, L.walledJailAndCells],
    ...ring('town', RING, 60, { mix: 'homes', bays: [2, 4] })
  ],
  ways: [[-15, -31, 15, -24.5], ...lanes(RING, 5), [-42, -43.7, 42, -33.2], [-36, -34, -6.8, -24], [6.8, -34, 36, -24], [-1.4, -25, 1.4, -18], [-16.4, -18.2, 18.2, 11.4], [-16.4, 11, -9, 23], [9, 11, 26, 23], [-7.5, 11, 7.5, 21], [-18, -6.6, -16, -4.4], [-26.5, -14.4, -17.4, 8.4], [-27.6, -7.2, -26, -5.6], [-28.45, -7.5, -27.05, 5], [-30, 3.2, -28, 4.4]],
  things: [[-6.9, -27, -4.3, -24.6], [-6.4, -24.6, -1.5, -18.4], [1.5, -24.6, 6.4, -18.4], [-13.5, 1.8, -10.1, 5.2], [10.1, 1.8, 13.5, 5.2], [-2.1, 16.5, 2.1, 20.6], [-6.2, 15, -3.2, 17.5], [3.2, 15, 6.2, 17.5]],
  ground: (x, y) => (Math.abs(x) < 8.4 && y > 10.6 && y < 22 ? 0.36 : Math.abs(x) < 1.8 && y > -18 && y <= 10.6 ? 0.09 : x > 17.5 && x < 25 && y > -13.5 && y < 8.5 ? 0.2 : x < -26.5 && x > -31 && y > -8 && y < 5.4 ? 0.04 : 0),
  places: [['Forecourt & Hall', -1.6, -12.8, 0.09, 0.08], ['Courthouse Gate (#42)', -2.2, -30.2, -0.06, 0.08], ['Courtroom Inside (#43)', 0, 11.4, 0, 0.03], ['Jail Corridor (#44)', -27.72, -5.6, 0, -0.05], ['Open Jail Cell (#45)', -27.45, 2.15, -0.34, -0.14], ['Jail Yard', -18.6, -5.5, -Math.PI / 2, 0.04], ['Six Offices', 16.4, -7, 1.0, 0.03], ['Street behind the wall', -30, -38, 1.3, 0.05], ['From above']], over: { a: 0.42, r: 70, h: 0.66 },
  lamps: [[0, -24.5, 3.4, 14, 1.15, C], [-5.4, -25.4, 2.3, 10, 0.9, C], [-3.8, -13, 2.75, 13, 0.95, C], [3.8, -4, 2.75, 13, 0.95, C], [-3.8, 5, 2.75, 13, 0.95, C], [-24.8, -6.4, 2.75, 12, 0.9, C], [17.6, -9.7, 2.5, 9, 0.8, C], [17.6, -2.5, 2.5, 9, 0.8, C], [17.6, 4.7, 2.5, 9, 0.8, C], [0, 11, 4, 12, 0.9, C]],
  cast: { crowd: 28, talks: 5, who: { clerk: 8, porter: 6, boy: 1, lady: 1 }, beasts: { dog: 1, cat: 1, hen: 0, cock: 0, sparrow: 14 } }
});
