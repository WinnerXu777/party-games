// The way to the Midnight Manor: the lane of the rich, the bridge over the moat, the gate, the courts behind it. The engine is ../town-1910/town.js.
import * as look from './look.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { row } from '../town-1910/rows.js';

const R = { mix: 'rich', bays: [2, 4] }, C = { color: 0xff8c2e }, D = { color: 0xff8a2c }, inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
// the crooked bridge over the pond: from, to
const POND = [[-18.4, 14, -18.4, 17.9], [-18.4, 17.8, -21.2, 19.6], [-21.2, 19.6, -21.2, 22.7]], onPond = (x, y) => y > 14 && POND.some(([a, b, c, d]) => { const l = Math.hypot(c - a, d - b), t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / l / l)); return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)) < 0.45; });
const WAYS = [[16.6, -3.3, 38.2, 3.3], [16.6, -25.6, 20.2, 25.6], [9, -1.4, 18.2, 1.4], [-4.8, -11.6, 10.2, 11.6], [-11.8, -1.95, -4.4, 1.95], [-4.6, -2.6, -4, 2.6], [-23.9, -11.3, -11, 11.2], [-19.4, 10.8, -17.4, 14.3], [-25.4, -8.95, -23.4, -7.65], [-29.0, -10.9, -25.1, 7.2], [-28.3, -25.4, -25.1, -7], [-45.5, -11, -25.1, -7.1], [-45.5, 5.2, -25.1, 7.2], [-45.5, -25.4, -38.1, 27.4], [-45.5, 15.5, -32.6, 27.4], [-38.2, 5.2, -35.6, 27.4]];
const THINGS = [[-4.6, -4.3, -3, -2.8], [-4.6, 2.8, -3, 4.3], [-4.2, -6.2, -3.4, -5.5], [-4.2, 5.5, -3.4, 6.2], [-8.5, -2.2, -7.9, 0.05], [-6.8, -2.05, -5.9, -1.05], [-16, -3.7, -14.8, 3.7], [4.7, -10.1, 6.1, -8.7], [4.7, 8.7, 6.1, 10.1], [-21.8, -7, -20.6, -5.8], [-28.3, -4.3, -26.2, 2.3], [-29.6, 5.6, -27.9, 6.8], [-29.6, -10.4, -28.4, -9.2], [-39.1, -9.1, -37.9, -7.9], [-39.6, 4.9, -38.4, 6.1], [17, -9.1, 18.2, -7.9], [17, 8.6, 18.2, 9.8], [21.2, 2.7, 21.8, 3.3], [30.2, -3.3, 30.8, -2.7], ...[0, 1, 2, 3, 4, 5].map(i => [-24.6 + 1.2 + i * 2.8 - 0.2, -9.8, -24.6 + 1.2 + i * 2.8 + 0.2, -9.4])];
run({
  look, title: 'Midnight Manor', mood: 'night', audio: { toggle: toggleAudio, update: (x, y, z, mood, time) => updateAudio(x, y, mood, time) }, land: { inner: [-47, -30, 49, 30], seed: 11, canal: [10.6, -118, 16.6, 118] }, hint: 'Behind the spirit screen a small gate leads to the stage, the hall of the ancestors and the star tower.',
  parts: () => [
    ['gatehouse', [-12, -8, -4, 8], 101, L.grandManorGatehouse], ['courtyard', [-26, -13, -10, 25], 201, L.innerEntryCourtyard], ['forecourt', [-8, -22, 38, 22], 301, L.forecourtAndApproach], ['skyline', [-46, -24, -22, 26], 401, L.innerManorSkyline], ['perimeter', [-46, -28, 14, 30], 501, L.perimeterClosure],
    ...row('laneN', 'south', 3.7, 20.8, 38.4, 81, R), ...row('laneS', 'north', -3.7, 20.8, 38.4, 82, R), ...row('laneE', 'west', 38.6, -3.9, 3.9, 83, { ...R, bays: [2, 3] }), ...row('bankN', 'west', 20.8, 14, 27, 84, R), ...row('bankS', 'west', 20.8, -27, -14, 85, R)
  ],
  ways: WAYS, free: (x, y) => onPond(x, y) || (WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y)) && Math.hypot(x + 31.5, y - 11.2) > 3.95), ground: (x, y) => (onPond(x, y) && y > 14.25 ? -0.34 : L.manorGround(x, y)), reach: 24,
  places: [['Manor Gate (宅門)', 5.6, 0, -1.57, 0.09], ['Guest Book (名冊)', -5.45, -1.52, -1.56, -0.46], ['Approach Bridge', 23, -0.35, -1.56, 0.07], ['Spirit Screen Courtyard', -11.4, 2.3, -2.02, 0.06], ['Moon Gate & Pond', -18.4, 7.6, -0.14, 0.06], ['Opera Stage (戲樓)', -25.4, -5.6, -1.12, 0.12], ['Hall of the Ancestors (宗祠)', -29.4, -16.5, -1.57, 0.02, 0.31], ['Star Tower (觀星樓)', -31.6, 12.0, 3.7, 0, 8.86], ['From above']], over: { a: 0.92, r: 66, h: 0.62, at: [-8, 0, 2] },
  lamps: [[-3.1, -5.85, 3.1, 16, 1.35, C], [-3.1, 5.85, 3.1, 16, 1.35, C], [-6.2, -1.4, 3.3, 15, 0.92, C], [-6.2, 1.4, 3.3, 15, 0.92, C], [-5.95, -1.25, 2.25, 4.5, 0.05, { color: 0xffa644, always: true }], [-9.6, 0, 3.2, 14, 1.15, D], [-14.4, -3.9, 1.8, 12, 0.95, D], [-14.4, 3.9, 1.8, 12, 0.95, D], [-18.5, -10.3, 2.5, 13, 0.95, C], [-11, -10.3, 2.5, 13, 0.85, C], [-18.4, 12.6, 2.4, 14, 0.95, D], [-31.6, 13.3, 11.4, 20, 1.25, D], [21.5, 2.4, 2.7, 13, 0.85, C], [30.5, -2.4, 2.7, 13, 0.8, C], [-30.6, -4.4, 4.2, 14, 1.1, C], [-30.6, 2.4, 4.2, 14, 1.1, C], [-28, -16.5, 3.2, 12, 0.8, C]],
  cast: { crowd: 9, talks: 2, who: { clerk: 4, keeper: 5, lady: 5, porter: 2, boy: 1 }, beasts: { dog: 0, cat: 3, hen: 0, cock: 0, sparrow: 7 } }
});
