// The townspeople and their animals: who stands where, who walks where to, and how a body moves. The shapes come from figures.js.
import * as THREE from 'three';
import { plan, dressed, phone, onStep, camera, normalPass } from './look.js';
import { NET, STEP } from './walk.js';
const { sin, cos, PI, hypot, atan2, max, min, floor, abs } = Math, TAU = PI * 2, near = phone ? 0 : 8, mid = phone ? 13 : 34, far = phone ? 75 : 190;
let seed = 5; const rnd = () => { seed = Math.imul(seed ^ seed >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0; return ((seed ^ seed >>> 13) >>> 0) / 4294967296; }, U = (a, b) => a + (b - a) * rnd(), one = a => a[floor(rnd() * a.length)];
const DYES = [[0.46, 0.40, 0.28], [0.24, 0.20, 0.15], [0.33, 0.085, 0.045], [0.065, 0.085, 0.14], [0.56, 0.50, 0.38], [0.20, 0.13, 0.07], [0.12, 0.15, 0.09], [0.38, 0.25, 0.10], [0.30, 0.28, 0.25]];

// ---- how a body moves. aQ: limb, stuff, dyed, skirt; aJ: the joint; iA: phase of the step, strength of the step, what one does, own time; iB: height of the hips, turn of the head, tone of the skin, size
const MOVE = `attribute vec4 aQ; attribute vec2 aJ; attribute vec4 iA; attribute vec4 iB; attribute vec3 iDye;
  void swing(inout vec3 p, inout vec3 n, vec2 j, float a) { float c = cos(a), s = sin(a); vec2 d = p.yz - j; p.yz = j + vec2(d.x * c - d.y * s, d.x * s + d.y * c); n.yz = vec2(n.y * c - n.z * s, n.y * s + n.z * c); }
  void spin(inout vec3 p, inout vec3 n, vec2 at, float a) { float c = cos(a), s = sin(a); vec2 d = p.xy - at; p.xy = at + vec2(d.x * c - d.y * s, d.x * s + d.y * c); n.xy = vec2(n.x * c - n.y * s, n.x * s + n.y * c); }
  void move(inout vec3 p, inout vec3 n, float time) {
    float part = floor(aQ.x + 0.5), ph = iA.x, w = iA.y, act = floor(iA.z + 0.5), t = time + iA.w, sh = sin(ph);
    if (act > 7.5) {
      if (part == 3.0 || part == 4.0 || part == 8.0 || part == 9.0) { float o = part == 3.0 ? 0.0 : part == 4.0 ? 3.14159 : part == 8.0 ? 4.5 : 1.36; float fold = max(0.0, cos(ph + o)) * w, lift = part < 5.0 ? 0.9 : 0.55; swing(p, n, vec2(aJ.x, aJ.y * 0.5), fold * lift * smoothstep(aJ.y * 0.58, aJ.y * 0.42, p.z)); swing(p, n, aJ, -0.36 * sin(ph + o) * w * smoothstep(aJ.y * 1.2, aJ.y * 0.85, p.z)); }
      if (part == 5.0) { float graze = act > 8.5 ? 0.0 : smoothstep(0.1, 0.7, sin(t * 0.23)) * 0.42, k = smoothstep(0.05, -0.45, p.y - aJ.x); swing(p, n, aJ, (graze + 0.05 * sin(t * 0.9) + 0.06 * sin(ph * 2.0) * w) * k); spin(p, n, vec2(0.0, aJ.x), 0.22 * sin(t * 0.31 + sin(t * 0.17) * 2.0) * k * (1.0 - w)); }
      if (part == 6.0) { float d = max(0.0, aJ.y - p.z) + 0.25 * step(aJ.y, p.z); float a = (0.30 + 0.15 * w) * sin(t * (act > 8.5 ? 7.0 : 1.7) + d * 2.0) * (0.5 + 0.5 * sin(t * 0.37)); p.x += a * d; }
      if (part == 0.0) p.x *= 1.0 + 0.012 * sin(t * 1.6);
      p.z += 0.012 * sin(ph * 2.0) * w; return; }
    float hip = iB.x, lean = act == 3.0 ? 0.17 + 0.12 * sin(t * 0.55) : act == 2.0 ? 0.24 + 0.05 * sin(t * 2.6) : 0.045 * w + 0.008 * sin(t * 1.3);
    if (part == 3.0 || part == 4.0) { float s = part == 3.0 ? 1.0 : -1.0; swing(p, n, vec2(0.0, 0.47), 1.05 * w * max(0.0, cos(ph) * s) * smoothstep(0.55, 0.40, p.z)); swing(p, n, aJ, -0.38 * s * sh * w * smoothstep(0.95, 0.80, p.z)); }
    if (part == 1.0 || part == 2.0) { float s = part == 1.0 ? 1.0 : -1.0, k = smoothstep(0.06, -0.10, p.z - aJ.y); if (act == 2.0 && part == 1.0) { float b = fract(t * 0.72); swing(p, n, aJ, -0.75 * smoothstep(0.0, 0.62, b) * (1.0 - smoothstep(0.70, 0.80, b)) * k); } else swing(p, n, aJ, (act == 1.0 ? 0.42 * s * sh * w + 0.02 * sin(t + s) : 0.03 * sin(t * 1.1 + s * 2.0) + (act == 2.0 ? 0.10 * sin(t * 4.5) : 0.0)) * k); }
    if (part == 5.0) { float k = smoothstep(-0.02, 0.08, p.z - aJ.y); spin(p, n, vec2(0.0), (iB.y + 0.12 * sin(t * 0.43 + 2.0 * sin(t * 0.21))) * k); swing(p, n, aJ, (0.05 * sin(t * 0.7) + (act == 2.0 ? 0.22 : 0.0)) * k); }
    if (part == 7.0) p.z += 0.018 * sin(ph * 2.0 + abs(p.y)) * w;
    if (aQ.w > 0.5) { float d = clamp((0.96 - p.z) / 0.9, 0.0, 1.0), s = mix(-1.0, 1.0, smoothstep(-0.10, 0.10, p.x)), go = -s * sh * w * 0.33 * d; p.y += go * (p.y * go > 0.0 ? 1.0 : 0.35) + 0.05 * d * d * w; p.x += 0.010 * sin(t * 1.7 + p.z * 5.0) * d; n.z += go * 0.8 * sign(n.y) * -1.0; }
    else if (part != 3.0 && part != 4.0) swing(p, n, vec2(0.0, hip), lean * smoothstep(hip - 0.02, hip + 0.16, p.z));
    p.z -= 0.040 * w * abs(sh) * step(0.6, hip); }`;
const uTime = { value: 0 }, bend = s => { s.uniforms.uTime = uTime; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime;\n${MOVE}`).replace('#include <begin_vertex>', `vec3 moved = position, bent = vec3(0.0, 0.0, 1.0); move(moved, bent, uTime); vec3 transformed = moved;`); };
const mat = dressed(MOVE, { vhead: 'varying float vStuff;', bend: 'transformed = moved; vStuff = aQ.y; vTint.rgb *= mix(vec3(1.0), iDye, aQ.z); if (aQ.y > 0.5 && aQ.y < 1.5) vTint.rgb *= iB.z;' });
const shade = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); shade.onBeforeCompile = bend; if (normalPass) normalPass.onBeforeCompile = s => { s.uniforms.uTime = uTime; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n#ifdef USE_INSTANCING\nuniform float uTime;\n${MOVE}\n#endif`).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n#ifdef USE_INSTANCING\nvec3 moved = position; move(moved, objectNormal, uTime);\n#endif').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\ntransformed = moved;\n#endif'); };

// ---- one shape for all who look alike, in three finenesses that are made when they are first needed
const kinds = new Map(), MOST = 96; export const everyone = [];
let ask = null;
function kindOf(spec) { const key = JSON.stringify(spec); if (!kinds.has(key)) kinds.set(key, { spec, lod: [null, null, null], due: [0, 0, 0] }); return kinds.get(key); }
function build(m) {
  const g = new THREE.BufferGeometry(), a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d, w, norm)); a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true); a('aQ', m.q, 4); a('aJ', m.j, 2); g.setIndex(new THREE.BufferAttribute(m.f, 1));
  for (const [n, w] of [['iA', 4], ['iB', 4], ['iDye', 3]]) { const q = new THREE.InstancedBufferAttribute(new Float32Array(MOST * w), w); q.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, q); }
  const o = new THREE.InstancedMesh(g, mat, MOST); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.customDepthMaterial = shade; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.count = 0; o.visible = false; o.name = 'folk'; plan.add(o); return o;
}
const asked = new Set();
function need(k, l) { if (k.lod[l] || k.due[l]) return; k.due[l] = 1; const q = ask({ what: 'figure', spec: k.spec, fine: [1, 0.5, 0.24][l] }).then(r => { k.lod[l] = build(r.m); asked.delete(q); }); asked.add(q); }
export const settle = async () => { folkStep(0, 0); while (asked.size) await Promise.all([...asked]); folkStep(0, 0); };
/** adds someone: x, y, z, a (where to), and how they look */
function add(o) { const animal = !!o.kind, spec = animal ? { kind: o.kind } : { pose: o.pose, rank: o.rank || 0, holds: o.holds || null, woman: !!o.woman, old: !!o.old }; const f = { ...o, k: kindOf(spec), animal, tone: U(0.80, 1.12), t0: U(0, 60), ph: 0, w: 0, yaw: 0, hip: o.pose === 'kneel' ? 0.38 : 0.90, act: animal ? (o.kind === 'dog' ? 9 : 8) : { walk: 1, work: 2, bow: 3 }[o.pose] || 0, size: o.size || 1 }; everyone.push(f); return f; }
/** those who stand, kneel and work in one place; the folk noted by the parts */
export function people(list, how) { ask = how; for (const p of list) { const plainly = !p.kind && !p.rank && ['stand', 'carry', 'kneel'].includes(p.pose) && p.holds !== 'pole'; add({ ...p, woman: plainly && rnd() < 0.5, old: plainly && rnd() < 0.2 }); } }

// ---- the walkers
let ways = null; const walkers = [], { S, X, Y, W, H } = NET, at = (x, y) => Math.round((y - Y) / S) * W + Math.round((x - X) / S);
export let crowd = () => walkers.length;
/** lets the walkers out. ways: from the net in walk.js; ground: the height of the floor */
export function letOut(w, ground) {
  ways = w; ways.ground = ground; const n = phone ? 24 : 84; if (!w.goals.length) return;
  for (let i = 0; i < n; i++) { const dog = i % 14 === 13, rank = dog ? 0 : rnd() < 0.14 ? 1 + (rnd() < 0.3) : 0, woman = rnd() < (rank ? 0.35 : 0.48), holds = dog || rank ? null : rnd() < 0.40 ? (woman ? one(['basket', 'jar']) : one(['yoke', 'yoke', 'basket', 'jar'])) : null, pose = holds && holds !== 'yoke' ? 'carry' : 'walk';
    const from = one(w.goals), to = one(w.goals), f = add({ kind: dog ? 'dog' : undefined, x: from.at[0], y: from.at[1], z: from.at[2], a: U(0, TAU), pose, rank, holds, woman, old: !holds && rnd() < 0.15, dye: dog ? one([[0.26, 0.16, 0.08], [0.10, 0.07, 0.05], [0.40, 0.33, 0.24]]) : (d => d.map(v => v * U(0.85, 1.15)))(one(DYES)), size: dog ? U(0.85, 1.1) : woman ? U(0.90, 0.98) : U(0.96, 1.05) });
    Object.assign(f, { to, pace: dog ? U(1.0, 1.7) : U(0.95, 1.4) * (holds ? 0.85 : 1), speed: 0, wait: 0, stuck: 0, home: i }); let c = at(f.x, f.y), m = floor(U(0, 700)); while (m-- && to.way[c] < 8) { const [a, b] = STEP[to.way[c]]; c += b * W + a; } f.x = X + (c % W) * S; f.y = Y + floor(c / W) * S; f.z = ways.z[c]; walkers.push(f); }
}
let late = false; export const setLate = v => { late = v; };
function walk(f, dt, me) {
  const c = at(f.x, f.y), d = f.to.way[c]; f.yaw *= 1 - min(1, dt * 2);
  if (f.wait > 0) { f.wait -= dt; f.speed += (0 - f.speed) * min(1, dt * 6); if (f.face !== undefined) { let q = (f.face - f.a + PI * 3) % TAU - PI; f.a += q * min(1, dt * 2.5); } if (f.wait <= 0) { f.to = one(ways.goals); f.stuck = 0; } }
  else if (d === 8 || d === 255 || f.near) { f.near = false;  f.wait = d === 8 ? (late ? U(20, 60) : U(4, 18)) : 0.4; f.face = f.a + U(-1.5, 1.5); }
  else {
    let q = c, k = 0, tx = 0, ty = 0; while (k < 5 && f.to.way[q] < 8) { const [a, b] = STEP[f.to.way[q]]; q += b * W + a; k++; const x = X + (q % W) * S, y = Y + floor(q / W) * S; tx += x; ty += y; } if (f.to.way[q] === 8 && k <= f.home % 5) f.near = true; tx /= k; ty /= k;   // the middle of the next steps: rounds the corners
    let gx = tx - f.x, gy = ty - f.y, l = hypot(gx, gy) || 1, go = f.pace * (late ? 0.9 : 1); gx /= l; gy /= l;
    for (const o of walkers) { if (o === f) continue; const ox = o.x - f.x, oy = o.y - f.y, r = hypot(ox, oy); if (r > 1.3 || abs(o.z - f.z) > 1) continue; const ahead = (ox * gx + oy * gy) / (r || 1); const push = (1.3 - r) * 0.9; gx -= ox / (r + 0.05) * push - gy * 0 ; gy -= oy / (r + 0.05) * push; if (ahead > 0.2) { gx += gy * 0.45; gy -= gx * 0.45; if (r < 0.62 && f.home > o.home) go *= 0.15; } }
    { const ox = me[0] - f.x, oy = me[1] - f.y, r = hypot(ox, oy); if (r < 1.5 && abs(me[2] - 1.66 - f.z) < 1.2) { if (r < 0.95 && ox * gx + oy * gy > 0) go = 0; else { gx -= ox / r * 0.7; gy -= oy / r * 0.7; } } }
    const want = atan2(gx, -gy); let q2 = (want - f.a + PI * 5) % TAU - PI; const turn = max(-3.4 * dt, min(3.4 * dt, q2 * min(1, dt * 7))); f.a += turn; go *= max(0.12, cos(min(1.4, abs(q2))));
    f.speed += (go - f.speed) * min(1, dt * 4); let m = f.speed * dt; const ways2 = [[sin(f.a), -cos(f.a)], [(tx - f.x) / l, (ty - f.y) / l]]; if (f.stuck > 0.8) { const [a, b] = STEP[d], nx = X + (c % W + a) * S - f.x, ny = Y + (floor(c / W) + b) * S - f.y, q = hypot(nx, ny) || 1; ways2.unshift([nx / q, ny / q]); f.speed = max(f.speed, 0.5 * (go > 0 ? 1 : 0)); } let done = false;
    for (const [a, b] of ways2) { const x = f.x + a * m, y = f.y + b * m, z = ways.z[at(x, y)]; if (!Number.isNaN(z) && abs(z - ways.z[c]) < 0.63 && f.to.way[at(x, y)] !== 255) { f.x = x; f.y = y; done = true; break; } }
    { const i = at(f.x, f.y); if (i !== f.cell) { f.cell = i; f.stuck = 0; } else f.stuck += dt; } if (f.stuck > 2.5) { f.stuck = 0; f.speed = 0; f.wait = U(2, 6); f.face = f.a + PI * U(0.6, 1.4); }
    f.ph += m / (f.animal ? 0.62 : 1.36) / f.size * TAU; }
  for (const o of walkers) if (o !== f) { const ox = f.x - o.x, oy = f.y - o.y, r = hypot(ox, oy); const apart = f.holds || o.holds ? 0.95 : 0.62; if (r < apart && abs(o.z - f.z) < 1) { const k = (apart - r) * min(1, dt * 3) / (r + 0.02), x = f.x + (ox || 0.01 * (f.home - o.home)) * k, y = f.y + (oy || 0.004) * k; if (!Number.isNaN(ways.z[at(x, y)]) && abs(ways.z[at(x, y)] - ways.z[c]) < 0.63) { f.x = x; f.y = y; } } }
  const z = ways.ground(f.x, f.y, f.z + 0.05); f.z += (z - f.z) * min(1, dt * 10); f.w += (min(1, f.speed / 0.8) - f.w) * min(1, dt * 6);
}
const M = new THREE.Matrix4(), R = new THREE.Matrix4();
/** moves everyone and hands the nearest ones to the picture in the right fineness */
export function folkStep(dt, t) {
  uTime.value = t; const p = camera.position, me = [p.x, -p.z, p.y]; if (ways && dt) for (const f of walkers) walk(f, dt, me);
  for (const k of kinds.values()) for (const o of k.lod) if (o) o.count = 0;
  for (const [n, f] of everyone.entries()) {
    if (late && f.home !== undefined && f.home % 3 === 0) continue; let x = f.x, y = f.y, z = f.z, a = f.a; if (f.on) { const q = f.on.position, r = f.on.rotation.z; x = q.x + cos(r) * f.x - sin(r) * f.y; y = q.y + sin(r) * f.x + cos(r) * f.y; z = q.z + f.z; a += r; }
    const e = hypot(x - me[0], y - me[1], z - me[2]); if (e > far) continue; let l = e < near ? 0 : e < mid ? 1 : 2; need(f.k, l); if (!f.k.lod[l]) l = [1, 2, 0].concat(2, 1).find(q => f.k.lod[q]) ?? -1; if (l < 0) continue; const o = f.k.lod[l], i = o.count; if (i >= MOST) continue; o.count++;
    if (!f.animal && e < 3.4 && e > 0.4 && f.act !== 2 && f.act !== 3) { let q = (atan2(me[0] - x, -(me[1] - y)) - a + PI * 5) % TAU - PI; const g = abs(q) < 1.9 ? max(-1, min(1, q)) : 0; f.yaw += (g - f.yaw) * min(1, dt * 3 || 1); } else f.yaw *= 1 - min(1, dt * 2);
    const c = cos(a) * f.size, s = sin(a) * f.size, m = o.instanceMatrix.array, j = i * 16; m[j] = c; m[j + 1] = s; m[j + 2] = 0; m[j + 3] = 0; m[j + 4] = -s; m[j + 5] = c; m[j + 6] = 0; m[j + 7] = 0; m[j + 8] = 0; m[j + 9] = 0; m[j + 10] = f.size; m[j + 11] = 0; m[j + 12] = x; m[j + 13] = y; m[j + 14] = z; m[j + 15] = 1;
    const g = o.geometry.attributes, A = g.iA.array, B = g.iB.array, d = g.iDye.array, i4 = i * 4; A[i4] = f.ph % TAU; A[i4 + 1] = f.w; A[i4 + 2] = f.act; A[i4 + 3] = f.t0; B[i4] = f.hip; B[i4 + 1] = f.yaw; B[i4 + 2] = f.tone; B[i4 + 3] = f.size; d[i * 3] = f.dye[0]; d[i * 3 + 1] = f.dye[1]; d[i * 3 + 2] = f.dye[2];
  }
  for (const k of kinds.values()) for (const o of k.lod) if (o) { o.visible = o.count > 0; if (o.count) { const g = o.geometry.attributes; for (const q of [o.instanceMatrix, g.iA, g.iB, g.iDye]) { q.clearUpdateRanges(); q.addUpdateRange(0, o.count * q.itemSize); q.needsUpdate = true; } } }
}
/** someone who rides on a boat or a wagon */
export const ride = (on, o) => add({ on, ...o });
