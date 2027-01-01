// The people of the Tang city, living. Stands before the city's own folk.js, which keeps the birds, the cats and the shadows (build.mjs takes out its walkers and the large animals; those are now in traffic.js).
import * as THREE from 'three';
import { TANG } from 'tang.js';                                                       // the wardrobe, from experiments/people
import * as folk from './folk.js';
import { openness } from './kit.js';
import { scene, plan, camera, phone, still, rich, ghosts } from './look.js';
import { floorAt, free } from './walk.js';
import { RIVER } from './city.js';
import { places } from './places.js';
import { open, inShape, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
import { traffic } from './traffic.js';
import { twin, surface } from '../../herds.js';
export { town, everyone, skip, pace, met }; export const lost = folk.lost, all = [];
export let ready = false; let herds = null; export const herd = () => herds;
const SOGDIAN = new Set(['trader', 'whirler']);
export function settle() {
  folk.settle(); all.push(...folk.all.filter(p => !folk.HUMAN.test(p.role)));
  // guards stay where the city put them; whoever leads a camel or a horse goes on leading it
  for (const f of folk.all) if (folk.HUMAN.test(f.role)) { const lead = !f.stay; post({ of: f, group: f.role === 'guard' ? 'guard' : /^west/.test(f.role) ? 'sogdian' : 'worker', act: lead ? 'lead_animal' : 'guard_stand', pace: f.pace || 0, x: f.x, y: f.y, z: f.z, turn: f.a || 0 }); }
  // nobody lives on the very edge of the quay
  const spots = { ground: (x, y, z) => floorAt(x, y, z + 0.1) ?? -9, free: (x, y, z) => free(x, y, z) && !(z < 0.6 && Math.abs(x) > 5 && y > RIVER[0] - 0.8 && y < RIVER[1] + 0.8) };
  const out = (x, y) => Math.abs(x) > 164 || y < -129 || y > 164;      // the roads go on outside the gates, where the visitor cannot walk
  const over = () => { const g = new THREE.Group(); g.rotation.x = -Math.PI / 2; g.updateMatrixWorld(true); return g; }, dark = over(), shapes = over(), flat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), plainly = surface(null), looks = new Map(); if (rich) { folk.shadowScene.add(dark); ghosts.add(shapes); }
  herds = traffic({ plan, camera, post, phone, free: (x, y, z, r) => out(x, y) || spots.free(x, y, z, r), ground: (x, y, z) => out(x, y) ? 0 : spots.ground(x, y, z), cast: o => { if (!rich) return; const d = o.customDepthMaterial; if (d && !looks.has(d)) looks.set(d, surface(d)); dark.add(twin(o, d || flat)); shapes.add(twin(o, d ? looks.get(d) : plainly)); } });
  return open({ lane: (x, y) => herds.lane(x, y), city: places(), spots, era: 'tang', dynasty: 'tang', wardrobe: TANG, scene, plan, camera, people: phone ? 220 : 820, seen: phone ? 55 : 130, far: phone ? [4, 14] : [9, 28], name: 'tiles', toolName: 'folk', group: p => SOGDIAN.has(p.job) ? 'sogdian' : null, shade: (x, y, z) => openness([x, y, z], [0, 0, 1]), under: (x, y, z, r) => { if (folk.under.length < 150) folk.under.push([x, y, z, r]); } })
    .then(async () => { await herds.load(); if (rich) for (const m of meshes()) { const s = new THREE.Mesh(m.geometry, m.customDepthMaterial); s.frustumCulled = false; folk.shadowScene.add(s); const g = new THREE.Mesh(m.geometry, inShape(m.customDepthMaterial)); g.frustumCulled = false; ghosts.add(g); } for (const p of town.people) all.push({ get x() { return p.inside ? undefined : p.x; }, get y() { return p.y; }, get z() { return p.z; }, role: p.woman ? 'ladyA' : 'manA', get go() { return p.way || p.trail ? 1 : 0; } }); ready = true; }).catch(e => { console.error(e); });
}
export function live(dt, eye, dark = 0) {
  folk.live(dt, eye, dark); if (!ready) return; for (const p of posts) { const f = p.of; if (!f) continue; p.x = f.x; p.y = f.y; p.z = f.z; p.turn = f.a || 0; p.go = f.go || 0; p.pace = (f.pace || 0) * (f.go || 0); } folk.under.length = 0; herds.step(Math.min(dt, .1), town, { x: eye[0], y: eye[1], z: eye[2] - 1.66 }); walk(dt, { x: eye[0], y: eye[1], z: eye[2] - 1.66 }); herds.draw(); shade();
}
/** the soft dark spot on the ground under large animals and carts */
function shade() { for (const T of herds.teams) if (!T.away) for (const a of [...T.animals, ...(T.cart ? [T.cart] : [])]) if (folk.under.length < 190 && Math.hypot(a.x - camera.position.x, a.y + camera.position.z) < 50) folk.under.push([a.x, a.y, a.z, a.kind === 'camel' || a.kind === 'horse' || a.kind === 'ox' || !a.kind ? .8 : .45]); }
export const castShadows = folk.castShadows, count = () => all.length;
