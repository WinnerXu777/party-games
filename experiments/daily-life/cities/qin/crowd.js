// The people of the Qin city, living. Stands before the city's own figures.js, which goes on drawing the animals. What the city's people did, and where, tells places.js what one can do in each room.
import * as THREE from 'three';
import { QIN } from 'qin.js';                                                         // the wardrobe, from experiments/people
import { NOTE } from './kit.js';
import { BEASTS } from './beasts.js';
import { company as herd } from './figures.js';
import { places } from './places.js';
import { FloorLight, painter } from './light.js';
import { lap, onward } from '../rounds.js';
import { open, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met };
const { cos, sin, hypot, atan2, PI } = Math; export let ready = false; const floor = new FloorLight([-60, -68, 60, 56]), turned = () => { const g = new THREE.Group(); g.rotation.x = PI / 2; g.updateMatrixWorld(); return g; };
/** the light on a floor of the city, before the page forgets it */
export const ground = (s, b) => floor.add(s, b);
/** the camera of the page as the crowd wants it, with y up */
export const eye = new THREE.PerspectiveCamera(); const back = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -PI / 2); let cam = null;
function look() { eye.position.set(cam.position.x, cam.position.z, -cam.position.y); eye.quaternion.multiplyQuaternions(back, cam.quaternion); eye.fov = cam.fov; eye.aspect = cam.aspect; eye.projectionMatrix.copy(cam.projectionMatrix); eye.projectionMatrixInverse.copy(cam.projectionMatrixInverse); eye.updateMatrixWorld(); }

const WOMAN = new Set(['woman', 'lady', 'old woman']), ARMY = new Set(['soldier', 'archer', 'officer']), HOURS = { court: [6.5, 12.5], work: [6, 18.5], music: [8.5, 17] }, KNEEL = ['sit_floor', []];
/** those who stay what the city made them: the army, the court in the morning, the prisoners, the boat crews. Gives back the rest */
function keep(list, room) {
  return list.filter(w => {
    const r = room(w), rank = ['governor', 'officer', 'clerk', 'lady'].includes(w.role), woman = WOMAN.has(w.role), at = o => (post({ x: w.x, y: w.y, z: w.z, turn: w.a || 0, woman, age: w.role === 'child' ? 9 : w.role.startsWith('old') ? 66 : 32, group: rank ? 'rank' : 'worker', ...o }), false);
    if (w.way) { if (!ARMY.has(w.role)) return false; const r = lap(w.way, w.v); r.go = r.l.at(-1) * ((w.n * .618) % 1); return at({ group: 'guard', act: 'patrol', load: 'spear', round: r }); }
    if (r === 'The great hall' || r === 'Archive of the hall') return at(w.act === 'guard' ? { group: 'guard', act: 'guard_stand' } : { hours: HOURS.court, ...(w.act === 'bow' ? { act: 'bow_deep' } : w.act === 'carry' ? { group: 'home', clip: ['carry_arms', ['dishes']], still: true } : w.act === 'weave' ? { clip: ['play_qin', []], low: true } : { clip: KNEEL, low: true }) });
    if (r === 'Music room') return at({ hours: HOURS.music, clip: ['play_qin', []], low: true });
    if (r === 'Jail' && (w.act === 'kneel' || w.act === 'lie')) return at({ group: 'convict', clip: KNEEL, low: true });
    if (ARMY.has(w.role) && w.act === 'drive') return at({ group: 'guard', act: 'stand', hours: HOURS.work });
    if (ARMY.has(w.role) && (!r || ['guard', 'watch'].includes(w.act) || /Watchtower|over the gate/.test(r)) && w.act !== 'craft') return at({ group: 'guard', act: 'guard_stand' });
    if (w.z < -.5) return at({ hours: HOURS.work, ...(w.act === 'row' ? { act: 'scull_boat' } : w.act === 'kneel' ? { clip: KNEEL, low: true } : { act: 'stand' }) });
    if (w.act === 'lead') return at({ act: 'stand', hours: HOURS.work });
    return true;
  });
}
/** the city's own company(), asked by the page: draws the animals the old way and the people the new way */
export async function company({ L, walk: way, W, small }, list, probes, under, roomAt) {
  const wild = list.map((w, i) => i).filter(i => BEASTS.includes(list[i].role)), beasts = herd(L, wild.map(i => list[i]), wild.map(i => probes?.[i]), under, roomAt), room = w => { const r = roomAt(w.x, w.y, w.z + .1); return r && !r.open ? r.name : ''; };
  cam = L.camera; look(); const scene = turned(), shade = turned(); L.scene.add(scene); L.shadeFolk.add(shade); L.folk = shade; const folk = keep(list.filter(w => !BEASTS.includes(w.role)), room);
  const spots = { ground: (x, y, z) => way.under(x, y, z + .1) ?? -9, free: (x, y, z) => !way.hit(x, y, z) };
  await open({ city: places(NOTE, W.rooms, folk), spots, era: 'qin', dynasty: 'qin', wardrobe: QIN, scene, plan: L.scene, camera: eye, people: small ? 200 : 440, seen: small ? 55 : 130, far: small ? [4, 14] : [9, 28], seatTop: .025, light: 'torch', paint: painter(L.U, floor.done()) });
  for (const m of meshes()) { const s = new THREE.Mesh(m.geometry, m.customDepthMaterial); m.customDepthMaterial.colorWrite = false; s.frustumCulled = false; shade.add(s); } ready = true;
  return { all: beasts.all, step(t, dt, me, from, here) { beasts.step(t, dt, me, from, here); live(dt > .5 ? .0001 : dt, me); } };
}
export function live(dt, me) {
  if (!ready) return; look(); const h = town.hour; for (const p of posts) { p.away = !!p.hours && (h < p.hours[0] || h >= p.hours[1]); if (p.round) onward(p, dt); }
  walk(dt, { x: me.x, y: me.y, z: me.z });
}
