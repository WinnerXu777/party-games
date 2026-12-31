// Old Town Streets (100 x 82 m): what one can walk on. The houses are listed in landmarks.js, because "New street" rolls them again. The engine is ../town-1910/town.js.
import * as look from './look.js';
import { buildTownParts, oldTownGround } from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';

const stair = (x, y) => [x - 0.4, y + 0.4, x + 0.4, y + 3.3];
const town = run({
  look, title: 'Old Town Streets', audio: { toggle: toggleAudio, update: (x, y, z, mood, time) => updateAudio(x, y, mood, time) }, land: { inner: [-52, -35, 52, 53], seed: 8, canal: [-118, 27.4, 118, 34.6] }, hint: 'Every house is open. "New street" builds other houses.',
  parts: seed => buildTownParts(seed).map(({ name, box, seed, make, ...more }) => [name, box, seed, make, more]),
  ways: [[-48.6, -3.7, 48.6, 3.7], [-3.7, -31.2, 3.7, 27.6], [-1.4, 26.2, 1.4, 35.8], [24.3, 27.4, 25.7, 34.6], [-48.6, 24.7, 48.6, 27.6], [-48.6, 34.4, 48.6, 37.4], [-42.5, 12.2, -3.4, 15.8], [3.4, 12.4, 44, 15.6], [-26.2, -18, -23.8, 25], [23.8, -18, 26.2, 28], [-44, -17.7, 44, -12.8], [-48.6, -31.2, 48.6, -26], [-48.6, 45.6, 48.6, 49.6], [-48.6, -31.2, -44.4, 27.6], [44.4, -31.2, 48.6, 27.6], [-48.6, 34.4, -44.4, 49.6], [44.4, 34.4, 48.6, 49.6], [-17.85, 15.6, -16.2, 17.4], [-23.3, 16.95, -10.2, 19.6], [-34.75, 15.6, -33.1, 17.4], [-43.2, 16.95, -32.2, 19.6]],
  things: [[-3.9, 5.7, -3.3, 6.7], [-1.95, 5.7, -1.35, 6.7], [1.35, 5.7, 1.95, 6.7], [3.3, 5.7, 3.9, 6.7], [-3.9, -6.3, -2.5, -4.9], stair(23.96, 2.35), stair(23.96, 14.65), stair(-26.04, 2.35), [16.9, 12.56, 19.6, 13.36], [-21.6, 16.95, -20.2, 18.1], [-39.6, 16.95, -38.2, 18.1]],
  ground: oldTownGround, reach: 21,
  places: [['Crossroad & Archway', 0, -8.5, 0, 0.1], ['West High Street', -31.5, -0.6, 1.54, 0.05], ['North Canal Bridge', -12.6, 26.5, 1.34, 0.04], ['Gentry Courtyard Lane', -9.4, 13.8, -1.52, 0.06], ['Court behind the wall', -21.6, 18.9, 1.7, 0.02], ['Bridge-House Alley', 25.2, 0.6, 0, 0.1], ['Craftsman Row', -20, -15.2, 1.52, 0.04], ['East Canal Footbridge', 25, 25.8, -0.25, 0.02], ['From above']], over: { a: 0.42, r: 84, h: 0.62, at: [0, 8, 2] },
  lamps: [[0, 4.8, 3, 16, 1.35], [-3.6, 3.2, 2.7, 13, 0.9], [3.6, -3.2, 2.7, 13, 0.9], [-18, 2.6, 2.8, 15, 1.05], [-33, 0, 3, 15, 0.95], [18, 2.6, 2.8, 15, 1.05], [33, 0, 3, 15, 0.95], [0, 31, 3.4, 17, 1.25], [-17, 27, 2.8, 15, 1.05], [14, 34.8, 2.8, 15, 1.05], [25, 28.5, 2.8, 14, 0.95], [-16.8, 15.6, 3.1, 14, 1], [-33.5, 15.6, 3.1, 14, 0.95], [25, 7.6, 2.7, 13, 1.05], [23.5, 15.6, 2.2, 12, 0.95], [-15, -13, 2.8, 14, 0.95], [13, -13, 2.8, 14, 0.95]],
  cast: { crowd: 52, talks: 9, beasts: { dog: 4, cat: 5, hen: 12, cock: 2, sparrow: 21 }, water: [{ kind: 'duck', n: 8, box: [4, 29, 20, 33], z: -1.05 }, { kind: 'goose', n: 3, box: [-20, 29, -6, 33], z: -1.05 }] }
});
const again = document.getElementById('regen'); let n = 0; if (again) again.onclick = async () => { if (again.disabled || !window.trial?.ready) return; again.disabled = true; again.textContent = 'Building…'; await town.another(++n); again.disabled = false; again.textContent = `New street #${n + 1}`; };
