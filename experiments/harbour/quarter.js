// Harbour Basin (58 x 49 m): the list of what stands where. The engine is ../town-1910/town.js.
import * as look from './look.js';
import * as L from './landmarks.js';
import { DECK_Z } from './harbour-kit.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { row } from '../town-1910/rows.js';

const C = { color: 0xff9840 }, up = v => Math.min(1, Math.max(0, v)) * -DECK_Z + DECK_Z, O = { mix: 'market', bays: [2, 4] };
run({
  look, title: 'Harbour Basin', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-35, -34.5, 35, 53], seed: 7 }, hint: 'Walk down the planks onto the boats: the families live in the cabins.',
  parts: () => [
    ['basinQuays', [-30, -28, 30, 28], 701, L.harbourBasinAndQuays], ['fleetEast', [1, -18, 14, 5], 702, () => L.mooredFleetPart([0, 1, 2, 3])], ['fleetWest', [-14, -18, 2, 17], 703, () => L.mooredFleetPart([4, 5, 6, 7])], ['gangplanks', [-15, -20, 15, 8], 704, L.gangplanksAndMoorings], ['grainWarehouse', [15, -11, 26, 11], 705, L.grainWarehouse], ['westShedsProps', [-26, -24, -13, 18], 706, L.westShedsAndQuayProps],
    ...row('northW', 'south', 28, -30, -6.4, 71, O), ...row('northE', 'south', 28, 6.4, 30, 72, O), ...row('south', 'north', -28, -30, 30, 73, O), ...row('west', 'east', -30, -27, 27, 74, O), ...row('east', 'west', 30, -27, 27, 75, O)
  ],
  ways: [[14, -27.6, 29.6, 27.6], [-29.6, -27.6, -14, 27.6], [-26, -27.6, 26, -19], [-26, 19, -5, 27.6], [5, 19, 26, 27.6], [-6.2, 19.8, 6.2, 23.4], [12.2, 1, 14.4, 1.8], [12.2, -6.6, 14.4, -5.8], [8.4, 1.2, 10.4, 2], [8.4, -6.2, 10.4, -5.4], [4.4, 1.4, 6.4, 2.2], [4.4, -6, 6.4, -5.2], [-14.4, 4.8, -11.8, 5.6], [-9.8, 5, -7.8, 5.8], [9.1, -19.4, 9.9, -17.4], [-3.6, -19.4, -2.8, -17.2]],
  things: [[16.5, -9.2, 17.2, -5.7], [16.5, -2.7, 17.2, 2.7], [16.5, 5.7, 17.2, 9.2], [24.4, -9.2, 25.2, -0.7], [24.4, 0.7, 25.2, 9.2], [16.5, -9.3, 25.2, -8.7], [16.5, 8.7, 25.2, 9.3], [17.2, 5.7, 19.4, 8.8], [17.2, -8.8, 19.7, -5.7], [17.2, -2.2, 19.7, 2.2], [22.1, -8.8, 24.5, -2.9], [22.1, -2.9, 24.5, -0.7], [22.1, 0.7, 24.5, 8.8], [-16.9, 0.5, -14.1, 2.7], [-17.9, -8.2, -15.9, -4]],
  ground: (x, y) => (Math.abs(x) < 6 && y > 19.6 && y < 23.6 ? L.northBridgeAt(x) : x > 16.8 && x < 24.8 && Math.abs(y) < 9 ? 0.18 : x > 12.5 && x < 14.1 && Math.abs(y) < 18.5 ? up((x - 12.5) / 1.6) : x < -12 && x > -14.1 && Math.abs(y) < 18.5 ? up((-12 - x) / 2.1) : y < -17.6 && y > -19.1 && Math.abs(x) < 13 ? up((-17.6 - y) / 1.5) : Math.abs(x) < 13.8 && Math.abs(y) < 18.8 ? DECK_Z : 0),
  places: [['Harbour Quay', 15.3, -14.8, -0.44, 0.04], ['Boat Deck (#47)', 11.2, 2.85, -1.06, -0.1], ['Grain Warehouse (#49)', 20.6, -7.2, 0.06, 0.04], ['Harbour Crane (#50)', -15, -5.8, -0.1, 0.08], ['Cargo Boat Close', 14.5, -5.5, -1.12, -0.06], ['Inside a boat', 11.4, -4.0, 0.1, -0.12, DECK_Z], ['North Stone Bridge', 0, 21.6, Math.PI, -0.08], ['From above']], over: { a: 0.48, r: 60, h: 0.64 },
  lamps: [[11.4, -0.1, DECK_Z + 1.35, 13, 1.25, C], [3.4, -0.3, DECK_Z + 1.35, 13, 1.25, C], [-10.8, 3.4, DECK_Z + 1.35, 13, 1.15, C], [14, -9.8, 2.75, 14, 1.1, C], [14, 9.8, 2.75, 14, 1.1, C], [-14, -5.8, 2.75, 14, 1.1, C], [-14, 7.6, 2.75, 14, 1.1, C], [-5, 19.5, 2.75, 14, 1.05, C], [5, 19.5, 2.75, 14, 1.05, C], [16.3, -4.2, 3.1, 11, 0.9, C], [16.3, 4.2, 3.1, 11, 0.9, C]],
  cast: { crowd: 34, talks: 5, who: { porter: 12, keeper: 4, boy: 3, lady: 1 }, beasts: { dog: 2, cat: 3, hen: 0, cock: 0, sparrow: 7 }, water: [{ kind: 'duck', n: 6, box: [-7, 7, 4, 17], z: -1.2 }, { kind: 'goose', n: 3, box: [-12, 8, -8, 17], z: -1.2 }] }
});
