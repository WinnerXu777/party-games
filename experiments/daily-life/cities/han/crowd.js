// The people of the Han city, living. The city's own page (page.js, changed a little by build.mjs) calls settle() when everything stands, and live() for every picture.
// The city keeps its animals and carts. Its people are not drawn; what they did, and where, tells places.js what one can do in each room.
import * as THREE from 'three';
import { HAN } from 'han.js';                                                         // the wardrobe, from experiments/people
import { NOTE } from './kit.js';
import { places } from './places.js';
import { FloorLight, painter } from './light.js';
import { open, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met };
export let ready = false; const floor = new FloorLight([-178, -154, 176, 124]), turned = () => { const g = new THREE.Group(); g.rotation.x = Math.PI / 2; g.updateMatrixWorld(); return g; };
/** the light on a floor of the city, before the page forgets it */
export const ground = (s, b) => floor.add(s, b);
/** the camera of the page as the crowd wants it, with y up */
export const eye = new THREE.PerspectiveCamera(); const back = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2); let cam = null;
function look() { eye.position.set(cam.position.x, cam.position.z, -cam.position.y); eye.quaternion.multiplyQuaternions(back, cam.quaternion); eye.fov = cam.fov; eye.aspect = cam.aspect; eye.projectionMatrix.copy(cam.projectionMatrix); eye.projectionMatrixInverse.copy(cam.projectionMatrixInverse); eye.updateMatrixWorld(); }

const inside = (r, p) => p[0] > r.x0 && p[0] < r.x1 && p[1] > r.y0 && p[1] < r.y1 && p[2] > r.z0 - .5 && p[2] < r.z1 - .3, by = (n, a, b) => [n.p[0] + a * Math.cos(n.a) - b * Math.sin(n.a), n.p[1] + a * Math.sin(n.a) + b * Math.cos(n.a), n.p[2]];
/** those who stay what the city made them: guards, the court by day, the music bureau, who leads the camels, who drives */
const HOURS = { court: [7, 12], music: [8.5, 16.5], work: [6, 18.5] };
function keep(notes, rooms, walkers) {
  const at = (n, o) => post({ x: n.p[0], y: n.p[1], z: n.p[2], turn: n.a, woman: !!n.who.woman, group: 'craft', ...o }), room = n => rooms.filter(r => inside(r, n.p)).map(r => r.name).join();
  for (const n of notes) { if (n.kind !== 'who') continue; const w = n.who, r = room(n); n.kept = true;
    if (w.hat === 'helmet') at(n, { group: 'guard', act: 'guard_stand' });
    else if (/Deyang/.test(r)) w.act === 'sit' ? at(n, { group: 'rank', clip: ['sit_floor', []], low: true, hours: HOURS.court }) : w.act === 'bow' ? at(n, { group: 'rank', act: 'bow_deep', hours: HOURS.court }) : at(n, { group: 'rank', woman: true, clip: ['carry_arms', ['dishes']], still: true, hours: HOURS.court });
    else if (/music bureau/.test(r)) at(n, { group: w.woman ? 'rank' : 'craft', hours: HOURS.music, ...(w.act === 'zither' ? { clip: ['play_qin', []], low: true } : w.act === 'drum' ? { clip: ['beat_drum', ['drumstick', 'drumstick_l'], null] } : { clip: ['play_bells', ['mallet', 'mallet_l']] }) });
    else if (w.act === 'punt') at(n, { group: 'worker', act: 'pole_boat', hours: HOURS.work }); else n.kept = false; }
  for (const [i, f] of walkers.entries()) for (const n of f.notes) { const w = n.who, o = { follow: f, off: n.p, x: 0, y: 0, z: 0 };
    if (w.act === 'sit') post({ ...o, group: 'worker', clip: ['sit_stool', []] }); else if (w.hat === 'helmet') post({ ...o, group: 'guard', act: 'patrol', load: 'spear' }); else if (walkers.some(q => q.lead === i)) post({ ...o, group: 'home', act: 'lead_animal' }); }
}
export async function settle({ L, walk: way, W, walkers, small }) {
  cam = L.camera; look(); const scene = turned(), shade = turned(); L.scene.add(scene); L.shade.add(shade); L.folk = shade; keep(NOTE.list, W.rooms, walkers);
  // nobody lives on the edge of the quay or of the landing, nor on the way of the carts at the gate
  const spots = { ground: (x, y, z) => way.under(x, y, z + .1) ?? -9, free: (x, y, z) => !way.hit(x, y, z) };
  await open({ city: places(NOTE.list, W.rooms), spots, era: 'han', dynasty: 'han', wardrobe: HAN, scene, plan: L.scene, camera: eye, people: small ? 260 : 860, seen: small ? 55 : 130, far: small ? [4, 14] : [9, 28], seatTop: .05, light: 'torch', paint: painter(L.U, floor.done()) });
  for (const m of meshes()) { const s = new THREE.Mesh(m.geometry, m.customDepthMaterial); m.customDepthMaterial.colorWrite = false; s.frustumCulled = false; shade.add(s); } ready = true;
}
/** is anybody near enough for the shadows to move? */
export const close = () => ready;
export function live(dt, me) {
  if (!ready) return; look(); const h = town.hour; for (const p of posts) { p.away = !!p.hours && (h < p.hours[0] || h >= p.hours[1]); const f = p.follow; if (!f) continue; const c = Math.cos(f.a || 0), s = Math.sin(f.a || 0), [a, b, z] = p.off; p.x = f.x + c * a - s * b; p.y = f.y + s * a + c * b; p.z = (f.z0 || 0) + z; p.turn = f.a || 0; p.pace = Math.max(0, ((f.gone || 0) - (p.was ?? f.gone ?? 0)) / (dt || 1)); p.was = f.gone || 0; p.go = p.pace > .05 ? 1 : 0; }
  walk(dt, { x: me.x, y: me.y, z: me.z });
}
