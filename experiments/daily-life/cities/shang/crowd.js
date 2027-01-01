// The people of the Shang city, living. The city's own page (page.js, changed a little by build.mjs) calls settle() when everything stands, and live() for every picture. Animals come from traffic.js.
import * as THREE from 'three';
import { SHANG } from 'shang.js';                                                     // the wardrobe, from experiments/people
import { scene, plan, camera, phone, shadeOf, inMirror } from './look.js';
import { places, trades } from './places.js';
import { traffic } from './traffic.js'; import { JOBS } from '../../life.js'; import { ERAS } from '../../eras.js';
import { paint } from './light.js';
import { open, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met };
export let ready = false; let herds = null; export const herd = () => herds;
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
  keep(notes.town); for (const s of notes.spots) { for (const q of s.slots) if (q.fixed) post({ x: q.x, y: q.y, z: q.z, turn: q.turn, group: 'worker', act: q.act, hours: [6, 18] }); s.slots = s.slots.filter(q => !q.fixed); }
  const { jobs, share } = trades(notes.spots); Object.assign(JOBS, jobs); for (const k in share) ERAS.shang.jobs[k] = share[k] * .42; Object.assign(ERAS.shang.jobs, { farmer: 9, smith: 0, carter: 2 });
  const near = (x, y, z = 1) => ground(x, y, z), all = [], yes = () => true, no = () => false, far = [];   // far: who is drawn in the simplest form, more than 28 m away
  herds = traffic({ plan, camera, post, phone, paint, notes: notes.town, ground: near, free: (x, y, z) => free(x, y, z), cast: (o, form) => { all.push(o); if (form === 2) far.push(o); } });
  const crowd = await open({ lane: (x, y) => herds.lane(x, y), city: places(notes.town, notes.spots), spots: { ground, free }, era: 'shang', dynasty: 'shang', wardrobe: SHANG, scene, plan, camera, people: phone ? 260 : 860, seen: phone ? 55 : 100, far: phone ? [4, 14] : [9, 28], seatTop: 0.03, light: 'torch', paint });
  await herds.load(); const simple = new Set([crowd.farM, crowd.farF, ...Object.values(crowd.kinds).map(k => k.near[2])]); for (const m of meshes()) if (simple.has(m)) far.push(m);
  for (const o of [...all, ...meshes()]) { o.castShadow = o.receiveShadow = true; shadeOf(o, yes, far.includes(o) ? yes : no); }
  const { before, after } = inMirror; let hid = []; inMirror.before = () => { before(); hid = far.filter(o => o.visible); for (const o of hid) o.visible = false; }; inMirror.after = () => { after(); for (const o of hid) o.visible = true; };   // nobody misses them in the water
  ready = true;
}
export function live(dt, eye, foot) {
  if (!ready) return; const h = town.hour; for (const p of posts) { if (p.hours) p.away = h < p.hours[0] || h >= p.hours[1]; const g = p.on; if (!g?.position) continue; const r = g.rotation.z, c = Math.cos(r), s = Math.sin(r), [a, b, z] = p.off; p.x = g.position.x + c * a - s * b; p.y = g.position.y + s * a + c * b; p.z = g.position.z + z; p.turn = r + Math.PI / 2; }
  const me = { x: eye[0], y: eye[1], z: foot }; herds.step(Math.min(dt, 0.1), town, me); herds.seated(); walk(Math.min(dt, 0.1), me); herds.draw();
}
/** would the visitor walk into an animal or a cart? Whoever already stands in one may walk out */
export const beast = (to, at) => { const b = ready && herds.hit(...to); return !!b && Math.hypot(b.x - to[0], b.y - to[1]) < Math.hypot(b.x - at[0], b.y - at[1]); };
