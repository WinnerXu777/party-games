// The people of a built city on a bare floor, close up. window.lab:
//   stage([{ kind, move, held, ground, u, seed, build }], gap) puts people in a row; look(angle, near, height) and draw() take a picture of them; u can also be a list of moments, then the person stands there once for each.
import * as THREE from 'three';
import * as W from 'wardrobe';
import CITY from 'places';
import { Crowd } from 'people.js';
import { load, MOVES, run } from '../moves.js';
import { Things } from '../tools.js';
import * as D from '../dressed.js';
import { body, leave, pose, send, width } from '../pose.js';
import { handOf } from '../tools.js';
const WARDROBE = Object.values(W).find(w => w.kinds && w.groups), three = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); three.shadowMap.enabled = true; three.toneMapping = THREE.AgXToneMapping; three.toneMappingExposure = 1.25; document.body.prepend(three.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(20, 1, .1, 200), sun = new THREE.DirectionalLight(0xffeedd, 2.6), plan = new THREE.Group(); plan.rotation.x = -Math.PI / 2; scene.add(plan); scene.background = new THREE.Color('#b9b7b0'); scene.add(new THREE.HemisphereLight(0xe8eefc, 0x9a8a78, 2.4), sun, sun.target); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .015;
const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: '#8f8b82', roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
await0();
async function await0() {
  await load('moves/'); const crowd = await new Crowd({ base: 'kit/', dynasty: DYNASTY, wardrobe: WARDROBE, moves: { M: MOVES.tex.M.value, F: MOVES.tex.F.value }, live: MOVES.live, from: MOVES.from, most: 600, far: [9, 28], weave: 'kit/rough_linen' }).load(); scene.add(crowd); const things = new Things(plan); let cast = [];
  const lab = window.lab = { crowd, things, three, scene, camera, MOVES, THREE, WARDROBE, city: CITY, run,
    kinds: () => Object.fromEntries(Object.entries(crowd.kinds).map(([k, v]) => [k, v.h.sex])), clips: () => Object.values(MOVES.clips).map(c => ({ id: c.id, loop: c.loop, seconds: c.seconds, count: c.count, stride: c.stride })),
    size(w, h) { three.setPixelRatio(1); three.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); },
    stage(list, gap = 1.3) {
      crowd.people.length = 0; for (const c of cast) if (c.body) leave(c.body); cast = []; for (const q of list) for (const u of [q.u ?? 0].flat()) { const sex = crowd.kinds[q.kind].h.sex, h = crowd.kinds[q.kind].h, id = crowd.add({ kind: q.kind, sex, age: q.age ?? (h.child ? 9 : h.grey ? 68 : 30), seed: q.seed || 7, build: q.build ?? .1 }); cast.push({ ...q, u, id, sex, size: crowd.people[id].size }); }
      const n = cast.length; cast.forEach((c, i) => { c.x = c.at?.[0] ?? (i - (n - 1) / 2) * gap; c.y = c.at?.[1] ?? 0; }); lab.wide = n * gap; },
    /** the whole town of this city on the bare floor, living its day; then step(dt) and D.everyone */
    async street(people = 560) {
      scene.remove(crowd); const C = CITY, free = (x, y, z, r = 0.24) => !C.walls.some(w => x > w[0] - r && x < w[2] + r && y > w[1] - r && y < w[3] + r && w[4] < z + 1.5 && w[5] > z + 0.5), ground = (x, y, z) => { let h = C.river && y > C.river[0] && y < C.river[1] ? -9 : 0; for (const f of C.floors) if (x >= f[0] && x <= f[2] && y >= f[1] && y <= f[3]) { const v = f[4] + f[5] * x + f[6] * y; if (v <= z + 0.62 && v > h) h = v; } return h; };
      const city = { ...C, places: C.places.map(p => ({ ...p, slots: p.slots.map(s => s.act === 'sleep' ? { ...s, x: s.x - 0.4 * Math.cos(s.turn), y: s.y - 0.4 * Math.sin(s.turn), turn: s.turn + Math.PI, top: 0.46 } : ['show', 'sell', 'pray', 'print'].includes(s.act) ? { ...s } : { ...s, bare: true }) })) };
      lab.crowd = await D.open({ city, spots: { free, ground }, era: ERA, dynasty: DYNASTY, wardrobe: WARDROBE, scene, plan, camera, people, seen: 1e4, chairs: ['song', 'ming', 'late'].includes(ERA), seatTop: 0.05 }); return D.everyone.length; }, D, render: () => three.render(scene, camera), sunAt(x, y, z) { floor.position.set(x, y, z); sun.position.set(x - 5, y + 8, z + 6); sun.target.position.set(x, y, z); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 40 }); sun.shadow.camera.updateProjectionMatrix(); },
    /** angle: 0 the people from the front, in degrees; near: how many metres of the row fill the width */
    draw({ angle = 0, high = 1.1, at = .92, across = null, tight = false } = {}) {
      const turn = angle * Math.PI / 180; things.begin(); for (const c of cast) { const C = MOVES.clips[c.move], last = C.loop ? C.count : C.count - 1, f = Math.min(c.u * last, last - 1e-4), i = Math.floor(f); let a = c.row ?? C.first + i, b = c.row2 ?? C.first + (i + 1) % C.count, k = c.k ?? f - i;
        // the arms kept clear of the clothes, as for somebody near the visitor in the city; lab.arms = false shows the recording as it is
        if (lab.arms !== false && (c.body ||= body(c.sex))) { const q = crowd.kinds[c.kind], g = q.near[1].geometry.attributes, h = [0, 0]; q.width ||= width(g.position.array, g.aBone.array, g.aWeight.array, c.sex); for (const t of c.held || []) { const w = handOf(t); if (w) h[w === 'L Hold' ? 0 : 1] = 1; } c.body.n = 0; a = b = pose(c.body, { id: c.move, a, b, k }, { x: c.x, y: c.y, turn, size: c.size }, { feet: false, width: q.width, stout: crowd.people[c.id].data[2][3], hold: h, arms: D.FREE(c.move) ? 1 : 0 }, 1 / 60); k = 0; } crowd.gait(c.id, a, b, k); crowd.place(c.id, c.x, c.z || 0, -c.y, turn + (c.turn || 0)); for (const t of c.held || []) things.hold(t, c.sex, c.x, c.y, c.z || 0, turn + (c.turn || 0), c.size, { A: a, B: b, K: k }); if (c.ground) things.stand(c.ground, c.x, c.y, 0, turn, c.size); } things.end(); send();
      const w = across || lab.wide, d = w / camera.aspect > 2.1 || !across ? w / 2 / Math.tan(camera.fov * Math.PI / 360) / camera.aspect : w / 2 / Math.tan(camera.fov * Math.PI / 360) / camera.aspect; const zoom = Math.min(1, 8.5 / d); camera.position.set(0, at + (high - at), d); camera.lookAt(0, at, 0); sun.position.set(-5, 8, 9); sun.target.position.set(0, 0, 0); const R = Math.max(3, w / 2 + 1); Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .5, far: 40 }); sun.shadow.camera.updateProjectionMatrix();
      crowd.far = lab.fine === false ? [9, 28] : [400, 500]; crowd.update(camera); three.render(scene, camera); return true; } };
  lab.ready = true;
}
