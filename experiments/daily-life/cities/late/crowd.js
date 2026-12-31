// The people of a quarter of 1910, living. Takes the place of folk.js of town-1910 and gives the same: the animals stay those of the town, the people come from ../../dressed.js in the clothes of the late Qing.
import * as THREE from 'three';
import { QING } from 'qing.js';                                                       // the wardrobe, from experiments/people
import { castOf } from './cast.js';
import { beastsOf } from './beasts.js';
import { movingShadows } from './folk.js';
import * as notes from './notes.js';
import { places, footing } from './places.js';
import { makeNet, field } from '../../nav.js';
import { open, walk, town, everyone, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met };
export let ready = false; const me = { x: 0, y: 0, z: 0 }, turned = () => { const g = new THREE.Group(); g.rotation.x = Math.PI / 2; g.updateMatrixWorld(); return g; };
export function live(dt) { if (ready) walk(Math.min(dt, .1), me); }
const rest = () => new Promise(r => setTimeout(r));
export function peopleOf({ cfg, look, plan, jobs, town: street, phone, still }) {
  const group = new THREE.Group(), { three } = look, shadows = movingShadows(three, look.inner.sun, look.scene, plan), facts = { people: 0, near: 0, drawn: 0 }, home = []; let beasts = null, was = null; plan.add(group);
  async function load() {
    const quiet = { ...cfg, cast: { ...cfg.cast, crowd: 0, talks: 0 } }; beasts = await beastsOf({ group, shade: shadows.group, herd: castOf({ cfg: quiet, town: street, spots: [], less: phone ? .4 : 1 }).beasts, town: street, look, still }); for (const j of jobs()) if (j.group && j.floors) beasts.arrive(j);
    // the net of ways goes through every house, so each has to have written down its floors
    const list = jobs(); for (const [i, j] of list.entries()) if (!j.floors) { notes.build(j, false); if (i % 4 === 0) await rest(); }
    const F = footing({ notes, town: street, cfg, jobs: list }), p = cfg.places[0], net = makeNet({ ...F, seeds: [[p[1], p[2], street.ground(p[1], p[2], 0) ?? 0]], wide: .2 }); await rest();
    const city = places({ cfg, jobs: list, outside: notes.outside(), net, far: field(net, net.at(p[1], p[2], street.ground(p[1], p[2], 0) ?? 0)), indoors: F.indoors }), many = Math.min(360, 110 + list.length * 3); facts.people = many;
    const crowd = await open({ city, net, spots: F, era: 'late', dynasty: 'qing', wardrobe: QING, scene: group.add(turned()).children.at(-1), plan: group, camera: look.camera, people: phone ? Math.round(many * .5) : many, seen: phone ? 45 : 95, far: phone ? [4, 14] : [8, 24], chairs: true, seatTop: .05, shade: (x, y, z) => (F.indoors(x, y, z) ? .4 : .96) });
    crowd.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); const shade = turned(); shadows.group.add(shade); for (const m of meshes()) { const s = new THREE.Mesh(m.geometry, m.customDepthMaterial); m.customDepthMaterial.colorWrite = false; s.frustumCulled = false; shade.add(s); } ready = true;
  }
  function move(time, camera, here) {
    const dt = was === null ? 0 : Math.min(.1, Math.max(0, time - was)); was = time; me.x = camera.position.x; me.y = -camera.position.z; me.z = camera.position.y - 1.6; camera.updateMatrixWorld(); beasts?.move(time, camera, here); live(dt); if (beasts) shadows.draw();
  }
  return { group, arrive: j => { home.push(j); beasts?.arrive(j); }, move, load, facts, houses: shadows.houses, people: () => everyone, beasts: () => beasts };
}
