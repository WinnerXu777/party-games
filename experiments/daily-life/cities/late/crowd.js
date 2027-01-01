// The people of a quarter of 1910, living. Takes the place of folk.js of town-1910 and gives the same: the people come from ../../dressed.js in the clothes of the late Qing, the animals from traffic.js; only cats and sparrows stay those of the town.
import * as THREE from 'three';
import { QING } from 'qing.js';                                                       // the wardrobe, from experiments/people
import { castOf } from './cast.js';
import { beastsOf } from './beasts.js';
import { movingShadows } from './folk.js';
import * as notes from './notes.js';
import { places, footing } from './places.js';
import { makeNet, field } from '../../nav.js';
import { traffic, REAL } from './traffic.js';
import { twin, surface } from '../../herds.js';
import { open, inShape, post, walk, town, everyone, meshes, skip, pace, met } from '../../dressed.js';
export { town, everyone, skip, pace, met };
export let ready = false, herds = null; const me = { x: 0, y: 0, z: 0 }, turned = () => { const g = new THREE.Group(); g.rotation.x = Math.PI / 2; g.updateMatrixWorld(); return g; };
export function live(dt) { if (!ready) return; dt = Math.min(dt, .1); herds.step(dt, town, me); walk(dt, me); herds.draw(); }
/** the pass that darkens corners works from a picture of all shapes; people and animals are drawn into it by a scene of their own, or the corners behind them would show through */
const ghosts = new THREE.Scene(); function inCorners(ao, camera) { if (!ao?._renderOverride) return; const paint = ao._renderOverride.bind(ao); ao._renderOverride = (r, m, target, ...more) => { paint(r, m, target, ...more); if (m !== ao.normalMaterial && m !== ao._normalMaterial || !ready) return; const c = r.autoClear; r.autoClear = false; r.setRenderTarget(target); r.render(ghosts, camera); r.autoClear = c; }; }
const rest = () => new Promise(r => setTimeout(r));
export function peopleOf({ cfg, look, plan, jobs, town: street, phone, still }) {
  const group = new THREE.Group(), { three } = look, shadows = movingShadows(three, look.inner.sun, look.scene, plan), facts = { people: 0, near: 0, drawn: 0 }, home = []; let beasts = null, was = null; plan.add(group);
  async function load() {
    const quiet = { ...cfg, cast: { ...cfg.cast, crowd: 0, talks: 0 } }; const herd = castOf({ cfg: quiet, town: street, spots: [], less: phone ? .4 : 1 }).beasts; beasts = await beastsOf({ group, shade: shadows.group, herd: herd.filter(b => !REAL(b)), town: street, look, still }); for (const j of jobs()) if (j.group && j.floors) beasts.arrive(j);
    // the net of ways goes through every house, so each has to have written down its floors
    const list = jobs(); for (const [i, j] of list.entries()) if (!j.floors) { notes.build(j, false); if (i % 4 === 0) await rest(); }
    const F = footing({ notes, town: street, cfg, jobs: list }), p = cfg.places[0], net = cfg.whole ? await cfg.whole.net : makeNet({ ...F, seeds: [[p[1], p[2], street.ground(p[1], p[2], 0) ?? 0]], wide: .2 }); await rest();
    const far = field(net, net.at(p[1], p[2], street.ground(p[1], p[2], 0) ?? 0)), city = cfg.whole ? await cfg.whole.places({ places, jobs: list, net, far, indoors: F.indoors, rest }) : places({ cfg, jobs: list, outside: notes.outside(), net, far, indoors: F.indoors }), many = cfg.whole?.people || Math.min(360, 110 + list.length * 3); facts.people = many;
    const dark = new THREE.Group(), shapes = new THREE.Group(), flat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false }), plainly = surface(null), looks = new Map(); shadows.group.add(dark); shapes.rotation.x = -Math.PI / 2; ghosts.add(shapes);
    herds = traffic({ herd, places: city.places, title: cfg.title, plan: group, camera: look.camera, post, phone, free: F.free, ground: F.ground, cast: o => { const d = o.customDepthMaterial; if (d) { d.colorWrite = false; if (!looks.has(d)) looks.set(d, surface(d)); } dark.add(twin(o, d || flat)); shapes.add(twin(o, d ? looks.get(d) : plainly)); } });
    const crowd = await open({ lane: (x, y) => herds.lane(x, y), city, net, spots: F, era: 'late', dynasty: 'qing', wardrobe: QING, scene: group.add(turned()).children.at(-1), plan: group, camera: look.camera, people: phone ? Math.round(many * .5) : many, seen: phone ? 45 : 95, far: phone ? [4, 14] : [8, 24], chairs: true, seatTop: .05, paint: cfg.whole?.paint, shade: (x, y, z) => (F.indoors(x, y, z) ? .4 : .96) });
    crowd.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); const shade = turned(); shadows.group.add(shade); for (const m of meshes()) { const s = new THREE.Mesh(m.geometry, m.customDepthMaterial); m.customDepthMaterial.colorWrite = false; s.frustumCulled = false; shade.add(s); const g = new THREE.Mesh(m.geometry, inShape(m.customDepthMaterial)); g.frustumCulled = false; ghosts.add(g); } await herds.load(); inCorners(look.inner.ao, look.camera); ready = true;
    // the mirror of the water does without people and animals farther than 24 metres
    const { inner } = look; if (inner.beforeMirror) { const before = inner.beforeMirror, after = inner.afterMirror; let off = []; inner.beforeMirror = () => { before(); off = [crowd.farM, crowd.farF, ...Object.values(crowd.kinds).map(k => k.near[2]), ...[...herds.H?.kinds?.values() || []].flatMap(k => [k.lod[1].o, k.lod[2].o])].filter(m => m?.visible); for (const m of off) m.visible = false; }; inner.afterMirror = () => { after(); for (const m of off) m.visible = true; }; }
  }
  function move(time, camera, here) {
    const dt = was === null ? 0 : Math.min(.1, Math.max(0, time - was)); was = time; me.x = camera.position.x; me.y = -camera.position.z; me.z = camera.position.y - 1.6; camera.updateMatrixWorld(); beasts?.move(time, camera, here); live(dt); if (beasts) shadows.draw();
  }
  return { group, arrive: j => { home.push(j); beasts?.arrive(j); }, move, load, facts, houses: shadows.houses, people: () => everyone, beasts: () => beasts };
}
