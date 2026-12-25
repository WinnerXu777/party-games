// The people of the house, as real meshes: bodies, simulated robes, faces. Built in art/people (see its README), lit here by the lanterns.
// One skeleton per figure; the cloth's folds for walking, sitting and lifting the lantern are extra shapes of the same mesh that are mixed with the same weights as the bones.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { LIGHT, LAMPS, lampGlsl, clamp, lerp, wrap } from './house.js';
import { halo, label } from './cast.js';

export const DIR = 'people/v1/';

/* ---------------------------------------------------------------- the material: one shader for cloth, skin, straw, hair and eyes */
const VERT = `
  #include <common>
  #ifdef TINT
  varying vec3 vTint;
  #endif
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #ifdef TURN
  #ifdef USE_INSTANCING
  attribute float aTurn;
  #else
  uniform float aTurn;
  #endif
  #endif
  attribute vec3 color; varying vec3 vW, vN, vC; varying vec2 vUv;
  void main(){
    #include <beginnormal_vertex>
    #include <morphinstance_vertex>
    #include <morphnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <morphtarget_vertex>
    #include <skinning_vertex>
  #ifdef TURN
    float a = aTurn * color.b; mat3 tw = mat3(cos(a), 0.0, -sin(a), 0.0, 1.0, 0.0, sin(a), 0.0, cos(a)); transformed = tw * transformed; objectNormal = tw * objectNormal;       // the neck turns with the head, less and less towards the collar
  #endif
    vec4 w = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    w = instanceMatrix * w; objectNormal = mat3(instanceMatrix) * objectNormal;
  #endif
  #ifdef TINT
    vTint = instanceColor;
  #endif
    w = modelMatrix * w; vW = w.xyz; vN = mat3(modelMatrix) * objectNormal; vUv = uv; vC = color; gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const FRAG = `
  ${lampGlsl}
  #ifdef SKIN
  const vec3 LAMP = vec3(0.92, 0.60, 0.36);                                                    // the eye corrects for the colour of the light where it knows the colour, and it knows faces and hands best
  #else
  const vec3 LAMP = vec3(1.0, 0.55, 0.235);
  #endif
  #ifdef TINT
  varying vec3 vTint;
  #endif
  varying vec3 vW, vN, vC; varying vec2 vUv; uniform sampler2D tMap, tNormal, tWeave, tCrease; uniform vec3 uColor, uInner, uSheen; uniform float uCut, uRough, uF0, uTile, uCrease, uWeave, uBump, uAlpha, uShow;
  #ifdef STRANDS
  float lock(float x){ float i = floor(x), f = x - i; f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 12.9898) * 43758.5453), fract(sin((i + 1.0) * 12.9898) * 43758.5453), f); }
  #endif
  float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.0) + 1.0; return a2 / (3.14159 * d * d); }
  vec3 bend(vec3 n, vec2 s){                                                                   // a slope from a texture, laid along the texture's own directions on the surface
    vec3 p1 = dFdx(vW), p2 = dFdy(vW); vec2 u1 = dFdx(vUv), u2 = dFdy(vUv); vec3 a = cross(p2, n), b = cross(n, p1), T = a * u1.x + b * u2.x, B = a * u1.y + b * u2.y; float m = max(dot(T, T), dot(B, B)); if (m <= 1e-20) return n;
    float k = inversesqrt(m) * (gl_FrontFacing ? 1.0 : -1.0); return normalize(n + (T * s.x + B * s.y) * k); }
  void main(){
    vec3 e = normalize(cameraPosition - vW), g = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0); vec3 n = g, c = uColor; float rough = uRough, ao = vC.r;
  #ifdef WEAVE
    vec3 t = texture2D(tWeave, vUv * uTile).rgb, w0 = texture2D(tCrease, vUv * uCrease).rgb; n = bend(n, (t.rg - 0.5) * 2.0 * uWeave + (w0.rg - 0.5) * 2.0 * uBump); float thread = t.b * 2.0 * (0.25 + 1.5 * w0.b);
    c = mix(uColor, uInner, vC.g) * mix(1.0, thread, 0.85); c = mix(c, vec3(dot(c, vec3(0.4))) * vec3(0.62, 0.50, 0.38), vC.b * 0.62); rough = mix(rough, 0.95, vC.b);
  #endif
  #ifdef TINT
    c = mix(mix(c * vTint, uInner * (0.5 + w0.b), smoothstep(0.42, 0.72, t.b) * 0.30), c, vC.g); rough = mix(rough, 0.42, smoothstep(0.42, 0.72, t.b) * 0.7);
  #endif
  #ifdef STRANDS
    float u = vUv.x + 0.004 * sin(vUv.y * 9.0 + vUv.x * 40.0), hs = 0.55 * lock(u * 260.0) + 0.45 * lock(u * 71.0 + 7.0), end = smoothstep(0.0, 0.10, min(vUv.x, 1.0 - vUv.x)); if (hs < mix(0.62, 0.20, min(end, smoothstep(0.0, 0.45, vUv.y)))) discard; c = uColor * (0.25 + 1.5 * hs); n = bend(n, vec2((lock(u * 71.0 + 7.3) - lock(u * 71.0 + 6.7)) * 0.9, 0.0));
  #endif
  #ifdef MAP
    vec4 m = texture2D(tMap, vUv); c = m.rgb * uColor;
  #endif
  #ifdef BUMP
    vec3 q = texture2D(tNormal, vUv).rgb; n = bend(n, (q.rg - 0.5) * 2.0 * uBump);
  #endif
    float nv = clamp(dot(n, e), 0.02, 1.0), k = pow(1.0 - nv, 5.0);
    vec3 D = vec3(0.0135, 0.0195, 0.0345) * uDim * (0.75 + 0.25 * n.y) * ao, S = vec3(0.0); float all = 0.0;
    for (int i = 0; i < ${LAMPS}; i++) {
      if (uLamp[i].w <= 0.0) continue; vec3 v = uLamp[i].xyz - vW; float d2 = dot(v, v), d = sqrt(d2); vec3 l = v / d; vec3 L = LAMP * uLamp[i].w / (0.55 + d2 * (1.0 + 0.035 * d2)); all += L.r;
      float nl = dot(n, l), gl = dot(g, l); vec3 h = normalize(l + e); float nh = clamp(dot(n, h), 0.0, 1.0), lh = clamp(dot(l, h), 0.0, 1.0);
  #ifdef SKIN
      vec3 w = vec3(0.42, 0.20, 0.12), s = clamp((mix(vec3(nl), vec3(gl), vec3(0.75, 0.4, 0.2)) + w) / (1.0 + w), 0.0, 1.0); D += L * s * s * (1.0 + w * 0.6) * mix(ao, 1.0, 0.25);      // light creeps round under the skin, red the farthest
  #else
      float w = 0.18, s = max((nl + w) / (1.0 + w), 0.0); D += L * s * mix(ao, 1.0, 0.35 * max(gl, 0.0));
  #endif
      D += L * vec3(1.0, 0.9, 0.75) * 0.035 * (0.65 - 0.35 * n.y) * ao;                         // what the floor and the walls send back
  #ifdef VEIL
      D += L * vec3(0.9, 0.8, 0.7) * max(-gl, 0.0) * 0.55;                                   // gauze with a flame behind it glows
  #endif
      float a = clamp(rough * rough + 0.10 / (2.0 * d), 0.03, 1.0), f = uF0 + (1.0 - uF0) * pow(1.0 - lh, 5.0), vis = 0.25 / mix(nv, 1.0, 0.35 + 0.5 * a), up = max(nl, 0.0);
      S += L * ggx(nh, a) * f * vis * up * 3.14159 * ao * (rough * rough) / a;
  #ifdef SKIN
      S += L * ggx(nh, 0.62) * f * vis * up * 1.4 * ao;                                      // a second, duller shine
  #endif
      float sn = 1.0 - nh * nh; S += uSheen * L * pow(max(sn, 0.008), 1.4) * max((nl + 0.3) / 1.3, 0.0) / (4.0 * (nv + 0.35)) * ao;                                  // loose fibres that catch the light at the edges
    }
    // on the night of the murder the stage is lit
    vec3 st = normalize(vec3(0.0, 3.4, -7.0) - vW); vec3 M = vec3(1.0, 0.60, 0.32) * (0.13 + 0.75 * max(dot(n, st), 0.0) + 0.10 * max(n.y, 0.0) + 0.85 * pow(1.0 - nv, 2.6)) * ao; float level = 1.0 / (1.0 + 0.42 * all + 0.022 * all * all);                       // as an eye or a camera closes down for a bright lantern, whichever way the surface faces
    vec3 col = mix((c * D + S) * level, c * M, uMurder) * uShow; float alpha = uAlpha;
  #ifdef VEIL
    if (vUv.y > uCut + 0.004 * sin(vUv.x * 60.0)) discard;
    alpha = clamp(1.0 - pow(1.0 - uAlpha, 1.0 / max(nv, 0.25)), 0.0, 0.99);                    // gauze seen at a slant is more threads deep
  #endif
    gl_FragColor = vec4(col, alpha);
  }`;
const blank = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1); blank.needsUpdate = true;
export function stuff(o) {
  const defines = {}; for (const k of ['WEAVE', 'MAP', 'BUMP', 'SKIN', 'VEIL', 'TINT', 'TURN', 'STRANDS']) if (o[k]) defines[k] = 1;
  return new THREE.ShaderMaterial({ defines, vertexShader: VERT, fragmentShader: FRAG, side: o.side ?? THREE.FrontSide, transparent: !!o.VEIL,
    uniforms: { uLamp: LIGHT.lamp, uMurder: LIGHT.murder, uDim: LIGHT.dim, uColor: { value: new THREE.Color(o.color || '#ffffff') }, uInner: { value: new THREE.Color(o.inner || '#b9b2a4') }, uSheen: { value: new THREE.Color(o.sheen || '#000000') }, uRough: { value: o.rough ?? 0.7 }, uF0: { value: o.f0 ?? 0.04 },
      uTile: { value: o.tile || 9 }, uWeave: { value: o.weave ?? 0.7 }, uBump: { value: o.bump ?? 1 }, uAlpha: { value: o.alpha ?? 1 }, uShow: { value: 1 }, uCut: { value: o.cut || 9 }, aTurn: { value: 0 }, tMap: { value: o.MAP || blank }, tNormal: { value: o.BUMP || blank }, tWeave: { value: o.WEAVE || blank }, tCrease: { value: o.CREASE || blank }, uCrease: { value: o.crease || 1.1 } } });
}

/* ---------------------------------------------------------------- files */
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
async function tex(name, srgb, repeat) { const im = new Image(); im.src = DIR + name + '.webp'; await im.decode(); const t = new THREE.Texture(im); t.flipY = true; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; return t; }
async function model(name) {
  const [gltf, info] = await Promise.all([loader.loadAsync(DIR + name + '.glb'), fetch(DIR + name + '.json').then(r => r.json())]), parts = {};
  gltf.scene.traverse(o => { if (o.isMesh) { const g = o.geometry; if (!g.getAttribute('color')) g.setAttribute('color', white(g)); info.inverse = info.inverse || info.bones.map(b => o.skeleton.boneInverses[o.skeleton.bones.findIndex(q => q.name === b)]); parts[o.name] = { g, names: o.morphTargetDictionary || {}, n: g.morphAttributes.position ? g.morphAttributes.position.length : 0 }; } });
  const joints = info.bones.map(b => gltf.scene.getObjectByName(b)); info.places = joints.map(j => j.getWorldPosition(new THREE.Vector3())); info.parents = joints.map(j => info.bones.indexOf(j.parent.name));
  info.turns = {}; for (const [p, t] of Object.entries(info.poses)) info.turns[p] = Object.entries(t).map(([b, q]) => [info.bones.indexOf(b), new THREE.Quaternion(...q)]);
  return { parts, info };
}
const cache = {}; const once = (k, f) => cache[k] || (cache[k] = f());
export const files = { player: () => once('player', () => model('player')), tex: (n, s, r) => once('t' + n, () => tex(n, s, r)) };

/* ---------------------------------------------------------------- a body: bones, shapes, and mixing the poses */
export class Body {
  constructor(m, dress) {                                                         // dress: name of a part -> its material; parts without one are left out
    this.m = m; const { info, parts } = m; this.bones = info.bones.map((n, i) => { const b = new THREE.Bone(); b.name = n; const p = info.parents[i]; b.position.copy(info.places[i]); if (p >= 0) b.position.sub(info.places[p]); return b; }); info.parents.forEach((p, i) => { if (p >= 0) this.bones[p].add(this.bones[i]); });
    this.root = new THREE.Group(); this.root.add(this.bones[0]); this.at = Object.fromEntries(info.bones.map((n, i) => [n, this.bones[i]])); const sk = new THREE.Skeleton(this.bones, info.inverse); this.meshes = {};
    for (const [n, mat] of Object.entries(dress)) { const q = parts[n]; if (!q || !mat) continue; const s = new THREE.SkinnedMesh(q.g, mat); s.frustumCulled = false; s.bind(sk, new THREE.Matrix4()); s.names = q.names; if (q.n) s.morphTargetInfluences = new Array(q.n).fill(0); this.meshes[n] = s; this.root.add(s); }
    this.w = {}; this.hips = info.places[0];
  }
  once(n) {                                                                       // a see-through part shows only its nearest layer: its depth is drawn first
    const m = this.meshes[n], d = new THREE.SkinnedMesh(m.geometry, new THREE.ShaderMaterial({ vertexShader: VERT, uniforms: { uCut: { value: 9 } }, fragmentShader: 'uniform float uCut; varying vec2 vUv; void main(){ if (vUv.y > uCut + 0.004 * sin(vUv.x * 60.0)) discard; gl_FragColor = vec4(0.0); }', transparent: true, colorWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }));
    d.frustumCulled = false; d.bind(m.skeleton, m.bindMatrix); d.morphTargetInfluences = m.morphTargetInfluences; d.renderOrder = 1.9; m.renderOrder = 2; m.add(d); this.shadow = d; }
  show(n, on) { const m = this.meshes[n]; if (m) m.visible = on; }
  body(on) { if (this.seen === on) return; this.seen = on; for (const m of Object.values(this.meshes)) m.layers.set(on ? 0 : 1); if (this.shadow) this.shadow.layers.set(on ? 0 : 1); }
  /* w: { sit, raise, offer, reach: 0..1, walk: 0..1, stride: 0..1 through two steps } */
  pose(w) {
    const B = this.bones, T = this.m.info.turns; for (const b of B) b.quaternion.identity(); const go = (name, k) => { if (k > 0.001 && T[name]) for (const [i, q] of T[name]) B[i].quaternion.slerp(q, k); };
    const s = ((w.stride % 1) + 1) % 1 * 8, i = Math.floor(s) % 8, j = (i + 1) % 8, f = s - Math.floor(s), wk = clamp(w.walk || 0, 0, 1), sit = w.sit || 0, inf = {};
    if (wk > 0.001) { go('walk' + i, wk); const T2 = T['walk' + j]; for (const [n, q] of T2) { _q.identity().slerp(q, wk); B[n].quaternion.slerp(_q, f); } inf['walk' + i] = wk * (1 - f); inf['walk' + j] = wk * f; }
    for (const p of ['sit', 'reach', 'offer', 'raise']) { go(p, w[p] || 0); if (w[p]) inf[p] = w[p]; }
    if (sit > 0) for (const p in inf) if (p !== 'sit') inf[p] *= 1 - 0.5 * sit; for (const m of Object.values(this.meshes)) if (m.morphTargetInfluences) { const a = m.morphTargetInfluences; a.fill(0); for (const p in inf) if (p in m.names) a[m.names[p]] = inf[p]; if (w.blow && 'blow' in m.names) a[m.names.blow] = w.blow; }
  }
}
const _q = new THREE.Quaternion();

/* ---------------------------------------------------------------- the lantern each friend carries */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const LAMP = {}; function lampShapes() {
  if (LAMP.paper) return LAMP; const rows = 60, seg = 40, pts = []; for (let i = 0; i <= rows; i++) { const v = i / rows, a = (v - 0.5) * 2, r = 0.045 + 0.083 * Math.pow(Math.max(1 - Math.abs(a) ** 2.6, 0), 0.62), rib = Math.abs(Math.sin(v * Math.PI * 12)); pts.push(new THREE.Vector2(r - 0.0042 * (1 - rib) ** 1.6 + 0.0010, a * 0.145)); }
  LAMP.paper = new THREE.LatheGeometry(pts, seg).rotateY(Math.PI / 2).scale(0.92, 0.94, 0.92); const ring = (r, h) => new THREE.LatheGeometry([[r * 0.55, -h], [r, -h], [r * 1.06, 0], [r, h], [r * 0.55, h]].map(p => new THREE.Vector2(...p)), 20); LAMP.cap = ring(0.050, 0.011); LAMP.string = new THREE.CylinderGeometry(0.0014, 0.0014, 1, 4).translate(0, -0.5, 0);
  LAMP.rod = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0.16), V(0, 0, 0), V(0, 0.002, -0.25), V(0, 0.018, -0.50)]), 16, 0.0068, 7); LAMP.tassel = new THREE.LatheGeometry([[0.001, 0], [0.007, -0.002], [0.009, -0.012], [0.006, -0.02], [0.010, -0.03], [0.012, -0.10], [0.013, -0.15], [0.0, -0.15]].map(p => new THREE.Vector2(...p)), 12); for (const g of Object.values(LAMP)) g.setAttribute('color', white(g)); return LAMP;
}
function paperStuff(tex) {                                                        // oiled paper with a flame behind it: bright where you look straight at the flame, deep orange towards the rim, the family's name in red
  return new THREE.ShaderMaterial({ uniforms: { uLamp: LIGHT.lamp, uMurder: LIGHT.murder, uDim: LIGHT.dim, tMap: { value: tex }, glow: { value: 1 } }, vertexShader: 'varying vec3 w, n; varying vec2 vUv; varying float h; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; n = mat3(modelMatrix) * normal; vUv = uv; h = position.y / 0.145; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `${lampGlsl} varying vec3 w, n; varying vec2 vUv; varying float h; uniform sampler2D tMap; uniform float glow;
      void main(){ vec3 k = normalize(n), e = normalize(cameraPosition - w); if (dot(k, e) < 0.0) k = -k; float f = clamp(dot(k, e), 0.0, 1.0), y = h + 0.18; vec3 t = texture2D(tMap, vec2(fract(vUv.x * 1.0), vUv.y)).rgb; float rib = abs(sin(vUv.y * 3.14159 * 12.0)), core = pow(f, 3.0) * exp(-y * y * 5.5), wide = exp(-y * y * 1.3) * (0.30 + 0.70 * f);
        vec3 on = (vec3(0.62, 0.155, 0.022) * wide + vec3(1.35, 0.72, 0.26) * core) * (0.45 + 0.75 * t.r) * (0.62 + 0.38 * smoothstep(0.0, 0.55, rib)); on *= mix(vec3(1.0), vec3(0.62, 0.05, 0.03), t.g); on = on / (1.0 + 0.28 * on.r);
        vec3 off = mix(vec3(0.42, 0.30, 0.17), vec3(0.30, 0.03, 0.02), t.g) * t.r * lampLight(w, k, 0.18); gl_FragColor = vec4(mix(off, on * glow, step(0.001, glow)), 1.0); }` });
}

/* ---------------------------------------------------------------- a friend, or what looks like one */
export function friend() {                                                        // the materials and shapes every friend shares, loaded once
  return once('friend', async () => {
    const [m, weave, crease, hatC, hatN, handC, handN, faceC, faceN, eye, lantern] = await Promise.all([files.player(), files.tex('weave', false, true), files.tex('crease', false, true), files.tex('hat_c', true), files.tex('hat_n'), files.tex('hands_c', true), files.tex('hands_n'), files.tex('player_c', true), files.tex('player_n'), files.tex('eye', true), files.tex('lantern', false, true)]);
    const W = { WEAVE: weave, CREASE: crease }; return { m, W, lantern, fixed: { hat: stuff({ MAP: hatC, BUMP: hatN, color: '#d8d0c4', rough: 0.62, side: THREE.DoubleSide }), black: stuff({ ...W, color: '#0b0a0b', inner: '#0b0a0b', tile: 8, bump: 0.1, rough: 0.36, f0: 0.05, side: THREE.DoubleSide }), straw: stuff({ STRANDS: 1, color: '#7a6238', rough: 0.8, side: THREE.DoubleSide }), hands: stuff({ MAP: handC, BUMP: handN, SKIN: 1, rough: 0.5, f0: 0.028 }), eyes: stuff({ MAP: eye, rough: 0.12, f0: 0.03 }), shoes: stuff({ ...W, color: '#0d0c0f', tile: 14, rough: 0.8 }), under: stuff({ ...W, color: '#b9b2a4', tile: 11, bump: 0.2, side: THREE.DoubleSide }), wood: stuff({ ...W, color: '#1d120a', tile: 3, rough: 0.5, bump: 0 }), string: stuff({ ...W, color: '#1a1210' }) }, faceC, faceN };
  });
}
/* Four outlines, so that friends can be told apart in the dark by shape alone: hat, how long the veil is, how tall they are, what lies over the shoulders. */
export const OUTFITS = [{ hat: 'hat', veil: 9, tall: 1 }, { hat: 'hat1', veil: 0.30, tall: 1.035 }, { hat: 'hat2', veil: 0.245, tall: 0.95 }, { hat: 'hat3', veil: 0.215, tall: 0.985, straw: true }];
export function dressed(k) {                                                      // what belongs to one friend alone: their colours
  const W = k.W, two = THREE.DoubleSide, M = { robe: stuff({ ...W, tile: 4.5, side: two, sheen: '#0b0c10', bump: 0.38 }), collar: stuff({ ...W, tile: 12, side: two, weave: 0.5, bump: 0.2 }), sash: stuff({ ...W, tile: 12, side: two, rough: 0.5, weave: 0.5, bump: 0.2 }), veil: stuff({ ...W, VEIL: 1, tile: 5, side: two, alpha: 0.62, weave: 0.2, bump: 0 }), face: stuff({ MAP: k.faceC, BUMP: k.faceN, SKIN: 1, rough: 0.5, f0: 0.028 }) }, F = k.fixed;
  const b = new Body(k.m, { shoeL: F.shoes, shoeR: F.shoes, hands: F.hands, robe: M.robe, under: F.under, under2: F.under, collar: M.collar, collar2: M.collar, sash: M.sash, end0: M.sash, end1: M.sash, face: M.face, eyes: F.eyes, hat: F.hat, hat1: F.black, hat2: F.hat, hat3: F.hat, straw: F.straw, veil: M.veil }); b.once('veil'); b.M = M; b.wear = i => { const o = OUTFITS[i % 4]; for (const n of ['hat', 'hat1', 'hat2', 'hat3']) b.meshes[n].visible = n === o.hat; b.meshes.straw.visible = !!o.straw; M.veil.uniforms.uCut.value = o.veil; b.shadow.material.uniforms.uCut.value = o.veil; b.root.scale.setScalar(o.tall); }; b.wear(0); return b;
}
export function carry(b, k) {                                                     // rod, string, lantern and tassel for a body's right hand
  const S = lampShapes(), F = k.fixed, rod = new THREE.Group(), hang = new THREE.Group(), add = (g, m, p, y = 0) => { const o = new THREE.Mesh(g, m); o.position.y = y; o.frustumCulled = false; p.add(o); return o; }, lamp = paperStuff(k.lantern);
  add(S.rod, F.wood, rod); hang.position.set(0, 0.018, -0.50); rod.add(hang); add(S.string, F.string, hang).scale.y = 0.075; const flame = new THREE.Group(); flame.position.y = -0.235; hang.add(flame); add(S.paper, lamp, flame); add(S.cap, F.wood, flame, 0.150); add(S.cap, F.wood, flame, -0.150); add(S.tassel, b.M.sash, flame, -0.160); b.root.add(rod);
  const { grip, along } = b.m.info, I = b.m.info.bones, h = I.indexOf('handR'), G = V(...grip).sub(b.m.info.places[h]), A = V(...along), q = new THREE.Quaternion(), p = new THREE.Quaternion(), to = V(), at = V();
  return { rod, hang, flame, lamp, hold(lift, swing, roll) {                       // the wrist turns so that the fist closes round the rod; the lantern hangs straight down
    const bone = b.bones[h]; b.root.updateWorldMatrix(true, true); b.root.getWorldQuaternion(p).invert(); bone.parent.getWorldQuaternion(q).premultiply(p); to.set(0, Math.sin(lift + 0.38), -Math.cos(lift + 0.38)).applyQuaternion(q.clone().invert()); bone.quaternion.setFromUnitVectors(A, to);
    bone.updateWorldMatrix(false, true); at.copy(G); bone.localToWorld(at); b.root.worldToLocal(at); rod.position.copy(at); rod.rotation.set(lift, 0, 0); hang.rotation.set(-lift + swing, 0, roll); } };
}

const SEAT = 0.438, STEP = 0.78;                                                  // how far a person comes down when they sit; the length of a step in metres
/* move() says where they are, step() glides there and moves the body. Besides what the game sets (up, seated, bow, lit, tagged) a figure understands:
   f.reach, f.offer 0..1: the free hand held out; the lantern held out to light another one      f.face 0..1: how much of the face the veil lets through when the lantern is up
   f.look = { x, y, z } or null: the head turns towards a place      f.twist: turns the head further, in radians, past what a neck can do      f.still: no breath, no sway */
export function figure(slot) {
  const sc = new THREE.Scene(), g = new THREE.Group(); sc.add(g); let b = null, c = null, colours = null;
  const disc = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), shade()); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.015; g.add(disc); const air = halo(1.25);
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: true, depthWrite: false })); tag.scale.set(0.86, 0.27, 1); tag.position.y = 2.14; tag.renderOrder = 3; g.add(tag);
  const paint = () => { if (!b || !colours) return; const { h, s } = colours, M = b.M; b.wear(f.outfit); const C = (m, k, l) => m.uniforms.uColor.value.setHSL(h, Math.min(1, s * k), l, THREE.SRGBColorSpace); C(M.sash, 0.95, 0.36); C(M.robe, 0.34, 0.25); C(M.collar, 0.3, 0.085); C(M.veil, 0.16, 0.66); };
  const f = { sc, g, on: false, x: 0, y: 0, a: 0, tx: 0, ty: 0, ta: 0, z: 0, up: 0, tup: 0, lit: true, walk: 0, stride: 0, name: '', color: '', slot, seated: 0, bow: 0, fresh: true, flicker: true, tag, reach: 0, offer: 0, face: 1, look: null, twist: 0, still: false, head: 0, nod: 0, blow: 0,
    dress(name, color, outfit) { if (name === f.name && color === f.color) return; f.name = name; f.color = color; const k = new THREE.Color(color); colours = {}; k.getHSL(colours); f.outfit = outfit ?? seatOf(color); paint();
      if (tag.material.map) tag.material.map.dispose(); tag.material.map = label([{ t: name, size: 74, color }], { w: 512, h: 160, y: 22 }); tag.material.needsUpdate = true; },
    move(x, y, a) { f.tx = x; f.ty = y; f.ta = a; if (f.fresh || Math.hypot(x - f.x, y - f.y) > 6) { f.x = x; f.y = y; f.a = a; f.fresh = false; } },
    /* glide towards the last place we heard of; returns true when a foot comes down */
    step(dt, t, floorZ, eye) {
      const k = 1 - Math.exp(-dt / 0.19), px = f.x, py = f.y; f.x += (f.tx - f.x) * k; f.y += (f.ty - f.y) * k; f.a = wrap(f.a + wrap(f.ta - f.a) * k); f.up += (f.tup - f.up) * (1 - Math.exp(-dt / 0.13));
      const d = Math.hypot(f.x - px, f.y - py), v = clamp(d / Math.max(dt, 1e-3) / 2, 0, 1); f.walk += (v - f.walk) * Math.min(1, dt * 7); const was = Math.floor(f.stride / STEP); f.stride += d; f.z = floorZ(f.x, f.y); f.blow += (f.walk * 0.8 - f.blow) * Math.min(1, dt * 2.5);
      g.position.set(f.x, f.z - SEAT * f.seated, -f.y); g.rotation.y = -f.a; disc.position.y = 0.015 + SEAT * f.seated; const gut = f.flicker ? 0.93 + 0.05 * Math.sin(t * 9.1 + slot * 4) + 0.04 * Math.sin(t * 15.7 + slot) : 1, e = eye ? Math.hypot(f.x - eye.x, f.y - eye.y) : 5, L = LIGHT.lamp.value[slot];
      if (b && f.on) {
        const br = f.still ? 0 : Math.sin(t * 1.45 + slot * 1.7), B = b.at, s = f.still ? 0 : Math.sin(t * 0.53 + slot * 2.3); b.pose({ walk: f.walk * (1 - f.seated), stride: f.stride / (2 * STEP), sit: f.seated, raise: f.up, offer: f.offer, reach: f.reach, blow: f.blow });
        b.root.position.y = f.walk * (1 - f.seated) * 0.012 * Math.abs(Math.sin(f.stride * Math.PI / STEP)); tilt(B.spine, -0.36 * f.bow + 0.004 * s, 0.006 * s); tilt(B.chest, -0.22 * f.bow + 0.013 * br, 0.004 * s);
        let yaw = 0, nod = 0.05; if (f.look) { const dx = f.look.x - f.x, dy = f.look.y - f.y; yaw = clamp(wrap(Math.atan2(dx, dy) - f.a), -1.25, 1.25); nod = clamp(Math.atan2(f.z + 1.62 - SEAT * f.seated - (f.look.z ?? 1.6), Math.hypot(dx, dy)), -0.5, 0.6); } const q = f.still ? 1 : 1 - Math.exp(-dt / 0.28); f.head += (yaw - f.head) * q; f.nod += (nod - f.nod) * q;
        const y = f.head + f.twist + 0.02 * s; turn(B.drape, -y, -f.nod * 0.25 - 0.06 * f.bow); turn(B.neck, -y * 0.42, -f.nod * 0.4 - 0.10 * f.bow); turn(B.head, -y * 0.58, -f.nod * 0.6 - 0.14 * f.bow + 0.004 * br);
        c.hold(0.42 + 0.10 * f.up - 0.12 * f.offer, f.still ? 0 : 0.10 * f.walk * Math.sin(f.stride * 5) + 0.012 * Math.sin(t * 1.9 + slot), f.still ? 0 : 0.035 * Math.sin(t * 1.7 + slot * 2)); c.lamp.uniforms.glow.value = f.lit ? 1.05 * gut : 0; air.visible = f.lit; air.material.opacity = 0.85 * clamp((e - 0.5) / 3, 0.12, 1);
        const M = b.M; M.veil.uniforms.uAlpha.value = lerp(0.80, 0.80 - 0.32 * f.face, f.up); M.face.uniforms.uShow.value = f.face; b.show('eyes', f.face > 0.5);
        const near = e > 0.85; b.body(near); disc.visible = near;                                                 // nobody wants to look out through a friend's hat
        g.updateMatrixWorld(true); c.flame.getWorldPosition(at); if (eye) c.rod.visible = Math.hypot(at.x - eye.x, at.z + eye.y) > 0.5;
      } else { const s1 = Math.sin(f.a), c1 = Math.cos(f.a); at.set(f.x + 0.26 * c1 + 0.8 * s1, f.z + lerp(1.0, 1.47, f.up) - SEAT * f.seated, -(f.y - 0.26 * s1 + 0.8 * c1)); disc.visible = false; }                                   // still loading: the light is there already
      if (f.on && f.lit) L.set(at.x, at.y, at.z, 4.6 * gut * (1 + 0.5 * f.up)); else L.w = 0;
      const s2 = clamp(e / 4.5, 0.55, 1.9); tag.scale.set(0.86 * s2, 0.27 * s2, 1); tag.position.y = 2.02 + 0.13 * s2; tag.material.opacity = f.tagged === false ? 0 : clamp((13 - e) / 4, 0, 1) * (f.lit ? 0.95 : 0.35);
      return Math.floor(f.stride / STEP) !== was;
    },
    hide() { f.on = false; f.fresh = true; LIGHT.lamp.value[slot].w = 0; } };
  f.ready = friend().then(k => { b = dressed(k); c = carry(b, k); c.flame.add(air); g.add(b.root); f.body = b; paint(); }).catch(e => console.error('the figures did not load', e)); return f;
}
const COLOURS = []; const seatOf = c => { let i = COLOURS.indexOf(c); if (i < 0) i = COLOURS.push(c) - 1; return i % 4; };            // whoever wears the same colour wears the same hat, the copy too
const at = V(0, 0, 0), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _t = new THREE.Quaternion(), shade = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 u; void main(){ float r = length(u); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.72 * pow(max(1.0 - r, 0.0), 1.25)); }' });
const tilt = (b, x, z) => { _e.set(x, 0, z); b.quaternion.premultiply(_t.setFromEuler(_e)); }, turn = (b, y, x) => { _e.set(x, y, 0); b.quaternion.multiply(_t.setFromEuler(_e)); };

/* ---------------------------------------------------------------- the front row on the night of the murder: guests who sit very straight, all with the same face, until they turn it */
export function guests(places) {                                                  // places: [{ x, z, a, tint }]; a: which way they face (0 = north)
  const sc = new THREE.Group(), out = { root: sc, heads: places.map(() => 0), ready: null, turn(i, a) { out.heads[i] = a; out.dirty = true; }, step() {} };
  out.ready = once('guest', async () => { const [m, weave, crease, brocade, handC, handN, c, n] = await Promise.all([loadPlain('guest'), files.tex('weave', false, true), files.tex('crease', false, true), files.tex('brocade', false, true), files.tex('hands_c', true), files.tex('hands_n'), files.tex('guest_c', true), files.tex('guest_n')]); return { m, weave, crease, brocade, handC, handN, c, n }; }).then(k => {
    const two = THREE.DoubleSide, W = { WEAVE: k.weave, CREASE: k.crease }, robe = stuff({ TINT: 1, WEAVE: k.brocade, CREASE: k.crease, tile: 2.6, rough: 0.68, f0: 0.04, weave: 0.6, bump: 0.35, inner: '#a48a58', sheen: '#0c0a08', side: two }), trim = stuff({ ...W, color: '#14100e', tile: 12, bump: 0.2, side: two }), under = stuff({ ...W, color: '#b9b2a4', tile: 11, bump: 0.2, side: two }), sash = stuff({ ...W, color: '#2a1512', tile: 12, bump: 0.2, side: two }), skin = stuff({ MAP: k.handC, BUMP: k.handN, SKIN: 1, color: new THREE.Color(0.95, 1.15, 1.32), rough: 0.6, f0: 0.028 }), face = stuff({ TURN: 1, MAP: k.c, BUMP: k.n, SKIN: 1, rough: 0.62, f0: 0.028 });
    const dress = { robe, collar: trim, collar2: trim, under, under2: under, sash, hands: skin, shoeL: trim, shoeR: trim, head: face, bun: face }, neck = new THREE.Matrix4().makeTranslation(...k.m.info.neck), turn = new THREE.InstancedBufferAttribute(new Float32Array(places.length), 1), at = places.map(p => new THREE.Matrix4().makeRotationY(-p.a).setPosition(p.x, (p.y || 0) - k.m.info.drop, p.z));
    for (const [name, mat] of Object.entries(dress)) { const g = k.m.parts[name]; if (!g) continue; const I = new THREE.InstancedMesh(g, mat, places.length); I.frustumCulled = false; I.name = name; const top = name === 'head' || name === 'bun'; at.forEach((m, i) => I.setMatrixAt(i, top ? m.clone().multiply(neck) : m)); if (top) g.setAttribute('aTurn', turn); if (name === 'robe') places.forEach((p, i) => I.setColorAt(i, new THREE.Color(p.tint || '#4a2a22'))); sc.add(I); }
    out.dirty = true; out.step = () => { if (!out.dirty) return; out.dirty = false; out.heads.forEach((a, i) => { turn.array[i] = a; }); turn.needsUpdate = true; }; out.step(); return out;
  }); return out;
}
/* The Stand-In without its disguise. It stands still; turn(a) turns the head, further than a neck should. */
export function standIn() {
  const root = new THREE.Group(), out = { root, turn() {}, ready: null };
  out.ready = once('stand_in', async () => { const [m, weave, crease, handC, handN, c, n, eye] = await Promise.all([loadPlain('stand_in'), files.tex('weave', false, true), files.tex('crease', false, true), files.tex('hands_c', true), files.tex('hands_n'), files.tex('stand_in_c', true), files.tex('stand_in_n'), files.tex('eye', true)]); return { m, weave, crease, handC, handN, c, n, eye }; }).then(k => {
    const two = THREE.DoubleSide, W = { WEAVE: k.weave, CREASE: k.crease }, robe = stuff({ ...W, color: '#b9bcc0', inner: '#c9cac9', tile: 5, bump: 0.34, side: two }), silk = stuff({ ...W, color: '#d2d3d3', tile: 9, bump: 0.12, weave: 0.3, rough: 0.55, side: two }), tie = stuff({ ...W, color: '#94938f', tile: 12, bump: 0.2, side: two }), shoe = stuff({ ...W, color: '#14100e', tile: 12 });
    const skin = stuff({ MAP: k.handC, BUMP: k.handN, SKIN: 1, color: new THREE.Color(0.95, 1.12, 1.25), rough: 0.6, f0: 0.028 }), face = stuff({ TURN: 1, MAP: k.c, BUMP: k.n, SKIN: 1, rough: 0.55, f0: 0.028 }), eyes = stuff({ TURN: 1, MAP: k.eye, rough: 0.12, f0: 0.03 }), hair = stuff({ TURN: 1, STRANDS: 1, color: '#0c0a0a', rough: 0.55, f0: 0.03, side: two });
    for (const [n, mat] of Object.entries({ robe, collar: robe, collar2: robe, under: silk, under2: silk, sash: tie, hands: skin, shoeL: shoe, shoeR: shoe, head: face, eyes, hair, sleeveL: silk, sleeveR: silk })) { const g = k.m.parts[n]; if (!g) continue; const o = new THREE.Mesh(g, mat); o.frustumCulled = false; if (n === 'head' || n === 'eyes' || n === 'hair') o.position.fromArray(k.m.info.neck); root.add(o); }
    out.turn = a => { for (const m of [face, eyes, hair]) m.uniforms.aTurn.value = a; }; out.M = { robe, face, hair }; return out;
  }); return out;
}
async function loadPlain(name) {
  const [gltf, info] = await Promise.all([loader.loadAsync(DIR + name + '.glb'), fetch(DIR + name + '.json').then(r => r.json())]), parts = {};
  gltf.scene.traverse(o => { if (o.isMesh) { const g = o.geometry, p = g.getAttribute('position'), q = new Float32Array(p.count * 3), v = new THREE.Vector3(); o.updateWorldMatrix(true, false); for (let i = 0; i < p.count; i++) v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).toArray(q, i * 3); g.setAttribute('position', new THREE.BufferAttribute(q, 3)); if (!g.getAttribute('color')) g.setAttribute('color', white(g)); parts[o.name] = g; } }); return { parts, info };
}
const white = g => new THREE.BufferAttribute(new Uint8Array(g.getAttribute('position').count * 3).map((v, i) => (i % 3 ? 0 : 255)), 3, true);          // no shadow, not white cloth, no dirt
