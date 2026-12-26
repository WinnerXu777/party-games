// What people are made of: scanned heads with painted skin, sewn and draped cloth, locks of hair, bones, and a shadow of their own lantern on themselves.
// Built in art/people (build.py), put on the floor and moved by people.js. How it is made and what it costs: docs/manor-horror/characters.md.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { LIGHT, LAMPS, clamp } from './house.js';

const DIR = 'people/v2/', OWN = 5, ROOM = 1;                                       // the layers a figure's own shadow map and the shadows of the room look at
export const FLAME = 0.085;                                                        // how wide a paper lantern shines, in metres: it decides how soft shadows are
/* The place decides how light falls (LIGHT.glsl of house.js and yard.js). In the live rooms there is one lantern with a shadow and four without; between the pictures all five are alike. */
const live = () => !!LIGHT.uniforms.uMore, prelude = () => (live() ? '#define ROOM\n' : '') + LIGHT.glsl + `
  vec4 lampAt(int i){ ${live() ? 'return i == 0 ? uLamp : uMore[i - 1];' : 'return uLamp[i];'} }`;

const VERT = `
  #include <common>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #ifdef AO_VERTEX
  attribute vec3 color; varying vec3 vC;
  #endif
  varying vec3 vW, vN; varying vec2 vUv;
  uniform float uPull;
  #ifdef CUT
  varying float vHigh;
  #endif
  #ifdef HANG
  uniform vec2 uBlow;
  #endif
  #ifdef SWAY
  uniform vec3 uSway;
  #endif
  #ifdef WAG
  uniform vec3 uWag;
  #endif
  void main(){
    #include <beginnormal_vertex>
    #include <morphnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <morphtarget_vertex>
  #ifdef CUT
    vHigh = transformed.y;
  #endif
    #include <skinning_vertex>
  #ifdef SWAY
    { float k = clamp((0.98 - transformed.y) / 0.90, 0.0, 1.0); k *= sqrt(k); float s = sin(uSway.z * k), c = cos(uSway.z * k); transformed.xz = mat2(c, -s, s, c) * transformed.xz + uSway.xy * k; }      // the skirt of the robe: it stays behind when the body sets off, and swings on when it stops (gait.js)
  #endif
  #ifdef HANG
    { float k = color.g * color.g; transformed.z += k * (0.018 * uBlow.x + (0.003 + 0.009 * uBlow.x) * sin(uv.x * 9.0 + uBlow.y * 4.2)); transformed.x += k * (0.002 + 0.006 * uBlow.x) * sin(uv.y * 5.0 + uBlow.y * 3.1); }      // the lower end of the cloth swings; green of the corner: how freely it hangs
  #endif
  #ifdef WAG
    transformed += uWag * color.g;                                                             // feathers and wings of a headdress follow the head late (people.js, wear); green of the corner: how far
  #endif
    vec4 w = modelMatrix * vec4(transformed, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * objectNormal; vUv = uv;
  #ifdef AO_VERTEX
    vC = color;
  #endif
    vec4 v = viewMatrix * w, d = projectionMatrix * vec4(v.xy, v.z + uPull, 1.0); gl_Position = projectionMatrix * v; if (uPull != 0.0) gl_Position.z = d.z / d.w * gl_Position.w;      // metres nearer the eye
  }`;

/* what every surface shares: lamps, the shadow map, the turn of the normal by a texture, and the shine */
const COMMON = `
  uniform highp sampler2D tShadow; uniform mat4 uShadowMat; uniform vec4 uShadowAt; uniform vec2 uShadowNear; uniform float uScale;      // uShadowAt: the lamp, and the size of one texel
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
  ${COMMON}
  #ifdef ROOM
  float moonOn(vec3 w){ vec3 p = (uMoonMatrix * vec4(w, 1.0)).xyz; if (any(greaterThan(abs(p - 0.5), vec3(0.5)))) return 1.0; float s = 0.0; for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708 + 0.6; s += texture(tMoon, vec3(p.xy + vec2(cos(a), sin(a)) / 1400.0, p.z - 0.001)); } return s * 0.25; }
  #endif
  uniform sampler2D tMap, tDetail, tWear, tWeave, tOpen; uniform vec3 uColor, uInner, uTrim; uniform float uRough, uSheen, uThrough, uShow, uBump, uCold; uniform vec2 uSize; uniform vec4 uTile;
  #ifdef AO_VERTEX
  varying vec3 vC;
  #endif
  #ifdef CUT
  varying float vHigh; uniform vec2 uCut;                                                      // where a neck ends: a height, and which side of it is gone (1 above, -1 below)
  #endif
  #ifdef MELT
  uniform sampler2D tMap2, tDetail2, tOpen2; uniform vec2 uMelt;                               // x: how much of the second skin there is, y: how far it has torn
  #endif
  #ifdef HAIR
  vec3 hairShine(vec3 t, vec3 l, vec3 e, float shift, float p){ vec3 h = normalize(l + e); float th = dot(t, h) + shift, s = sqrt(max(1.0 - th * th, 0.0)); return vec3(smoothstep(-1.0, 0.0, dot(t, h)) * pow(s, p)); }
  #endif
  void main(){
  #ifdef CUT
    if (uCut.y != 0.0 && (vHigh - uCut.x) * uCut.y > 0.004 * sin(vUv.x * 90.0) + 0.003 * sin(vUv.x * 233.0)) discard;
  #endif
    vec3 e = normalize(cameraPosition - vW); float side = gl_FrontFacing ? 1.0 : -1.0; vec3 g = normalize(vN) * side, n = g, c = uColor, T, B; float rough = uRough, ao = 1.0, alpha = 1.0, thin = uThrough;
  #ifdef CLOTH
    vec2 m = vUv * uSize; vec3 d = texture2D(tDetail, vUv).rgb, w = texture2D(tWear, vUv).rgb; ao = d.b; axes(g, m, T, B); vec2 s = (d.rg - 0.5) * 4.0;
    vec3 t = texture2D(tWeave, m * uTile.x).rgb, t2 = texture2D(tWeave, m.yx * uTile.x * 0.137 + 0.37).rgb; float near = 1.0 - smoothstep(2.5, 6.0, distance(cameraPosition, vW)); s += (t.rg - 0.5) * uTile.y; s += (t2.rg - 0.5) * uTile.z; n = normalize(g + (T * s.x + B * s.y) * side);
    float thread = t.b * 2.0; c = mix(uColor, uTrim, w.b); c *= mix(1.0, thread, 0.8) * (0.45 + 1.1 * w.r); c = mix(c, mix(vec3(0.050, 0.037, 0.025), c * 0.45, 0.35) * (0.6 + 0.8 * t.b), w.g * 0.80); rough = mix(rough, 0.98, w.g); if (!gl_FrontFacing) { c = mix(uInner, c, 0.25) * 0.55; ao *= 0.45; }
  #endif
  #ifdef FACE
    vec3 d = texture2D(tDetail, vUv).rgb; c = texture2D(tMap, vUv).rgb * uColor; ao = texture2D(tOpen, vUv).r;
  #ifdef MELT
    { float k = uMelt.x; vec3 o2 = texture2D(tOpen2, vUv).rgb; d = mix(d, texture2D(tDetail2, vUv).rgb, k); c = mix(c, texture2D(tMap2, vUv).rgb * uInner, k); ao = mix(ao, o2.r, k);
      if (uMelt.y > 0.0 && o2.g > 0.02) { float t = o2.g - (1.0 - uMelt.y); if (t > 0.0) discard; float rim = smoothstep(-0.10, 0.0, t); c = mix(c, vec3(0.16, 0.022, 0.018), 0.85 * rim); d.b = mix(d.b, 0.22, rim); } }
  #endif
    axes(g, vUv, T, B); vec2 s = (d.rg - 0.5) * uBump; n = normalize(g + T * s.x + B * s.y); vec3 soft = normalize(g + (T * s.x + B * s.y) * 0.45); rough = clamp(d.b * uRough, 0.12, 1.0);
  #endif
  #ifdef PLUME
    vec4 m = texture2D(tMap, vUv); alpha = clamp((m.a - 0.45) / max(fwidth(m.a), 0.0001) + 0.5, 0.0, 1.0); if (alpha < 0.02) discard; c = m.rgb * uColor;
  #endif
  #ifdef MAPPED
    vec3 d = texture2D(tDetail, vUv).rgb; c = texture2D(tMap, vUv).rgb * uColor; axes(g, vUv, T, B); n = normalize(g + (T * (d.r - 0.5) + B * (d.g - 0.5)) * uBump);
  #endif
  #ifdef AO_VERTEX
  #ifndef HAIR
    ao *= vC.r;
  #endif
  #ifdef HANG
    c *= mix(0.62, 1.0, smoothstep(0.30, 0.46, vC.b));                                          // its hem is folded over
  #endif
  #endif
  #ifdef HAIR
    vec4 m = texture2D(tMap, vUv); float keep = m.a, px = fwidth(keep); alpha = clamp((keep - 0.38) / max(px, 0.0001) + 0.5, 0.0, 1.0); if (alpha < 0.02) discard; axes(g, vUv, T, B); T = B; c = uColor * (0.35 + 1.3 * m.r); 
    ao = vC.r * (0.45 + 0.55 * m.b); n = normalize(vN);
  #endif
  #ifdef GILT
    vec3 f0 = c * 1.6; c *= 0.45;                                       // gold leaf: it gives back the flame in its own color
  #else
    const vec3 f0 = vec3(0.04);
  #endif
    float nv = clamp(dot(n, e), 0.03, 1.0), reach = 0.0;
  #ifdef ROOM
    vec3 D = vec3(0.0032, 0.0044, 0.0068) * uDim * (0.62 + 0.38 * n.y) * ao, S = D * pow(1.0 - nv, 4.0) * (1.0 - rough); float mo = max(dot(n, uMoonDir), 0.0); if (mo > 0.0) D += uMoonColor * mo * ao * moonOn(vW + g * 0.05);
  #else
    vec3 D = vec3(0.0135, 0.0195, 0.0345) * uDim * (0.55 + 0.45 * n.y) * ao, S = vec3(0.0025, 0.0036, 0.0064) * uDim * pow(1.0 - nv, 4.0) * ao * (1.0 - rough);
  #endif
    for (int i = 0; i < ${LAMPS}; i++) {
      vec4 lamp = lampAt(i); if (lamp.w <= 0.0) continue; vec3 v = lamp.xyz - vW; float d2 = dot(v, v), dl = sqrt(d2); vec3 l = v / dl; float sh = distance(lamp.xyz, uShadowAt.xyz) < 0.3 ? shadow(vW, g, 1.0) : mix(ao, 1.0, 0.4);
  #ifdef ROOM
      vec3 L = uLampColor * lamp.w / (0.03 + d2); if (i == 0) sh *= lampShadow(vW + l * min(0.75, 0.6 * dl), g);
  #else
      vec3 L = FLAMEC * lamp.w / (0.42 + d2 * (1.0 + 0.035 * d2));
  #endif
      reach += 0.6 * L.r * sh; float nl = dot(n, l), gl = dot(g, l); vec3 h = normalize(l + e); float nh = clamp(dot(n, h), 0.0, 1.0), lh = clamp(dot(l, h), 0.0, 1.0), up = clamp(nl, 0.0, 1.0);
  #ifdef ROOM
      D += uLampColor * lamp.w * 0.055 / (d2 + 2.0) * ao * (0.75 + 0.25 * nl);
  #else
      D += L * FLAMEC * 0.050 * (0.60 - 0.40 * n.y) * ao * ao;                                  // what the floor and the walls send back
  #endif
  #ifdef FACE
      float sl = dot(soft, l); vec3 wrap = vec3(0.17, 0.07, 0.035), s3 = clamp((vec3(mix(gl, sl, 0.35), mix(sl, nl, 0.35), mix(sl, nl, 0.7)) + wrap) / (1.0 + wrap), 0.0, 1.0); vec3 sc = mix(vec3(sh), vec3(sqrt(sh), sh, sh * sh), 0.22); D += L * s3 * sc * mix(vec3(ao), vec3(1.0), vec3(0.80, 0.62, 0.55));      // light creeps round under the skin, red the farthest
      float a1 = rough * rough, f = 0.028 + 0.972 * pow(1.0 - lh, 5.0), vis = 0.25 / mix(nv, 1.0, 0.35); S += L * f * up * sh * vis * 3.14159 * (0.72 * ggx(nh, clamp(a1 + FLAME_A / dl, 0.05, 1.0)) + 0.28 * ggx(nh, clamp(a1 * 0.45 + FLAME_A / dl, 0.03, 1.0))) * smoothstep(0.0, 0.6, ao);
  #elif defined(HAIR)
      D += L * clamp(nl * 0.75 + 0.25, 0.0, 1.0) * sh * ao * 0.55; float jit = (m.g - 0.5) * 0.30; S += L * sh * ao * clamp(nl * 0.6 + 0.4, 0.0, 1.0) * (0.25 + 1.5 * m.r) * (hairShine(T, l, e, -0.09 + jit, 110.0) * vec3(0.060) + hairShine(T, l, e, 0.14 + jit, 20.0) * vec3(0.026, 0.017, 0.012)) * uSheen;
  #else
      D += L * (clamp((nl + 0.08) / 1.08, 0.0, 1.0) * sh + thin * max(-gl, 0.0) * mix(0.4, 1.0, sh)) * mix(ao, 1.0, 0.65); float a1 = clamp(rough * rough + FLAME_A / dl, 0.05, 1.0); S += L * ggx(nh, a1) * (f0 + (1.0 - f0) * pow(1.0 - lh, 5.0)) * up * sh * 0.25 / mix(nv, 1.0, 0.6) * 3.14159 * 0.8;
      float sn = 1.0 - nh * nh; S += c * L * uSheen * pow(max(sn, 0.01), 1.6) * clamp((nl + 0.25) / 1.25, 0.0, 1.0) * mix(sh, 1.0, 0.1) / (4.0 * (nv + 0.30)) * ao;                       // loose fibres that catch the light at the edges
  #endif
    }
    if (uCold > 0.0) { float k = uCold;                                                         // nothing warm comes back from it
      const vec3 grey = vec3(0.36, 0.50, 0.14), pale = vec3(0.94, 1.0, 1.03); D = mix(D, dot(D, grey) * pale, k); S = mix(S, dot(S, grey) * pale, k); }
    vec3 st = normalize(vec3(0.0, 3.4, -7.0) - vW); vec3 M = vec3(1.0, 0.60, 0.32) * (0.13 + 0.75 * max(dot(n, st), 0.0) + 0.10 * max(n.y, 0.0) + 0.85 * pow(1.0 - nv, 2.6)) * ao;
  #ifdef ROOM
  #ifdef DYED
    float level = 1.0 / (1.0 + 1.25 * uExposure * reach);                                      // its color is the only name a player has: it must not bleach, and its folds must still show
  #else
    float level = 1.0 / (1.0 + 0.32 * uExposure * D.r);            // close to a lantern cloth and skin keep their colour instead of turning white (as in yard.js)
  #endif
    D *= level; S *= level;
    gl_FragColor = vec4(film(inAir(mix(c * D + S, c * M, uMurder) * uShow, vW, uLamp, uLampColor)), alpha);
  #else
    gl_FragColor = vec4(film(mix(c * D + S, c * M, uMurder) * uShow), alpha);
  #endif
  }`.replaceAll('FLAME_A', (FLAME / 2.4).toFixed(4));

const blank = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); blank.needsUpdate = true; const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true;
const flat = (...c) => { const t = new THREE.DataTexture(new Uint8Array([...c, 255]), 1, 1); t.needsUpdate = true; return t; }, calm = flat(128, 128, 255), clean = flat(145, 0, 0);
/* one figure's shadow: seen from its lamp */
export class Shade {
  constructor(size = 1024) { this.rt = new THREE.WebGLRenderTarget(size, size, { format: THREE.RedFormat, depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.rt.depthTexture = new THREE.DepthTexture(size, size, THREE.UnsignedIntType); this.cam = new THREE.PerspectiveCamera(100, 1, 0.08, 12); this.u = { tShadow: { value: this.rt.depthTexture }, uShadowMat: { value: new THREE.Matrix4() }, uShadowAt: { value: new THREE.Vector4(0, 0, 0, 0) }, uShadowNear: { value: new THREE.Vector2(0.08, 12) }, uScale: { value: 1 } }; }
  /* scene: what throws the shadow; at: middle of the figure, r: how far it reaches from there */
  off() { this.u.uShadowAt.value.set(0, -99, 0, 0); }
  draw(renderer, scene, at, r = 1.0) {
    let k = -1, best = 0.02; LIGHT.lamp.value.forEach((l, i) => { if (l.w <= 0) return; const d2 = (l.x - at.x) ** 2 + (l.y - at.y) ** 2 * 0.3 + (l.z - at.z) ** 2, s = l.w / (0.4 + d2); if (s > best) { best = s; k = i; } }); if (k < 0) { this.off(); return; }
    const l = LIGHT.lamp.value[k], c = this.cam, d = Math.hypot(l.x - at.x, l.y - at.y, l.z - at.z); c.position.set(l.x, l.y, l.z); c.up.set(0, 1, 0.001); c.lookAt(at); c.fov = Math.min(152, 2 * Math.asin(Math.min(0.97, r / Math.max(d, r * 1.001))) * 57.3); c.near = Math.max(0.06, d - r * 1.5); c.far = d + r * 4; c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.u.uShadowMat.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); this.u.uShadowAt.value.set(l.x, l.y, l.z, 1 / this.rt.width); this.u.uShadowNear.value.set(c.near, c.far); this.u.uScale.value = 0.5 / Math.tan(c.fov / 114.6);
    const was = renderer.getRenderTarget(), side = renderer.getActiveCubeFace(), auto = renderer.autoClear, over = scene.overrideMaterial; renderer.autoClear = true; renderer.setRenderTarget(this.rt); scene.overrideMaterial = null; c.layers.set(OWN); renderer.render(scene, c); renderer.setRenderTarget(was, side); renderer.autoClear = auto; scene.overrideMaterial = over;      // it may be called in the middle of somebody else's drawing
  }
}

/* kind: words that switch parts of the shader on. CLOTH (DYED: in a player's color, HANG: over a face, SWAY: the skirt, GILT: gold), PLUME, FACE (MELT: two skins), MAPPED, HAIR; AO_VERTEX: how open a place is comes with its corner; WAG: it follows the head late; CUT: a neck that ends */
function stuff(kind, o, shade) {
  const defines = {}; for (const k of kind.split(' ')) defines[k] = 1; const v = (x, d) => ({ value: x ?? d });
  const m = new THREE.ShaderMaterial({ defines, vertexShader: VERT, fragmentShader: prelude() + FRAG, side: o.side ?? THREE.FrontSide, alphaToCoverage: !!(defines.HAIR || defines.PLUME),
    uniforms: { ...LIGHT.uniforms, ...shade.u, uColor: { value: new THREE.Color(o.color || '#ffffff') }, uInner: { value: new THREE.Color(o.inner || o.color || '#ffffff') }, uTrim: { value: new THREE.Color(o.trim || o.color || '#ffffff') }, uRough: v(o.rough, 0.85), uSheen: v(o.sheen, 0.5), uThrough: v(o.through, 0), uShow: v(1), uCold: v(o.cold, 0), uBump: v(o.bump, 4.2), uPull: v(o.pull, 0), uSize: { value: new THREE.Vector2(...(o.size || [1, 1])) }, uTile: { value: new THREE.Vector4(...(o.tile || [4, 1, 0.4, 0])) },
      uCut: o.cut || { value: new THREE.Vector2() }, uBlow: o.blow || { value: new THREE.Vector2() }, ...(o.sway ? { uSway: o.sway } : {}), ...(o.wag ? { uWag: o.wag } : {}), tMap: v(o.map, white), tDetail: v(o.detail, blank), tWear: v(o.wear, blank), tWeave: v(o.weave, blank), tOpen: v(o.open, white), ...(defines.MELT ? { tMap2: v(o.map2, white), tDetail2: v(o.detail2, blank), tOpen2: v(o.open2, white), uMelt: { value: new THREE.Vector2() } } : {}) } });
  m.userData.hole = defines.HAIR ? 'm.a' : null; m.userData.glows = true; return m;                                  // glows: the room makes no shadow of it by itself. The rough shapes below do that, for a fraction of the triangles
}

/* ---------------------------------------------------------------- files, each loaded once however many figures wear them */
const kept = {}, once = (k, f) => kept[k] || (kept[k] = f()), loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const tex = (name, srgb, repeat) => once(name, async () => { const im = new Image(); im.src = DIR + name + '.webp'; await im.decode(); const t = new THREE.Texture(im); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; return t; });
const all = async list => { const k = Object.keys(list), v = await Promise.all(k.map(n => tex(...list[n]))); return Object.fromEntries(k.map((n, i) => [n, v[i]])); };
const numbers = a => { const b = new Float32Array(a.count * a.itemSize); for (let i = 0, k = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) b[k++] = a.getComponent(i, j); return new THREE.BufferAttribute(b, a.itemSize); };      // the file packs its numbers in different ways, and joined parts must agree
const SHAPES = { low: ['under', 'sash', 'hands', 'shoe'], top: ['face', 'back', 'hood'] };                            // for shadows everything stiff is one shape below the neck and one above it
/* join: parts that share a material become one, because every part costs a phone one more order to draw. A part called x_far is the same shape with fewer triangles */
const model = (name, join) => once(name + '.glb', async () => {
  const [g, info] = await Promise.all([loader.loadAsync(DIR + name + '.glb'), fetch(DIR + name + '.json').then(r => r.json())]), P = {}; g.scene.updateMatrixWorld(true);
  g.scene.traverse(o => { if (!o.isSkinnedMesh) return; info.inverse = info.inverse || info.bones.map(b => o.skeleton.boneInverses[o.skeleton.bones.findIndex(q => q.name === b)]); P[o.name] = { g: o.geometry, names: o.morphTargetDictionary || {} }; });
  const as = (from, only) => { const l = from.map(n => P[n]).filter(Boolean).map(p => { const q = new THREE.BufferGeometry(); q.setIndex(p.g.index); for (const [k, a] of Object.entries(p.g.attributes)) if (!only || only.includes(k)) q.setAttribute(k, numbers(a)); return q; }); return l.length ? { g: mergeGeometries(l), names: {} } : null; };
  for (const far of ['', '_far']) for (const [to, from] of Object.entries(join)) { const p = as(from.map(n => n + far)); from.forEach(n => delete P[n + far]); if (p) P[to + far] = p; }
  for (const far of ['', '_far']) for (const [to, from] of Object.entries(SHAPES)) { const p = as(from.filter(n => !Object.keys((P[n + far] || {}).names || {}).length).map(n => n + far), ['position', 'skinIndex', 'skinWeight']); if (p) P[to + far] = p; }
  const J = info.bones.map(b => g.scene.getObjectByName(b)); info.places = J.map(j => j.getWorldPosition(new THREE.Vector3())); info.parents = J.map(j => info.bones.indexOf(j.parent.name)); info.turns = {}; for (const [p, t] of Object.entries(info.poses)) info.turns[p] = Object.entries(t).map(([b, q]) => [info.bones.indexOf(b), new THREE.Quaternion(...q)]);
  return { parts: P, info };
});

/* ---------------------------------------------------------------- a body: bones, the shapes cloth takes in each pose, a rougher copy for far away, and its own shadow */
const HOLE = 'uniform sampler2D tMap; varying vec2 vUv; void main(){ vec4 m = texture2D(tMap, vUv); if (KEEP < 0.4) discard; gl_FragColor = vec4(1.0); }', solid = { value: 0 }, _q = new THREE.Quaternion();
const plain = (map, hole, sway, wag) => { const m = new THREE.ShaderMaterial({ defines: { ...(sway ? { SWAY: 1 } : {}), ...(wag ? { WAG: 1, AO_VERTEX: 1 } : {}) }, vertexShader: VERT, uniforms: { uPull: solid, tMap: map, ...(sway ? { uSway: sway } : {}), ...(wag ? { uWag: wag } : {}) }, fragmentShader: hole ? HOLE.replace('KEEP', hole) : 'void main(){ gl_FragColor = vec4(1.0); }', side: THREE.DoubleSide }); m.userData.glows = true; return m; };
class Body {
  constructor(m, dress) {                                                         // dress: name of a part -> its material
    const { info, parts } = m; this.m = m; this.bones = info.bones.map((n, i) => { const b = new THREE.Bone(); b.name = n; const p = info.parents[i]; b.position.copy(info.places[i]); if (p >= 0) b.position.sub(info.places[p]); return b; }); info.parents.forEach((p, i) => { if (p >= 0) this.bones[p].add(this.bones[i]); });
    this.root = new THREE.Group(); this.root.add(this.bones[0]); this.at = Object.fromEntries(info.bones.map((n, i) => [n, this.bones[i]])); this.sk = new THREE.Skeleton(this.bones, info.inverse); this.near = {}; this.far = {}; this.cast = {}; this.dark = {}; this.shaped = []; this.away = null; const shape = plain({ value: null }), skirt = dress.robe.uniforms.uSway ? plain({ value: null }, null, dress.robe.uniforms.uSway) : shape;
    for (const [n, mat] of Object.entries(dress)) {
      if (!parts[n]) continue; const a = this.near[n] = this.add(parts[n], mat), f = parts[n + '_far'] && (this.far[n] = this.add(parts[n + '_far'], mat));
      if (n === 'robe' || n === 'hair') { const t = this.dark[n] = this.add(parts[n], n === 'hair' ? plain(mat.uniforms.tMap, mat.userData.hole) : skirt); t.layers.set(OWN); (f || a).layers.enable(ROOM); } else if (Object.keys(parts[n].names).length) { const t = this.dark[n] = this.add(parts[n], shape); t.layers.set(OWN); }
    }
    for (const n in SHAPES) if (parts[n]) this.cast[n] = [[parts[n], OWN], [parts[n + '_far'] || parts[n], ROOM]].map(([p, layer]) => { const t = this.add(p, shape); t.layers.set(layer); return t; });
    this.pose({}); this.apart(0);
  }
  add(p, mat, to = this.root) { const s = new THREE.SkinnedMesh(p.g, mat); s.frustumCulled = false; s.bind(p.sk || this.sk, new THREE.Matrix4()); s.names = p.names; if (p.g.morphAttributes.position) { s.morphTargetInfluences = new Array(p.g.morphAttributes.position.length).fill(0); this.shaped.push(s); } to.add(s); return s; }
  /* d: metres to the eye. Beyond 8 the rough copy is drawn */
  apart(d) { if (!this.far.robe) return; const away = this.away ? d > 7.6 : d > 8.2; if (away === this.away) return; this.away = away; for (const [n, s] of Object.entries(this.near)) s.visible = !away; for (const s of Object.values(this.far)) if (away) s.layers.enable(0); else s.layers.disable(0); }
  /* w: { raise, offer, reach, breath: 0..1, walk: 0..1, stride: 0..1 through two steps } */
  pose(w) {
    const B = this.bones, T = this.m.info.turns, inf = {}; for (const b of B) b.quaternion.identity(); const go = (name, k) => { if (k > 0.001 && T[name]) for (const [i, q] of T[name]) B[i].quaternion.slerp(q, k); };
    const s = (((w.stride || 0) % 1) + 1) % 1 * 8, i = Math.floor(s) % 8, j = (i + 1) % 8, f = s - Math.floor(s), wk = clamp(w.walk || 0, 0, 1.15);
    if (wk > 0.001 && T.walk0) { go('walk' + i, wk); for (const [n, q] of T['walk' + j]) { _q.identity().slerp(q, wk); B[n].quaternion.slerp(_q, f); } inf['walk' + i] = wk * (1 - f); inf['walk' + j] = wk * f; }
    for (const p of ['breath', 'reach', 'offer', 'raise']) { go(p, w[p] || 0); if (w[p]) inf[p] = w[p]; }
    for (const m of this.shaped) { if ('slip0' in m.names) continue; const a = m.morphTargetInfluences; a.fill(0); for (const p in inf) if (p in m.names) a[m.names[p]] = inf[p]; }
  }
}
/* Before a figure is drawn its own shadow is, once in every picture and only close to the eye. In the live rooms the first who look at the scene are the shadows of the room */
function shading(scene, f) { scene.onBeforeRender = (renderer, s, cam) => { if (f.busy || !f.stale || !f.body) return; f.busy = true; f.stale = false; if (f.dist < 6) f.shade.draw(renderer, scene, f.middle, f.reach); else f.shade.off(); f.busy = false; }; }

/* the skin that takes a face away: two pairs of textures, one calm and one pulled over the bone, and when it tears (files x_a_*, x_b_*) */
const nobody = n => ({ ac: [n + '_a_c', true], an: [n + '_a_n'], ao: [n + '_a_o'], bc: [n + '_b_c', true], bn: [n + '_b_n'], bo: [n + '_b_o'] });
const mouth = shade => ({ teeth: stuff('MAPPED AO_VERTEX', { cold: 0.55, color: '#8f8468', map: white, detail: flat(128, 128, 255), rough: 0.30, sheen: 0, side: THREE.DoubleSide }, shade), gums: stuff('MAPPED AO_VERTEX', { cold: 0.3, color: '#22080a', map: white, detail: flat(128, 128, 255), rough: 0.25, sheen: 0, side: THREE.DoubleSide }, shade) });
/* how far the jaw has dropped under the skin, and how far the skin has torn: 0 to 1 */
function straining(body, uMelt) { const { near } = body; return (wail, tear = 0, second = wail) => { for (const m of body.shaped) if ('wail' in m.names) m.morphTargetInfluences[m.names.wail] = wail; uMelt.x = second; uMelt.y = tear; near.teeth.material.visible = near.gums.material.visible = tear > 0; }; }

/* 无名替角, the Stand-In: grave robe closed the wrong way round, wet hair down to the hips, hands that hang too low, and nobody's face */
export async function standIn() {
  const [m, T] = await Promise.all([model('stand_in', { under: ['under', 'under2'] }), all({ rn: ['stand_in_robe_n'], rd: ['stand_in_robe_d'], ...nobody('stand_in_face'), kc: ['stand_in_back_c', true], kn: ['stand_in_back_n'], ko: ['stand_in_back_o'], weave: ['weave_silk', false, true], hair: ['hair'], handC: ['hands_c', true], handN: ['hands_n'] })]), shade = new Shade(), two = THREE.DoubleSide;
  const M = { robe: stuff('CLOTH', { cold: 0.5, color: '#8f8b80', inner: '#3a362f', trim: '#96917f', detail: T.rn, wear: T.rd, weave: T.weave, size: m.info.robe, tile: [5, 1.1, 0.5, 0], rough: 0.78, sheen: 0.35, through: 0.08, side: two, pull: 0.008 }, shade), under: stuff('CLOTH', { cold: 0.5, color: '#8f8b80', detail: calm, wear: clean, weave: T.weave, tile: [7, 0.9, 0.3, 0], rough: 0.8, sheen: 0.3, side: two }, shade),
    face: stuff('FACE MELT', { map: T.ac, detail: T.an, open: T.ao, map2: T.bc, detail2: T.bn, open2: T.bo, rough: 1, bump: 3.0, cold: 0.72, inner: '#ffffff' }, shade), back: stuff('FACE', { map: T.kc, detail: T.kn, open: T.ko, rough: 1, cold: 0.72 }, shade), ...mouth(shade), hands: stuff('FACE', { map: T.handC, detail: T.handN, rough: 0.6, bump: 5, color: '#7f8580', cold: 0.72 }, shade), hair: stuff('HAIR AO_VERTEX', { map: T.hair, color: '#070505', sheen: 0.9, side: two, pull: 0.009 }, shade) };
  const body = new Body(m, M), strain = straining(body, M.face.uniforms.uMelt.value); strain(0); return { root: body.root, body, shade, M, info: m.info, shading, strain, turn(a, nod = 0) { body.at.neck.rotation.set(nod * 0.4, a * 0.35, 0); body.at.head.rotation.set(nod * 0.6, a * 0.65, 0); } };
}

/* Whoever is in the house at night looks like everybody else: dark robe, dark hood, a cloth over the face. Only dye, the color of the cloth, its band and the sash, tells them apart.
   cut: where the neck ends when the head comes off (people.js, unmask) */
const FRIEND = { under: ['under', 'under2'], sash: ['sash', 'knot', 'end0', 'end1'], shoe: ['shoeL', 'shoeR'] };
export async function friend() {
  const [m, T] = await Promise.all([model('friend', FRIEND), all({ rn: ['friend_robe_n'], rd: ['friend_robe_d'], weave: ['weave_linen', false, true], handC: ['hands_c', true], handN: ['hands_n'], lantern: ['lantern', false, true] })]);
  const shade = new Shade(), two = THREE.DoubleSide, cut = { value: new THREE.Vector2(0, 0) }, blow = { value: new THREE.Vector2(0, 0) }, sway = { value: new THREE.Vector3() }, dye = { value: new THREE.Color('#44100e') }, cloth = (color, tile, o = {}) => stuff(o.kind || 'CLOTH', { color, detail: calm, wear: clean, weave: T.weave, tile, side: two, rough: 0.85, sheen: 0.45, ...o }, shade), dyed = m => { for (const u of ['uColor', 'uInner', 'uTrim']) m.uniforms[u] = dye; return m; };
  const top = cut => ({ hood: cloth('#17161a', [5, 2.2, 0.9, 0], { kind: 'CLOTH AO_VERTEX CUT', inner: '#0a090b', cut }), mask: dyed(cloth('#44100e', [6, 1.4, 0.7, 0], { kind: 'CLOTH AO_VERTEX DYED HANG', rough: 0.92, sheen: 0.25, through: 0.10, blow })) });
  const M = { robe: cloth('#17161a', [4.2, 2.4, 1.0, 0], { kind: 'CLOTH SWAY', sway, detail: T.rn, wear: T.rd, size: m.info.robe, inner: '#141317', trim: '#0c0b0e', sheen: 0.7, pull: 0.008 }), under: cloth('#3b3733', [6, 1.2, 0.5, 0]), sash: dyed(cloth('#44100e', [7, 1.1, 0.6, 0], { kind: 'CLOTH AO_VERTEX DYED SWAY', sway, rough: 0.7, pull: 0.009 })), hands: stuff('FACE', { map: T.handC, detail: T.handN, rough: 0.52, bump: 3.2, color: '#d3bcae', pull: 0.008 }, shade), shoe: cloth('#0d0c0f', [9, 1, 0.3, 0]), ...top(cut) };
  const body = new Body(m, M); return { root: body.root, body, shade, M, info: m.info, shading, cut: cut.value, blow: blow.value, sway: sway.value, dye: dye.value, top, lantern: T.lantern };
}

/* The cloth comes off, and nobody is under it. go(s): s seconds after it has come loose; 0 puts it back */
export async function bare(A) {
  const [m, T] = await Promise.all([model('bare', {}), all({ c: ['bare_c', true], n: ['bare_n'], o: ['bare_o'] })]), { body, shade } = A, sk = new THREE.Skeleton(body.bones, m.info.inverse), shape = plain({ value: null }), face = stuff('FACE', { map: T.c, detail: T.n, open: T.o, rough: 1, cold: 0.66, color: '#d6cfc0' }, shade), own = Object.entries({ face, cloth: A.M.mask, band: A.M.mask }).map(([n, mat]) => body.add({ ...m.parts[n], sk }, mat)), dark = own.slice(0, 2).map((o, i) => { const t = body.add({ ...m.parts[['face', 'cloth'][i]], sk }, shape); t.layers.set(OWN); return t; }), keys = [0, ...m.info.keys], END = keys[keys.length - 1];
  return { END, go(s) {
    const on = s > 0, a = own[1].morphTargetInfluences, i = Math.max(0, keys.findIndex(k => k >= s) - 1), f = clamp((s - keys[i]) / (keys[i + 1] - keys[i]), 0, 1); for (const o of [...own, ...dark]) o.visible = on; body.near.mask.visible = body.dark.mask.visible = !on;
    a.fill(0); if (i) a[i - 1] = 1 - f; if (i < a.length) a[i] = f; dark[1].morphTargetInfluences = a; own[1].visible = dark[1].visible = on && s < END; } };
}

/* What a friend can wear on the hood, so that colour is not the only thing that tells people apart: 'feathers', a general's helmet with two pheasant feathers, or 'wings', a scholar's hat. A: a friend. Everything hangs on the head, and nothing of it has the player's color; on(true) puts it on.
   tip: where the feathers end, or the middle between the wings, seen from the head */
export const CROWNS = { feathers: { tip: [0, 0.62, 0.66], quick: 6.6, drag: 0.15, far: 0.24 }, wings: { tip: [0, 0.16, 0.05], quick: 17, drag: 0.10, far: 0.05 } };
export async function crown(A, kind) {
  const [m, T] = await Promise.all([model('crown_' + kind, {}), all({ weave: ['weave_silk', false, true], ...(kind === 'feathers' ? { plume: ['feather', true] } : {}) })]), { body, shade } = A, two = THREE.DoubleSide, wag = { value: new THREE.Vector3() }, sk = new THREE.Skeleton(body.bones, m.info.inverse), root = new THREE.Group();
  const cloth = (kind, color, o) => stuff(kind + ' AO_VERTEX WAG', { color, detail: calm, wear: clean, weave: T.weave, tile: [9, 0.8, 0.3, 0], rough: 0.62, sheen: 0.5, side: two, wag, ...o }, shade);
  const M = { cap: cloth('CLOTH', '#1b181c'), wing: cloth('CLOTH', '#1f1a18', { through: 0.35 }), gold: cloth('CLOTH GILT', '#8a5f26', { tile: [3, 0.35, 0.2, 0], rough: 0.42, sheen: 0 }), silk: cloth('CLOTH', '#2c1d20', { rough: 0.8 }), plume: cloth('PLUME', '#c9bda6', { map: T.plume, sheen: 0.3, through: 0.3 }) }, shape = plain({ value: null }, null, null, wag), near = {}, far = {};
  for (const n in M) if (m.parts[n]) { near[n] = body.add({ ...m.parts[n], sk }, M[n], root); if (m.parts[n + '_far']) far[n] = body.add({ ...m.parts[n + '_far'], sk }, M[n], root); const t = body.add({ ...(m.parts[n + '_far'] || m.parts[n]), sk }, shape, root); t.layers.set(OWN); t.layers.enable(ROOM); }
  body.root.add(root); root.visible = false;
  return { kind, m, M, wag: wag.value, root, ...CROWNS[kind], on(yes) { root.visible = yes; for (const n in near) { if (yes) { body.near['crown_' + n] = near[n]; if (far[n]) body.far['crown_' + n] = far[n]; } else { delete body.near['crown_' + n]; delete body.far['crown_' + n]; } } const d = body.away ? 99 : 0; body.away = null; body.apart(d); } };
}
