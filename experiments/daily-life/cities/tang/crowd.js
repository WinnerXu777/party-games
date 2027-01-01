// The people of the Tang city, living. Stands before the city's own folk.js, which keeps the birds, the cats and the shadows (build.mjs takes out its walkers and the large animals; those are now in traffic.js).
import * as THREE from 'three';
import { TANG } from 'tang.js';                                                       // the wardrobe, from experiments/people
import * as folk from './folk.js';
import { openness } from './kit.js';
import { scene, plan, camera, phone, still, rich, mirrored } from './look.js';
import { floorAt, free } from './walk.js';
import { RIVER } from './city.js';
import { places } from './places.js';
import { open, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
import { traffic } from './traffic.js';
import { twin } from '../../herds.js';
export { town, everyone, skip, pace, met }; export const lost = folk.lost, all = [];
export let ready = false; let herds = null; export const herd = () => herds;
const SOGDIAN = new Set(['trader', 'whirler']);
/** who dresses otherwise than his work says; whoever serves at the fire temple or with the Daoists also lives there and has a name of theirs */
function dressOf(p) {
  if (SOGDIAN.has(p.job)) return 'sogdian'; if (p.group === 'red' || p.group === 'blue') return p.group; if (p.job !== 'monk') return null; const at = p.place?.name || '', home = n => { p.home = town.places.find(q => q.name === n) || p.home; Object.assign(p, { x: p.home.x, y: p.home.y, z: p.home.z }); };
  if (/fire/.test(at)) { home('the hall of the fire priests'); p.name = p.name.replace('Brother', 'Priest'); p.zh = p.zh.replace('釋', '祆祝'); return 'sogdian'; }
  if (/Laozi|Daoist|bell/.test(at)) { home('the cells of the Daoist women'); p.woman = true; p.name = p.name.replace('Brother', 'Sister'); p.zh = p.zh.replace('釋', '女冠'); return 'daoist'; } return null;
}
export function settle() {
  folk.settle(); all.push(...folk.all.filter(p => !folk.HUMAN.test(p.role)));
  // guards stay where the city put them; whoever leads a camel or a horse goes on leading it
  for (const f of folk.all) if (folk.HUMAN.test(f.role)) { const lead = !f.stay; post({ of: f, group: f.role === 'guard' ? 'guard' : /^west/.test(f.role) ? 'sogdian' : 'worker', act: lead ? 'lead_animal' : 'guard_stand', pace: f.pace || 0, x: f.x, y: f.y, z: f.z, turn: f.a || 0 }); }
  // nobody lives on the very edge of the quay
  const spots = { ground: (x, y, z) => floorAt(x, y, z + 0.1) ?? -9, free: (x, y, z) => free(x, y, z) && !(z < 0.6 && Math.abs(x) > 5 && y > RIVER[0] - 0.8 && y < RIVER[1] + 0.8) };
  const out = (x, y) => Math.abs(x) > 164 || y < -129 || y > 164;      // the roads go on outside the gates, where the visitor cannot walk
  const over = () => { const g = new THREE.Group(); g.rotation.x = -Math.PI / 2; g.updateMatrixWorld(true); return g; }, dark = over(), flat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }); if (rich) folk.shadowScene.add(dark);
  herds = traffic({ plan, camera, post, phone, free: (x, y, z, r) => out(x, y) || spots.free(x, y, z, r), ground: (x, y, z) => out(x, y) ? 0 : spots.ground(x, y, z), cast: o => { if (!rich) return; dark.add(twin(o, o.customDepthMaterial || flat)); } });
  return open({ lane: (x, y) => herds.lane(x, y), city: places(), spots, era: 'tang', dynasty: 'tang', wardrobe: TANG, scene, plan, camera, people: phone ? 220 : 820, seen: phone ? 55 : 130, far: phone ? [4, 14] : [9, 28], name: 'people', toolName: 'folk', group: dressOf, shade: (x, y, z) => openness([x, y, z], [0, 0, 1]), under: (x, y, z, r) => { if (folk.under.length < 150) folk.under.push([x, y, z, r]); } })
    .then(async c => { await herds.load(); plainMirror(c); if (rich) for (const m of meshes()) { const s = new THREE.Mesh(m.geometry, m.customDepthMaterial); s.name = 'people' + Math.round((m.geometry.index || m.geometry.attributes.position).count / 3); s.frustumCulled = false; folk.shadowScene.add(s); } for (const p of town.people) all.push({ get x() { return p.inside ? undefined : p.x; }, get y() { return p.y; }, get z() { return p.z; }, role: p.woman ? 'ladyA' : 'manA', get go() { return p.way || p.trail ? 1 : 0; } }); ready = true; }).catch(e => { console.error(e); });
}
/** the waves blur everything in the water: there the people and the animals farther away than some thirty metres are left out */
function plainMirror(c) {
  const { before, after } = mirrored; let off = []; mirrored.before = () => { before(); off = [...plan.children.filter(o => o.name === 'folk'), c.farM, c.farF, ...Object.values(c.kinds).map(k => k.near[2]), ...[...herds.kinds.values()].flatMap(k => [k.lod[2].o, ...Object.values(k.wear).map(w => w.o)])].filter(m => m?.visible); for (const m of off) m.visible = false; }; mirrored.after = () => { after(); for (const m of off) m.visible = true; };
}
export function live(dt, eye, dark = 0) {
  folk.live(dt, eye, dark); if (!ready) return; for (const p of posts) { const f = p.of; if (!f) continue; p.x = f.x; p.y = f.y; p.z = f.z; p.turn = f.a || 0; p.go = f.go || 0; p.pace = (f.pace || 0) * (f.go || 0); } folk.under.length = 0; herds.step(Math.min(dt, .1), town, { x: eye[0], y: eye[1], z: eye[2] - 1.66 }); walk(dt, { x: eye[0], y: eye[1], z: eye[2] - 1.66 }); herds.draw(); shade();
}
/** the soft dark spot on the ground under large animals and carts */
function shade() { for (const T of herds.teams) if (!T.away) for (const a of [...T.animals, ...(T.cart ? [T.cart] : [])]) if (folk.under.length < 190 && Math.hypot(a.x - camera.position.x, a.y + camera.position.z) < 50) folk.under.push([a.x, a.y, a.z, a.kind === 'camel' || a.kind === 'horse' || a.kind === 'ox' || !a.kind ? .8 : .45]); }
export const castShadows = folk.castShadows, count = () => all.length;
