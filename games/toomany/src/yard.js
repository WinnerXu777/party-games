// The house as real 3D, drawn live, instead of the 360-degree pictures: house.js hands over the lanterns and the live scenes, this draws the room with them in it.
// The room itself, its loader and its look are shared with the 3D Manor: experiments/manor-stage-3d/live (how it is made: ROOMS.md there).
import * as THREE from 'three';
import { loadRoom, throws, lampPars, morePars, fogPars, tonePars } from '../../../experiments/manor-stage-3d/live/live.js';
import { light, step } from './trail.js';
import { NIGHT as TOUR, wear } from '../../../experiments/manor-stage-3d/live/look.js';
/* The night of the game is darker than that of the tour (Winner, 26 December): your lantern shows the space round you, beyond it there are only shapes. Moon, sky and mist make the dark, lamp only the lantern: Winner wanted the dark kept and the lantern two and a half times as strong as in the first dark version (0.48). Numbers only, it costs a phone nothing.
   LOST: how much more of the moon the eyes find once your own lantern is out, or nobody could walk to a friend. */
const NIGHT = { ...TOUR, moon: [0.012, 0.018, 0.028], lamp: 1.2, lampColor: [1, 0.50, 0.22], fog: 0.055, fogColor: [0.0007, 0.0010, 0.0017], gain: 0.05, glow: 0.0006, open: 0.006, baked: 1.7 }, LOST = 1.6, eased = d => 1 + (d - 1) * LOST;
import { CUT, GROUND, joinApothecary, joinCellar, joinCounting, joinGarden, joinGrotto, joinHall, joinHouse } from '../../../experiments/manor-stage-3d/live/beyond.js';

const TOUCH = matchMedia('(pointer:coarse)').matches, OWN = NIGHT.lamp / 5.2, THEIRS = 0.72 / 4.6;      // LIGHT.lamp gives your lantern 5.2 and a friend's 4.6. The room counts the same light in another unit

/* The light of the room for everything that is not part of it (LIGHT.glsl, used by cast.js): the moon and your lantern with their shadows, the lanterns of the others, the mist and the film. */
const GLSL = `${lampPars} ${morePars} ${fogPars} ${tonePars}
  uniform float uMurder, uDim; uniform sampler2DShadow tMoon; uniform mat4 uMoonMatrix; uniform vec3 uMoonDir, uMoonColor;
  vec3 lampLight(vec3 w, vec3 n, float around){                                      // how much light falls here. around: cloth and skin let some of it past the edge
    vec3 L = vec3(0.0032, 0.0044, 0.0068) * uDim * (0.75 + 0.25 * n.y); float m = dot(n, uMoonDir);
    if (m > 0.0) { vec3 p = (uMoonMatrix * vec4(w + n * 0.04, 1.0)).xyz; float s = 0.0; for (int i = 0; i < 4; i++) s += texture(tMoon, vec3(p.xy + (vec2(i & 1, i >> 1) - 0.5) / 1400.0, p.z - 0.001)); L += uMoonColor * m * s * 0.25; }
    if (uLamp.w > 0.0) { vec3 v = uLamp.xyz - w; float d2 = dot(v, v), c = dot(n, v) / sqrt(d2), k = around + (1.0 - around) * c; L += uLampColor * uLamp.w * ((k > 0.0 ? k * lampShadow(w, n) / (d2 + 0.03) : 0.0) + 0.055 / (d2 + 2.0) * (0.75 + 0.25 * c)); }
    for (int i = 0; i < 4; i++) if (uMore[i].w > 0.0) { vec3 v = uMore[i].xyz - w; float d2 = dot(v, v), c = dot(n, v) / sqrt(d2); L += uLampColor * uMore[i].w * (max(around + (1.0 - around) * c, 0.0) / (d2 + 0.03) + 0.055 / (d2 + 2.0)); }
    return L / (1.0 + 0.32 * uExposure * L.r); }                                      // close to a lantern cloth keeps its colour instead of turning white: friends are told apart by it
  vec3 seen(vec3 a, vec3 L, vec3 w){ return film(inAir(a * L, w, uLamp, uLampColor)); }`;
const FAR = [['far_c_moon', [0, 1.65, 3], 0.345], ['far_e_moon', [19, 1.65, -1.8], 0.34]], OWNED = ['tMoon', 'uMoonMatrix'];      // OWNED: the Ancestral Hall has its own
const SHARED = ['uLamp', 'uLampColor', 'uLampAt', 'tLamp', 'uLampClip', 'uMore', 'uPaneAt', 'uPaneX', 'uPaneY', 'uPaneColor', 'uFogColor', 'uFog', 'uGlow', 'uExposure', 'uFlash', 'tMoon', 'uMoonMatrix', 'uMoonDir', 'uMoonColor'];

const SHEETS = { col: 82, nrm: 25, art: 57 };      // how many picture layers the courtyard and all joined rooms have together, with the phone's grotto (test-tasks.js counts them)

/* A phone has only the rooms near you on its graphics chip. Which ones: by where the camera is (x east, y north). A room comes in some steps before its door */
const NEAR = [['web/cellar/', (x, y) => y > 50 || Math.hypot(x, y - 7) < 9], ['web/house/v1/outside/', (x, y) => Math.abs(x) < 18 && y > -1 && y < 50], ['web/house/v1/upper/', (x, y) => Math.abs(x) < 18 && y > -1 && y < 50], ['web/house/', (x, y) => Math.abs(x) < 18 && y > 13 && y < 50],
  ['web/counting/', (x, y) => x > 34 && x < 60 && y < 50], ['web/grotto', (x, y) => x > 40 && y < 50], ['web/apothecary/', (x, y) => x > 41 && x < 62 && y > 0 && y < 50], ['web/hall/', (x, y) => x > 17 && x < 62 && y < 50], ['web/garden/', (x, y) => x < 44 && y < 50]];
const wants = (base, x, y) => { const n = NEAR.find(([k]) => base.includes(k)); return !n || n[1](x, y); };
/* room: { base, tex, basis }, where its files are (opera-stage.js). LIGHT: the lanterns of house.js. */
export function createYard({ renderer, camera, room: files, beyond = null, LIGHT }) {
  const all = new THREE.Scene(), seen = new WeakSet(), others = [0, 1, 2, 3].map(() => new THREE.Vector4()); let room = null, look = NIGHT, garden = null, pond = null, house = null, cave = null, desk = null, cure = null, eyes = 1, sides = TOUCH ? 2 : 6, near = 9, last = 0, dim = -1; const was = new THREE.Vector3(1e3, 0, 0);
  const shared = Object.fromEntries(SHARED.map(k => [k, { value: null }])); LIGHT.glsl = GLSL; LIGHT.uniforms = { ...shared, uMurder: LIGHT.murder, uDim: LIGHT.dim };      // figures are made before the room has arrived: they get its numbers later
  if (TOUCH) renderer.capabilities.maxTextureSize = 512;      // three.js makes bigger pictures smaller on their way to the graphics chip: a robe of 2048 pixels takes 22 MB, and there are nine such pictures; at 512 it is 1.4
  renderer.domElement.addEventListener('webglcontextrestored', () => { if (room) settle(); });      // a phone may drop the shadows and reflections in the background

  const settle = () => { room.casters.length = 0; if (TOUCH) return room.prepare(garden ? GROUND : undefined); room.moonShadow(garden ? GROUND : undefined); room.mirror(); };      // nobody who happens to stand about belongs in these pictures
  /* Your own light, or if it is out the strongest of the others, throws the shadows. Gives back how much light of the others is round you. */
  function lamps() {
    const L = LIGHT.lamp.value; let k = 0; if (L[0].w <= 0) L.forEach((l, i) => { if (l.w > L[k].w) k = i; });
    const l = L[k]; room.uniforms.uLamp.value.set(l.x, l.y, l.z, Math.max(0, l.w) * (k ? THEIRS : OWN)); const from = m => m.w / (1 + (camera.position.x - m.x) ** 2 + (camera.position.y - m.y) ** 2 + (camera.position.z - m.z) ** 2); let near = 0;
    const l4 = L.filter((m, j) => j !== k && m.w > 0).sort((a, b) => from(b) - from(a)); others.forEach((q, i) => { const m = l4[i]; if (!m) { q.w = 0; return; } q.set(m.x, m.y, m.z, m.w * THEIRS); near += q.w / (1 + camera.position.distanceToSquared(q) / 4); }); room.others(others); return near;      // the room takes four more lanterns: the four that you see best
  }
  /* Whoever sits down brings a seat: the stools of the room that stand there are out of sight as long as the scene is drawn (userData.seats, a list of [x, y]). */
  let away = [], sat = null;
  function stools(scenes) {
    const s = scenes.find(q => q.userData.seats) || null; if (s === sat) return; sat = s; away.forEach(p => p.show(true)); away = [];
    if (s) for (const [id, p] of room.parts) if (/stool/.test(id) && p.state.show) { const a = p.at; if (s.userData.seats.some(([x, y]) => Math.hypot(a.x - x, -a.z - y) < 0.4)) { p.show(false); away.push(p); } }
  }
  return {
    get room() { return room; }, get house() { return house; }, get cave() { return cave; }, get desk() { return desk; }, get cure() { return cure; },
    async load(progress) {
      step('stage'); room = await loadRoom({ renderer, ...files, light: NIGHT.light, sky: NIGHT.picture, shadow: TOUCH ? 512 : 1024, keep: true, progress, cut: CUT, lean: TOUCH ? { ...SHEETS, half: true, wants } : null }); wear(room, look); settle(); for (const k of SHARED) Object.defineProperty(shared[k], 'value', { get: () => (OWNED.includes(k) ? room.here(camera.position.x, -camera.position.z) : room.uniforms)[k].value });
    },
    /* the garden and the Ancestral Hall, while everybody already walks about in the courtyard */
    async further(gate = null) {
      /* one room after the other: the next only when the last one's pictures are drawn and the phone has had a moment. gate(word): a promise to wait for as well */
      const next = async word => { if (TOUCH) { const t = performance.now(); while (room.waiting || performance.now() - t < 700) await new Promise(k => setTimeout(k, 100)); } if (gate) await gate(word); step(word); };
      await next('garden'); const got = await joinGarden(room, { base: beyond.garden, basis: files.basis, look: NIGHT, trees: 'trees_moon', far: FAR, width: TOUCH ? 420 : 640, opens: true }); garden = got.garden; pond = got.pond; look = { ...NIGHT, sky: 1 }; wear(room, look, eased(LIGHT.dim.value)); settle();
      await next('hall'); await joinHall(room, { base: beyond.hall, look: NIGHT }); settle();
      await next('house'); house = await joinHouse(room, { base: beyond.house, look: NIGHT }); await next('counting'); desk = await joinCounting(room, { base: beyond.counting, look: NIGHT }); await next('grotto'); cave = await joinGrotto(room, { base: TOUCH ? beyond.grottoPhone : beyond.grotto, look: NIGHT }); await next('apothecary'); cure = await joinApothecary(room, { base: beyond.apothecary, look: NIGHT }); await next('cellar'); await joinCellar(room, { base: beyond.cellar, look: NIGHT }); settle(); await next('all-rooms');
    },
    /* scenes: what else is there, all in the same light and depth. Those with userData.casts throw a shadow */
    draw(target, scenes) {
      const now = performance.now(), ms = Math.min(100, now - last), casters = room.casters; last = now; if (dim !== LIGHT.dim.value) wear(room, look, eased(dim = LIGHT.dim.value)); if (garden) garden.time = pond.time = now / 1000;
      const want = 1 / (1 + 1.1 * lamps()); eyes += (want - eyes) * Math.min(1, ms / 350); room.uniforms.uExposure.value = NIGHT.exposure * eyes;      // among many lanterns the eyes shut a little, and the dark beyond gets darker
      stools(scenes); casters.length = 0; for (const s of scenes) if (s.userData.casts) { if (!seen.has(s)) { seen.add(s); throws(s); } casters.push(s); }
      const l = room.uniforms.uLamp.value, jump = Math.hypot(l.x - was.x, l.y - was.y, l.z - was.z) > 0.4; was.set(l.x, l.y, l.z);      // a cut in the film, or a scene that puts you somewhere else: all the shadows at once
      if (house) house.step(camera.position, ms); room.step(ms); room.update(camera, { sides: jump ? 6 : sides, near }); all.children = [room.group, ...scenes]; room.group.parent = all;      // one picture in one go: every pass more costs a phone dearly
      renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 1); renderer.clear(true, true, true); renderer.render(all, camera);
    },
    /* the phone cannot keep up: fewer sides of the shadow a frame, and the rougher shapes from closer by. false: nothing left to save here */
    slower() { if (sides > 2) sides = 2; else if (pond && pond.mirrors) pond.mirrors = false; else if (near > 5) { sides = 1; near = 5; } else return false; return true; }
  };
}
