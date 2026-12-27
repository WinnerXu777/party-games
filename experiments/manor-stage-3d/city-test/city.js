// The grey city in the light of the manor: the same lantern, mist and film as the rooms (live.js), no pictures.
// One part = streets() or canal() from map.js. It has two versions of its shapes: a fine one that is drawn, as heavy as the finished quarter is meant to be (about 300,000 triangles), and a plain one that throws the shadows.
import * as THREE from 'three';
import { lampPars, fogPars, tonePars, throws } from './live.js';
import { GATES, HERE, WATER, streets, canal } from './map.js';

/* Collects four-cornered faces. fine: how long one of their squares is */
function builder(fine) {
  const pos = [], nor = [], tone = [], idx = [], coarse = { pos: [], idx: [] }, cells = new Map(), B = 8; let ox = 0, oy = 0;
  const solids = [], walks = [], heights = [], cell = (x, y) => { const k = Math.floor(x / B) + ',' + Math.floor(y / B); let c = cells.get(k); if (!c) cells.set(k, c = []); return c; };
  /* corners in the axes of the map (x east, y north, z up), going round against the clock as seen from outside */
  const face = (a, b, c, d, t) => {
    const P = [a, b, c, d].map(p => [p[0] + ox, p[2], -(p[1] + oy)]), u = P[1].map((v, i) => v - P[0][i]), w = P[3].map((v, i) => v - P[0][i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n); if (l < 1e-6) return; for (let i = 0; i < 3; i++) n[i] /= l;
    const k = coarse.pos.length / 3; P.forEach(p => coarse.pos.push(...p)); coarse.idx.push(k, k + 1, k + 2, k, k + 2, k + 3); if (!fine) return;
    const U = Math.max(1, Math.round(Math.max(Math.hypot(...u), Math.hypot(...P[2].map((v, i) => v - P[3][i]))) / fine)), V = Math.max(1, Math.round(Math.max(Math.hypot(...w), Math.hypot(...P[2].map((v, i) => v - P[1][i]))) / fine)), at = pos.length / 3;
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) { const s = i / U, r = j / V; for (let q = 0; q < 3; q++) pos.push((P[0][q] * (1 - s) + P[1][q] * s) * (1 - r) + (P[3][q] * (1 - s) + P[2][q] * s) * r); nor.push(n[0] * 127, n[1] * 127, n[2] * 127, 0); tone.push(Math.min(255, t * 255), 0, 0, 0); }
    for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const q = at + j * (U + 1) + i, c = cell(pos[q * 3], -pos[q * 3 + 2]); c.push(q, q + 1, q + U + 2, q, q + U + 2, q + U + 1); }
  };
  return {
    solids, walks, heights, at(x, y) { ox = x; oy = y; }, walk(x0, y0, x1, y1) { walks.push([x0 + ox, y0 + oy, x1 + ox, y1 + oy]); }, solid(x0, y0, x1, y1) { solids.push([x0 + ox, y0 + oy, x1 + ox, y1 + oy]); }, height([x0, y0, x1, y1], f) { const X = ox, Y = oy; heights.push({ rect: [x0 + X, y0 + Y, x1 + X, y1 + Y], f: (x, y) => f(x - X, y - Y) }); },
    ground(x0, y0, x1, y1, t) { face([x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0], t); },
    box(x0, y0, z0, x1, y1, z1, t, { solid = true } = {}) {
      if (solid) this.solid(x0, y0, x1, y1); const p = (x, y, z) => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0];
      face(p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1), t); face(p(1, 1, 0), p(0, 1, 0), p(0, 1, 1), p(1, 1, 1), t); face(p(0, 1, 0), p(0, 0, 0), p(0, 0, 1), p(0, 1, 1), t); face(p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1), t); face(p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1), t); if (z0 > 0.01) face(p(0, 1, 0), p(1, 1, 0), p(1, 0, 0), p(0, 0, 0), t);
    },
    roof(x0, y0, x1, y1, low, high, along, t, over = 0.45) {
      const E = low - 0.15, X = along === 'x', a = X ? [x0 - 0.2, x1 + 0.2] : [y0 - 0.2, y1 + 0.2], b = X ? [y0 - over, y1 + over] : [x0 - over, x1 + over], m = (b[0] + b[1]) / 2, p = (s, r, z) => (X ? [s, r, z] : [r, s, z]), f = (...q) => face(...(X ? q : [q[1], q[0], q[3], q[2]]), t);
      f(p(a[0], b[0], E), p(a[1], b[0], E), p(a[1], m, high), p(a[0], m, high)); f(p(a[1], b[1], E), p(a[0], b[1], E), p(a[0], m, high), p(a[1], m, high)); f(p(a[1], b[0], E), p(a[0], b[0], E), p(a[0], b[1], E), p(a[1], b[1], E));
      for (const [s, k] of [[x => a[0], 1], [x => a[1], -1]]) { const q = [p(s(), b[k > 0 ? 1 : 0], E), p(s(), b[k > 0 ? 0 : 1], E), p(s(), m, high), p(s(), m, high)]; f(...q); }
    },
    done() { return { pos: new Float32Array(pos), nor: new Int8Array(nor), tone: new Uint8Array(tone), cells: [...cells.values()].filter(c => c.length), coarse }; }
  };
}

const VERT = 'in vec4 aTone; in vec3 aNor; out vec3 vW, vN; out float vT; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * aNor; vT = aTone.x; gl_Position = projectionMatrix * viewMatrix * w; }';
const LIGHT = `precision highp samplerCubeShadow; precision highp sampler2DShadow; ${lampPars} ${fogPars} ${tonePars} uniform vec4 uMore[4]; uniform vec3 uMoonDir, uMoonColor, uAmbient; uniform sampler2DShadow tShade; uniform mat4 uShade; uniform float uSky; uniform int uView;
  vec3 light(vec3 w, vec3 n){
    vec3 L = vec3(0.0032, 0.0044, 0.0068) * uSky * (0.75 + 0.25 * n.y); float m = dot(n, uMoonDir);
    if (m > 0.0) { vec3 p = (uShade * vec4(w + n * 0.05, 1.0)).xyz; float s = 1.0; if (p.x > 0.0 && p.x < 1.0 && p.y > 0.0 && p.y < 1.0) { s = 0.0; for (int i = 0; i < 4; i++) s += texture(tShade, vec3(p.xy + (vec2(i & 1, i >> 1) - 0.5) / 1400.0, p.z - 0.0015)) * 0.25; } L += uMoonColor * m * s; }
    if (uLamp.w > 0.0) { vec3 v = uLamp.xyz - w; float d2 = dot(v, v), c = dot(n, v) / sqrt(d2); L += uLampColor * uLamp.w * ((c > 0.0 ? c * lampShadow(w, n) / (d2 + 0.03) : 0.0) + 0.055 / (d2 + 2.0) * (0.75 + 0.25 * c)); }
    for (int i = 0; i < 4; i++) if (uMore[i].w > 0.0) { vec3 v = uMore[i].xyz - w; float d2 = dot(v, v), c = dot(n, v) / sqrt(d2); L += uLampColor * uMore[i].w * (max(c, 0.0) / (d2 + 0.03) + 0.055 / (d2 + 2.0)); }
    return L; }`;
/* grey, with joints: without them nothing in the dark tells how fast one walks. Paving 0.8 m, courses and planks 0.45 m, rows of tiles 0.3 m */
const FRAG = `in vec3 vW, vN; in float vT; layout(location = 0) out vec4 frag; ${LIGHT}
  float line(float x, float w){ float d = abs(fract(x) - 0.5), a = fwidth(x); return mix(1.0, smoothstep(0.5 - w - a, 0.5 - w + a, d) * -0.45 + 1.0, clamp(0.35 / max(a, 1e-4) - 0.4, 0.0, 1.0)); }
  void main(){ vec3 n = normalize(vN), w = vW; float g = 1.0; if (n.y > 0.95) g = line(w.z / 0.8, 0.02) * line(w.x / 0.8 + floor(w.z / 0.8 + 0.5) * 0.5, 0.02); else if (n.y > 0.3) g = line((abs(n.x) > abs(n.z) ? w.z : w.x) / 0.3, 0.12); else if (n.y > -0.5) g = line(w.y / 0.45, 0.02);
    vec3 c = vec3(0.98, 1.0, 1.04) * vT * vT * 1.3 * g * light(w, n); if (uView == 9) { frag = vec4(c, 1.0); return; } frag = linearToOutputTexel(vec4(film(inAir(c, w, uLamp, uLampColor)), 1.0)); }`;
const WATERF = `in vec3 vW, vN; in float vT; layout(location = 0) out vec4 frag; uniform float uTime; ${LIGHT}
  void main(){ vec3 w = vW, V = normalize(cameraPosition - w); vec2 p = w.xz; float t = uTime; vec3 n = normalize(vec3(0.020 * sin(p.x * 3.1 + t * 0.9) + 0.016 * sin(p.y * 5.3 - t * 1.3 + p.x), 1.0, 0.020 * sin(p.y * 3.7 + t * 0.7) + 0.016 * sin(p.x * 6.1 + t * 1.1)));
    float f = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0); vec3 r = reflect(-V, n), c = vec3(0.0012, 0.0024, 0.0022) * 0.4 + f * vec3(0.0030, 0.0042, 0.0070) * uSky;
    for (int i = 0; i < 5; i++) { vec4 l = i < 4 ? uMore[i] : uLamp; if (l.w <= 0.0) continue; vec3 q = l.xyz - w; float d = length(q), s = max(dot(r, q / d), 0.0); c += uLampColor * l.w * f * pow(s, 420.0) * 3.0; }
    frag = linearToOutputTexel(vec4(film(inAir(c, w, uLamp, uLampColor)), 1.0)); }`;

/* the sky over the city, with a line of far roofs. The manor's own sky is a picture taken in its courtyard: seen from here its trees would stand 40 m high */
const SKYF = `in vec3 vW, vN; in float vT; layout(location = 0) out vec4 frag; ${LIGHT}
  void main(){ vec3 d = normalize(vW - cameraPosition); float a = atan(d.x, -d.z) * 9.0, k = floor(a), r = fract(k * 0.618 + 0.31), x = abs(fract(a) - 0.5), roof = 0.085 + 0.05 * r - (0.02 + 0.04 * r) * x + 0.02 * smoothstep(0.42, 0.5, x), e = fwidth(d.y) + 1e-4; vec3 c = mix(vec3(0.0021, 0.0029, 0.0048), vec3(0.0007, 0.0010, 0.0021), sqrt(max(d.y, 0.0))) * uSky;
    c = mix(c * 0.22, c, smoothstep(roof - e, roof + e, d.y)); vec3 q = floor(d * 160.0); float s = fract(sin(dot(q, vec3(12.99, 78.23, 37.72))) * 43758.5); if (d.y > 0.2 && s > 0.9985) c += vec3(0.006) * smoothstep(0.6, 0.0, length(fract(d * 160.0) - 0.5)); frag = linearToOutputTexel(vec4(film(c), 1.0)); }`;

export function city(room) {
  const { renderer, uniforms: R } = room, U = { ...R, tShade: { value: null }, uShade: { value: new THREE.Matrix4() }, uSky: { value: 1 }, uTime: { value: 0 } }, make = f => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: VERT, fragmentShader: f, side: THREE.DoubleSide });
  const grey = make(FRAG), water = make(WATERF), plain = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), seen = new THREE.Group(), throwers = new THREE.Scene(), parts = {};
  const shape = d => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(d.pos, 3)); g.setIndex(d.idx); return g; };
  /* where the moon does not reach. The whole city stands still, so this is drawn once for each change */
  const shade = new THREE.WebGLRenderTarget(1024, 1024, { format: THREE.RedFormat, depthTexture: new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType) }); Object.assign(shade.depthTexture, { format: THREE.DepthFormat, compareFunction: THREE.LessEqualCompare, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); U.tShade.value = shade.depthTexture;
  function moon() {
    const d = R.uMoonDir.value, mid = new THREE.Vector3(-10, 0, 42), c = new THREE.OrthographicCamera(-36, 36, 22, -22, 1, 140); c.position.copy(mid).addScaledVector(d, 70); c.lookAt(mid); c.updateMatrixWorld(); c.updateProjectionMatrix(); const keep = [renderer.getRenderTarget(), renderer.autoClear], doors = Object.values(gates).map(g => g.group); doors.forEach(g => { g.visible = false; });
    renderer.autoClear = true; renderer.setRenderTarget(shade); renderer.render(throwers, c); renderer.setRenderTarget(keep[0]); renderer.autoClear = keep[1]; doors.forEach(g => { g.visible = true; }); U.uShade.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
  }
  function put(name, from, fine) {
    const t0 = performance.now(), b = builder(fine); from(b); const d = b.done(), g = new THREE.Group(), pos = new THREE.BufferAttribute(d.pos, 3), nor = new THREE.BufferAttribute(d.nor, 4, true), tone = new THREE.BufferAttribute(d.tone, 4, true); let tri = 0, bytes = d.pos.byteLength + d.nor.byteLength + d.tone.byteLength;
    for (const c of d.cells) { const q = new THREE.BufferGeometry(), i = new Uint32Array(c), box = new THREE.Box3(), v = new THREE.Vector3(); q.setAttribute('position', pos); q.setAttribute('aNor', nor); q.setAttribute('aTone', tone); q.setIndex(new THREE.BufferAttribute(i, 1)); for (const k of c) box.expandByPoint(v.fromBufferAttribute(pos, k)); q.boundingBox = box; q.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); const m = new THREE.Mesh(q, grey); m.matrixAutoUpdate = false; g.add(m); tri += c.length / 3; bytes += i.byteLength; }
    const dark = new THREE.Mesh(shape(d.coarse), plain); throwers.add(throws(dark)); seen.add(g); parts[name] = { group: g, dark, tri, bytes, solids: b.solids, walks: b.walks, heights: b.heights, took: performance.now() - t0 }; moon(); return parts[name];
  }
  function drop(name) { const p = parts[name]; if (!p) return; p.group.children.forEach(m => m.geometry.dispose()); p.dark.geometry.dispose(); seen.remove(p.group); throwers.remove(p.dark); delete parts[name]; }

  /* gates of two leaves that swing away from the manor or into it */
  const gates = {}; for (const G of GATES) {
    const along = G.y !== undefined ? 'x' : 'y', a = along === 'x' ? G.x0 : G.y0, c = along === 'x' ? G.x1 : G.y1, half = (c - a) / 2, group = new THREE.Group(), leaves = [];
    for (const s of [0, 1]) { const b = builder(0.3); b.box(s ? -half : 0, -0.05, 0.03, s ? 0 : half, 0.05, G.high, 0.2); for (const z of [0.5, G.high - 0.5]) b.box(s ? -half : 0, -0.08, z, s ? 0 : half, 0.08, z + 0.14, 0.27); const d = b.done(), q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(d.pos, 3)); q.setAttribute('aNor', new THREE.BufferAttribute(d.nor, 4, true)); q.setAttribute('aTone', new THREE.BufferAttribute(d.tone, 4, true)); q.setIndex(d.cells.flat()); const m = new THREE.Mesh(q, grey); m.position.set(s ? half * 2 : 0, 0, 0); const twin = new THREE.Mesh(shape(d.coarse), plain); throws(twin); leaves.push([m, s ? -1 : 1]); group.add(m); m.userData.twin = twin; }
    const hold = new THREE.Group(); for (const o of [group, hold]) { if (along === 'x') o.position.set(a, 0, -G.y); else { o.position.set(G.x, 0, -a); o.rotation.y = Math.PI / 2; } } for (const [m] of leaves) { m.userData.twin.position.copy(m.position); hold.add(m.userData.twin); } seen.add(group); throwers.add(hold);
    gates[G.id] = { ...G, along, group: hold, at: along === 'x' ? [(a + c) / 2, G.y] : [G.x, (a + c) / 2], solid: along === 'x' ? [a, G.y - 0.1, c, G.y + 0.1] : [G.x - 0.1, a, G.x + 0.1, c], open: false, k: 0,
      step(ms) { const to = this.open ? 1 : 0; if (this.k === to) return false; this.k += Math.sign(to - this.k) * Math.min(Math.abs(to - this.k), ms / 1400); const e = this.k * this.k * (3 - 2 * this.k); for (const [m, s] of leaves) { m.rotation.y = m.userData.twin.rotation.y = s * e * 1.5; } return true; } };
  }
  // the canal, and a friend's lantern that goes to and fro on the other side of it
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(76, 6.1).rotateX(-Math.PI / 2), water); sheet.geometry.setAttribute('aNor', sheet.geometry.attributes.normal); sheet.geometry.setAttribute('aTone', new THREE.Float32BufferAttribute(new Float32Array(16), 4)); sheet.position.set(-22, WATER, 45); seen.add(sheet);
  const friend = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.42, 0.13) })); friend.material.userData.glows = true; seen.add(friend);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 16), make(SKYF)); sky.geometry.setAttribute('aNor', sky.geometry.attributes.normal); sky.geometry.setAttribute('aTone', new THREE.Float32BufferAttribute(new Float32Array(sky.geometry.attributes.position.count * 4), 4)); sky.material.depthWrite = false; sky.renderOrder = 1; sky.frustumCulled = false; sky.onBeforeRender = (r, sc, c) => { sky.position.copy(c.position); sky.updateMatrixWorld(); }; seen.add(sky);
  put('streets', streets, 0.5);
  return {
    seen, throwers, parts, gates, sky, uniforms: U, put: () => put('canal', canal, 0.28), drop: () => { drop('canal'); moon(); }, moon,
    get solids() { return Object.values(parts).flatMap(p => p.solids).concat(Object.values(gates).filter(g => !g.open || g.k < 0.6).map(g => g.solid)); }, get walks() { return Object.values(parts).flatMap(p => p.walks); }, get heights() { return Object.values(parts).flatMap(p => p.heights); },
    step(s, on) { U.uTime.value = s % 1000; friend.visible = on && !!parts.canal; const t = Math.abs((s / 34) % 2 - 1), x = HERE[0] - 13.5 + 26 * t, y = HERE[1] - 5.6; friend.position.set(x, 1.25 + 0.03 * Math.sin(s * 5), -y); return friend.visible ? [{ x, y: friend.position.y, z: -y, w: 0.9 }] : []; }
  };
}
