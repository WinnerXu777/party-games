// Everything that is alive in the house: friends in robes and veiled hats, the copy among them, the gate, the place cards, the sleeve behind the curtain,
// the audience of that night, and the face. All of it is lit by the same lanterns as the pictures.
import * as THREE from 'three';
import { LIGHT, LAMPS, clamp, lerp, wrap } from './house.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);                                // three.js: x east, y up, z south
const VERT = 'varying vec3 w, n; varying vec2 vUv; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; n = mat3(modelMatrix) * normal; vUv = uv; gl_Position = projectionMatrix * viewMatrix * p; }';
/* A surface lit by the lanterns. glow: how much it shines by itself. map: a picture on it (its transparent parts are left out). */
export function cloth(color, o = {}) {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: !!o.alpha, depthWrite: !o.alpha || !!o.map || !!o.gauze,
    uniforms: { ...LIGHT.uniforms, c: { value: new THREE.Color(color) }, glow: { value: o.glow || 0 }, alpha: { value: o.alpha || 1 }, map: { value: o.map || null }, hasMap: { value: o.map ? 1 : 0 }, folds: { value: o.folds || 0 }, gauze: { value: o.gauze || 0 } },
    vertexShader: VERT,
    fragmentShader: `${LIGHT.glsl} varying vec3 w, n; varying vec2 vUv; uniform vec3 c; uniform float glow, alpha, hasMap, folds, gauze; uniform sampler2D map;
      void main(){ vec4 t = hasMap > 0.5 ? texture2D(map, vUv) : vec4(1.0); if (t.a < 0.35 && hasMap > 0.5) discard; vec3 k = normalize(n); vec3 e = normalize(cameraPosition - w); if (dot(k, e) < 0.0) k = -k;
        float u = vUv.x * 6.2832, f = sin(u * 9.0 + sin(vUv.y * 5.0) * 0.8) * 0.5 + sin(u * 23.0 + vUv.y * 3.0) * 0.28 + sin(u * 4.0 - vUv.y * 2.0) * 0.3, wv = fract(sin(dot(floor(vec2(vUv.x * 520.0, vUv.y * 340.0)), vec2(12.9898, 78.233))) * 43758.5);
        t.rgb *= 1.0 - folds * (0.30 - 0.30 * f + 0.14 * wv);
        vec3 L = mix(lampLight(w, k, 0.18), vec3(1.0, 0.60, 0.32) * (0.13 + 0.75 * max(dot(k, normalize(vec3(0.0, 3.4, -7.0) - w)), 0.0) + 0.10 * max(k.y, 0.0) + 0.85 * pow(1.0 - abs(dot(k, e)), 2.6)), uMurder); vec3 b = c * t.rgb; gl_FragColor = vec4(mix(seen(b, L, w), b, clamp(glow, 0.0, 1.0)) * (1.0 + max(glow - 1.0, 0.0)), alpha * (hasMap > 0.5 ? t.a : 1.0) * mix(1.0, 0.62 + 0.50 * pow(1.0 - abs(dot(k, e)), 1.4) + 0.10 * f, gauze)); }` });
}
/* The paper of a lantern: brightest in front of the flame, red at the edges, with its bamboo ribs. */
export function paper(tint = '#ff8a35') {
  return new THREE.ShaderMaterial({ userData: { glows: true }, uniforms: { c: { value: new THREE.Color(tint) }, glow: { value: 1 }, ...LIGHT.uniforms }, vertexShader: VERT,
    fragmentShader: `${LIGHT.glsl} varying vec3 w, n; varying vec2 vUv; uniform vec3 c; uniform float glow;
      void main(){ vec3 k = normalize(n), e = normalize(cameraPosition - w); float f = clamp(abs(dot(k, e)), 0.0, 1.0), h = vUv.y - 0.42, core = pow(f, 2.2) * exp(-h * h * 11.0), rib = smoothstep(0.0, 0.16, abs(sin(vUv.x * 3.14159 * 14.0)));
        vec3 on = (mix(vec3(0.36, 0.035, 0.008), c * vec3(0.95, 0.72, 0.6), smoothstep(0.0, 0.75, f * (1.0 - 1.6 * h * h))) + vec3(1.0, 0.56, 0.20) * core * 0.85) * (0.80 + 0.20 * rib);
        vec3 off = seen(vec3(0.30, 0.17, 0.10) * (0.75 + 0.25 * rib), lampLight(w, k, 0.18), w); gl_FragColor = vec4(mix(off, on * max(glow, 0.0), step(0.001, glow)), 1.0); }` });
}
let haloMap = null;                                                                // the light a lantern hangs in the damp air
export function halo(size) {
  if (!haloMap) { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,150,60,.55)'); g.addColorStop(0.25, 'rgba(255,120,40,.22)'); g.addColorStop(0.6, 'rgba(255,100,30,.055)'); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); haloMap = new THREE.CanvasTexture(cv); haloMap.colorSpace = THREE.SRGBColorSpace; }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloMap, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.set(size, size, 1); s.renderOrder = 4; s.frustumCulled = false; return s;
}
function mesh(geo, mat, x = 0, y = 0, z = 0, parent) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.frustumCulled = false; if (parent) parent.add(m); return m; }
function lathe(points, seg, fold = 0) {                                           // a turned shape whose hem falls in folds
  const g = new THREE.LatheGeometry(points.map(p => new THREE.Vector2(...p)), seg), a = g.getAttribute('position');
  if (fold) { for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), t = Math.atan2(z, x), k = 1 + fold * clamp(1 - y / 1.1, 0, 1) * (Math.sin(t * 9) * 0.6 + Math.sin(t * 5 + 1) * 0.4); a.setX(i, x * k); a.setZ(i, z * k); } g.computeVertexNormals(); }
  return g;
}
const GEO = {
  robe: lathe([[0.345, 0.02], [0.315, 0.22], [0.25, 0.7], [0.205, 0.98], [0.20, 1.06], [0.235, 1.25], [0.215, 1.38], [0.13, 1.46], [0.065, 1.50], [0.06, 1.56]], 54, 0.13),
  sash: lathe([[0.213, 0.97], [0.218, 1.0], [0.214, 1.09], [0.207, 1.10]], 40), sleeve: new THREE.CylinderGeometry(0.062, 0.125, 0.52, 20, 4, true), hand: new THREE.SphereGeometry(0.042, 12, 10),
  head: new THREE.SphereGeometry(0.112, 24, 18), hat: lathe([[0.355, 1.735], [0.30, 1.755], [0.16, 1.815], [0.06, 1.875], [0.045, 1.91], [0, 1.915]], 44), veil: lathe([[0.30, 1.20], [0.315, 1.35], [0.318, 1.55], [0.325, 1.755]], 44, 0),
  pole: new THREE.CylinderGeometry(0.0065, 0.0065, 0.56, 6), lamp: lathe([[0.03, -0.135], [0.085, -0.11], [0.115, -0.05], [0.12, 0], [0.115, 0.05], [0.085, 0.11], [0.03, 0.135]], 24), cap: new THREE.CylinderGeometry(0.045, 0.045, 0.025, 14), tassel: new THREE.ConeGeometry(0.022, 0.16, 8),
  bun: new THREE.SphereGeometry(0.075, 14, 12), skull: new THREE.SphereGeometry(0.125, 20, 16), disc: new THREE.CircleGeometry(0.42, 28)
};
{ const a = GEO.veil.getAttribute('position'); for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), t = Math.atan2(z, x), k = 1 + 0.028 * Math.sin(t * 13); a.setX(i, x * k); a.setZ(i, z * k); } GEO.veil.computeVertexNormals(); }

export function label(lines, o = {}) {                                            // words on a transparent picture; lines: [{ t, size, font, color }]
  const cv = document.createElement('canvas'), W = o.w || 512, H = o.h || 160; cv.width = W; cv.height = H; const c = cv.getContext('2d');
  if (o.paint) o.paint(c, W, H); let y = o.y || 0; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const l of lines) { let s = l.size; const f = l.font || '"Noto Serif SC","Crimson Pro",serif'; do c.font = `${l.weight || 600} ${s}px ${f}`; while (c.measureText(l.t).width > W * (l.fit || 0.92) && (s -= 2) > 12); y += l.size * 0.62; if (l.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.9)'; c.shadowBlur = 10; } else c.shadowBlur = 0; c.fillStyle = l.color || '#F4EBD9'; c.fillText(l.t, W / 2, y); y += l.size * 0.62 + (l.gap || 0); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

/* A friend, or what looks like one. put() places it, look() dresses it. */
export function figure(slot) {
  const sc = new THREE.Scene(), g = new THREE.Group(), body = new THREE.Group(), arm = new THREE.Group(); sc.userData.casts = true; sc.add(g); g.add(body);
  const M = { robe: cloth('#5a6474', { folds: 1 }), sash: cloth('#a33'), skin: cloth('#cfae90'), hat: cloth('#6e5636', { folds: 0.7 }), veil: cloth('#ddd', { alpha: 0.92, gauze: 1, folds: 0.6 }), lamp: paper(), dark: cloth('#1c120c'), shade: new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.45, depthWrite: false }) };
  const disc = mesh(GEO.disc, M.shade, 0, 0.015, 0, g); disc.rotation.x = -Math.PI / 2;
  mesh(GEO.robe, M.robe, 0, 0, 0, body); mesh(GEO.sash, M.sash, 0, 0, 0, body); mesh(GEO.head, M.dark, 0, 1.62, 0, body);
  const l = mesh(GEO.sleeve, M.robe, -0.235, 1.08, -0.06, body); l.rotation.set(0.34, 0, -0.10); mesh(GEO.hand, M.skin, -0.25, 0.81, -0.15, body);
  arm.position.set(0.20, 1.31, -0.02); body.add(arm); const s = mesh(GEO.sleeve, M.robe, 0, -0.23, 0, arm); s.scale.set(0.92, 1, 0.92); mesh(GEO.hand, M.skin, 0, -0.50, 0, arm);
  const rod = new THREE.Group(); rod.position.set(0, -0.50, 0); arm.add(rod); mesh(GEO.pole, M.dark, 0, 0, -0.24, rod).rotation.x = Math.PI / 2;
  const hang = new THREE.Group(); hang.position.set(0, 0, -0.50); rod.add(hang); const flame = mesh(GEO.lamp, M.lamp, 0, -0.19, 0, hang), air = halo(1.25); flame.add(air); mesh(GEO.cap, M.dark, 0, -0.05, 0, hang); mesh(GEO.cap, M.dark, 0, -0.33, 0, hang); const tas = mesh(GEO.tassel, M.sash, 0, -0.42, 0, hang); tas.rotation.x = Math.PI;
  mesh(GEO.hat, M.hat, 0, 0, 0, body); const veil = mesh(GEO.veil, M.veil, 0, 0, 0, body); veil.renderOrder = 2;
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: true, depthWrite: false })); tag.scale.set(0.86, 0.27, 1); tag.position.y = 2.14; tag.renderOrder = 3; g.add(tag);
  const f = { sc, g, on: false, x: 0, y: 0, a: 0, tx: 0, ty: 0, ta: 0, z: 0, up: 0, tup: 0, lit: true, walk: 0, stride: 0, name: '', color: '', slot, seated: 0, bow: 0, fresh: true, flicker: true, tag,
    dress(name, color) { if (name === f.name && color === f.color) return; f.name = name; f.color = color; const c = new THREE.Color(color), h = {}; c.getHSL(h); M.sash.uniforms.c.value.setHSL(h.h, Math.min(1, h.s * 1.05), 0.40); M.robe.uniforms.c.value.setHSL(h.h, h.s * 0.42, 0.17); M.veil.uniforms.c.value.setHSL(h.h, h.s * 0.22, 0.40);
      if (tag.material.map) tag.material.map.dispose(); tag.material.map = label([{ t: name, size: 74, color }], { w: 512, h: 160, y: 22 }); tag.material.needsUpdate = true; },
    move(x, y, a) { f.tx = x; f.ty = y; f.ta = a; if (f.fresh || Math.hypot(x - f.x, y - f.y) > 6) { f.x = x; f.y = y; f.a = a; f.fresh = false; } },
    /* glide towards the last place we heard of; returns true when a foot comes down */
    step(dt, t, floorZ, eye) {
      const k = 1 - Math.exp(-dt / 0.19), px = f.x, py = f.y; f.x += (f.tx - f.x) * k; f.y += (f.ty - f.y) * k; f.a = wrap(f.a + wrap(f.ta - f.a) * k); f.up += (f.tup - f.up) * (1 - Math.exp(-dt / 0.13));
      const d = Math.hypot(f.x - px, f.y - py), v = clamp(d / Math.max(dt, 1e-3) / 2, 0, 1); f.walk += (v - f.walk) * Math.min(1, dt * 7); const was = Math.floor(f.stride / 0.78); f.stride += d; f.z = floorZ(f.x, f.y);
      g.position.set(f.x, f.z - 0.42 * f.seated, -f.y); g.rotation.y = -f.a; body.position.y = Math.abs(Math.sin(f.stride * Math.PI / 0.78)) * 0.028 * f.walk; body.rotation.z = Math.sin(f.stride * Math.PI / 0.78) * 0.022 * f.walk; body.rotation.x = -0.05 * f.walk - 0.62 * f.bow;
      arm.rotation.set(lerp(0.62, 2.35, f.up) + 0.05 * Math.sin(t * 1.3 + slot), 0, lerp(0.16, 0.05, f.up)); rod.rotation.x = -arm.rotation.x + lerp(0.15, 0.55, f.up); hang.rotation.x = -rod.rotation.x - arm.rotation.x + 0.10 * f.walk * Math.sin(f.stride * 5); hang.rotation.z = 0.05 * Math.sin(t * 1.7 + slot * 2);
      const gut = f.flicker ? 0.93 + 0.05 * Math.sin(t * 9.1 + slot * 4) + 0.04 * Math.sin(t * 15.7 + slot) : 1; M.lamp.uniforms.glow.value = f.lit ? 1.15 * gut : 0; air.visible = f.lit;
      g.updateMatrixWorld(true); const L = LIGHT.lamp.value[slot]; if (f.on && f.lit) { const p = V(0, 0, 0).applyMatrix4(flame.matrixWorld); L.set(p.x, p.y, p.z, 4.6 * gut * (1 + 0.5 * f.up)); } else L.w = 0;
      const e = eye ? Math.hypot(f.x - eye.x, f.y - eye.y) : 5, s2 = clamp(e / 4.5, 0.55, 1.9); tag.scale.set(0.86 * s2, 0.27 * s2, 1); tag.position.y = 2.02 + 0.13 * s2; tag.material.opacity = f.tagged === false ? 0 : clamp((13 - e) / 4, 0, 1) * (f.lit ? 0.95 : 0.35);
      body.visible = disc.visible = e > 0.85; if (eye && f.on) { const p = flame.matrixWorld.elements; hang.visible = Math.hypot(p[12] - eye.x, p[14] + eye.y) > 0.5; }     // nobody wants to look out through a friend's hat
      return Math.floor(f.stride / 0.78) !== was;
    },
    hide() { f.on = false; f.fresh = true; LIGHT.lamp.value[slot].w = 0; } };
  return f;
}

/* The two leaves of the garden gate and the row of small lamps over it, one for each guest the house expects. */
export function gateDoor(guests) {
  const sc = Object.assign(new THREE.Scene(), { userData: { casts: true } }), W = 2.07, H = 2.56, leaf = document.createElement('canvas'); leaf.width = 512; leaf.height = 640; const c = leaf.getContext('2d');
  c.fillStyle = '#6d1510'; c.fillRect(0, 0, 512, 640); for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(0,0,0,${0.05 + 0.05 * (i % 2)})`; c.fillRect(i * 86, 0, 84, 640); c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(i * 86 + 83, 0, 3, 640); }
  for (let i = 0; i < 900; i++) { c.fillStyle = Math.random() < 0.5 ? 'rgba(0,0,0,.10)' : 'rgba(190,90,60,.07)'; c.fillRect(Math.random() * 512, Math.random() * 640, 1 + Math.random() * 2, 20 + Math.random() * 90); }
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { const X = 60 + x * 98, Y = 70 + y * 122, r = c.createRadialGradient(X - 6, Y - 7, 2, X, Y, 21); r.addColorStop(0, '#f0c873'); r.addColorStop(0.5, '#a87528'); r.addColorStop(1, '#3a2208'); c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.arc(X + 4, Y + 5, 22, 0, 7); c.fill(); c.fillStyle = r; c.beginPath(); c.arc(X, Y, 20, 0, 7); c.fill(); }
  const tex = new THREE.CanvasTexture(leaf); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; const m = cloth('#ffffff', { map: tex }), ring = cloth('#b98a3c'), geo = new THREE.BoxGeometry(W, H, 0.07), tor = new THREE.TorusGeometry(0.10, 0.013, 8, 24);
  const L = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(s * 2.09, 0, 11.2); sc.add(h); mesh(geo, m, -s * W / 2, H / 2 + 0.02, 0, h); for (const z of [-0.055, 0.055]) mesh(tor, ring, -s * (W - 0.20), 1.18, z, h); return h; });
  const lamps = Array.from({ length: guests }, (_, i) => { const mt = cloth('#ff9340'), x = (i - (guests - 1) / 2) * 0.46; mesh(GEO.lamp, mt, x, 2.33, 11.42, sc).scale.set(0.8, 0.8, 0.8); mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.16, 5), ring, x, 2.51, 11.42, sc); return { mt, v: 0, to: 0 }; });
  return { sc, open: 0, to: 0, lamps, step(dt) { this.open += clamp(this.to - this.open, -dt / 2.6, dt / 2.6); const e = this.open * this.open * (3 - 2 * this.open); L[0].rotation.y = e * 1.72; L[1].rotation.y = -e * 1.72; for (const q of lamps) { q.v += (q.to - q.v) * Math.min(1, dt * 5); q.mt.uniforms.glow.value = q.v * 1.6; q.mt.uniforms.c.value.set(q.v > 0.05 ? '#ff9340' : '#4a3426'); } } };
}

/* A card standing on each tea table. It turns towards whoever reads it. */
export function placeCards(list) {
  const sc = new THREE.Scene(), cards = list.map(({ x, y, big, small, red }) => {
    const t = label([{ t: big, size: red ? 118 : 168, font: '"Ma Shan Zheng","Noto Serif SC",serif', weight: 400, color: red ? '#8e1a14' : '#23140f', shadow: false }, { t: small, size: 46, color: red ? '#8e1a14' : '#4a3020', shadow: false }], { w: 256, h: 340, y: red ? 40 : 14, paint(c, W, H) { c.fillStyle = '#e9d9b4'; c.fillRect(4, 4, W - 8, H - 8); for (let i = 0; i < 240; i++) { c.fillStyle = `rgba(110,70,30,${Math.random() * 0.07})`; c.fillRect(Math.random() * W, Math.random() * H, Math.random() * 40, 2); } c.strokeStyle = red ? '#8e1a14' : '#7a4a20'; c.lineWidth = 6; c.strokeRect(14, 14, W - 28, H - 28); } });
    const m = mesh(new THREE.PlaneGeometry(0.40, 0.53), cloth('#fff', { map: t }), x, 1.10, -y, sc); m.material.uniforms.map.value.wrapS = THREE.ClampToEdgeWrapping; return m; });
  return { sc, step(eye) { for (const m of cards) m.rotation.y = Math.atan2(eye.x - m.position.x, -eye.y - m.position.z); } };
}

/* A long white sleeve that comes out from behind one of the two stage curtains, feels about, and goes back. */
export function sleeve() {
  const sc = new THREE.Scene(), N = 40, geo = new THREE.PlaneGeometry(1, 0.34, N, 5), base = geo.getAttribute('position').array.slice(), m = cloth('#e8e6df'), s = mesh(geo, m, 0, 0, 0, sc), hand = mesh(new THREE.SphereGeometry(0.045, 12, 10), cloth('#dfe0da'), 0, 0, 0, sc); hand.scale.set(1.7, 0.8, 0.9);
  let side = -1, t = 99; return { sc, get on() { return t < 6; }, start(door) { side = door ? 1 : -1; t = 0; },
    step(dt) { t += dt; if (t >= 6) return; const out = Math.sin(clamp(t / 6, 0, 1) * Math.PI) ** 0.6, a = geo.getAttribute('position');
      for (let i = 0; i < a.count; i++) { const u = base[i * 3] + 0.5, v = base[i * 3 + 1], r = u * 1.15 * out, sag = -0.42 * u * u * out + 0.05 * Math.sin(t * 2.1 + u * 5) * u; a.setXYZ(i, side * 2.62 - side * r * 0.55, 1.02 + 1.55 + v * (0.7 + 0.5 * u) + sag, -10.22 + r + 0.05 * Math.sin(v * 22 + u * 9)); }
      a.needsUpdate = true; geo.computeVertexNormals(); const e = 1.15 * out; hand.position.set(side * 2.62 - side * e * 0.55, 1.02 + 1.55 - 0.42 * out + 0.05 * Math.sin(t * 2.1 + 5), -10.22 + e + 0.03); hand.visible = out > 0.35; } };
}

/* The front row on the night of the murder: people who sit very straight, seen from behind, until they turn their heads. */
export function audience(tables, faceMap) {
  const sc = Object.assign(new THREE.Scene(), { userData: { casts: true } }), robes = ['#e4dfd2', '#cfc8ba', '#b9b2a6', '#ddd6c4'].map(c => cloth(c, { folds: 0.9 })), hair = cloth('#0b090a'), face = cloth('#fff', { map: faceMap, glow: 0.5 }), heads = [], fp = new THREE.PlaneGeometry(0.30, 0.375);
  tables.forEach((t, i) => [[0, -0.74], [-0.74, 0], [0.74, 0]].forEach(([dx, dy], k) => { const g = new THREE.Group(); g.position.set(t.x + dx, 0, -(t.y + dy)); sc.add(g); const b = mesh(GEO.robe, robes[(i + k) % 4], 0, -0.36, 0, g); b.scale.set(1.08, 1, 1.08);
    const h = new THREE.Group(); h.position.y = 1.25; g.add(h); mesh(GEO.skull, hair, 0, 0.02, 0.02, h); mesh(GEO.bun, hair, 0, 0.15, 0.05, h); mesh(fp, face, 0, -0.005, -0.128, h).rotation.y = Math.PI; heads.push({ h, x: g.position.x, z: g.position.z, w: 0.1 * ((i * 3 + k) % 5) }); }));
  sc.userData.seats = heads.map(q => [q.x, -q.z]);                               // where they sit: the real stools there are put away meanwhile
  return { sc, on: false, turn(k, eye) { for (const q of heads) { const to = Math.atan2(-(eye.x - q.x), -(-eye.y - q.z)); q.h.rotation.y = wrap(to) * clamp(k * 1.5 - q.w, 0, 1); } } };
}

/* A tall figure in white with long hair, for the moments when somebody stands where nobody should. face: 0 none (seen from behind), 1 shut eyes, 2 open eyes */
export function stranger(maps) {
  const sc = Object.assign(new THREE.Scene(), { userData: { casts: true } }), g = new THREE.Group(); sc.add(g); const robe = cloth('#d9d5ca', { folds: 0.9 }), hair = cloth('#0a0809'); mesh(GEO.robe, robe, 0, 0, 0, g).scale.set(0.95, 1.05, 0.95);
  for (const s of [-1, 1]) { const m = mesh(GEO.sleeve, robe, s * 0.23, 1.10, 0, g); m.scale.set(1.1, 1.5, 1.1); m.rotation.z = s * 0.06; }
  const back = mesh(lathe([[0.20, 0.95], [0.19, 1.25], [0.15, 1.5], [0.142, 1.7], [0.10, 1.81], [0, 1.84]], 26, 0.1), hair, 0, 0.02, 0.05, g), fm = cloth('#fff', { map: maps[0] }), f = mesh(new THREE.PlaneGeometry(0.40, 0.50), fm, 0, 1.60, -0.155, g); f.rotation.y = Math.PI; back.scale.x = 1.0;
  return { sc, g, on: false, put(x, y, z, a, face) { this.on = true; this.x = x; this.y = y; g.position.set(x, z, -y); g.rotation.y = -a; f.visible = face > 0; if (face) fm.uniforms.map.value = maps[face - 1]; robe.uniforms.c.value.set(face === 2 ? '#1d1a1c' : '#d9d5ca'); g.updateMatrixWorld(true); } };
}

export async function picture(url) { const im = new Image(); im.src = url; await im.decode(); const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return t; }
export { LAMPS };
