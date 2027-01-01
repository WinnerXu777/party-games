// The people of the Ming city, living. Stands before the city's own people.js, which keeps the animals, the guardians of the temple gate and the soft shade under feet.
import * as THREE from 'three';
import { MING } from 'ming.js';                                                       // the wardrobe, from experiments/people
import { folk as stood, notes, rooms } from './kit.js';
import { CREW } from './places.js';
import * as city from './people.js';
import * as look from './look.js';
import * as feet from './walk.js';
import { places } from './town-places.js';
import { paint, shadow, beastShadow } from './light.js';
import { traffic, REAL } from './traffic.js';
import { twin, surface } from '../../herds.js';
import { open, inShape, walk, town, everyone, posts, post, meshes, skip, pace, met } from '../../dressed.js';
export let herds = null; export * from './people.js'; export { town, everyone, skip, pace, met };
const { sin, cos } = Math; export const crowd = []; export let ready = false; const { phone, scene, camera } = look, flat = new THREE.Group(), ghosts = new THREE.Scene();
/** the city's own cats, pigeons, cranes and carp; the larger animals come from traffic.js */
export const bring = ({ ones, flocks }) => city.bring({ ones: ones.filter(o => !REAL.has(o.who)), flocks: flocks.filter(f => !REAL.has(f[0])) });
const SOUND = { sweep: 'sweep', cook: 'cook', play_music: 'zither', weave: 'weave', chant: 'chant', hammer_forge: 'work', scull_boat: 'row', wash_clothes: 'squat' };
export function settle(all, routes) {
  // the guards on the wall go the city's own ways
  const stay = routes.filter(r => r.who === 'guard'); city.settle(all.filter(f => f.who === 'guardian'), stay);
  for (const p of city.crowd) if (p.route && !p.beast) post({ of: p, x: p.at[0], y: p.at[1], z: p.at[2], group: p.who === 'guard' ? 'guard' : p.who === 'child' ? 'child' : 'worker', age: p.who === 'child' ? 9 : 30, act: p.who === 'guard' ? 'patrol' : 'stand' });
  for (const f of stood) if (f.who === 'guard') post({ x: f.at[0], y: f.at[1], z: f.at[2], turn: f.turn, group: 'guard', act: 'guard_stand' });
  // the crews and guests of the boats
  for (const [who, boat, x, y, z, turn, pose, seat] of CREW) post({ boat, off: [x, y, z + (seat ? seat - 0.44 : 0)], face: turn, x: 0, y: 0, z: 0, group: { scholar: 'rank', official: 'rank', lady: 'rank' }[who] || 'worker', woman: who === 'lady', ...(seat ? { clip: ['sit_stool', []] } : { act: { row: 'scull_boat', squat: 'fish_rod' }[pose] || 'stand' }) });
  const spots = { ground: (x, y, z) => feet.ground(x, y, z + 0.1) ?? -9, free: (x, y, z) => !feet.blocked(x, y, z, 0.22) };
  const over = () => { const g = new THREE.Group(); g.rotation.x = -Math.PI / 2; g.updateMatrixWorld(true); return g; }, dark = over(), shapes = over(), plainly = surface(null), looks = new Map(); flat.add(dark); ghosts.add(shapes); dark.userData.folk = true;
  herds = traffic({ plan: look.plan, camera, paint, post, phone, ...spots, cast: o => { const d = o.customDepthMaterial; if (!looks.has(d)) looks.set(d, [beastShadow(d), d ? surface(d) : plainly]); const [s, n] = looks.get(d); o.userData.folk = true; o.geometry.computeBoundingBox(); if (o.geometry.boundingBox.min.z > -.3) { const t = twin(o, s); t.receiveShadow = true; t.renderOrder = 2; t.userData.folk = true; dark.add(t); } shapes.add(twin(o, n)); } });
  open({ lane: (x, y) => herds.lane(x, y), city: places({ notes, folk: stood, rooms }), spots, era: 'ming', dynasty: 'ming', wardrobe: MING, scene, plan: look.plan, camera, people: phone ? 300 : 820, seen: phone ? 55 : 130, far: phone ? [4, 14] : [9, 28], chairs: true, seatTop: 0.05, paint, shade: (x, y, z) => look.inside(x, y, z) ? 0.5 : 0.96, under: (x, y, z, r) => city.more.under.push([x, y, z, r]) }).then(async () => {
    await herds.load(); for (const m of meshes()) { m.userData.folk = true; const q = m.customDepthMaterial, a = new THREE.Mesh(m.geometry, shadow(q)), b = new THREE.Mesh(m.geometry, inShape(q)); a.frustumCulled = b.frustumCulled = false; a.receiveShadow = true; a.renderOrder = 2; a.userData.folk = true; flat.add(a); ghosts.add(b); } scene.add(flat);
    city.more.shadows = on => { flat.visible = on; }; city.more.outline = (three, target, eye) => { const was = three.autoClear; three.autoClear = false; three.setRenderTarget(target); three.render(ghosts, eye); three.autoClear = was; };
    crowd.push(...city.crowd.filter(p => p.beast || p.who === 'guardian')); for (const p of [...town.people, ...posts]) crowd.push({ who: 'worker', at: [0, 0, 0], p, get pose() { return p.way ? 'stand' : SOUND[p.act] || 'stand'; }, get gone() { this.at[0] = p.x; this.at[1] = p.y; this.at[2] = p.z; return !!p.inside; } }); ready = true;
  }).catch(e => console.error('the people could not come', e));
}
const OPACITY = { day: 0.62, evening: 0.5, night: 0.3 };
export function live(dt, me, ground, boats, inside, free) {
  city.live(dt, me, ground, boats, inside, free); if (!ready) return; const dark = OPACITY[look.current]; for (const m of flat.children) if (m.isMesh) m.material.opacity = dark; else for (const q of m.children) q.material.opacity = dark; city.more.under.length = 0;
  for (const T of herds.H.teams) if (!T.away) for (const a of [...T.animals, ...(T.cart ? [T.cart] : [])]) if (Math.hypot(a.x - me[0], a.y - me[1]) < 45) city.more.under.push([a.x, a.y, a.z, a.kind === 'pig' || a.kind === 'donkey' ? .42 : .8]); for (const a of herds.H.idle) if (Math.hypot(a.x - me[0], a.y - me[1]) < 45) city.more.under.push([a.x, a.y, a.z, .8]);
  for (const p of posts) { if (p.of) { const q = p.of; p.x = q.at[0]; p.y = q.at[1]; p.z = q.at[2]; p.turn = q.turn; p.go = q.walk > 0.1 ? 1 : 0; p.pace = q.route.v * q.s * Math.min(1, q.walk); } else if (p.boat !== undefined) { const b = boats[p.boat]; if (!b) continue; const c = cos(b.turn), s = sin(b.turn); p.x = b.x + c * p.off[0] - s * p.off[1]; p.y = b.y + s * p.off[0] + c * p.off[1]; p.z = b.z + p.off[2]; p.turn = b.turn + p.face; p.away = b.gone; } }
  herds.step(Math.min(dt, .1), town, { x: me[0], y: me[1], z: me[2] }); walk(dt, { x: me[0], y: me[1], z: me[2] }); herds.draw();
}
/** is somebody in the way of the visitor who goes from a to b? */
export function inTheWay(a, b) { const c = city.inTheWay(a, b); if (c || !ready) return c; const p = met(b[0], b[1], b[2]); return p && Math.hypot(p.x - b[0], p.y - b[1]) < Math.hypot(p.x - a[0], p.y - a[1]) ? p : null; }
