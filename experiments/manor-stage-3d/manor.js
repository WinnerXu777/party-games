// The whole Opera Stage as real 3D for the tour: courtyard, stage and wings (web/stage), and round them the garden with its ponds, bridges and trees (web/garden).
// How the files are made: ROOMS.md. Which lamps burn: live/look.js.
import * as THREE from 'three';
import { loadRoom } from './live/live.js';
import { BRIDGES, GROUND, joinGarden, joinHall } from './live/beyond.js';
import { EVENING, wear } from './live/look.js';

const STAGE = 'web/stage/v1/', TEX = 'web/tex/v1/', GARDEN = 'web/garden/v1/', HALL = 'web/hall/v1/', BASIS = 'web/basis/';      // each of these stays on the visitor's device for good, so a new set needs a new folder
const FAR = [['far_c', [0, 1.65, 3], 0.3985], ['far_e', [19, 1.65, -1.8], 0.3712], ['far_w', [-19, 1.65, -1.8], 0.3869]];

export async function createManor({ renderer, camera, progress = () => {} }) {
  const done = [0, 0, 0], tell = i => x => { done[i] = x; progress(done[0] * 0.75 + done[1] * 0.15 + done[2] * 0.1); };
  const room = await loadRoom({ renderer, base: STAGE, tex: TEX, basis: BASIS, light: EVENING.light, sky: null, shadow: 16, keep: true, without: BRIDGES, progress: tell(0) });
  const { garden, pond } = await joinGarden(room, { base: GARDEN, basis: BASIS, look: EVENING, trees: 'trees', far: FAR, progress: tell(1) }); tell(2)(1);
  // the Ancestral Hall comes later, when the visitor is already walking about. Gives back what one can walk on there
  const hall = async () => { const walk = await fetch('beyond.json').then(r => { if (!r.ok) throw new Error('missing beyond.json'); return r.json(); }); await joinHall(room, { base: HALL, look: EVENING }); settle(); return walk; };
  const scene = new THREE.Scene(); scene.add(room.group); wear(room, { ...EVENING, sky: 1 }); let near = 12;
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
