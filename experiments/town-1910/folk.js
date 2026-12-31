// Draws the people that cast.js puts into the town, and lets them walk, wait and stand. The eight people come from ../city-people; lighter versions for further away are made by people-lod.mjs.
import * as THREE from 'three';
import { Kind, picture } from '../city-people/people.js';
import { DYES, SKIRTS, LEGS } from '../city-people/crowd.js';
import { castOf, roomCast, dice, KINDS } from './cast.js';
import { beastsOf } from './beasts.js';
import * as notes from './notes.js';

const NEAR = 6.5, MIDDLE = 19, FAR = 85, SHADE = 34, asset = globalThis.document?.querySelector('meta[name="asset-base"]')?.content || '';
const up = new THREE.Vector3(0, 0, 1), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), v = new THREE.Vector3(), s3 = new THREE.Vector3(), ball = new THREE.Sphere(), sight = new THREE.Frustum(), look4 = new THREE.Matrix4();

/** one kind of person at one distance: some instanced meshes with room for `most` people, filled anew for every picture */
class Bodies {
  constructor(kind, parts, index, materials, most, depthOnly) {
    this.most = most; this.n = 0; const buf = k => { const a = new THREE.InstancedBufferAttribute(new Float32Array(most * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; }; this.own = { gait: buf(3), dyeA: buf(3), dyeB: buf(3) }; this.place = new THREE.InstancedBufferAttribute(new Float32Array(most * 16), 16); this.place.setUsage(THREE.DynamicDrawUsage); this.meshes = [];
    for (const k of Object.keys(parts)) { const g = new THREE.BufferGeometry(); for (const [a, b] of Object.entries({ ...kind.shared, ...this.own })) g.setAttribute(a, b); g.setAttribute('normal', kind.shared.position); g.setIndex(new THREE.BufferAttribute(index(parts, k), 1)); const [m, d] = materials[k], o = new THREE.InstancedMesh(g, depthOnly ? d : m, 0); o.instanceMatrix = this.place; o.frustumCulled = false; o.castShadow = false; o.receiveShadow = !depthOnly; this.meshes.push(o); }
  }
  clear() { this.n = 0; }
  add(p, w, S) { if (this.n >= this.most) return false; const i = this.n++; m4.compose(v.set(w.x, w.y, w.z), q.setFromAxisAngle(up, w.turn), s3.setScalar(S)); m4.toArray(this.place.array, i * 16); this.own.gait.setXYZ(i, w.a, w.b, w.k); this.own.dyeA.setXYZ(i, ...p.a); this.own.dyeB.setXYZ(i, ...p.b); return true; }
  done() { for (const o of this.meshes) { o.count = this.n; o.visible = this.n > 0; } if (this.n) for (const a of [...Object.values(this.own), this.place]) a.needsUpdate = true; }
}
const rgb = c => new THREE.Color(c).toArray(), away = (a, b) => { let d = (a - b) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };

/** one person. walk: a round of points 25 cm apart; spot: a place to stand */
class Person {
  constructor(c, kind) { const r = dice(c.seed + 5); this.c = c; this.kind = kind; this.h = kind.h; this.size = 0.94 + r() * 0.09; this.S = this.size * this.h.size; this.rate = 0.93 + r() * 0.13; this.a = rgb(DYES[c.kind][Math.floor(r() * DYES[c.kind].length)]).map(x => x * (0.82 + r() * 0.36)); this.b = rgb(c.kind === 'lady' ? SKIRTS[Math.floor(r() * SKIRTS.length)] : LEGS[Math.floor(r() * LEGS.length)]); this.r = r; this.t = r() * 20; this.r0 = (c.seed % 997) / 997; this.act = 'stand'; this.side = 0.22 + r() * 0.3;
    if (c.walk) { this.long = c.walk.length * 0.25; this.s = c.start * this.long; this.act = 'walk'; this.phase = r(); this.until = 12 + r() * 50; this.turn = this.head(); } else { const p = c.spot.p; Object.assign(this, { x: p[0], y: p[1], z: p[2], turn: Math.PI - c.spot.turn }); } }
  on(s) { const l = this.c.walk, n = l.length, f = ((s / 0.25) % n + n) % n, i = Math.floor(f), k = f - i, a = l[i], b = l[(i + 1) % n]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
  head() { const a = this.on(this.s - 0.35), b = this.on(this.s + 0.55); return Math.atan2(b[0] - a[0], a[1] - b[1]); }      // a person looks to -y when turn is 0
  step(dt, town, crowd, me) {
    if (!this.c.walk) { this.t += dt * this.rate; return; }
    const A = this.kind.acts, w = this.act, go = m => { this.s += m * this.S; };
    if (w === 'walk') {
      const was = this.phase; this.phase += dt * this.rate / A.walk.seconds; go(this.h.stride * (this.phase - was)); this.until -= dt; if (this.until < 0) this.want = true; if (!this.want) this.want = this.blocked(crowd, me);
      if (this.want) { const o = A.stop.out, a = Math.floor(was - o), b = Math.floor(this.phase - o); if (b > a) { this.act = 'stop'; this.u = 0; this.want = false; this.wait = this.until < 0 ? this.c.pause : 1.4; if (this.until < 0) this.until = 15 + this.r() * 60; } }
    } else if (w === 'stop' || w === 'start') { const u0 = this.u; this.u = Math.min(1, u0 + dt * this.rate / A[w].seconds); const l = A[w].ground, g = u => { const f = u * (l.length - 1), i = Math.min(l.length - 2, Math.floor(f)); return l[i][1] + (l[i + 1][1] - l[i][1]) * (f - i); }; go(g(u0) - g(this.u)); if (this.u >= 1) { if (w === 'stop') { this.act = 'stand'; this.t = 0; } else { this.act = 'walk'; this.phase = A.start.into; } } }
    else { this.t += dt; this.wait -= dt; if (this.wait < 0 && !this.blocked(crowd, me)) { this.act = 'start'; this.u = 0; } }
    this.put(town);
  }
  put(town) { const [x, y] = this.on(this.s), t = this.head(), d = away(t, this.turn); this.turn += d * 0.22; let k = this.side; const nx = -Math.cos(t), ny = -Math.sin(t); while (k > 0.02 && !town.free(x + nx * (k + 0.25), y + ny * (k + 0.25), 0)) k -= 0.08; this.off = (this.off ?? k) + (Math.max(0, k) - (this.off ?? k)) * 0.06; this.x = x + nx * this.off; this.y = y + ny * this.off; const z = town.ground(this.x, this.y, 0) ?? 0; this.z = this.z === undefined || Math.abs(z - this.z) > 0.6 ? z : this.z + (z - this.z) * 0.3; }
  blocked(crowd, me) { const dx = Math.sin(this.turn), dy = -Math.cos(this.turn), hit = (o, far) => { const x = o.x - this.x, y = o.y - this.y, f = x * dx + y * dy; return f > 0.1 && f < far && Math.abs(x * dy - y * dx) < 0.42 && Math.abs((o.z ?? 0) - this.z) < 1; }; if (hit(me, 1.9)) return true; for (const o of crowd) if (o !== this && Math.abs(o.x - this.x) < 1.6 && Math.abs(o.y - this.y) < 1.6 && (!o.c.walk || Math.cos(o.turn - this.turn) > 0.3) && hit(o, 1.5)) return true; return false; }
  now() { const w = this.act; if (w === 'walk') return this.kind.moment('walk', this.phase); if (w === 'stand') return this.kind.moment('stand', this.t / this.kind.acts.stand.seconds); return this.kind.moment(w, this.u); }
}

/** shadows that move: the shadows of the houses are kept, and for every picture the people are drawn over a copy of them */
function movingShadows(three, sun, scene, world) {
  const only = new THREE.Scene(), g = new THREE.Group(); g.rotation.copy(world.rotation); only.add(g); let keep = null, ready = false;
  const copy = (a, b) => three.copyTextureToTexture(a, b);
  return { group: g, houses() { ready = false; }, draw() { const map = sun.shadow.map; if (!map?.depthTexture) return; if (!keep || keep.width !== map.width) { keep?.dispose(); keep = new THREE.WebGLRenderTarget(map.width, map.height); const d = keep.depthTexture = new THREE.DepthTexture(map.width, map.height, map.depthTexture.type); d.format = map.depthTexture.format; d.compareFunction = map.depthTexture.compareFunction; three.initRenderTarget(keep); ready = false; }
    if (!ready) { copy(map.depthTexture, keep.depthTexture); ready = true; } else copy(keep.depthTexture, map.depthTexture);
    const target = three.getRenderTarget(), auto = three.autoClear, sh = three.shadowMap.enabled, need = three.shadowMap.needsUpdate; three.shadowMap.needsUpdate = false; three.autoClear = false; three.setRenderTarget(map); three.render(only, sun.shadow.camera); three.setRenderTarget(target); three.autoClear = auto; three.shadowMap.needsUpdate = need; } };
}

export function peopleOf({ cfg, look, plan, jobs, town, phone, still }) {
  const group = new THREE.Group(), { three } = look, sun = look.inner.sun; plan.add(group); let kinds = null, levels = null, walkers = [], rooms = new Map(), was = null, beasts = null; const shadows = movingShadows(three, sun, look.scene, plan), facts = { people: 0, near: 0, drawn: 0 };
  const settle = j => { if (!kinds || rooms.has(j)) return; rooms.set(j, roomCast(j).map(c => new Person(c, kinds[c.kind]))); beasts?.arrive(j); };
  async function load() {
    const base = asset.replace(/[^/]*\/$/, '') + 'people-1910/', lod = await fetch(base + 'people/lod.json').then(r => { if (!r.ok) throw new Error('the people are not there: ' + r.status); return r.json(); }), g = n => picture(`${base}ground/${n}.jpg`, false, true), cloth = { col: g('rough_linen_diff'), nor: g('rough_linen_nor'), straw: g('wicker_basket_01_diff') }, made = {}, L = {};
    const { people, beasts: herd } = castOf({ cfg, town, spots: notes.outside(), less: phone ? 0.4 : 1 }); beasts = await beastsOf({ group, shade: shadows.group, herd, town, look, still });
    for (const name of KINDS) {                                                    // one after the other, so that the town stays smooth while they come
      const k = await new Kind(name, base).load(), small = await fetch(`${base}people/${name}.lod.bin`).then(r => r.arrayBuffer()), M = k.materials(cloth), full = (parts, p) => k.index(p), light = (parts, p) => new Uint32Array(small, ...parts[p]);
      for (const [m, d] of Object.values(M)) { d.polygonOffset = true; d.polygonOffsetFactor = 2; d.polygonOffsetUnits = 4; m.envMapIntensity = 0.9; }
      const set = [new Bodies(k, k.h.parts, full, M, 8), new Bodies(k, lod[name][0], light, M, 24), new Bodies(k, lod[name][1], light, M, 60), new Bodies(k, lod[name][1], light, M, 60, true)]; set.slice(0, 3).forEach(b => group.add(...b.meshes)); shadows.group.add(...set[3].meshes); made[name] = k; L[name] = set; await new Promise(r => setTimeout(r));
    }
    kinds = made; levels = L; walkers = people.map(c => new Person(c, kinds[c.kind])); for (const p of walkers) if (p.c.walk) p.put(town); for (const j of jobs()) if (j.group && j.floors) settle(j); facts.people = walkers.length;
  }
  // how many of the walkers are out: at night most people are at home
  const OUT = { day: 1, evening: 0.75, night: 0.3 };
  function move(time, camera, here, mood = 'day') {
    beasts?.move(time, camera, here); if (!kinds) { if (beasts) shadows.draw(); return; } const dt = was === null ? 0 : Math.min(0.5, Math.max(0, time - was)); was = time; camera.updateMatrixWorld(); sight.setFromProjectionMatrix(look4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); const me = { x: camera.position.x, y: -camera.position.z, z: camera.position.y - 1.6 }, inside = []; for (const [j, l] of rooms) { if (!jobs().includes(j)) { rooms.delete(j); continue; } if (j.group?.visible) inside.push(...l); }
    const out = OUT[mood] ?? 1, crowd = [...(out < 1 ? walkers.filter(p => p.r0 < out) : walkers), ...inside]; for (let left = dt; left > 1e-6; left -= 0.06) for (const p of crowd) p.step(Math.min(left, 0.06), town, walkers, me);
    for (const l of Object.values(levels)) for (const b of l) b.clear(); facts.near = facts.drawn = 0; const list = crowd.map(p => [Math.hypot(p.x - me.x, p.y - me.y, p.z - me.z), p]).sort((a, b) => a[0] - b[0]);
    for (const [d, p] of list) { if (d > FAR) break; if (d < 0.45) continue; const w = { ...p.now(), x: p.x, y: p.y, z: p.z, turn: p.turn }, [a, b, c, shade] = levels[p.c.kind]; if (d < SHADE && !here) shade.add(p, w, p.S); ball.center.set(p.x, p.z + 0.9, -p.y); ball.radius = 1.2; if (!sight.intersectsSphere(ball)) continue; facts.drawn++; if (d < NEAR && a.add(p, w, p.S)) facts.near++; else if (!(d < MIDDLE && b.add(p, w, p.S))) c.add(p, w, p.S); }
    for (const l of Object.values(levels)) for (const b of l) b.done(); shadows.draw();
  }
  return { group, arrive: settle, move, load, facts, houses: shadows.houses, people: () => walkers, beasts: () => beasts };
}
