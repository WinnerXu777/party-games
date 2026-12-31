// Market Square and Tea House (56 x 39 m): the list of what stands where. The engine is ../town-1910/town.js, the houses are ../town-1910/house.js.
import * as look from './look.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { row, ring, lanes } from '../town-1910/rows.js';

const RING = [-34, -30.5, 34, 28.5];
run({
  look, title: 'Market Square', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-38, -34.5, 38, 32.5], seed: 3 }, hint: 'Look through the stalls, step into the tea house, climb its stair.',
  parts: () => [
    ['ground', [-28, -22, 28, 22], 301, L.squareGroundAndGates], ['stalls', [-22, -13, 14, 8], 302, L.stallsAndStage], ['teaHouse', [-9, 9, 9, 21], 303, L.grandTeaHouse],
    ...row('east', 'west', 17.6, -13.2, 14.4, 3, { deep: 8, bays: [3, 3] }), ...row('westN', 'east', -21.3, 3.6, 17.2, 4, { deep: 6.6, bays: [2, 3] }), ...row('westS', 'east', -21.3, -16.8, -4.2, 5, { deep: 6.6, bays: [2, 3] }), ...ring('town', RING, 30, { mix: 'market', bays: [2, 4] })
  ],
  ways: [[-20.9, -17.8, 17.2, 10.6], [-2.4, -28, 2.4, -17], [-20.9, 10, -6.7, 21.4], [6.7, 10, 17.2, 21.4], [-20.9, 19.9, 17.2, 26], ...lanes(RING, 6.5), [-33, 17.6, 17, 27]],
  things: [[-1.4, -2.6, 1.4, 0.2], [-12.7, -12.3, -4.1, -10.7], [-12.7, -9.3, -4.1, -7.7], [4.1, -12.3, 12.7, -10.7], [4.1, -9.3, 12.7, -7.7], [-12.7, 2, -4.1, 3.6], [-12.7, 5, -4.1, 6.6], [4.1, 2, 12.7, 3.6], [4.1, 5, 12.7, 6.6], [1.4, -5.2, 3.8, -4], [-16.4, 8.3, -14.6, 10.1]],
  places: [['Market Square', -1.6, -14.1, 0.09, 0.07], ['Three Coins Stall (#27)', 5.65, -10.1, -0.14, -0.34], ['Tea House Inside (#30)', -1.8, 12.6, 0.46, -0.02], ['Butcher & Masks (#28)', -4.2, -10, -0.95, -0.06], ['Puppet Stage', -12.6, -5.8, -0.92, 0.08], ['Tea House Front (#29)', 0, 4.2, 0, 0.12], ['Shops on the east side', 13.6, -3, 1.3, 0.05], ['From above']], over: { a: 0.44, r: 58, h: 0.62, at: [0, -1, 2] },
  lamps: [[4.8, -9.8, 1.85, 8.5, 0.85], [0, 9.2, 5.2, 15, 1.1], [-17.4, -1.5, 3, 12, 1], [-3, -14.2, 2.75, 12.5, 0.95], [3, -14.2, 2.75, 12.5, 0.95], [-3, 8.8, 2.75, 12.5, 0.95], [3, 8.8, 2.75, 12.5, 0.95], [-14, -1.5, 2.75, 12], [14, -1.5, 2.75, 12]],
  cast: { crowd: 46, talks: 9, beasts: { dog: 3, cat: 2, hen: 6, cock: 1, sparrow: 21, duck: 0 } }
});
