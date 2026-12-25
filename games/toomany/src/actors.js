// People drawn as close to real as a phone can: scanned heads with painted skin, sewn and draped cloth, locks of hair, and a lantern that throws their own shadows onto them.
// Built in art/people (build.py). Lamps come from house.js; the brightest one near a figure gets a shadow map of that figure alone.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { LIGHT, LAMPS, lampGlsl } from './house.js';
import { Body, carry, stuff as plain } from './people.js';

const DIR = 'people/v2/';
export const FLAME = 0.085;                                                        // how wide a paper lantern shines, in metres: it decides how soft shadows are

const VERT = `
  #include <common>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #ifdef AO_VERTEX
  attribute vec3 color; varying vec3 vC;
  #endif
  varying vec3 vW, vN; varying vec2 vUv; varying float vShift;
  uniform float uPull;
  void main(){
    #include <beginnormal_vertex>
    #include <morphnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <morphtarget_vertex>
    #include <skinning_vertex>
    vec4 w = modelMatrix * vec4(transformed, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * objectNormal; vUv = uv;
  #ifdef AO_VERTEX
    vC = color;
  #endif
    vec4 v = viewMatrix * w, d = projectionMatrix * vec4(v.xy, v.z + uPull, 1.0); gl_Position = projectionMatrix * v; if (uPull != 0.0) gl_Position.z = d.z / d.w * gl_Position.w;      // metres nearer the eye
  }`;

/* what every surface shares: lamps, the shadow map, the turn of the normal by a texture, and the shine */
export const COMMON = `
  ${lampGlsl}
  uniform highp sampler2D tShadow; uniform mat4 uShadowMat; uniform vec4 uShadowAt; uniform vec2 uShadowNear; uniform int uKey; uniform float uScale;      // uShadowAt: the lamp, and the size of one texel
  varying vec3 vW, vN; varying vec2 vUv;
  float grain(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  float farOf(float z){ return uShadowNear.x * uShadowNear.y / (uShadowNear.y - z * (uShadowNear.y - uShadowNear.x)); }
  float shadow(vec3 w, vec3 n, float soft){                                                     // 1 in the light. The nearer something is to what it shades, the sharper its edge
    if (uShadowAt.w <= 0.0) return 1.0; vec3 l = uShadowAt.xyz - w; float dl = length(l), tw = uShadowAt.w * dl / uScale; w += n * (0.003 + 1.3 * tw + 0.006 * (1.0 - clamp(dot(n, l) / dl, 0.0, 1.0))) + l / dl * 0.003;
    vec4 q = uShadowMat * vec4(w, 1.0); if (q.w <= 0.0) return 1.0; vec3 p = q.xyz / q.w * 0.5 + 0.5; if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) return 1.0;
    float here = q.w, a0 = grain(gl_FragCoord.xy) * 6.2832, s = ${FLAME.toFixed(3)} * soft, block = 0.0, n0 = 0.0;
    float r0 = clamp(s / here * uScale, 0.0, 0.06);
    for (int i = 0; i < 8; i++) { float f = (float(i) + 0.5) / 8.0, a = a0 + float(i) * 2.39996; float z = farOf(texture2D(tShadow, p.xy + vec2(cos(a), sin(a)) * sqrt(f) * r0).r); if (z < here - 0.004 - tw) { block += z; n0 += 1.0; } }
    if (n0 < 0.5) return 1.0; block /= n0; float r = clamp(s * (here - block) / block / here * uScale, uShadowAt.w * 1.2, 0.05), lit = 0.0;
    for (int i = 0; i < 14; i++) { float f = (float(i) + 0.5) / 14.0, a = a0 + float(i) * 2.39996; lit += step(here - 0.004 - tw - 0.35 * r * here / uScale, farOf(texture2D(tShadow, p.xy + vec2(cos(a), sin(a)) * sqrt(f) * r).r)); }
    return lit / 14.0; }
  void axes(vec3 n, vec2 uv, out vec3 T, out vec3 B){ vec3 p1 = dFdx(vW), p2 = dFdy(vW), a = cross(p2, n), b = cross(n, p1); float d = dot(p1, a); vec2 u1 = dFdx(uv), u2 = dFdy(uv); d = d < 0.0 ? -1.0 : 1.0; T = (a * u1.x + b * u2.x) * d; B = (a * u1.y + b * u2.y) * d; T /= max(length(T), 1e-12); B /= max(length(B), 1e-12); }
  float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.0) + 1.0; return a2 / (3.14159 * d * d); }
  #ifndef ROOM
  vec3 film(vec3 c){ c = max(c, 0.0); float m = max(c.r, max(c.g, c.b)); float k = m > 0.35 ? 0.35 + 0.62 * (1.0 - exp(-(m - 0.35) / 0.62)) : m; vec3 r = c * (k / max(m, 1e-5)); return mix(r, vec3(k), 0.35 * smoothstep(0.55, 1.4, m)); }      // bright places roll off instead of burning out
  #endif
  const vec3 FLAMEC = vec3(1.0, 0.62, 0.34);`;

const FRAG = `
  /*PLACE*/
  ${COMMON}
  uniform sampler2D tMap, tDetail, tWear, tWeave, tOpen; uniform vec3 uColor, uInner, uTrim; uniform float uRough, uSheen, uThrough, uShow, uOpen, uBump; uniform vec2 uSize; uniform vec4 uTile;
  #ifdef AO_VERTEX
  varying vec3 vC;
  #endif
  #ifdef HAIR
  vec3 hairShine(vec3 t, vec3 l, vec3 e, float shift, float p){ vec3 h = normalize(l + e); float th = dot(t, h) + shift, s = sqrt(max(1.0 - th * th, 0.0)); return vec3(smoothstep(-1.0, 0.0, dot(t, h)) * pow(s, p)); }
  #endif
  void main(){
    vec3 e = normalize(cameraPosition - vW); float side = gl_FrontFacing ? 1.0 : -1.0; vec3 g = normalize(vN) * side, n = g, c = uColor, T, B; float rough = uRough, ao = 1.0, alpha = 1.0, thin = uThrough;
  #ifdef CLOTH
    vec2 m = vUv * uSize; vec3 d = texture2D(tDetail, vUv).rgb, w = texture2D(tWear, vUv).rgb; ao = d.b; axes(g, m, T, B); vec2 s = (d.rg - 0.5) * 4.0;
    vec3 t = texture2D(tWeave, m * uTile.x).rgb, t2 = texture2D(tWeave, m.yx * uTile.x * 0.137 + 0.37).rgb; float near = 1.0 - smoothstep(2.5, 6.0, distance(cameraPosition, vW)); s += (t.rg - 0.5) * uTile.y; s += (t2.rg - 0.5) * uTile.z; n = normalize(g + (T * s.x + B * s.y) * side);
    float thread = t.b * 2.0; c = mix(uColor, uTrim, w.b); c *= mix(1.0, thread, 0.8) * (0.45 + 1.1 * w.r); c = mix(c, mix(vec3(0.050, 0.037, 0.025), c * 0.45, 0.35) * (0.6 + 0.8 * t.b), w.g * 0.80); rough = mix(rough, 0.98, w.g); if (!gl_FrontFacing) { c = mix(uInner, c, 0.25) * 0.55; ao *= 0.45; }
  #endif
  #ifdef FACE
    vec3 d = texture2D(tDetail, vUv).rgb; c = texture2D(tMap, vUv).rgb * uColor; ao = texture2D(tOpen, vUv).r; axes(g, vUv, T, B); vec2 s = (d.rg - 0.5) * uBump; n = normalize(g + T * s.x + B * s.y); vec3 soft = normalize(g + (T * s.x + B * s.y) * 0.45); rough = clamp(d.b * uRough, 0.12, 1.0);
  #endif
  #ifdef MAPPED
    vec3 d = texture2D(tDetail, vUv).rgb; c = texture2D(tMap, vUv).rgb * uColor; axes(g, vUv, T, B); n = normalize(g + (T * (d.r - 0.5) + B * (d.g - 0.5)) * uBump);
  #endif
  #ifdef VEIL
    vec2 m = vUv * uTile.x; float dist = distance(cameraPosition, vW), hole = texture2D(tWeave, m).b * 2.0; float see = max(abs(dot(g, e)), 0.16); alpha = 1.0 - pow(1.0 - uOpen, 1.0 / see); alpha = clamp(alpha * mix(1.0, 0.35 + 0.8 * hole, 0.7 * (1.0 - smoothstep(0.8, 2.5, dist))), 0.0, 0.985); c *= 0.6 + 0.6 * hole; ao = 0.85;
    float rim = min(vUv.x, uSize.x - vUv.x); if (min(rim, vUv.y + uSize.y) < 0.005) alpha = max(alpha, 0.80);                                                      // its hem is folded over
  #endif
  #ifdef AO_VERTEX
  #ifndef HAIR
    ao *= vC.r;
  #endif
  #endif
  #ifdef EYE
    vec2 q = (vUv - 0.5) * 2.0; float r = length(q); vec3 a = normalize(vN); axes(a, vUv, T, B); float inside = 1.0 - smoothstep(0.42, 0.52, r); vec2 look = vec2(dot(e, T), dot(e, B)); vec2 u2 = vUv - look * 0.035 * inside;                                                                       // the iris lies behind the clear front of the eye
    c = texture2D(tMap, u2).rgb * uColor; vec3 dish = normalize(a - (T * q.x + B * q.y) * 1.4 * inside); n = normalize(a + (T * q.x + B * q.y) * 0.55 * inside); ao = clamp(1.05 - 0.75 * smoothstep(0.02, 0.42, q.y) - 0.35 * smoothstep(0.30, 0.9, r), 0.12, 1.0);
  #endif
  #ifdef HAIR
    vec4 m = texture2D(tMap, vUv); float keep = m.a; 
    #ifdef LASH
    keep = m.r;
    #endif
    float px = fwidth(keep); alpha = clamp((keep - 0.38) / max(px, 0.0001) + 0.5, 0.0, 1.0); if (alpha < 0.02) discard; axes(g, vUv, T, B); T = B; c = uColor * (0.35 + 1.3 * m.r); 
    #ifdef LASH
    c = uColor; ao = 0.8;
    #else
    ao = vC.r * (0.45 + 0.55 * m.b); n = normalize(vN);
    #endif
  #endif
    float nv = clamp(dot(n, e), 0.03, 1.0);
  #ifdef ROOM
    vec3 D = uAmbient * uBaked * (0.62 + 0.38 * n.y) * ao, S = D * pow(1.0 - nv, 4.0) * (1.0 - rough); float mo = max(dot(n, uMoonDir), 0.0); if (mo > 0.0) D += uMoonColor * mo * ao * moonOn(vW + g * 0.05);
  #else
    vec3 D = vec3(0.0135, 0.0195, 0.0345) * uDim * (0.55 + 0.45 * n.y) * ao, S = vec3(0.0025, 0.0036, 0.0064) * uDim * pow(1.0 - nv, 4.0) * ao * (1.0 - rough);
  #endif
    for (int i = 0; i < ${LAMPS}; i++) {
      if (uLamp[i].w <= 0.0) continue; vec3 v = uLamp[i].xyz - vW; float d2 = dot(v, v), dl = sqrt(d2); vec3 l = v / dl; float sh = i == uKey ? shadow(vW, g, 1.0) : mix(ao, 1.0, 0.4);
  #ifdef ROOM
      vec3 L = uLampColor * uLamp[i].w / (0.03 + d2); if (i == 0) sh *= lampShadow(vW + l * min(0.75, 0.6 * dl), g);
  #else
      vec3 L = FLAMEC * uLamp[i].w / (0.42 + d2 * (1.0 + 0.035 * d2));
  #endif
      float nl = dot(n, l), gl = dot(g, l); vec3 h = normalize(l + e); float nh = clamp(dot(n, h), 0.0, 1.0), lh = clamp(dot(l, h), 0.0, 1.0), up = clamp(nl, 0.0, 1.0);
  #ifdef ROOM
      D += uLampColor * uLamp[i].w * 0.055 / (d2 + 2.0) * ao * (0.75 + 0.25 * nl);
  #else
      D += L * FLAMEC * 0.050 * (0.60 - 0.40 * n.y) * ao * ao;                                  // what the floor and the walls send back
  #endif
  #ifdef FACE
      float sl = dot(soft, l); vec3 wrap = vec3(0.17, 0.07, 0.035), s3 = clamp((vec3(mix(gl, sl, 0.35), mix(sl, nl, 0.35), mix(sl, nl, 0.7)) + wrap) / (1.0 + wrap), 0.0, 1.0); vec3 sc = mix(vec3(sh), vec3(sqrt(sh), sh, sh * sh), 0.22); D += L * s3 * sc * mix(vec3(ao), vec3(1.0), vec3(0.80, 0.62, 0.55));      // light creeps round under the skin, red the farthest
      float a1 = rough * rough, f = 0.028 + 0.972 * pow(1.0 - lh, 5.0), vis = 0.25 / mix(nv, 1.0, 0.35); S += L * f * up * sh * vis * 3.14159 * (0.72 * ggx(nh, clamp(a1 + FLAME_A / dl, 0.05, 1.0)) + 0.28 * ggx(nh, clamp(a1 * 0.45 + FLAME_A / dl, 0.03, 1.0))) * smoothstep(0.0, 0.6, ao);
  #elif defined(EYE)
      D += L * clamp(mix(gl, dot(dish, l), inside) * 0.85 + 0.15, 0.0, 1.0) * sh * ao; float a1 = clamp(0.045 + FLAME_A * 0.8 / dl, 0.03, 0.4); S += L * ggx(nh, a1) * (0.026 + 0.97 * pow(1.0 - lh, 5.0)) * up * sh * uSheen * smoothstep(0.1, 0.5, ao);
  #elif defined(HAIR)
      D += L * clamp(nl * 0.75 + 0.25, 0.0, 1.0) * sh * ao * 0.55; float jit = (m.g - 0.5) * 0.30; S += L * sh * ao * clamp(nl * 0.6 + 0.4, 0.0, 1.0) * (0.25 + 1.5 * m.r) * (hairShine(T, l, e, -0.09 + jit, 110.0) * vec3(0.060) + hairShine(T, l, e, 0.14 + jit, 20.0) * vec3(0.026, 0.017, 0.012)) * uSheen;
  #else
      D += L * (clamp((nl + 0.08) / 1.08, 0.0, 1.0) * sh + thin * max(-gl, 0.0) * mix(0.4, 1.0, sh)) * mix(ao, 1.0, 0.65); float a1 = clamp(rough * rough + FLAME_A / dl, 0.05, 1.0); S += L * ggx(nh, a1) * (0.04 + 0.96 * pow(1.0 - lh, 5.0)) * up * sh * 0.25 / mix(nv, 1.0, 0.6) * 3.14159 * 0.8;
      float sn = 1.0 - nh * nh; S += c * L * uSheen * pow(max(sn, 0.01), 1.6) * clamp((nl + 0.25) / 1.25, 0.0, 1.0) * mix(sh, 1.0, 0.1) / (4.0 * (nv + 0.30)) * ao;                       // loose fibres that catch the light at the edges
  #endif
    }
    vec3 st = normalize(vec3(0.0, 3.4, -7.0) - vW); vec3 M = vec3(1.0, 0.60, 0.32) * (0.13 + 0.75 * max(dot(n, st), 0.0) + 0.10 * max(n.y, 0.0) + 0.85 * pow(1.0 - nv, 2.6)) * ao;
  #ifdef ROOM
    gl_FragColor = vec4(film(inAir(mix(c * D + S, c * M, uMurder) * uShow, vW, uMine, uLampColor)), alpha);
  #else
    gl_FragColor = vec4(film(mix(c * D + S, c * M, uMurder) * uShow), alpha);
  #endif
  }`.replaceAll('FLAME_A', (FLAME / 2.4).toFixed(4));

const blank = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); blank.needsUpdate = true; const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true;
const flat = (...c) => { const t = new THREE.DataTexture(new Uint8Array([...c, 255]), 1, 1); t.needsUpdate = true; return t; };
/* one figure's shadow: seen from its lamp */
export class Shade {
  constructor(size = 1024) { this.rt = new THREE.WebGLRenderTarget(size, size, { depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.rt.depthTexture = new THREE.DepthTexture(size, size, THREE.UnsignedIntType); this.cam = new THREE.PerspectiveCamera(100, 1, 0.08, 12); this.u = { tShadow: { value: this.rt.depthTexture }, uShadowMat: { value: new THREE.Matrix4() }, uShadowAt: { value: new THREE.Vector4(0, 0, 0, 0) }, uShadowNear: { value: new THREE.Vector2(0.08, 12) }, uScale: { value: 1 }, uKey: { value: -1 } }; }
  /* scene: what throws the shadow; at: middle of the figure, r: how far it reaches from there */
  draw(renderer, scene, at, r = 1.0, keep) {
    let k = -1, best = 0.02; LIGHT.lamp.value.forEach((l, i) => { if (l.w <= 0) return; const d2 = (l.x - at.x) ** 2 + (l.y - at.y) ** 2 * 0.3 + (l.z - at.z) ** 2, s = l.w / (0.4 + d2); if (s > best) { best = s; k = i; } }); if (keep !== undefined) k = keep; this.u.uKey.value = k; if (k < 0) { this.u.uShadowAt.value.w = 0; return; }
    const l = LIGHT.lamp.value[k], c = this.cam, d = Math.hypot(l.x - at.x, l.y - at.y, l.z - at.z); c.position.set(l.x, l.y, l.z); c.up.set(0, 1, 0.001); c.lookAt(at); c.fov = Math.min(152, 2 * Math.asin(Math.min(0.97, r / Math.max(d, r * 1.001))) * 57.3); c.near = Math.max(0.06, d - r * 1.5); c.far = d + r * 4; c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.u.uShadowMat.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); this.u.uShadowAt.value.set(l.x, l.y, l.z, 1 / this.rt.width); this.u.uShadowNear.value.set(c.near, c.far); this.u.uScale.value = 0.5 / Math.tan(c.fov / 114.6);
    const was = renderer.getRenderTarget(), auto = renderer.autoClear; renderer.autoClear = true; renderer.setRenderTarget(this.rt); scene.overrideMaterial = null; c.layers.set(5); renderer.render(scene, c); renderer.setRenderTarget(was); renderer.autoClear = auto;
  }
}

/* A room that is drawn live (loadRoom of the manor) brings its own lantern colour, mist, moon and film curve, and figures must share them or they look pasted in.
   enter(room, { lampPars, fogPars, tonePars }) once, before the figures are made or after. In such a room LIGHT.lamp holds the room's own strengths (0.72 for your lantern, which is number 0).
   enter(null) goes back to the rooms made of pictures. */
const every = new Set(); let place = null;
export function enter(room, glsl) {
  place = room && { u: room.uniforms, text: `
  #define ROOM
  precision highp samplerCubeShadow; precision highp sampler2DShadow;
  ${glsl.lampPars.replace(/\buLamp\b/g, 'uMine')} ${glsl.fogPars} ${glsl.tonePars}
  uniform vec3 uAmbient, uMoonDir, uMoonColor; uniform float uBaked; uniform sampler2DShadow tMoon; uniform mat4 uMoonMatrix;
  float moonOn(vec3 w){ vec3 p = (uMoonMatrix * vec4(w, 1.0)).xyz; if (any(greaterThan(abs(p - 0.5), vec3(0.5)))) return 1.0; float s = 0.0; for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708 + 0.6; s += texture(tMoon, vec3(p.xy + vec2(cos(a), sin(a)) / 1400.0, p.z - 0.001)); } return s * 0.25; }` };
  for (const m of every) settle(m);
}
function settle(m) {
  m.fragmentShader = m.userData.text.replace('/*PLACE*/', place ? place.text : ''); if (place) { for (const k of ['uLampColor', 'uLampAt', 'tLamp', 'uLampClip', 'uFogColor', 'uFog', 'uGlow', 'uExposure', 'uFlash', 'uAmbient', 'uBaked', 'uMoonDir', 'uMoonColor', 'tMoon', 'uMoonMatrix']) m.uniforms[k] = place.u[k]; m.uniforms.uMine = place.u.uLamp; } m.needsUpdate = true;
}
/* a scene of figures for room.casters: the lantern's shadow cube sees their shadow shapes, not the figures themselves */
export function casts(scene) { scene.onBeforeRender = (r, s, c) => { const t = r.getRenderTarget(); s.userData.cube = !!(t && t.isWebGLCubeRenderTarget); if (s.userData.cube) c.layers.set(5); }; scene.onAfterRender = (r, s, c) => { if (s.userData.cube) c.layers.set(0); }; return scene; }
const HOLE = 'uniform sampler2D tMap; varying vec2 vUv; void main(){ vec4 m = texture2D(tMap, vUv); if (KEEP < 0.4) discard; gl_FragColor = vec4(1.0); }';
export function stuff(kind, o, shade) {
  const defines = {}; for (const k of kind.split(' ')) defines[k] = 1; const v = (x, d) => ({ value: x ?? d });
  const m = new THREE.ShaderMaterial({ defines, vertexShader: VERT, fragmentShader: FRAG, side: o.side ?? THREE.FrontSide, alphaToCoverage: !!defines.HAIR, transparent: !!defines.VEIL, depthWrite: !defines.VEIL,
    uniforms: { uLamp: LIGHT.lamp, uMurder: LIGHT.murder, uDim: LIGHT.dim, ...shade.u, uColor: { value: new THREE.Color(o.color || '#ffffff') }, uInner: { value: new THREE.Color(o.inner || o.color || '#ffffff') }, uTrim: { value: new THREE.Color(o.trim || o.color || '#ffffff') }, uRough: v(o.rough, 0.85), uSheen: v(o.sheen, 0.5), uThrough: v(o.through, 0), uShow: v(1), uOpen: v(o.cover, 1), uBump: v(o.bump, 4.2), uPull: v(o.pull, 0), uSize: { value: new THREE.Vector2(...(o.size || [1, 1])) }, uTile: { value: new THREE.Vector4(...(o.tile || [4, 1, 0.4, 0])) }, tMap: v(o.map, white), tDetail: v(o.detail, blank), tWear: v(o.wear, blank), tWeave: v(o.weave, blank), tOpen: v(o.open, white) } });
  m.userData.text = FRAG; every.add(m); if (place) settle(m); m.userData.hole = defines.HAIR ? (defines.LASH ? 'm.r' : 'm.a') : null; return m;
}

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
export async function tex(name, srgb, repeat, dir = DIR) { const im = new Image(); im.src = dir + name + '.webp'; await im.decode(); const t = new THREE.Texture(im); t.flipY = true; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.premultiplyAlpha = false; t.needsUpdate = true; return t; }
export async function parts(name, dir = DIR) { const [g, info] = await Promise.all([loader.loadAsync(dir + name + '.glb'), fetch(dir + name + '.json').then(r => r.json())]), out = {}; g.scene.updateMatrixWorld(true); g.scene.traverse(o => { if (o.isMesh) out[o.name] = o.geometry; }); return { out, info, scene: g.scene }; }
/* puts a part into the picture and into its own shadow */
export function wear(root, geo, mat) { const m = new THREE.Mesh(geo, mat), h = mat.userData.hole, s = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: VERT, uniforms: { uPull: { value: 0 }, tMap: mat.uniforms.tMap }, fragmentShader: h ? HOLE.replace('KEEP', h) : 'void main(){ gl_FragColor = vec4(1.0); }', side: THREE.DoubleSide })); m.frustumCulled = s.frustumCulled = false; s.layers.set(5); root.add(m, s); return m; }

export async function standIn() {
  const n = 'stand_in_', [m, rn, rd, weave, fc, fn, fo, bc, bn, bo, eye, hair, lash] = await Promise.all([boned('stand_in'), tex(n + 'robe_n'), tex(n + 'robe_d'), tex('weave_silk', false, true), tex(n + 'face_c', true), tex(n + 'face_n'), tex(n + 'face_o'), tex(n + 'back_c', true), tex(n + 'back_n'), tex(n + 'back_o'), tex('eye', true), tex('hair'), tex('lash')]);
  const calm = flat(128, 128, 255), clean = flat(150, 0, 0), info = m.info, shade = new Shade(1024), two = THREE.DoubleSide, M = { robe: stuff('CLOTH', { color: '#b9ad98', inner: '#8f8472', trim: '#c2b8a6', detail: rn, wear: rd, weave, size: info.robe, tile: [5, 1.1, 0.5, 0], rough: 0.78, sheen: 0.35, through: 0.10, side: two, pull: 0.008 }, shade),
    under: stuff('CLOTH', { color: '#cfc6b6', detail: calm, wear: clean, weave, size: [1, 1], tile: [7, 0.9, 0.3, 0], rough: 0.8, sheen: 0.3, side: two }, shade),
    face: stuff('FACE', { map: fc, detail: fn, open: fo, rough: 1 }, shade), back: stuff('FACE', { map: bc, detail: bn, open: bo, rough: 1 }, shade), eye: stuff('EYE', { map: eye, sheen: 1.1 }, shade), hair: stuff('HAIR AO_VERTEX', { map: hair, color: '#080605', sheen: 1, side: two, pull: 0.009 }, shade), lash: stuff('HAIR LASH', { map: lash, color: '#050404', side: two, sheen: 0.2, pull: 0.0004 }, shade) };
  const b = new Body(m, { robe: M.robe, under: M.under, under2: M.under, face: M.face, back: M.back, eyeL: M.eye, eyeR: M.eye, hair: M.hair, lash: M.lash }); twins(b); b.pose({ stride: 0 });
  return { root: b.root, body: b, shade, M, info, turn(a, nod = 0) { b.at.neck.rotation.set(nod * 0.4, a * 0.35, 0); b.at.head.rotation.set(nod * 0.6, a * 0.65, 0); } };
}

/* the shadow a figure throws on a floor that is only a picture: a sheet that darkens the picture where the lantern cannot reach */
export function floorShadow(shade, size = 7, dark = 0.8) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ vertexShader: VERT, transparent: true, depthWrite: false, depthTest: false, uniforms: { ...shade.u, uLamp: LIGHT.lamp, uDark: { value: dark }, uPull: { value: 0 } },
    fragmentShader: COMMON + `uniform float uDark; void main(){ if (uShadowAt.w <= 0.0) discard; float sh = shadow(vW, vec3(0.0, 1.0, 0.0), 1.0), k = 0.0, all = 0.02; for (int i = 0; i < 6; i++) { vec3 v = uLamp[i].xyz - vW; float d2 = dot(v, v), s = uLamp[i].w * max(v.y, 0.0) / sqrt(d2) / (0.42 + d2 * (1.0 + 0.035 * d2)); all += s; if (i == uKey) k = s; } gl_FragColor = vec4(0.0, 0.0, 0.0, (1.0 - sh) * k / all * uDark * smoothstep(0.5, 0.36, length(vUv - 0.5))); }` })); m.renderOrder = -1; return m;
}

/* a figure with bones: the same mixing of poses as before (Body), new surfaces, and every part once more for the shadow */
async function boned(name) {
  const { info, scene } = await parts(name), P = {}; scene.traverse(o => { if (o.isSkinnedMesh) { info.inverse = info.inverse || info.bones.map(b => o.skeleton.boneInverses[o.skeleton.bones.findIndex(q => q.name === b)]); P[o.name] = { g: o.geometry, names: o.morphTargetDictionary || {}, n: o.geometry.morphAttributes.position ? o.geometry.morphAttributes.position.length : 0 }; } });
  const J = info.bones.map(b => scene.getObjectByName(b)); info.places = J.map(j => j.getWorldPosition(new THREE.Vector3())); info.parents = J.map(j => info.bones.indexOf(j.parent.name)); info.turns = {}; for (const [p, t] of Object.entries(info.poses)) info.turns[p] = Object.entries(t).map(([b, q]) => [info.bones.indexOf(b), new THREE.Quaternion(...q)]); return { parts: P, info };
}
/* every part once more, plain, for the figure's own shadow map (layer 5); the veil gets a first pass that only writes its depth */
function twins(b) {
  const two = THREE.DoubleSide;
  for (const [name, s] of Object.entries({ ...b.meshes })) { if (name === 'veil') {                                                                       // only its nearest layer is drawn: first the depth, then the gauze
      s.renderOrder = 3; const d = new THREE.SkinnedMesh(s.geometry, new THREE.ShaderMaterial({ vertexShader: VERT, uniforms: { uPull: { value: 0 } }, fragmentShader: 'void main(){ gl_FragColor = vec4(0.0); }', colorWrite: false, transparent: true, side: two })); d.renderOrder = 2; d.frustumCulled = false; d.bind(s.skeleton, s.bindMatrix); s.add(d); continue;
    }
    const h = s.material.userData.hole, t = new THREE.SkinnedMesh(s.geometry, new THREE.ShaderMaterial({ vertexShader: VERT, uniforms: { uPull: { value: 0 }, tMap: s.material.uniforms.tMap }, fragmentShader: h ? HOLE.replace('KEEP', h) : 'void main(){ gl_FragColor = vec4(1.0); }', side: two })); t.frustumCulled = false; t.bind(s.skeleton, s.bindMatrix); if (s.morphTargetInfluences) t.morphTargetInfluences = s.morphTargetInfluences; t.layers.set(5); s.add(t); }
}
export async function friend(dye = '#3b2824', tie = '#44100e') {
  const n = 'friend_', V1 = 'people/v1/', [m, rn, rd, weave, fc, fn, fo, bc, bn, bo, eye, lash, hatC, hatN, handC, handN, lantern] = await Promise.all([boned('friend'), tex(n + 'robe_n'), tex(n + 'robe_d'), tex('weave_linen', false, true), tex(n + 'face_c', true), tex(n + 'face_n'), tex(n + 'face_o'), tex(n + 'back_c', true), tex(n + 'back_n'), tex(n + 'back_o'), tex('eye', true), tex('lash'), tex('hat_c', true, false, V1), tex('hat_n', false, false, V1), tex('hands_c', true, false, V1), tex('hands_n', false, false, V1), tex('lantern', false, true, V1)]);
  const shade = new Shade(1024), two = THREE.DoubleSide, calm = flat(128, 128, 255), clean = flat(140, 0, 0), dark = new THREE.Color(dye).multiplyScalar(0.45), cloth = (color, tile, o = {}) => stuff(o.kind || 'CLOTH', { color, detail: calm, wear: clean, weave, size: [1, 1], tile, side: two, rough: 0.85, sheen: 0.45, ...o }, shade);
  const M = { robe: cloth(dye, [4.2, 2.4, 1.0, 0], { detail: rn, wear: rd, size: m.info.robe, inner: '#3a2f28', trim: dark, sheen: 0.7, pull: 0.008 }), under: cloth('#a89d8c', [6, 1.2, 0.5, 0]), sash: cloth(tie, [7, 1.1, 0.6, 0], { kind: 'CLOTH AO_VERTEX', rough: 0.7, pull: 0.009 }), face: stuff('FACE', { map: fc, detail: fn, open: fo, rough: 1 }, shade), back: stuff('FACE', { map: bc, detail: bn, open: bo, rough: 1 }, shade), eye: stuff('EYE', { map: eye, sheen: 2.6 }, shade), lash: stuff('HAIR LASH', { map: lash, color: '#050404', side: two, sheen: 0.2, pull: 0.0004 }, shade),
    hands: stuff('FACE', { map: handC, detail: handN, rough: 0.52, bump: 3.2, color: '#d3bcae', pull: 0.008 }, shade), hat: stuff('MAPPED AO_VERTEX', { map: hatC, detail: hatN, bump: 2.0, color: '#b8ab95', rough: 0.62, sheen: 0.2, side: two }, shade), shoe: cloth('#0d0c0f', [9, 1, 0.3, 0], { kind: 'CLOTH' }), veil: stuff('VEIL', { color: '#0d0b0a', weave, cover: 0.60, tile: [16, 0, 0, 0], size: [2.106, 0.47], rough: 0.9, sheen: 0.8, through: 0.5, side: two }, shade) };
  const b = new Body(m, { robe: M.robe, under: M.under, under2: M.under, sash: M.sash, knot: M.sash, end0: M.sash, end1: M.sash, face: M.face, back: M.back, eyeL: M.eye, eyeR: M.eye, lash: M.lash, hands: M.hands, hat: M.hat, shoeL: M.shoe, shoeR: M.shoe, veil: M.veil }); b.M = { sash: plain({ color: tie, rough: 0.8 }) };
  twins(b);
  const c = carry(b, { lantern, fixed: { wood: plain({ color: '#1d120a', rough: 0.5 }), string: plain({ color: '#1a1210' }) } }); return { root: b.root, body: b, carry: c, shade, M, info: m.info };
}
