// The people of the Tang city, living. Stands before the city's own folk.js, which keeps the animals, the riders, the birds and the shadows (build.mjs takes its walkers out).
import * as THREE from 'three';
import { TANG } from 'tang.js';                                                       // the wardrobe, from experiments/people
import * as folk from './folk.js';
import { openness } from './kit.js';
import { scene, plan, camera, phone, still, rich, ghosts } from './look.js';
import { floorAt, free } from './walk.js';
import { RIVER } from './city.js';
import { places } from './places.js';
import { open, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met }; export const lost = folk.lost, all = [];
export let ready = false;
const SOGDIAN = new Set(['trader', 'whirler']);
export function settle() {
  folk.settle(); all.push(...folk.all.filter(p => !folk.HUMAN.test(p.role)));
  // guards stay where the city put them; whoever leads a camel or a horse goes on leading it
  for (const f of folk.all) if (folk.HUMAN.test(f.role)) { const lead = !f.stay; post({ of: f, group: f.role === 'guard' ? 'guard' : /^west/.test(f.role) ? 'sogdian' : 'worker', act: lead ? 'lead_animal' : 'guard_stand', pace: f.pace || 0, x: f.x, y: f.y, z: f.z, turn: f.a || 0 }); }
  // nobody lives on the very edge of the quay
  const spots = { ground: (x, y, z) => floorAt(x, y, z + 0.1) ?? -9, free: (x, y, z) => free(x, y, z) && !(z < 0.6 && Math.abs(x) > 5 && y > RIVER[0] - 0.8 && y < RIVER[1] + 0.8) };
  return open({ city: places(), spots, era: 'tang', dynasty: 'tang', wardrobe: TANG, scene, plan, camera, people: phone ? 220 : 480, seen: phone ? 55 : 130, far: phone ? [4, 14] : [9, 28], name: 'tiles', toolName: 'folk', group: p => SOGDIAN.has(p.job) ? 'sogdian' : null, shade: (x, y, z) => openness([x, y, z], [0, 0, 1]), under: (x, y, z, r) => { if (folk.under.length < 150) folk.under.push([x, y, z, r]); } })
    .then(() => { if (rich) for (const m of meshes()) { const s = new THREE.Mesh(m.geometry, m.customDepthMaterial); s.frustumCulled = false; folk.shadowScene.add(s); const g = new THREE.Mesh(m.geometry, inShape(m.customDepthMaterial)); g.frustumCulled = false; ghosts.add(g); } for (const p of town.people) all.push({ get x() { return p.inside ? undefined : p.x; }, get y() { return p.y; }, get z() { return p.z; }, role: p.woman ? 'ladyA' : 'manA', get go() { return p.way || p.trail ? 1 : 0; } }); ready = true; }).catch(e => { console.error(e); });
}
/** the shape of the people as normals, for the shade in corners */
const shapes = new Map(), inShape = depth => { let n = shapes.get(depth); if (n) return n; n = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending }); n.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '').replace('#include <defaultnormal_vertex>', '').replace('#include <normal_vertex>', ''); depth.onBeforeCompile(s); s.vertexShader = s.vertexShader.replace('#include <morphtarget_vertex>', '#include <defaultnormal_vertex>\n#include <normal_vertex>\n#include <morphtarget_vertex>'); }; n.customProgramCacheKey = () => depth.customProgramCacheKey() + 'n'; shapes.set(depth, n); return n; };
export function live(dt, eye, dark = 0) {
  folk.live(dt, eye, dark); if (!ready) return; for (const p of posts) { const f = p.of; p.x = f.x; p.y = f.y; p.z = f.z; p.turn = f.a || 0; p.go = f.go || 0; p.pace = (f.pace || 0) * (f.go || 0); } folk.under.length = 0; walk(dt, { x: eye[0], y: eye[1], z: eye[2] - 1.66 });
}
export const castShadows = folk.castShadows, count = () => all.length;
