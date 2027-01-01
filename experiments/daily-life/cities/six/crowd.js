// The people of Jiankang, living. The city's own page (page.js, changed a little by build.mjs) calls settle() when everything stands, and live() for every picture.
// The city keeps its deer and its gilt statues; the other animals come from traffic.js. Its people are not drawn; what they did, and where, tells places.js what one can do in each room.
import * as THREE from 'three';
import { SIX } from 'six.js';                                                         // the wardrobe, from experiments/people
import { NOTE } from './kit.js';
import { places } from './places.js';
import { USE, OPEN } from './street.js';
import { land, RIVER } from './ground.js';
import { stay } from './posts.js';
import { traffic } from './traffic.js'; import { twin } from '../../herds.js';
import { FloorLight, painter } from './light.js';
import { lap, onward } from '../rounds.js';
import { shadows, plain, only } from '../fewer.js';
import { open, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met };
export let ready = false, herds = null, lost = []; const floor = new FloorLight([-122, -116, 122, 124]), turned = () => { const g = new THREE.Group(); g.rotation.x = Math.PI / 2; g.updateMatrixWorld(); return g; };
/** the light on a floor of the city, before the page forgets it */
export const ground = (s, b) => floor.add(s, b);
/** the camera of the page as the crowd wants it, with y up */
export const eye = new THREE.PerspectiveCamera(); const back = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2); let cam = null;
function look() { eye.position.set(cam.position.x, cam.position.z, -cam.position.y); eye.quaternion.multiplyQuaternions(back, cam.quaternion); eye.fov = cam.fov; eye.aspect = cam.aspect; eye.projectionMatrix.copy(cam.projectionMatrix); eye.projectionMatrixInverse.copy(cam.projectionMatrixInverse); eye.updateMatrixWorld(); }

const HOURS = { work: [6, 18.5], talk: [9.5, 18], hall: [6, 14] }, KNEEL = ['sit_floor', []], WOMAN = new Set(['woman', 'lady', 'maid']), inside = (r, w) => w.x > r.x0 && w.x < r.x1 && w.y > r.y0 && w.y < r.y1 && w.up > r.z0 - .5 && w.up < r.z1 - .3;
/** those who stay what the city made them: the watch, the boat crews, the party of the great family, the pullers on the high looms. The others live freely */
export function keep(folk, WALKS, rooms, put = post) {
  for (const w of folk) { if (w.beast || w.still) continue; const r = rooms.find(q => inside(q, w))?.name || '', at = o => put({ x: w.x, y: w.y, z: w.up, turn: w.a || 0, woman: WOMAN.has(w.who), group: 'worker', ...o });
    if (w.who === 'soldier') { if (/^kneel/.test(w.act)) { if (/Vermilion|tower/.test(r)) at({ group: 'guard', clip: KNEEL, low: true }); } else at({ group: 'guard', act: 'guard_stand' }); }
    else if (/Vermilion/.test(r)) at({ group: 'rank', clip: KNEEL, low: true, hours: HOURS.hall });
    else if (w.act === 'punt') at({ act: 'pole_boat', hours: HOURS.work }); else if (w.act === 'fish' || w.y > -42 && w.y < -26 && w.up < .5) at({ hours: HOURS.work, ...(w.act === 'fish' ? { act: 'fish_rod' } : { act: 'stand' }) });
    else if (/Hall of pure talk/.test(r)) at({ group: WOMAN.has(w.who) ? 'lady' : 'rank', hours: HOURS.talk, ...(w.act === 'stand' ? { clip: ['carry_arms', ['dishes']], still: true } : { clip: w.who === 'lady' ? ['play_qin', []] : KNEEL, low: true }) });
    else if (/Brocade/.test(r) && w.up > 1) at({ group: 'craft', clip: KNEEL, low: true, hours: HOURS.work }); }
  for (const [i, w] of WALKS.entries()) if (w.who === 'soldier') { const r = lap(w.way, 1.1); r.go = r.l.at(-1) * ((i * .618) % 1); put({ x: w.way[0][0], y: w.way[0][1], z: w.z || 0, turn: 0, group: 'guard', act: 'patrol', load: 'spear', round: r }); }
}
// guests from other countries and the mint's convicts have no clothes of their own yet: travelling dress and plain hemp
const DRESS = { ...SIX, groups: { ...SIX.groups, foreign: { M: ['traveller'], F: ['woman'] }, convict: { M: ['farmer'], F: ['workwoman'] } } };
export async function settle({ L, walk: way, W, WALKS, small }) {
  cam = L.camera; look(); const scene = turned(), shade = turned(), low = new THREE.Group(), dark = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide, colorWrite: false }), paint = painter(L.U, floor.done()); L.scene.add(scene); L.shadeFolk.add(shade, low); L.folk = shade; keep(W.folk, WALKS, W.rooms);
  const spots = { ground: (x, y, z) => way.under(x, y, z + .1) ?? -9, free: (x, y, z) => !way.hit(x, y, z) }; lost = stay(post, spots);
  const wild = [...W.folk, ...WALKS.map(w => ({ ...w, x: w.way[0][0], y: w.way[0][1], a: 0 }))].filter(w => w.beast && w.who !== 'deer');
  herds = traffic({ plan: L.scene, camera: eye, post, phone: small, ...spots, paint, wild, land, river: RIVER.z, cast: (o, form) => { if (form === 2) return; const d = o.customDepthMaterial; if (d) d.colorWrite = false; low.add(twin(o, d || dark)); } });
  const C = places(NOTE, W.rooms, W.folk, spots, USE, OPEN), all = C.places.slice();
  await open({ lane: (x, y) => herds.lane(x, y), city: C, spots, era: 'six', dynasty: 'six', wardrobe: DRESS, scene, plan: L.scene, camera: eye, people: small ? 240 : 640, seen: small ? 55 : 95, far: small ? [4, 14] : [9, 28], seatTop: .03, light: 'torch', paint });
  lost.push(...all.filter(p => !town.places.some(q => q.name === p.name && q.x === p.x && q.y === p.y)).map(p => p.name)); await herds.load();
  const crowd = meshes()[0].parent; shadows(crowd, shade); only(crowd, L.behind); L.plain = plain(crowd, [herds.H, herds.swim]); ready = true;
}
export function live(dt, me) {
  if (!ready) return; look(); const h = town.hour; for (const p of posts) { p.away = !!p.hours && (h < p.hours[0] || h >= p.hours[1]); if (p.round) onward(p, dt); }
  const at = { x: me.x, y: me.y, z: me.z }, d = Math.min(dt, .1); herds.step(d, town, at); walk(d, at); herds.draw();
}
