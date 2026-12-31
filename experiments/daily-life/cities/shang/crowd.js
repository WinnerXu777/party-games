// The people of the Shang city, living. The city's own page (page.js, changed a little by build.mjs) calls settle() when everything stands, and live() for every picture. Animals and dogs stay the city's.
import * as THREE from 'three';
import { SHANG } from 'shang.js';                                                     // the wardrobe, from experiments/people
import { scene, plan, camera, phone, noShade, ghosts } from './look.js';
import { places } from './places.js';
import { paint } from './light.js';
import { open, inShape, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met };
export let ready = false;
/** who pushes a boat along; g: the boat */
export const boatman = (g, x, z) => post({ on: g, off: [x, 0, z], group: 'worker', act: 'pole_boat', x: 0, y: 0, z: 0, turn: 0 });
const { abs } = Math, HOURS = { court: [7, 12], hall: [7, 14], ride: [6, 18.5] };
/** those who stay what the city made them: guards, the nobles in the court, the king and his guests, the two in the chariot */
function keep(list) {
  for (const n of list) { if (n.kind !== 'who' || !n.kept) continue; const [x, y, z] = n.p, at = o => post({ x, y, z, turn: n.a, group: n.rank ? 'rank' : 'craft', ...o });
    if (n.pose === 'guard') at({ group: 'guard', act: 'guard_stand' }); else if (y < 20) at({ clip: x < 2.65 ? ['drive_chariot', ['reins']] : ['stand', []], hours: HOURS.ride });
    else if (y > 90) n.pose === 'kneel' ? at({ y: abs(x) < 1 ? y - .45 : y, clip: ['sit_floor', []], low: true, hours: HOURS.hall }) : at({ group: 'craft', clip: ['beat_drum', ['drumstick', 'drumstick_l'], null], hours: HOURS.hall });
    else if (n.pose === 'bow') at({ act: 'bow_deep', hours: HOURS.court }); else if (n.pose === 'carry') at({ clip: ['hold_offering_vessel', ['ding']], hours: HOURS.court }); else if (n.pose === 'work') at({ group: 'craft', clip: x < -21 ? ['beat_drum', ['drumstick', 'drumstick_l'], null] : ['strike_gong', ['gongstick'], null], hours: HOURS.court }); else at({ act: 'stand', hours: HOURS.court }); }
}
export async function settle(notes, { ground, free }) {
  keep(notes.town);
  const crowd = await open({ city: places(notes.town), spots: { ground, free }, era: 'shang', dynasty: 'shang', wardrobe: SHANG, scene, plan, camera, people: phone ? 200 : 460, seen: phone ? 55 : 130, far: phone ? [4, 14] : [9, 28], seatTop: 0.03, light: 'torch', paint });
  for (const m of meshes()) { m.castShadow = m.receiveShadow = true; if (noShade) { const g = new THREE.Mesh(m.geometry, inShape(m.customDepthMaterial)); g.frustumCulled = false; ghosts.add(g); } } noShade.push(crowd); ready = true;
}
export function live(dt, eye, foot) {
  if (!ready) return; const h = town.hour; for (const p of posts) { p.away = !!p.hours && (h < p.hours[0] || h >= p.hours[1]); const g = p.on; if (!g) continue; const r = g.rotation.z, c = Math.cos(r), s = Math.sin(r), [a, b, z] = p.off; p.x = g.position.x + c * a - s * b; p.y = g.position.y + s * a + c * b; p.z = g.position.z + z; p.turn = r + Math.PI / 2; }
  walk(Math.min(dt, 0.1), { x: eye[0], y: eye[1], z: foot });
}
