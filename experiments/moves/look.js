// A bare street to look at movements. ?ids=walk,sweep&who=porter,woman   everybody in a row does one thing; ?gap=1.8&turn=0.6; tools/look with shoot.js of ../city-people (window.street)
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { picture } from '../city-people/people.js';
import { Moves } from './moves.js';
import { Body } from './try_person.js';
import { Dressed } from './dressed.js';
import { Tools, materials, stage } from './things.js';
import { WORK_SOCK } from './things_work.js';
import { TIME_SOCK } from './things_times.js';
export const DYES = { porter: ['#4a5560', '#6a5a44', '#5c6a5e'], clerk: ['#3b4a5a', '#4d4a44', '#5a4038'], elder: ['#54463a', '#48505a'], woman: ['#5a7080', '#8e625a', '#7a8468'], granny: ['#4b4654', '#5c5148'], keeper: ['#5b626a', '#77705f'] }, LEGS = ['#2c2e34', '#3a3d42', '#544c40', '#2c3a4a'];

export async function world({ still = false, floor = true } = {}) {
  const three = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: still }); three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.toneMapping = THREE.AgXToneMapping; three.toneMappingExposure = 1.2; document.body.prepend(three.domElement);
  const scene = new THREE.Scene(), town = new THREE.Group(); town.rotation.x = -Math.PI / 2; scene.add(town); const camera = new THREE.PerspectiveCamera(30, 1, .05, 300), sun = new THREE.DirectionalLight(0xffe2bd, 3.6); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .012; const area = r => { Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 60 }); sun.shadow.camera.updateProjectionMatrix(); }; area(8); scene.add(sun, sun.target);
  const sky = new HDRLoader().loadAsync('sky.hdr').then(t => { t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = scene.background = t; scene.environmentIntensity = .8; scene.environmentRotation.y = scene.backgroundRotation.y = 2.2; });
  if (floor) { const m = new THREE.MeshStandardMaterial({ map: picture('code/mud_col.jpg', true, true), normalMap: picture('code/mud_nor.jpg', false, true), roughness: 1, color: 0xe6dccb }); for (const t of [m.map, m.normalMap]) t.repeat.set(30, 30); const g = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), m); g.receiveShadow = true; town.add(g); }
  const moves = await new Moves().load(), load = (u, c) => picture(u, c, true), mats = materials(load, ''), tools = new Tools(moves, mats, town), g = n => picture(`ground/${n}.jpg`, false, true), cloth = { col: g('rough_linen_diff'), nor: g('rough_linen_nor'), straw: g('wicker_basket_01_diff') }, bodies = {};
  const orbit = new OrbitControls(camera, three.domElement), look = (from, to, fov = 30) => { camera.position.set(from[0], from[2], -from[1]); orbit.target.set(to[0], to[2], -to[1]); camera.fov = fov; camera.updateProjectionMatrix(); orbit.update(); sun.target.position.copy(orbit.target).setY(0); sun.position.copy(sun.target.position).add(new THREE.Vector3(-9, 14, 13)); };
  const size = () => { three.setSize(innerWidth, innerHeight); three.setPixelRatio(Math.min(devicePixelRatio, 2)); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }; addEventListener('resize', size); size();
  // people: [{ who, at(t), size, a, b, tools: id => [[tool, socket]] }] -> drawn, with everything they ever hold
  async function people(list) {
    const kinds = [...new Set(list.map(p => p.who))]; await Promise.all(kinds.map(async k => { bodies[k] ||= k.includes(':') ? await new Dressed(k).load(moves, scene, still) : await new Body(k).load(moves); }));
    const hold = new Map(), groups = [];
    for (const k of kinds) { const B = bodies[k], L = list.filter(p => p.who === k); L.forEach((p, i) => { p.a ||= (DYES[k] || ['#555555'])[i % (DYES[k] || [0]).length]; p.b ||= LEGS[(i + k.length) % LEGS.length]; p.body = B; p.sex = B.h.sex; }); const made = B.crowd(L, cloth); if (made) town.add(made); groups.push(B); L.forEach((p, i) => { p.now = () => B.now[i]; for (const id of p.bare ? [] : p.does || []) for (const [t, s] of toolsOf(moves.clips[id])) { const key = [t, s, p.sex].join('|'); if (!hold.has(key)) hold.set(key, []); hold.get(key).push({ size: (p.size || 1) * B.h.size, now: () => { const w = B.now[i]; return { ...w, hide: !toolsOf(moves.clips[w.id]).some(x => x[0] === t && x[1] === s) || !moves.shown(w, t) }; } }); } }); }
    for (const [key, l] of hold) { const [t, s, sex] = key.split('|'); tools.put(t, s, sex, l); } scene.userData.crowdNow = {}; for (const k in scene.userData.crowds) scene.userData.crowdNow[k] = await scene.userData.crowds[k]; return groups;
  }
  const draw = (groups, t) => { for (const g of groups) g.place(t); tools.place(); for (const k in scene.userData.crowds) scene.userData.crowdNow?.[k]?.update(camera); three.render(scene, camera); };
  await sky; return { three, scene, town, camera, sun, area, orbit, look, moves, mats, tools, people, draw, stage: k => stage(k, mats), bodies };
}
const SOCK = { broom: 'R Hold', axe: 'R Hold', hoe: 'R Hold', hammer: 'R Hold', tongs: 'L Hold', ladle: 'R Hold', beater: 'R Hold', pole: 'R Shoulder', pack: 'Back', basket: 'L Hold', bucket: 'R Hold', cart: 'L Hold', bowl: 'L Hold', sticks: 'R Hold', cup: 'R Hold', purse: 'L Hold', goods: 'R Hold', ...WORK_SOCK, ...TIME_SOCK };
export const toolsOf = c => { if (!c) return []; const n = c.tools || []; return n[0] === 'pole' ? [['pole', 'R Shoulder'], ['load', 'L Shoulder'], ['load', 'Back']] : n.map(t => [t, SOCK[t]]); };

if (globalThis.LOOK !== false) {
  const ask = new URLSearchParams(location.search), w = await world({ still: true }), ids = (ask.get('ids') || 'walk').split(','), who = (ask.get('who') || 'porter').split(','), gap = +(ask.get('gap') || 1.8), turn = +(ask.get('turn') || 0), one = ask.get('one'), many = +(ask.get('many') || 1), list = [];
  ids.forEach((id, i) => { for (let j = 0; j < many; j++) { const x = (i * many + j - (ids.length * many - 1) / 2) * gap, c = w.moves.clips[id], u0 = many > 1 ? j / many : 0, p = { who: who[i % who.length], does: [id] }; p.at = t => { const m = w.moves.at(id, u0 + t / c.seconds, w.bodies[p.who].h.sex); return { ...m, id, x, y: 0, turn: turn + (c.loop ? 0 : m.way[2]) }; }; list.push(p); if (c.stage) { const s = w.stage(c.stage); p.stage = s; s.position.x = x; s.rotation.z = turn; w.town.add(s); } } });
  const g = await w.people(list); for (const p of list) if (p.stage) p.stage.scale.setScalar(p.body.h.size); w.area(Math.max(4, gap * list.length * .6)); await new Promise(r => { THREE.DefaultLoadingManager.onLoad = r; setTimeout(r, 5000); });
  window.street = { draw: t => w.draw(g, t), look: w.look, camera: w.camera, three: w.three, info: () => w.three.info.render, ready: true };
}
