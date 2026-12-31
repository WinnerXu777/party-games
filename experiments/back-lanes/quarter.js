// Back Lanes (56 x 48 m): the poor quarter. The list of what stands where. The engine is ../town-1910/town.js.
import * as look from './look.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { ring, lanes } from '../town-1910/rows.js';

const RING = [-28.6, -26, 28.6, 26], C = { color: 0xff983e };
run({
  look, title: 'Back Lanes', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-32.6, -30, 32.6, 30], seed: 6 }, hint: 'Every family here lives in one or two rooms, and all their doors are open.',
  parts: () => [
    ['groundWell', [-26, -24, 26, 24], 801, L.lanesGroundAndWell], ['innerCore', [-14, -14, 10, 12], 802, L.innerCoreHouses], ['outerRing', [-23, -22, 18, 21], 803, L.outerRingHouses],
    ...ring('town', RING, 80, { mix: 'poor', bays: [2, 3], deep: 6 })
  ],
  ways: [[-3.8, -3.9, 3.5, 5.4], [-8.3, -15.8, -6.8, -2], [-8.3, -3.9, 3.5, -2], [-1.9, -15.8, 0.9, -3.2], [-15.6, -15.8, 15.6, -14], [-15.6, 3.4, 15.6, 5.4], [-15.6, 11.8, 15.6, 13.8], [-15.6, -15.8, -13.8, 13.8], [7.4, -15.8, 9.4, 13.8], [3.1, -1.45, 4.1, -0.62], [3.8, -2.2, 7, 2.2], [6.8, 0.62, 7.8, 1.48], ...lanes(RING, 3.6), [-10.8, -23, -6.8, -15], [7.2, -23, 9.2, -15], [15.2, -22, 25, 19.5], [-25, -22, -21.6, 20], [-21, 12.4, -15, 14]],
  things: [[-0.7, -0.6, 0.9, 1], [-2.3, -0.9, -0.5, 0.2], [3.9, 0.55, 5.9, 2.25], [6, -2.25, 7.1, -1.25], [5.35, -0.75, 6.35, 0.05], [3.9, -2.35, 5.05, -1.45], [-16.2, 11.6, -14.2, 13.6], [14.2, -15.2, 16.2, -13.2]],
  ground: (x, y) => (x > 3.6 && x < 7.2 && Math.abs(y) < 2.4 ? 0.06 : 0),
  places: [['Well Square (#55)', -2.4, -2.8, 0.62, 0.02], ['Crooked Lane (#52)', -7.55, -13.2, 0, 0.03], ['Poor Room Inside (#54)', 6.65, 1.78, -2.52, -0.14], ['South Alley', -0.5, -13.8, 0, 0.04], ['East Loop Lane', 8.4, -9.8, 0, 0.03], ['Outer street', -20, 24, 1.5, 0.05], ['From above']], over: { a: 0.44, r: 52, h: 0.66 },
  lamps: [[-5.4, -3.1, 2.25, 13, 1.45, { color: 0xff8e2c }], [6, -0.2, 1.05, 8, 1.05, { color: 0xff9436, always: true }], [6.05, -1.78, 0.35, 5, 0.55, { color: 0xff5212, always: true }], [-3.2, -2.1, 2.65, 12.5, 1.05, C], [2.8, 2.6, 2.65, 12.5, 1, C], [-5.2, 5.4, 2.4, 11.5, 0.9, C], [11.4, -1.6, 2.35, 11.5, 0.9, C]],
  cast: { crowd: 24, talks: 5, who: { woman: 7, granny: 5, boy: 6, porter: 5, lady: 0, clerk: 1 }, beasts: { dog: 3, cat: 5, hen: 12, cock: 2, sparrow: 14 } }
});
