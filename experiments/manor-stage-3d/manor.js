// The whole Opera Stage as real 3D for the tour: courtyard, stage and wings (web/stage), and round them the garden with its ponds, bridges and trees (web/garden).
// How the files are made: ROOMS.md. Which lamps burn: live/look.js.
import * as THREE from 'three';
import { loadRoom } from './live/live.js';
import { planted, watered } from './live/garden.js';
import { EVENING, wear } from './live/look.js';

const STAGE = 'web/stage/v1/', TEX = 'web/tex/v1/', GARDEN = 'web/garden/v1/', HALL = 'web/hall/v1/', BASIS = 'web/basis/';      // each of these stays on the visitor's device for good, so a new set needs a new folder
const FAR = [['far_c', [0, 1.65, 3], 0.3985], ['far_e', [19, 1.65, -1.8], 0.3712], ['far_w', [-19, 1.65, -1.8], 0.3869]];
const BRIDGES = [[11, 0.67, 17.7, 2.93], [-17.7, 0.67, -11, 2.93]];      // the garden brings the whole bridges, the courtyard's own files only have a coarse half ("instead" in live/garden.json)
const GATE = { x: 30.2, y0: 0.58, y1: 3.02, top: 2.45, wall: 3.4 }, WALL = [[29.45, -5.4, 31.2, 9.0, [71]]];      // the round gate to the Ancestral Hall, and the stretch of the garden's wall that the hall brings itself
const PONDS = [[10.95, -13.5, 24.6, 9], [-24.6, -13.5, -10.95, 9]], GROUND = [[0, 0, 1], 31, 20];

export async function createManor({ renderer, camera, progress = () => {} }) {
  const done = [0, 0, 0], tell = i => x => { done[i] = x; progress(done[0] * 0.75 + done[1] * 0.15 + done[2] * 0.1); };
  const room = await loadRoom({ renderer, base: STAGE, tex: TEX, basis: BASIS, light: EVENING.light, sky: null, shadow: 16, keep: true, without: BRIDGES, progress: tell(0) });
  const [, garden] = await Promise.all([room.join({ base: GARDEN, light: EVENING.light, keep: true, progress: tell(1), cut: WALL }), planted(room, { url: GARDEN + 'trees.ktx2', list: GARDEN + 'trees.json', basis: BASIS, keep: true }), room.surroundings(FAR.map(([f, at, top]) => ({ url: `${GARDEN}${f}.webp`, at, top })), 36)]); tell(2)(1);
  // the Ancestral Hall comes later, when the visitor is already walking about: until then the wall is shut. Gives back what one can walk on there
  const hall = async () => {
    const walk = await fetch(HALL + 'walk.json').then(r => r.json()); await room.join({ base: HALL, light: EVENING.light, keep: true, add: HALL + 'add/', gate: GATE, opens: true, sky: { url: HALL + EVENING.picture, at: [32.4, 1.65, -1.8], top: EVENING.sky } }); settle();
    for (const p of room.parts.values()) if (/^hall\.(door\d|sideDoor)\.leaf$/.test(p.id) && p.state.turn === 0) { const { lo, hi } = p.spec; walk.colliders.push({ t: 'r', x0: lo[0], x1: hi[0], y0: -hi[2], y1: -lo[2] }); }      // a shut leaf
    walk.walkable.push([24.3, 1.0, 26.35, 2.6]); return walk;      // the last step of the bridge
  };
  const pond = watered(room, { height: -0.62, areas: PONDS, width: 720 }), scene = new THREE.Scene(); scene.add(room.group); wear(room, { ...EVENING, sky: 1 }); let near = 12;
  const settle = () => { room.moonShadow(GROUND); room.mirror(); }; settle(); renderer.domElement.addEventListener('webglcontextrestored', settle);      // a phone may drop shadows and reflections in the background
  return {
    room, garden, pond, scene, hall,
    draw(target, time, extra = null) {
      garden.time = pond.time = time; camera.updateMatrixWorld(); room.step(16); room.update(camera, { sides: 0, near }); renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 1); renderer.clear(true, true, true); renderer.render(scene, camera); if (extra) renderer.render(extra, camera);
    },
    /* the phone cannot keep up: rougher shapes from closer by, then no mirrored bridges. false: nothing left to save here */
    slower() { if (near > 6) near = 6; else if (pond.mirrors) pond.mirrors = false; else return false; return true; }
  };
}
