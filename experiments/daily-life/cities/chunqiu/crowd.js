// The people of the Chunqiu city, living. The city's own page (page.js, changed a little by build.mjs) calls settle() when everything stands, and live() for every picture. Animals come from traffic.js.
import * as THREE from 'three';
import { CHUNQIU } from 'chunqiu.js';                                                 // the wardrobe, from experiments/people
import { scene, camera, phone, notInMirror, WATER } from './look.js';
import { traffic, REAL } from './traffic.js';
import { FIELDS } from './plan.js';
import { places } from './places.js';
import { paint } from './light.js';
import { lap, onward } from '../rounds.js';
import { open, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met, REAL };
export let ready = false, herds = null; let ground = () => 0;
const { hypot, abs } = Math, MUSIC = [8.5, 16.5], WORK = [6, 18.5], ARMED = new Set(['guard', 'drum', 'stand']);
/** those who stay what the city made them: guards, the crew of the war ship, the players on the terrace, boatmen, the soldiers' round */
function keep(notes, PATHS) {
  for (const f of notes.folk) { const at = o => post({ x: f.x, y: f.y, z: f.z, turn: f.a, group: 'worker', ...o }), high = f.z > 5 && f.y < 18;
    if (f.does === 'guard' || f.who === 'soldier' && ARMED.has(f.does) && f.z < 4 && f.does !== 'drum') at({ group: 'guard', act: 'guard_stand' }); else if (f.does === 'drum') at({ group: high ? 'craft' : 'guard', clip: ['beat_drum', ['drumstick', 'drumstick_l'], null], hours: MUSIC });
    else if (high && f.does === 'bells') at({ group: 'craft', clip: ['play_bells', ['mallet', 'mallet_l'], null], hours: MUSIC }); else if (f.does === 'punt') at({ act: 'pole_boat', hours: WORK }); }
  for (const p of PATHS) if (p.does === 'march') for (let i = 0; i < p.n; i++) post({ x: p.way[0][0], y: p.way[0][1], z: 0, turn: 0, group: 'guard', act: 'patrol', load: 'spear', round: lap(p.way, 1.2, i * 1.5) });
}
/** places that nobody of the town can walk to; there should be none */
export let lost = [];
/** the net and the feet also know the rice fields, which stand under water */
export const spotsOf = (W, high) => ({ ground: (x, y, z) => W.under(x, y, z + .1) ?? (FIELDS.some(f => x > f[0] - .4 && x < f[2] + .4 && y > f[1] - .4 && y < f[3] + .4) ? high(x, y) : -9), free: (x, y, z) => W.free(x, y, z) });
export async function settle(notes, W, PATHS, high) {
  const spots = spotsOf(W, high), plan = new THREE.Group(); plan.rotation.x = -Math.PI / 2; plan.updateMatrixWorld(); scene.add(plan); ground = spots.ground; keep(notes, PATHS); herds = traffic({ plan, camera, paint, post, ...spots, high, notes, phone, water: WATER, wet: (x, y) => high(x, y) < WATER - .18 && !FIELDS.some(f => x > f[0] - .4 && x < f[2] + .4 && y > f[1] - .4 && y < f[3] + .4) && W.under(x, y, .2, 9, 99) === null });
  const C = places(notes), all = C.places.slice();
  // the rice of this city is ripe: the ninth month
  const crowd = await open({ lane: (x, y) => herds.lane(x, y), city: C, spots, era: 'chunqiu', day: 244, dynasty: 'chunqiu', wardrobe: CHUNQIU, scene, plan, camera, people: phone ? 260 : 860, seen: phone ? 55 : 150, far: phone ? [4, 14] : [9, 28], seatTop: 0.03, light: 'torch', paint });
  lost = all.filter(p => !town.places.some(q => q.name === p.name && q.x === p.x && q.y === p.y)).map(p => p.name);
  await herds.load(); notInMirror(crowd); notInMirror(plan); for (const m of meshes()) m.castShadow = m.receiveShadow = true; ready = true;
}
/** an ox, a pig or a cart stands where the visitor wants to go; away from it is always free */
export const beast = (to, at) => { const b = ready && herds.H.hit(...to); return !!b && Math.hypot(b.x - to[0], b.y - to[1]) < Math.hypot(b.x - at[0], b.y - at[1]); };
/** is somebody at this door? */
let steps = new Set(); const spot = (x, y, z) => Math.round(x / 1.5) + ',' + Math.round(y / 1.5) + ',' + Math.round(z / 2);
export const at = (x, y, z) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (steps.has(spot(x + i * 1.2, y + j * 1.2, z))) return true; return false; };
export function live(dt, eye) {
  if (!ready) return; const h = town.hour; for (const p of posts) { p.away = !!p.hours && (h < p.hours[0] || h >= p.hours[1]); if (p.round) onward(p, dt); if (p.round) { const z = ground(p.x, p.y, p.z + .3); if (z > -2) p.z = z; } }
  steps = new Set(); for (const p of everyone) if (p.way && !p.inside) steps.add(spot(p.x, p.y, p.z));
  const me = { x: eye[0], y: eye[1], z: eye[2] }; herds.step(Math.min(dt, 0.1), town, me); walk(Math.min(dt, 0.1), me); herds.draw();
}
