// The manor as real 3D, drawn live: scanned materials, baked moonlight, and lanterns that throw real shadows.
//
//   const room = await loadRoom({ renderer, base, tex, basis, light: 'moon', sky: 'sky_moon.webp' });
//   scene.add(room.group); room.lamp.position.set(...); each frame: room.update(camera); renderer.render(scene, camera);
//
// The files come from mesh.py, bake.py, pack.py, materials.py and backdrop.py in this folder. x east, y up, z south, metres.
// One shader draws every surface of the room. What a surface is made of is one row of numbers in a small table (materials.json).
import * as THREE from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Files on the web are big and never change in place (a new version gets a new folder, v1, v2 ...), so with `keep` the page stores them itself and a second visit downloads nothing.
const STORE = 'manor-rooms', plain = u => u.replace(/\/v\d+\//, '/');
async function grab(url, tell, keep) {
  const full = new URL(url, location.href).href; let box = null, b; if (keep) try { box = await caches.open(STORE); } catch { /* private window, or an old browser */ }
  const had = box && await box.match(full); if (had) b = new Uint8Array(await had.arrayBuffer());
  else {
    const r = await fetch(full); if (!r.ok) throw new Error('missing ' + url); const all = +r.headers.get('content-length') || 0, bits = [], from = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await from.read(); if (done) break; bits.push(value); n += value.length; tell(all ? n / all : 0.5); }
    b = new Uint8Array(n); n = 0; for (const q of bits) { b.set(q, n); n += q.length; }
    if (box) box.put(full, new Response(b.slice())).then(async () => { for (const k of await box.keys()) if (k.url !== full && plain(k.url) === plain(full)) box.delete(k); }).catch(() => {});      // no room left on the phone: it is downloaded again next time
  }
  tell(1); if (b[0] === 0x1f && b[1] === 0x8b && b[2] === 8) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); return b;
}
export const stored = (url, keep = false, tell = () => {}) => grab(url, tell, keep);
// a .ktx2 file as a texture. Everything that is loading shares one unpacker (half a megabyte), which goes away when nothing has needed it for a few seconds
let ktx = null, busy = 0;
export async function texture(renderer, basis, data) {
  ktx = ktx || new KTX2Loader().setTranscoderPath(basis).detectSupport(renderer); busy++;
  try { return await new Promise((yes, no) => ktx.parse(data.buffer, yes, no)); } finally { busy--; setTimeout(() => { if (!busy && ktx) { ktx.dispose(); ktx = null; } }, 5000); }
}
async function read(url, tell, keep) {
  const b = await grab(url, tell, keep), n = new DataView(b.buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))), at = 4 + n;
  return { head, part: k => b.subarray(at + head.parts[k][0], at + head.parts[k][0] + head.parts[k][1]) };
}
const unpack = (n, stride, src) => { const out = new Uint8Array(n * stride); MeshoptDecoder.decodeVertexBuffer(out, n, stride, src); return out; };

// ------------------------------------------------------------------ shared by the room and by anything else that stands in it
export const lampPars = `
  uniform vec4 uLamp; uniform vec3 uLampColor, uLampAt[6]; uniform highp samplerCubeShadow tLamp; uniform vec2 uLampClip;      // the lantern you carry: xyz, strength
  float noise(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  int lampSide(vec3 v){ vec3 g = abs(v); return g.x >= g.y && g.x >= g.z ? (v.x > 0.0 ? 0 : 1) : g.y >= g.z ? (v.y > 0.0 ? 2 : 3) : (v.z > 0.0 ? 4 : 5); }
  float lampShadow(vec3 w, vec3 n){                                                    // 1 = lit. Eight taps, each already smoothed over four texels by the hardware
    // Each side of the shadow cube remembers where the lantern was when it was drawn. While you walk these places differ, and near the edge between two sides a point may belong to the one from here and to the other from there: then the other is asked,
    // and what no side has seen is looked up at the very edge of its own side, never on the neighbour's. (Looking there gave hard black patches round a walking lantern.)
    int f = lampSide(w - uLamp.xyz), f2 = lampSide(w - uLampAt[f]); if (f2 != f && lampSide(w - uLampAt[f2]) == f2) f = f2; vec3 v = w - uLampAt[f], e = f < 2 ? vec3(1.0, 0.0, 0.0) : f < 4 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0); float d = length(v);
    v += n * (0.006 + 0.012 * d); vec3 dir = normalize(v), t = normalize(cross(dir, abs(dir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0))), b = cross(dir, t);
    float far = uLampClip.y, near = uLampClip.x, len = length(v), a = far / (far - near), k = -near * far / ((far - near) * len), phi = noise(gl_FragCoord.xy) * 6.2831853, s = 0.0; if (len > far * 0.98) return 1.0;
    for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + 0.5) / 8.0) * 0.016, h = float(i) * 2.399963 + phi; vec3 q = dir + (t * cos(h) + b * sin(h)) * r; float m = max(dot(abs(q), e), 0.02), c = m * 0.998; q = mix(clamp(q, vec3(-c), vec3(c)), q, e); s += texture(tLamp, vec4(q, a + k / m)); }
    return s / 8.0;
  }`;
export const morePars = `
  uniform vec4 uMore[4]; uniform vec3 uPaneAt, uPaneX, uPaneY, uPaneColor;              // other people's lanterns (xyz, strength; no shadows of their own), and one glowing sheet such as a lit paper screen: middle, half its width, half its height
  vec3 lampLight(vec3 at, float power, vec3 w, vec3 N, vec3 n, vec3 V, vec3 diff, vec3 F0, float a, float ao){ vec3 L = at - w; float d2 = dot(L, L), d = sqrt(d2); L /= d; float nl = dot(n, L); vec3 c = diff * power * 0.055 / (d2 + 2.0) * ao * (0.75 + 0.25 * nl);
    if (nl <= 0.0) return c; float al = min(1.0, a + 0.10 / (2.5 * d + 0.1)), nh = max(dot(n, normalize(V + L)), 0.0), q = nh * nh * (al * al - 1.0) + 1.0; return c + power / (d2 + 0.03) * nl * smoothstep(-0.05, 0.12, dot(N, L)) * mix(ao, 1.0, 0.5) * (diff + F0 * (a * a) / (q * q) * 0.25 / (nl * 0.5 + 0.5)); }
  vec3 paneLight(vec3 w, vec3 n, vec3 V, vec3 diff, vec3 F0, float a, float ao, float shade){                     // a rectangle that shines to both sides
    vec3 z = normalize(cross(uPaneX, uPaneY)), c = uPaneAt - w, p0 = normalize(c - uPaneX - uPaneY), p1 = normalize(c + uPaneX - uPaneY), p2 = normalize(c + uPaneX + uPaneY), p3 = normalize(c - uPaneX + uPaneY), f = vec3(0.0);
    #define SIDE(A, B) { vec3 x = cross(A, B); float k = length(x); f += k > 1e-5 ? x / k * acos(clamp(dot(A, B), -1.0, 1.0)) : vec3(0.0); }
    SIDE(p0, p1) SIDE(p1, p2) SIDE(p2, p3) SIDE(p3, p0) f *= 0.15915494; if (dot(f, c) < 0.0) f = -f; float l = length(f), form = max((l * l + dot(f, n)) / (l + 1.0), 0.0);
    vec3 r = reflect(-V, n); float t = dot(c, z) / (abs(dot(r, z)) < 1e-4 ? 1e-4 : dot(r, z)), seen = 0.0; if (t > 0.0) { vec3 q = r * t - c; float hx = length(uPaneX), hy = length(uPaneY), b = 0.02 + a * t * 1.6; vec2 u = abs(vec2(dot(q, uPaneX) / hx, dot(q, uPaneY) / hy)), h = vec2(hx, hy); vec2 e = smoothstep(h + b, h - b, u) * min(vec2(1.0), h / b); seen = e.x * e.y; }
    return uPaneColor * (diff * form * mix(ao, 1.0, 0.25) * shade + (F0 + (1.0 - F0) * pow(1.0 - max(dot(n, V), 0.0), 5.0) * (1.0 - a)) * seen * sqrt(ao) * mix(shade, 1.0, 0.5)); }`;
export const fogPars = `
  uniform vec3 uFogColor; uniform float uFog, uGlow;
  vec3 inAir(vec3 c, vec3 w, vec4 lamp, vec3 lampColor){                               // mist between you and the surface, and the light of the lantern hanging in it
    vec3 r = w - cameraPosition; float d = length(r); r /= d; vec3 q = lamp.xyz - cameraPosition; float b = dot(q, r), h = sqrt(max(dot(q, q) - b * b, 1e-4) + 0.004);
    return mix(uFogColor, c, exp(-uFog * d)) + lampColor * lamp.w * uGlow * (atan((d - b) / h) + atan(b / h)) / h;
  }`;
export const tonePars = `
  uniform float uExposure, uFlash;
  vec3 agx(vec3 v){                                                                    // AgX (Troy Sobotka), as in three.js: bright light fades to white the way film does
    const mat3 IN = mat3(0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859);
    const mat3 OUT = mat3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405);
    const mat3 TO = mat3(0.6274, 0.0691, 0.0164, 0.3293, 0.9195, 0.0880, 0.0433, 0.0113, 0.8956), FROM = mat3(1.6605, -0.1246, -0.0182, -0.5876, 1.1329, -0.1006, -0.0728, -0.0083, 1.1187);
    v = IN * (TO * v); v = clamp((log2(max(v, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0); vec3 a = v * v, b = a * a;
    v = 15.5 * b * a - 40.14 * b * v + 31.96 * b - 6.868 * a * v + 0.4298 * a + 0.1191 * v - 0.00232;
    float l = dot(v, vec3(0.2126, 0.7152, 0.0722)); v = pow(max(v, 0.0), vec3(1.10)); v = l + (v - l) * 1.12;                      // a little more contrast and colour than plain AgX
    return clamp(FROM * pow(max(OUT * v, 0.0), vec3(2.2)), 0.0, 1.0);
  }
  vec3 film(vec3 c){ return agx(c * uExposure); }`;

// A thing that can move is not a separate mesh: its vertices carry its number, and this looks up where the thing is now (a turn and a shift, three rows of four).
const PARTS = `
  uniform highp sampler2D tParts;
  mat4 partAt(float id){ int p = int(id + 0.5); vec4 a = texelFetch(tParts, ivec2(0, p), 0), b = texelFetch(tParts, ivec2(1, p), 0), c = texelFetch(tParts, ivec2(2, p), 0); return transpose(mat4(a, b, c, texelFetch(tParts, ivec2(3, p), 0))); }`;
const VERT = `${PARTS}
  in float aMat, aPart; in vec3 aUvw; in vec4 aNor, aLight, aSide; uniform float uUv, uLightScale, uEmit; uniform vec3 uAmbient; uniform sampler2D tTable;
  out vec3 vW, vR, vN, vT, vE, vD; out vec2 vEdge; out float vMatter, vRnd, vLit;      // the same at all three corners of a triangle. Not "flat": for such values Safari writes a copy of the numbers of all triangles at every draw (WebKit bug 246335)
  vec3 s8(vec3 v){ v = floor(v * 255.0 + 0.5); return (v - step(127.5, v) * 256.0) / 127.0; }
  void main(){
    vec4 w = modelMatrix * vec4(position, 1.0); vR = w.xyz; float m = mod(aMat, 256.0), m0 = m; vMatter = m; vRnd = floor(aMat / 256.0) / 255.0; vT = aUvw * uUv; vEdge = aNor.zw; vLit = uEmit;
    vec2 o = s8(vec3(aNor.xy, 0.0)).xy; vec3 n = vec3(o, 1.0 - abs(o.x) - abs(o.y)); if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); vN = n;
    vE = aLight.rgb * aLight.rgb * uLightScale; vD = s8(aSide.xyz) * 2.0;
    if (aPart > 0.5) { mat4 m = partAt(aPart); float moved = m[3].w; vLit += m[0].w; m[3].w = 1.0; m[0].w = m[1].w = m[2].w = 0.0; w = m * w; if (vLit < 0.01 && texelFetch(tTable, ivec2(4, int(m0 + 0.5)), 0).r > 10.0) w.xyz = m[3].xyz; vN = mat3(m) * vN; vD = mat3(m) * vD * (1.0 - moved); vE = mix(vE, uAmbient, moved); }      // light that was baked where it stood fades out as it moves away; a flame that is out is not drawn
    vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const FRAG = `
  precision highp sampler2DArray; precision highp samplerCubeShadow; precision highp sampler2DShadow;
  in vec3 vW, vR, vN, vT, vE, vD; in vec2 vEdge; in float vMatter, vRnd, vLit; layout(location = 0) out vec4 frag;
  uniform samplerCube tProbe; uniform vec3 uProbeAt, uBoxLo, uBoxHi; uniform sampler2DArray tCol, tNrm, tArt; uniform sampler2D tTable, tSky; uniform sampler2DShadow tMoon; uniform mat4 uMoonMatrix; uniform vec3 uMoonDir, uMoonColor; uniform float uSkyScale, uSkyGain, uBaked, uEmit, uWet, uOpen; uniform int uView;
  ${lampPars} ${morePars} ${fogPars} ${tonePars} uniform float uPaneShade;
  const vec3 LUM = vec3(0.2126, 0.7152, 0.0722); const float STONE = 0.0, MOSS = 16.0;
  vec3 sky(vec3 d, float lod){ vec2 uv = vec2(0.5 + atan(d.x, -d.z) / 6.2831853, 0.5 - asin(clamp(d.y, -1.0, 1.0)) / 3.14159265); vec3 c = textureLod(tSky, uv, lod).rgb; return c * c * uSkyScale * uSkyGain; }
  vec3 around(vec3 r, float rough){                                                    // what the wet stone and the lacquer mirror: the courtyard as seen from its middle, its walls taken as a box
    vec3 a = (uBoxHi - vW) / r, b = (uBoxLo - vW) / r, m = max(a, b); float k = min(min(m.x, m.y), m.z); vec3 d = vW + r * k - uProbeAt; return textureLod(tProbe, vec3(-d.x, d.yz), rough * 7.5).rgb; }
  float ggx(float nh, float a){ float d = nh * nh * (a * a - 1.0) + 1.0; return a * a / (3.14159265 * d * d); }
  float vis(float nl, float nv, float a){ return 0.5 / (mix(2.0 * nl * nv, nl + nv, a) + 1e-4); }
  float moonShadow(vec3 w, vec3 n){ vec3 p = (uMoonMatrix * vec4(w + n * 0.03, 1.0)).xyz; if (any(greaterThan(abs(p - 0.5), vec3(0.5)))) return 1.0; float s = 0.0, f = noise(gl_FragCoord.xy) * 6.2831853;
    for (int i = 0; i < 4; i++) { float a = f + float(i) * 1.5707963; s += texture(tMoon, vec3(p.xy + vec2(cos(a), sin(a)) * (0.35 + 0.25 * float(i & 1)) / 1024.0, p.z - 0.0008)); } return s * 0.25; }
  void main(){
    int vMat = int(vMatter + 0.5); vec4 m0 = texelFetch(tTable, ivec2(0, vMat), 0), m1 = texelFetch(tTable, ivec2(1, vMat), 0), m2 = texelFetch(tTable, ivec2(2, vMat), 0), m3 = texelFetch(tTable, ivec2(3, vMat), 0), m4 = texelFetch(tTable, ivec2(4, vMat), 0);
    vec3 N = normalize(vN), V = cameraPosition - vW; float dist = length(V); V /= dist; if (!gl_FrontFacing) N = -N;

    // the surface: which way does it face in its own coordinates? The scan is laid on from that side
    vec3 tx = dFdx(vT), ty = dFdy(vT), c = abs(cross(tx, ty)); vec2 uv, gx, gy;
    if (c.z >= c.x && c.z >= c.y) { uv = vT.xy; gx = tx.xy; gy = ty.xy; } else if (c.x >= c.y) { uv = vT.yz; gx = tx.yz; gy = ty.yz; } else { uv = vT.xz; gx = tx.xz; gy = ty.xz; }
    vec3 px = dFdx(vW), py = dFdy(vW), a1 = cross(py, N), a2 = cross(N, px), T = a1 * gx.x + a2 * gy.x, B = a1 * gx.y + a2 * gy.y; float inv = 1.0 / sqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); if (dot(cross(px, py), N) < 0.0) inv = -inv; T *= inv; B *= inv;
    // cut: the last channel of the picture's relief says where there is something (cobwebs, pierced paper) instead of where there is metal
    vec2 at = vec2(uv.x, 1.0 - uv.y), hx = vec2(gx.x, -gx.y), hy = vec2(gy.x, -gy.y); bool art = m0.z > 0.5, cut = m0.z > 2.5; float turnU = at.x;
    if (m0.z > 1.5 && !cut) { float u4 = fract(at.x) * 4.0, q = min(floor(u4), 3.0); at = vec2((8.0 + (u4 - q) * 1008.0) / 1024.0, (q * 256.0 + 8.0 + fract(at.y) * 240.0) / 1024.0); hx *= vec2(3.9375, 0.234375); hy *= vec2(3.9375, 0.234375); }      // a long beam, stored as four rows
    vec3 t = textureGrad(tCol, vec3(at, m0.x), hx, hy).rgb; vec4 s = art ? textureGrad(tArt, vec3(at, m0.y), hx, hy) : textureGrad(tNrm, vec3(at, m0.y), hx, hy);
    float l = dot(t, LUM), rough = clamp(s.b * m2.x + m2.y, 0.045, 1.0), metal = cut ? 0.0 : s.a, ao = vEdge.y; if (cut && s.a < 0.04) discard; vec3 base = mix(vec3(l), t, m1.w) * m1.rgb; vec2 nxy = (s.xy * 2.0 - 1.0) * m0.w;

    // age: every piece a little different, broad stains, dirt in the corners, paint gone from the edges, moss where it stays damp
    vec3 big = textureLod(tCol, vec3(vR.xz * 0.11 + vR.y * vec2(0.07, 0.19), STONE), 1.0).rgb, mid = textureLod(tCol, vec3(vR.xz * 0.43 + vR.y * vec2(0.31, 0.53), STONE + 1.0), 1.0).rgb; float n1 = clamp(big.g * 2.0, 0.0, 1.0), n2 = clamp(mid.g * 2.0, 0.0, 1.0);
    if (!art) base *= (0.78 + 0.44 * vRnd) * (0.72 + 0.56 * n1);
    float wear = smoothstep(0.45, 0.8, vEdge.x * (0.45 + 1.7 * l + 0.5 * n2)) * m3.w; base = mix(base, m3.rgb * (0.6 + 1.6 * l), wear); rough = mix(rough, 0.8, wear); metal *= 1.0 - wear;
    float dirt = smoothstep(0.62, 0.12, ao + 0.35 * (n2 - 0.5)) * (1.0 - 0.6 * m4.w); base *= mix(1.0, 0.42, dirt); rough = mix(rough, 0.92, dirt * 0.7); metal *= 1.0 - 0.5 * dirt;
    float damp = 0.55 * (0.80 - ao) + 0.38 * (n1 - 0.5) + 0.22 * (n2 - 0.5) + 0.9 * (0.42 - l) + 0.10 * N.y, moss = m2.z * smoothstep(0.02, 0.42, damp);      // in the joints and hollows first
    if (moss > 0.02) { vec3 q = vec3(at * 0.8, MOSS); base = mix(base, textureGrad(tCol, q, hx * 0.8, hy * 0.8).rgb * vec3(0.34, 0.44, 0.20), moss); vec4 g = textureGrad(tNrm, q, hx * 0.8, hy * 0.8); nxy = mix(nxy, (g.xy * 2.0 - 1.0) * 1.3, moss); rough = mix(rough, 0.95, moss); }
    float wet = m2.w * uWet * smoothstep(0.7, 0.95, N.y), pool = 0.0;
    if (wet > 0.0) { pool = wet * smoothstep(0.46, 0.68, 1.0 - n1 + 0.35 * (0.5 - l) + 0.25 * (0.75 - ao)); base *= 1.0 - 0.35 * wet - 0.25 * pool; rough = mix(rough * (1.0 - 0.35 * wet), 0.06, pool); nxy *= 1.0 - 0.93 * pool; }
    vec3 n = normalize(T * nxy.x + B * nxy.y + N * sqrt(max(1.0 - dot(nxy, nxy), 0.08))); if (dot(n, V) < 0.02) n = normalize(n + V * (0.02 - dot(n, V)));
    vec3 dn = fwidth(n); rough = min(1.0, sqrt(rough * rough + min(dot(dn, dn) * 0.35, 0.18)));                  // far away the relief is finer than a pixel: rougher instead of glittering

    // light: baked sky and bounce, the moon with its own shadows, reflections, and the lantern
    vec3 F0 = mix(vec3(0.04), base, metal), diff = base * (1.0 - metal), E = vE * uBaked; float nv = max(dot(n, V), 1e-3), a = rough * rough;
    vec3 c1 = diff * E * max(0.12, 1.0 + dot(vD, n - N)); float nm = dot(n, uMoonDir), gm = dot(N, uMoonDir);
    if (nm > 0.0 && gm > 0.0 && uMoonColor.b > 0.0) { float sh = moonShadow(vW, N); vec3 h = normalize(V + uMoonDir); float am = max(a, 0.02), dull = smoothstep(0.7, 0.97, rough) * (1.0 - metal); c1 += uMoonColor * nm * sh * (diff + 3.14159265 * F0 * (1.0 - 0.75 * dull) * ggx(max(dot(n, h), 0.0), am) * vis(nm, nv, am) * (1.0 + 20.0 * (1.0 - dull) * pow(1.0 - max(dot(V, h), 0.0), 5.0))); }      // grass and earth shade themselves: no sheen against the moon
    vec4 k = rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a4 = min(k.x * k.x, exp2(-9.28 * nv)) * k.x + k.y; vec2 ab = vec2(-1.04, 1.04) * a4 + k.zw;      // split-sum approximation (Karis)
    vec3 r = reflect(-V, n); vec2 in2 = step(uBoxLo.xz, vW.xz) * step(vW.xz, uBoxHi.xz); float open = mix(clamp(dot(E, LUM) / uOpen, 0.0, 1.0), 1.0, in2.x * in2.y); if (uView != 9) c1 += around(r, sqrt(rough)) * (F0 * ab.x + ab.y) * open * sqrt(ao);
    if (uLamp.w > 0.0) {
      vec3 L = uLamp.xyz - vW; float d2 = dot(L, L), d = sqrt(d2); L /= d; float nl = dot(n, L), gl = dot(N, L), I = uLamp.w / (d2 + 0.03); vec3 lit = vec3(0.0);
      if (nl > 0.0 && gl > -0.05) { float sh = lampShadow(vW, N) * smoothstep(-0.05, 0.12, gl), al = min(1.0, a + 0.10 / (2.5 * d + 0.1)); vec3 h = normalize(V + L); vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(V, h), 0.0), 5.0); lit = I * nl * sh * (diff + 3.14159265 * F * ggx(max(dot(n, h), 0.0), al) * vis(nl, nv, al) * (a * a) / (al * al) * (1.0 + 2.0 * (al - a))); }
      lit += diff * uLamp.w * 0.055 / (d2 + 2.0) * ao * (0.75 + 0.25 * nl);                                       // light that comes back off the walls and the floor
      if (m4.w > 0.0) lit += diff * I * m4.w * 0.35 * pow(1.0 - nv, 3.0) * clamp(gl + 0.5, 0.0, 1.0);              // velvet and silk catch the light at the rim
      c1 += lit * uLampColor;
    }
    for (int i = 0; i < 4; i++) if (uMore[i].w > 0.0) c1 += lampLight(uMore[i].xyz, uMore[i].w, vW, N, n, V, diff, F0, a, ao) * uLampColor;
    if (uPaneColor.r > 0.0) c1 += paneLight(vW, n, V, diff, F0, a, ao, uPaneShade > 0.0 ? mix(1.0, lampShadow(vW, N), uPaneShade) : 1.0);
    c1 += m4.rgb * vLit * (art ? (t * 1.6 + 0.03) * (0.22 + 1.1 * nv * nv) * (0.45 + 0.55 * smoothstep(0.0, 0.5, abs(sin(turnU * 75.398)))) : vec3(1.0));      // a lit silk lantern: brightest in the middle, dark along its 24 ribs
    if (uView == 1) c1 = base; else if (uView == 2) c1 = vec3(ao); else if (uView == 3) c1 = n * 0.5 + 0.5; else if (uView == 4) c1 = E; else if (uView == 5) c1 = vec3(rough);
    if (uView == 9) { frag = vec4(min(inAir(c1, vW, vec4(0.0), vec3(0.0)), vec3(60.0)), 1.0); return; }
    if (uView > 0) { frag = linearToOutputTexel(vec4(c1, 1.0)); return; }
    frag = linearToOutputTexel(vec4(film(inAir(c1, vW, uLamp, uLampColor)), 1.0)); frag.rgb += (noise(gl_FragCoord.xy + 17.0) - 0.5) / 255.0; frag.a = cut ? s.a : 1.0;
  }`;
const SKYV = `out vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`;
const SKYF = `
  in vec3 vP; layout(location = 0) out vec4 frag; uniform sampler2D tSky, tSky2; uniform float uSkyScale, uSkyGain, uSkyMix, uSkyFar; uniform vec2 uSkyTop; uniform vec3 uSkyAt, uSkyAt2; uniform int uView; ${fogPars} ${tonePars} uniform vec4 uLamp; uniform vec3 uLampColor;
  float h21(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  vec3 far(sampler2D t, vec3 at, vec3 d){                                              // the picture hangs on a sphere round the place it was taken from, so it shifts a little as you walk
    vec3 o = cameraPosition - at; float b = dot(o, d), r = uSkyFar; vec3 q = normalize(o + d * (-b + sqrt(max(b * b - dot(o, o) + r * r, 0.0)))); vec2 uv = vec2(0.5 + atan(q.x, -q.z) / 6.2831853, 0.5 - asin(clamp(q.y, -1.0, 1.0)) / 3.14159265), gx = dFdx(uv), gy = dFdy(uv); if (abs(gx.x) > 0.5) gx.x -= sign(gx.x); if (abs(gy.x) > 0.5) gy.x -= sign(gy.x);
    vec3 c = textureGrad(t, uv, gx, gy).rgb; return c * c; }
  void main(){
    vec3 d = normalize(vP), c = far(tSky, uSkyAt, d) * uSkyTop.x; if (uSkyMix > 0.0) c = mix(c, far(tSky2, uSkyAt2, d) * uSkyTop.y, uSkyMix);
    c *= uSkyScale * uSkyGain; if (uView == 9) { frag = vec4(c, 1.0); return; } frag = linearToOutputTexel(vec4(film(inAir(c, cameraPosition + d * 14.0, uLamp, uLampColor)), 1.0)); frag.rgb += (h21(gl_FragCoord.xy) - 0.5) / 255.0;
  }`;

const CAST = 1; export const throws = scene => { scene.traverse(m => { if (m.isMesh && m.material.depthWrite && !m.material.transparent && !m.material.userData.glows) m.layers.enable(CAST); }); return scene; };
const DIR = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
// `without`: boxes on the plan, [x0, y0, x1, y1] (y north), in which this part draws nothing, because another part brings its own version of what stands there
function leaveOut(index, spot, { lo, size }, boxes) {
  const q = size / 65535, B = boxes.map(([x0, y0, x1, y1]) => [(x0 - lo[0]) / q, (-y1 - lo[2]) / q, (x1 - lo[0]) / q, (-y0 - lo[2]) / q]), n = spot.length / 8, inside = new Uint8Array(n);
  for (let i = 0; i < n; i++) { const x = spot[i * 8], z = spot[i * 8 + 2]; for (let k = 0; k < B.length; k++) { const b = B[k]; if (x > b[0] && x < b[2] && z > b[1] && z < b[3]) { inside[i] = k + 1; break; } } }
  for (let i = 0; i < index.length; i += 3) { const k = inside[index[i]]; if (k && k === inside[index[i + 1]] && k === inside[index[i + 2]]) index[i + 1] = index[i + 2] = index[i]; }
}

// `cut`: boxes like those of `without`, but every triangle is cut off exactly at their edges. For long walls, whose triangles reach far beyond the box. A fifth entry lists materials (their numbers in room.bin) that stay, such as the ground, or, as { only: [...], top, from }, those that go, and up to (and from) which height. A sixth gives the plug a name.
// What was cut off becomes a block of its own, the plug, which is drawn until the part that brings the new version has arrived (join with `opens`: true, or the plug's name)
function cutOut({ index, cells, spot, nor, lit, lo, size }, boxes) {
  const q = size / 65535, B = boxes.map(([x0, y0, x1, y1]) => [(x0 - lo[0]) / q, (-y1 - lo[2]) / q, (x1 - lo[0]) / q, (-y0 - lo[2]) / q]), n = spot.length / 8, S = [], N = [], L = [], out = [], signed = v => (v > 127 ? v - 256 : v); let count = n;
  const YY = i => (i < n ? spot[i * 8 + 1] : S[(i - n) * 8 + 1]), X = i => (i < n ? spot[i * 8] : S[(i - n) * 8]), Z = i => (i < n ? spot[i * 8 + 2] : S[(i - n) * 8 + 2]), get = (a, A, w, i, k) => (i < n ? a[i * w + k] : A[(i - n) * w + k]);
  const between = (a, b, t) => {                                                       // a new corner on the edge from a to b
    for (let k = 0; k < 8; k++) { const u = get(spot, S, 8, a, k), v = get(spot, S, 8, b, k); S.push(k === 3 || k === 7 ? u : Math.round(u + (v - u) * t)); const c = get(lit, L, 8, a, k), d = get(lit, L, 8, b, k); L.push(k < 4 ? Math.round(c + (d - c) * t) : Math.round(signed(c) + (signed(d) - signed(c)) * t) & 255); }
    const near = t < 0.5 ? a : b; for (let k = 0; k < 4; k++) N.push(get(nor, N, 4, near, k)); return count++; };
  const split = (P, at, edge, less) => { const keep = [], rest = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], u = at(a) - edge, v = at(b) - edge, out = less ? u <= 0 : u >= 0; (out ? keep : rest).push(a); if (u * v < 0) { const c = between(a, b, u / (u - v)); keep.push(c); rest.push(c); } }); return [keep, rest]; };
  const fan = P => { for (let i = 2; i < P.length; i++) out.push(P[0], P[i - 1], P[i]); };
  const off = {}, stays = (list = [], m) => (list.only ? !list.only.includes(m) : list.includes(m)), part = (start, size, own) => { const from = out.length; for (let i = start; i < start + size; i += 3) {
    let todo = [[index[i], index[i + 1], index[i + 2]]];
    for (const [j, b] of B.entries()) { if (stays(boxes[j][4], spot[index[i] * 8 + 3] % 256)) continue; const next = []; for (const P of todo) { const xs = P.map(X), zs = P.map(Z); if (Math.max(...xs) <= b[0] || Math.min(...xs) >= b[2] || Math.max(...zs) <= b[1] || Math.min(...zs) >= b[3]) { next.push(P); continue; }
      let rest = P; for (const [at, edge, less] of [[X, b[0], true], [X, b[2], false], [Z, b[1], true], [Z, b[3], false]]) { if (rest.length < 3) break; const [keep, r] = split(rest, at, edge, less); if (keep.length > 2) next.push(keep); rest = r; } const top = (boxes[j][4] || {}).top; if (top !== undefined && rest.length > 2) { const [over, r] = split(rest, P0 => -YY(P0), -(top - lo[1]) / q, true); if (over.length > 2) next.push(over); rest = r; } const from0 = (boxes[j][4] || {}).from; if (from0 !== undefined && rest.length > 2) { const [under, r] = split(rest, P0 => YY(P0), (from0 - lo[1]) / q, true); if (under.length > 2) next.push(under); rest = r; } if (own && rest.length > 2) (off[boxes[j][5] || ''] ||= []).push(rest); } todo = next; }
    todo.forEach(fan); } return [from, out.length - from]; };
  const done = cells.map(c => { const [start, count] = part(c.start, c.count, true); return { ...c, start, count, far: c.far && part(...c.far) }; }), more = (a, A) => { const t = new a.constructor(a.length + A.length); t.set(a); t.set(A, a.length); return t; };
  for (const [name, cutoff] of Object.entries(off)) { const start = out.length, all = cutoff.flat(), Y = i => (i < n ? spot[i * 8 + 1] : S[(i - n) * 8 + 1]), span = [X, Y, Z].map((f, k) => { let a = 1e9, b = -1e9; for (const i of all) { const v = f(i) * q + lo[k]; if (v < a) a = v; if (v > b) b = v; } return [a, b]; }); cutoff.forEach(fan); done.push({ start, count: out.length - start, min: span.map(v => v[0]), max: span.map(v => v[1]), plug: name || true }); }
  return { index: new Uint32Array(out), cells: done, spot: more(spot, S), nor: more(nor, N), lit: more(lit, L) };
}

const quarter = (n, spot, nor, lit) => {
  const s8 = v => (v > 127 ? v - 256 : v), u8 = v => Math.max(-127, Math.min(127, Math.round(v))) & 255;
  for (let i = 0; i < n; i++) {
    const p = i * 8, x = spot[p]; spot[p] = 65535 - spot[p + 2]; spot[p + 2] = x; const l = p + 4, a = s8(lit[l]); lit[l] = u8(-s8(lit[l + 2])); lit[l + 2] = a & 255;
    const o = i * 4; let u = s8(nor[o]) / 127, v = s8(nor[o + 1]) / 127, w = 1 - Math.abs(u) - Math.abs(v); if (w < 0) [u, v] = [(1 - Math.abs(v)) * (u >= 0 ? 1 : -1), (1 - Math.abs(u)) * (v >= 0 ? 1 : -1)];
    let [e, f, g] = [-w, v, u]; const k = Math.abs(e) + Math.abs(f) + Math.abs(g) || 1; e /= k; f /= k; g /= k; if (g < 0) [e, f] = [(1 - Math.abs(f)) * (e >= 0 ? 1 : -1), (1 - Math.abs(e)) * (f >= 0 ? 1 : -1)]; nor[o] = u8(e * 127); nor[o + 1] = u8(f * 127);
  }
};
/* The shapes of one part of the place as the graphics chip wants them. A function of its own, so that a part that was thrown out can be made again from its file, and so that it holds on to nothing but the file's head */
const shaper = (h, { set, without, after, cut, turn, drop }) => (file, baked) => {
  const n = h.vertices; let index = new Uint32Array(h.indices), cells = h.cells; MeshoptDecoder.decodeIndexBuffer(new Uint8Array(index.buffer), h.indices, 4, file.part('idx'));
  let spot = new Uint16Array(unpack(n, 16, file.part('geo')).buffer), norA = unpack(n, 4, file.part('nor')), litA = baked ? unpack(n, 8, baked.part(set)) : new Uint8Array(n * 8).fill(90); if (turn) quarter(n, spot, norA, litA); if (without.length) leaveOut(index, spot, h, without); if (drop.length) for (let i = 0; i < index.length; i += 3) if (drop.includes(spot[index[i] * 8 + 3] % 256)) index[i + 1] = index[i + 2] = index[i]; if (after) for (let i = 7; i < spot.length; i += 8) if (spot[i]) spot[i] += after;
  if (cut.length) ({ index, cells, spot, nor: norA, lit: litA } = cutOut({ index, cells, spot, nor: norA, lit: litA, lo: h.lo, size: h.size }, cut));
  if (!baked) for (let i = 0; i < n * 8; i++) if (i % 8 > 3) litA[i] = 0;
  return { index, cells, spot, norA, litA };
};
/* Lets go of the arrays of a part, and makes the same ones again from its files. from: { room, light, keep } */
const BUFS = ['geo', 'nor', 'lit', 'idx'];
const tenant = (make, buf, from) => ({
  buf, gone: false, bytes: () => BUFS.reduce((n, k) => n + buf[k].array.byteLength, 0), evict() { for (const k of BUFS) buf[k].array = new buf[k].array.constructor(0); this.gone = true; },
  async refill() {
    const t = performance.now(), [f, m] = await Promise.all([read(from.room, () => {}, from.keep), from.light ? read(from.light, () => {}, from.keep) : null]), t1 = performance.now(), d = make(f, m);
    buf.geo.array = d.spot; buf.nor.array = d.norA; buf.lit.array = d.litA; buf.idx.array = d.index; this.gone = false; this.took = { read: t1 - t, unpack: performance.now() - t1 };
  }
});

/* A trial copy of ../live/live.js for the test with the city (README.md). New: parts leave the memory too (lean.keeps), and the first part can go like the others. */
/* lean: { col, nrm, art, half, wants, keeps }, for a phone. An iPhone closes a page that takes too much memory, and goes down as a whole when too much is drawn in one go. So:
   - The three sheets get room for that many layers at once and never move (otherwise every joined room makes three new sheets out of the old ones); their copies in memory are forgotten. half: the colours half as sharp. The numbers are the layers of loadRoom's own sheets and of all rooms that will be joined.
   - A room's shapes are on the graphics chip only while wants(base, x, y) says so for the place of the camera (x east, y north; base as given to join). A room that is away is not drawn anywhere.
   - What a room's lacquer mirrors and where the moon throws shadows in it is drawn when the room comes in for the first time, one side in a frame, and only from the shapes that are there: see `jobs`. mirror() and moonShadow() are not for such a page.
   After the picture is lost (webglcontextlost) such a page has to start again. */
export async function loadRoom({ renderer, base, tex, basis, light = 'moon', sky = null, shadow = 1024, keep = false, progress = null, without = [], cut = [], lean = null }) {
  await MeshoptDecoder.ready; const share = [0.35, 0.2, 0.22, 0.18, 0.05], done = share.map(() => 0), tell = i => x => { done[i] = x; if (progress) progress(share.reduce((a, s, k) => a + s * done[k], 0)); }, scan = async (f, i) => { return texture(renderer, basis, await grab(tex + f, tell(i), keep)); };      // the shares are about how big the five files are
  let [room, baked, col, nrm, art, skyT] = await Promise.all([read(base + 'room.bin', tell(0), keep), light ? read(`${base}light_${light}.bin`, tell(1), keep) : null, scan('col.ktx2', 2), scan('nrm.ktx2', 3), scan('art.ktx2', 4), sky ? new THREE.TextureLoader().loadAsync(base + sky) : null]);
  /* a sheet with empty places, and how layers get into it: three.js asks for one layer after the other by its place in the whole sheet, which is never in memory as a whole */
  const smaller = t => { if (lean && t.isCompressedTexture && t.mipmaps.length > 2) { t.mipmaps.shift(); t.image.width = t.mipmaps[0].width; t.image.height = t.mipmaps[0].height; } return t; }, halved = a => { if (lean && lean.half && a.isCompressedTexture && a.mipmaps.length > 2) { a.mipmaps.shift(); a.image.width = a.mipmaps[0].width; a.image.height = a.mipmaps[0].height; } return a; };
  const roomy = lean && col.format !== THREE.RGBAFormat, used = {};
  const fill = (t, b, k) => {
    const n = b.image.depth || 1, at = used[k]; if (at + n > t.image.depth) throw new Error(`lean.${k} is too small: ${at + n}`); if (b.format !== t.format || b.mipmaps.length !== t.mipmaps.length || b.image.width !== t.image.width) throw new Error(`these ${k} layers do not fit the sheet they are added to`);
    t.mipmaps.forEach((m, l) => { const d = b.mipmaps[l].data, all = new Uint8Array(d.buffer, d.byteOffset, d.byteLength), each = all.length / n; m.data = { BYTES_PER_ELEMENT: 1, subarray: (p, q) => all.subarray(p - at * each, q - at * each) }; });
    for (let i = 0; i < n; i++) t.addLayerUpdate(at + i); t.needsUpdate = true; renderer.initTexture(t); for (const m of t.mipmaps) m.data = null; b.mipmaps.length = 0; b.dispose(); used[k] = at + n;
  };
  const sheet = (a, k) => { used[k] = 0; const t = new THREE.CompressedArrayTexture(a.mipmaps.map(m => ({ data: null, width: m.width, height: m.height })), a.image.width, a.image.height, lean[k], a.format, a.type); dress(t, k); fill(t, a, k); return t; };
  const distant = (t, most = 2048) => { if (!lean) return t; const c = renderer.capabilities, was = c.maxTextureSize; c.maxTextureSize = Math.min(most, renderer.getContext().getParameter(3379)); t.needsUpdate = true; renderer.initTexture(t); c.maxTextureSize = was; t.source.data = null; return t; };      // 3379: MAX_TEXTURE_SIZE. Bigger pictures are made smaller by three.js on their way
  const h = room.head, n = h.vertices, most = renderer.capabilities.getMaxAnisotropy();
  function dress(t, k) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(4, most); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.colorSpace = k === 'col' ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; }
  if (roomy) { col = sheet(halved(col), 'col'); nrm = sheet(nrm, 'nrm'); art = sheet(art, 'art'); } else { dress(col, 'col'); dress(nrm, 'nrm'); dress(art, 'art'); }
  const table = new Float32Array(h.materials.length * 20); h.materials.forEach((r, i) => table.set(r.flat(), i * 20)); const tTable = new THREE.DataTexture(table, 5, h.materials.length, THREE.RGBAFormat, THREE.FloatType); tTable.needsUpdate = true;
  let S = skyT; if (S) { S.flipY = false; S.wrapS = THREE.RepeatWrapping; S.colorSpace = THREE.NoColorSpace; S.anisotropy = 2; distant(S); } else { S = new THREE.DataTexture(new Uint8Array([60, 70, 90, 255]), 1, 1); S.needsUpdate = true; }

  // where every movable thing is: row 0 is the room itself and never moves
  // joined rooms add their things at the end
  const parts = [...(h.things || [])]; let where, tParts; const rows = () => { const P = parts.length + 1, old = where; where = new Float32Array(P * 16); for (let i = 0; i < P; i++) where.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], i * 16); if (old) { where.set(old); tParts.dispose(); } tParts = new THREE.DataTexture(where, 4, P, THREE.RGBAFormat, THREE.FloatType); tParts.needsUpdate = true; return tParts; }; rows();

  const U = {
    tCol: { value: col }, tNrm: { value: nrm }, tArt: { value: art }, tTable: { value: tTable }, tParts: { value: tParts }, tProbe: { value: null }, uProbeAt: { value: new THREE.Vector3(...(h.probe || [0, 1.7, 3])) }, uBoxLo: { value: new THREE.Vector3(...(h.box ? h.box[0] : [-10.4, -0.05, -4.6])) }, uBoxHi: { value: new THREE.Vector3(...(h.box ? h.box[1] : [10.4, 7, 11.4])) }, uAmbient: { value: new THREE.Color(0.0008, 0.0011, 0.0017) }, tSky: { value: S }, uSkyScale: { value: 1 }, uSkyGain: { value: 1 }, uSkyAt: { value: new THREE.Vector3(0, 1.65, 3) }, tSky2: { value: S }, uSkyAt2: { value: new THREE.Vector3() }, uSkyMix: { value: 0 }, uSkyFar: { value: 45 }, uSkyTop: { value: new THREE.Vector2(1, 1) }, uUv: { value: h.uv }, uLightScale: { value: baked ? baked.head.scale : 0.02 }, uBaked: { value: 1 }, uOpen: { value: 0.05 },
    uEmit: { value: 0 }, uWet: { value: 1 }, uView: { value: 0 }, uExposure: { value: 1 }, uFlash: { value: 0 }, uFogColor: { value: new THREE.Color(0, 0, 0) }, uFog: { value: 0.012 }, uGlow: { value: 0.004 },
    uLamp: { value: new THREE.Vector4(0, 2, 0, 0) }, uLampColor: { value: new THREE.Color(1, 0.5, 0.19) }, tLamp: { value: null }, uLampAt: { value: DIR.map(() => new THREE.Vector3(1e3, 0, 0)) }, uLampClip: { value: new THREE.Vector2(0.09, 26) },
    uMore: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uPaneAt: { value: new THREE.Vector3() }, uPaneX: { value: new THREE.Vector3(1, 0, 0) }, uPaneY: { value: new THREE.Vector3(0, 1, 0) }, uPaneColor: { value: new THREE.Color(0, 0, 0) }, uPaneShade: { value: 0 },
    uMoonDir: { value: new THREE.Vector3(-0.416, 0.399, -0.817).normalize() }, uMoonColor: { value: new THREE.Color(0, 0, 0) }, tMoon: { value: null }, uMoonMatrix: { value: new THREE.Matrix4() },
  };
  if (h.moonDir) U.uMoonDir.value.set(...h.moonDir).normalize();      // a room that stands turned against the courtyard
  const surface = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, alphaToCoverage: h.materials.some(r => r[0][2] > 2.5) }), depthOnly = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { tParts: U.tParts, tTable: { value: tTable } }, vertexShader: `${PARTS} uniform highp sampler2D tTable; in float aPart, aMat; void main(){ if (texelFetch(tTable, ivec2(0, int(mod(aMat, 256.0) + 0.5)), 0).z > 2.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } vec4 w = modelMatrix * vec4(position, 1.0); if (aPart > 0.5) { mat4 m = partAt(aPart); m[3].w = 1.0; m[0].w = m[1].w = m[2].w = 0.0; w = m * w; } gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: 'layout(location = 0) out vec4 frag; void main(){ frag = vec4(1.0); }', side: THREE.DoubleSide, colorWrite: false });
  // geometry: one set of vertices for each part of the place, one draw per block of 4 x 4 m
  const sets = [], group = new THREE.Group(), blocks = [], inter = (a, k) => new THREE.InterleavedBuffer(a, k), attr = (b, k, o, u) => new THREE.InterleavedBufferAttribute(b, k, o, u);
  function lay(file, baked, set, material, without, after = 0, cut = [], turn = false, drop = [], where0 = '', from = null) {                         // after: how many movable things there were before this part's own
    const h = file.head, make = shaper(h, { set, without, after, cut, turn, drop }), { index, cells, spot, norA, litA } = make(file, baked);
    const geo = inter(spot, 8), nor = inter(norA, 4), lit = inter(litA, 8), idx = new THREE.BufferAttribute(index, 1), out = [];
    const A = { position: attr(geo, 3, 0, false), aMat: attr(geo, 1, 3, false), aUvw: attr(geo, 3, 4, false), aPart: attr(geo, 1, 7, false), aNor: attr(nor, 4, 0, true), aLight: attr(lit, 4, 0, true), aSide: attr(lit, 4, 4, true) }, place = new THREE.Matrix4().makeScale(h.size / 65535, h.size / 65535, h.size / 65535).setPosition(...h.lo);
    for (const c of cells) { if (!c.count) continue;
      const g = new THREE.BufferGeometry(); for (const k in A) g.setAttribute(k, A[k]); g.setIndex(idx); g.setDrawRange(c.start, c.count); const box = new THREE.Box3(new THREE.Vector3(...c.min), new THREE.Vector3(...c.max)); g.boundingBox = box.clone().applyMatrix4(place.clone().invert()); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
      const m = new THREE.Mesh(g, material); m.matrixAutoUpdate = false; m.matrix.copy(place); m.onBeforeRender = (a, b, c, d, now) => { if (now === depthOnly && now.uniforms.tTable.value !== material.uniforms.tTable.value) { now.uniforms.tTable.value = material.uniforms.tTable.value; now.uniformsNeedUpdate = true; } }; Object.assign(m.userData, { box, full: [c.start, c.count], far: c.far || [c.start, c.count], plug: c.plug || false }); group.add(m); blocks.push(m); out.push(m);
    }
    const away = !!lean && !!sets.length; if (away) for (const b of out) b.visible = false;      // the first part is there from the start
    sets.push(Object.assign(tenant(make, { geo, nor, lit, idx }, from), { base: where0, blocks: out.slice(), all: out, away, seen: 0, kept: 0 }));      // all: may take in the blocks of later parts, blocks never does
    return { blocks: out, place };
  }
  const first = lay(room, baked, light, surface, without, 0, cut, false, [], lean ? base : '', { room: base + 'room.bin', light: baked ? `${base}light_${light}.bin` : null, keep });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: SKYV, fragmentShader: SKYF, side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth })); dome.frustumCulled = false; dome.renderOrder = 1; group.add(dome); const airy = [dome], shade = [], before = [];      // airy: out of the way while shadows are drawn; shade: scenes that throw a shadow in the moonlight only; before: called with the camera before each picture

  const range = (m, k) => m.geometry.setDrawRange(...m.userData[k]);      // 'full', or the rougher version of the same block

  // what casts shadows: the room itself, plus any scenes put into `casters` (people, a gate). Of those only what throws(scene) has marked counts: no glow, no veil, no name tag
  const casters = [], shape = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }); let still = '';      // shape: their own materials may look at the very shadows that are being drawn
  function depth(target, face, cam, near = null) {
    const keep = [renderer.getRenderTarget(), renderer.autoClear], hidden = []; if (near) for (const b of blocks) if (b.visible && b.userData.box.distanceToPoint(near.p) > near.r) { b.visible = false; hidden.push(b); }
    const up0 = airy.map(a => a.visible); for (const a of airy) a.visible = false; for (const b of blocks) if (b.visible) range(b, 'far'); const sc = depth.scene || (depth.scene = new THREE.Scene()), up = group.parent; sc.overrideMaterial = depthOnly; sc.add(group); renderer.autoClear = true; renderer.setRenderTarget(target, face); renderer.render(sc, cam); renderer.autoClear = false; if (casters.length) { cam.layers.set(CAST); for (const s of casters) { const was = s.overrideMaterial; s.overrideMaterial = shape; renderer.render(s, cam); s.overrideMaterial = was; } cam.layers.set(0); }
    if (up) up.add(group); else sc.remove(group); airy.forEach((a, i) => { a.visible = up0[i]; }); hidden.forEach(b => { b.visible = true; }); renderer.setRenderTarget(keep[0]); renderer.autoClear = keep[1];
  }
  const compare = t => { t.format = THREE.DepthFormat; t.compareFunction = THREE.LessEqualCompare; t.minFilter = t.magFilter = THREE.LinearFilter; return t; };
  const cube = new THREE.WebGLCubeRenderTarget(shadow, { generateMipmaps: false, format: THREE.RedFormat }); cube.depthTexture = compare(new THREE.CubeDepthTexture(shadow, THREE.UnsignedIntType)); U.tLamp.value = cube.depthTexture;
  let count = 0; const jobs = [], stale = new Set(), drawn = [0, 0, 0, 0, 0, 0], UP = [[0, -1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [0, -1, 0], [0, -1, 0]], eye = DIR.map(() => new THREE.PerspectiveCamera(90, 1, U.uLampClip.value.x, U.uLampClip.value.y)), v = new THREE.Vector3();
  const lampShadow = (sides = 6, reach = 11) => { const L = U.uLamp.value, p = v.set(L.x, L.y, L.z).clone(), was = U.uLampAt.value; [0, 1, 2, 3, 4, 5].sort((a, b) => stale.has(b) - stale.has(a) || was[b].distanceToSquared(p) - was[a].distanceToSquared(p) || drawn[a] - drawn[b]).slice(0, sides).forEach(i => { const c = eye[i]; stale.delete(i); was[i].copy(p); drawn[i] = ++count; c.position.copy(p); c.up.set(...UP[i]); c.lookAt(p.x + DIR[i][0], p.y + DIR[i][1], p.z + DIR[i][2]); c.updateMatrixWorld(); depth(cube, i, c, { p, r: reach }); }); };
  const dusk = lean ? new THREE.WebGLRenderTarget(4, 4, { format: THREE.RedFormat, depthTexture: compare(new THREE.DepthTexture(4, 4, THREE.UnsignedIntType)) }) : null; if (dusk) renderer.initRenderTarget(dusk);      // no moonlight yet
  // the picture for reflections, taken once from the middle of the place with your own lantern out
  const zones = [], zone = (Z, blocks, size, ground, sharp = 256) => {                                 // a room with walls of its own: what its lacquer mirrors, and where the moon throws shadows in it
    const probe = new THREE.WebGLCubeRenderTarget(sharp, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), moon = new THREE.WebGLRenderTarget(size, size, { format: THREE.RedFormat, depthTexture: compare(new THREE.DepthTexture(size, size, THREE.UnsignedIntType)) });
    if (lean) Z.tMoon.value = dusk.depthTexture; else { renderer.initRenderTarget(moon); Z.tMoon.value = moon.depthTexture; } Z.tProbe.value = blank.texture; const z = { U: Z, blocks, probe, cam: new THREE.CubeCamera(0.1, 120, probe), moon, ground, old: false, gate: null }; zones.push(z); return z;
  }, all = f => { const out = lean && new Set(sets.filter(q => q.away).flatMap(q => q.blocks)), hid = blocks.filter(b => !b.visible && !(out && out.has(b))); hid.forEach(b => { b.visible = true; }); f(); hid.forEach(b => { b.visible = false; }); }, blank = new THREE.WebGLCubeRenderTarget(1), stage = new THREE.Scene(); zone(U, first.blocks, lean ? 1024 : 2048, h.moon || [[0, 2, 2], 24, 15]);      // ground: the piece of it on which the moon throws shadows: its middle, half its width and half its height as the moon sees it
  const mirror = () => { const up = group.parent, v = U.uView.value, w = U.uLamp.value.w, keep = [renderer.getRenderTarget(), renderer.autoClear]; if (!still) lampShadow(); for (const b of blocks) range(b, 'full'); for (const z of zones) z.U.tProbe.value = blank.texture; U.uView.value = 9; U.uLamp.value.w = 0; stage.add(group); renderer.autoClear = true; all(() => { for (const z of zones) { z.cam.position.copy(z.U.uProbeAt.value); z.cam.update(renderer, stage); } }); U.uView.value = v; U.uLamp.value.w = w; for (const z of zones) z.U.tProbe.value = z.probe.texture; if (up) up.add(group); else stage.remove(group); renderer.setRenderTarget(keep[0]); renderer.autoClear = keep[1]; };
  /* one side of what a room mirrors: from its own shapes and the sky only */
  const side = (z, i) => {
    const up = group.parent, v = U.uView.value, w = U.uLamp.value.w, keep = [renderer.getRenderTarget(), renderer.autoClear], was = blocks.map(b => b.visible), own = new Set(z.blocks), away = new Set(sets.filter(q => q.away).flatMap(q => q.blocks)), t = z.probe.texture, pic = z.U.tProbe.value;
    for (const b of blocks) { b.visible = own.has(b) && !away.has(b); range(b, 'far'); } z.U.tProbe.value = blank.texture; U.uView.value = 9; U.uLamp.value.w = 0; stage.add(group); renderer.autoClear = true; if (z.cam.coordinateSystem !== renderer.coordinateSystem) { z.cam.coordinateSystem = renderer.coordinateSystem; z.cam.updateCoordinateSystem(); }
    z.cam.position.copy(z.U.uProbeAt.value); z.cam.updateMatrixWorld(true); t.generateMipmaps = i === 5; renderer.setRenderTarget(z.probe, i); renderer.render(stage, z.cam.children[i]); renderer.setRenderTarget(keep[0]); t.generateMipmaps = true;
    blocks.forEach((b, k) => { b.visible = was[k]; }); U.uView.value = v; U.uLamp.value.w = w; z.U.tProbe.value = i === 5 ? t : pic; if (up) up.add(group); else stage.remove(group); renderer.autoClear = keep[1];
  };
  const moonOf = z => {
    const d = U.uMoonDir.value, [at, wide, high] = z.ground, mid = new THREE.Vector3(...at), c = new THREE.OrthographicCamera(-wide, wide, high, -high, 1, 90); c.position.copy(mid).addScaledVector(d, 45); c.lookAt(mid); c.updateMatrixWorld(); c.updateProjectionMatrix(); all(() => depth(z.moon, 0, c)); if (shade.length) { const keep = [renderer.getRenderTarget(), renderer.autoClear]; renderer.autoClear = false; renderer.setRenderTarget(z.moon); shade.forEach(q => renderer.render(q, c)); renderer.setRenderTarget(keep[0]); renderer.autoClear = keep[1]; }
    z.U.tMoon.value = z.moon.depthTexture; z.U.uMoonMatrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse); z.old = false;
  }, moonShadow = area => { if (area) zones[0].ground = area; zones.forEach(moonOf); };

  /* for a lean page: which rooms are on the graphics chip. One comes in at a time; one that nobody wants goes after three seconds. Its shapes stay in memory, so it can come back at once */
  const first3 = 3000; let fetching = null, tryAt = 0; const attend = eye => {
    const t = performance.now(), x = eye.x, y = -eye.z; let came = false, next = null;
    for (const q of sets) { if (!q.base) continue; const wanted = lean.wants(q.base, x, y), kept = wanted || !lean.keeps || lean.keeps(q.base, x, y);
      if (kept) { q.kept = t; if (q.gone && (!next || wanted && !next.wanted)) next = { q, wanted }; } else if (q.away && !q.gone && t - q.kept > first3) q.evict();      // lean.keeps: is it worth memory at all? If not, its shapes go too, and are read again from the files when somebody comes back
      if (wanted) { q.seen = t; if (q.away && !q.gone && !came) { came = true; q.away = false; still = ''; const z = zones.find(y => y.blocks === q.all); if (z && !z.ready) { z.ready = true; prepare(z); } for (const y of zones) if (y.ready && y !== z && y.blocks.some(b => b.userData.box.intersectsBox(q.box ||= q.blocks.reduce((a, b) => a.union(b.userData.box), new THREE.Box3())))) { y.old = moonOld = true; } } }
      else if (!q.away && t - q.seen > first3) { q.away = true; still = ''; for (const b of q.blocks) b.geometry.dispose(); }
    }
    if (next && !fetching && t > tryAt) { fetching = next.q; next.q.refill().catch(e => { tryAt = performance.now() + 4000; console.warn('could not bring back', next.q.base, e); }).finally(() => { fetching = null; }); }
    for (const q of sets) if (q.away) for (const b of q.blocks) b.visible = false;
    if (!came && jobs.length && !stale.size) jobs.shift()();
  }, prepare = z => { jobs.push(() => moonOf(z)); for (let i = 0; i < 6; i++) jobs.push(() => side(z, i)); };

  // another part of the same place, such as the garden behind the walls of the courtyard: made from the same material sheets, lit by the same lamps, drawn by the same shader
  // A room with things and materials of its own, in the same axes, is joined the same way (the Ancestral Hall). add: the folder of its texture layers (layers.json: shared, how many layers at the start of its numbering are the first ones here); its things then answer to part(), set() and pick() like all others.
  // gate: { x, y0, y1, top, wall }: the only way in lies in a wall that runs north and south at x, open from y0 to y1 and up to `top`, and one sees over it at `wall`. What this wall hides is not drawn, on either side of it. opens: true (or a name) takes away the plugs that `cut` left in the parts before it. place: [x, y, z], how far to move a part that was made in axes of its own (y up, z south); turn: true if its north has to face east first. area: [x0, y0, x1, y1] on the plan, where people stand in the light of this room, if it is not behind a gate; the smallest one counts. sharp: the size of its mirror picture. sky: its own far picture beyond the gate, { url, at, top, far }. drop: materials (their numbers in room.bin) that are not drawn at all, such as the earth that a room was baked in
  async function join({ base, light: set = light, keep = false, progress = () => {}, without = [], cut = [], add = null, gate = null, opens = false, sky = null, moonSize = 1024, sharp = 256, place = null, turn = false, area = null, drop = [] }) {
    const [file, more, extra, far] = await Promise.all([read(base + 'room.bin', x => progress(x * 0.6), keep), read(`${base}light_${set}.bin`, x => progress(0.6 + x * 0.2), keep), add ? layers(add, keep) : null, sky ? grab(sky.url, () => {}, keep).then(async b => { const u = URL.createObjectURL(new Blob([b])); try { return await new THREE.TextureLoader().loadAsync(u); } finally { URL.revokeObjectURL(u); } }) : null]), H = place ? moved(turn ? turned90(file.head) : file.head, place) : file.head, mats = H.materials.map(r => r.flat()), after = parts.length, older = blocks.slice();
    if (extra) {                                                                       // its own layers go behind the ones that are here, and its materials learn the new numbers
      const { shared, had } = extra, n = typeof shared === 'number' ? { col: shared, nrm: shared, art: 0 } : shared; for (const r of mats) { if (r[0] >= n.col) r[0] += had.col - n.col; const k = r[2] > 0.5 ? 'art' : 'nrm'; if (r[1] >= n[k]) r[1] += had[k] - n[k]; }      // shared: one number for all but the painted pictures, or one for each sheet
    }
    const t = new Float32Array(mats.length * 20); mats.forEach((r, i) => t.set(r, i * 20)); const table = new THREE.DataTexture(t, 5, mats.length, THREE.RGBAFormat, THREE.FloatType); table.needsUpdate = true;
    const Z = { ...U, tTable: { value: table }, uUv: { value: H.uv }, uLightScale: { value: more.head.scale } }, room = !!H.probe; if (room) Object.assign(Z, { tProbe: { value: null }, tMoon: { value: null }, uMoonMatrix: { value: new THREE.Matrix4() }, uProbeAt: { value: new THREE.Vector3(...H.probe) }, uBoxLo: { value: new THREE.Vector3(...H.box[0]) }, uBoxHi: { value: new THREE.Vector3(...H.box[1]) } });
    const own = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: Z, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, alphaToCoverage: mats.some(r => r[2] > 2.5) }); joined.push(table, own); still = '';
    const list = H.things || []; if (list.length) { parts.push(...list); U.tParts.value = rows(); }
    const laid = lay({ ...file, head: H, part: k => file.part(k) }, more, set, own, without, after, cut, turn, drop, base, { room: base + 'room.bin', light: `${base}light_${set}.bin`, keep }), z = room ? zone(Z, laid.blocks, lean ? 512 : moonSize, H.moon, sharp) : null; if (z) z.area = area; if (!room) zones[0].blocks.push(...laid.blocks); if (list.length) stir(list, after, laid, z || zones[0]); if (z) z.gate = gate;
    if (opens) for (const b of older) if (b.userData.plug === opens && b.parent) { blocks.splice(blocks.indexOf(b), 1); group.remove(b); for (const q of zones) if (q.blocks.includes(b)) q.blocks.splice(q.blocks.indexOf(b), 1); }
    if (far) { far.flipY = false; far.wrapS = THREE.RepeatWrapping; far.colorSpace = THREE.NoColorSpace; far.anisotropy = 2; distant(far, 1024); joined.push(far); beyond.push({ gate, t: far, at: new THREE.Vector3(...sky.at), top: sky.top || 1, far: sky.far || 45 }); }
    return z || laid;
  }
  // a quarter turn, so that what looked north looks east: x becomes -z, z becomes x
  const R90 = ([x, y, z]) => [-z, y, x], box90 = (a, b) => [[-b[2], a[1], a[0]], [-a[2], b[1], b[0]]], turned90 = h => {
    const lo = [-(h.lo[2] + h.size), h.lo[1], h.lo[0]], T = t => { const [l, i] = box90(t.lo, t.hi); return { ...t, lo: l, hi: i, pivot: R90(t.pivot), ...(t.hinge && { hinge: { ...t.hinge, axis: R90(t.hinge.axis) } }), ...(t.slide && { slide: R90(t.slide) }), ...(t.poses && { poses: Object.fromEntries(Object.entries(t.poses).map(([k, p]) => [k, { ...p, quat: [...R90(p.quat), p.quat[3]], move: R90(p.move) }])) }) }; };
    return { ...h, lo, cells: h.cells.map(c => { const [min, max] = box90(c.min, c.max); return { ...c, min, max }; }), things: (h.things || []).map(T), ...(h.probe && { probe: R90(h.probe), box: box90(...h.box), moon: [R90(h.moon[0]), h.moon[1], h.moon[2]] }) };
  };
  const moved = (h, [x, y, z]) => { const by = p => [p[0] + x, p[1] + y, p[2] + z], T = t => ({ ...t, lo: by(t.lo), hi: by(t.hi), pivot: by(t.pivot) }); return { ...h, lo: by(h.lo), cells: h.cells.map(c => ({ ...c, min: by(c.min), max: by(c.max) })), things: (h.things || []).map(T), ...(h.probe && { probe: by(h.probe), box: h.box.map(by), moon: [by(h.moon[0]), h.moon[1], h.moon[2]] }) }; };
  // more layers for the three texture sheets: a new sheet with the old layers and then the new ones takes the old one's place
  async function layers(add, keep) {
    const KINDS = ['col', 'nrm', 'art'], about = fetch(add + 'layers.json').then(r => { if (!r.ok) throw new Error('missing layers.json'); return r.json(); }), [list, ...got] = await Promise.all([about, ...KINDS.map(async k => { const l = (await about)[k]; if (!l || !l.length) return null; const t = await texture(renderer, basis, await grab(`${add}${k}.ktx2`, () => {}, keep)); return k === 'col' ? halved(t) : t; })]), had = {};
    KINDS.forEach((k, i) => {
      const slot = U[{ col: 'tCol', nrm: 'tNrm', art: 'tArt' }[k]], a = slot.value, b = got[i]; if (roomy) { had[k] = used[k]; if (b) fill(a, b, k); return; } if (!b) { had[k] = a.image.depth; return; } if (a.format !== b.format || a.type !== b.type || a.mipmaps.length !== b.mipmaps.length || a.image.width !== b.image.width) throw new Error(`${add}${k}.ktx2 does not fit the sheet it is added to`);
      const t = new THREE.CompressedArrayTexture(a.mipmaps.map((m, l) => { const n = b.mipmaps[l].data, d = new m.data.constructor(m.data.length + n.length); d.set(m.data); d.set(n, m.data.length); return { data: d, width: m.width, height: m.height }; }), a.image.width, a.image.height, a.image.depth + (b.image.depth || 1), a.format, a.type);
      for (const q of ['wrapS', 'wrapT', 'anisotropy', 'minFilter', 'magFilter', 'colorSpace']) t[q] = a[q]; t.needsUpdate = true; had[k] = a.image.depth; slot.value = t; a.dispose(); b.dispose(); const old = sheets.indexOf(a); if (old >= 0) sheets.splice(old, 1); sheets.push(t);
    });
    return { shared: list.shared, had };
  }
  const sheets = [];
  // which blocks can be seen from here: those on your own side of a gate, and beyond it what shows through its opening or over its wall
  const eyeAt = new THREE.Vector3(), corners = [0, 1, 2, 3].map(() => new THREE.Vector3()), sideways = [0, 1, 2, 3].map(() => new THREE.Vector3());
  // A wall can run north and south at gate.x, or east and west at gate.y (north of it is beyond). base: how low one sees through it, for a door above a stair. Gives back a test: can this box, on the other side, be seen from p?
  function behind(gate, p) {
    const flat = gate.y === undefined, at = flat ? gate.x : -gate.y, here = flat ? p.x : p.z, beyond = here > at, d = Math.abs(here - at), { top, wall = Infinity, base = -0.1 } = gate; if (d < 0.8) return () => true;
    const [a, b] = flat ? [-gate.y1, -gate.y0] : [gate.x0, gate.x1]; [[a, base], [a, top], [b, top], [b, base]].forEach(([c, h], i) => (flat ? corners[i].set(at, h, c) : corners[i].set(c, h, at)).sub(p)); const mid = corners[0].clone().add(corners[2]), side = sideways.map((n, i) => { n.crossVectors(corners[i], corners[(i + 1) % 4]); if (n.dot(mid) < 0) n.negate(); return n.clone(); });
    const rise = Math.max(0, wall - p.y) / d;
    return ({ min, max }) => { const near = beyond ? at - (flat ? max.x : max.z) : (flat ? min.x : min.z) - at; if (near < 0.3) return true; if (max.y > p.y + rise * (d + near)) return true; return side.every(n => n.x * ((n.x > 0 ? max.x : min.x) - p.x) + n.y * ((n.y > 0 ? max.y : min.y) - p.y) + n.z * ((n.z > 0 ? max.z : min.z) - p.z) > 0); };
  }
  const sights = [], box = b => b.userData.reach || b.userData.box;      // sights: what else hides something. Each is called with the eye after the gates and may switch blocks off
  const hide = p => { for (const z of zones) if (z.gate) { const see = behind(z.gate, p), east = p.x > z.gate.x; for (const q of zones) for (const b of q.blocks) b.visible = (q === z) === east || see(box(b)); } if (!zones.some(z => z.gate)) for (const b of blocks) b.visible = true; for (const f of sights) f(p); };
  // the far picture behind a gate takes over within half a metre of it
  const beyond = []; before.push(camera => { for (const v of beyond) { const k = Math.min(1, Math.max(0, (camera.position.x - v.gate.x + 0.25) / 0.5)); if (!views.length) { U.tSky.value = S; U.uSkyAt.value.set(0, 1.65, 3); U.uSkyTop.value.x = 1; U.uSkyMix.value = 0; } if (!k) continue; U.tSky2.value = v.t; U.uSkyAt2.value.copy(v.at); U.uSkyTop.value.y = v.top; U.uSkyMix.value = k; } });

  // the far surroundings from more than one place: [{ url, at: [x, y, z], top }], top: how bright the picture's brightest part is. The two nearest are mixed; the first is what loadRoom got as `sky`
  const views = []; async function surroundings(list, far = 45) {
    U.uSkyFar.value = far; for (const v of list) { const t = await new THREE.TextureLoader().loadAsync(v.url); t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 2; distant(t, views.length ? 1024 : 2048); views.push({ ...v, t, at: new THREE.Vector3(...v.at) }); joined.push(t); }
    const look = p => { const q = views.map(v => ({ v, d: Math.hypot(v.at.x - p.x, v.at.z - p.z) })).sort((a, b) => a.d - b.d), [a, b] = q; U.tSky.value = a.v.t; U.uSkyAt.value.copy(a.v.at); U.uSkyTop.value.x = a.v.top; if (!b) return; U.tSky2.value = b.v.t; U.uSkyAt2.value.copy(b.v.at); U.uSkyTop.value.y = b.v.top; const k = Math.min(1, Math.max(0, (a.d / (a.d + b.d) - 0.36) / 0.14)); U.uSkyMix.value = 0.5 * k * k * (3 - 2 * k); };
    before.unshift(camera => look(camera.position)); look(U.uProbeAt.value); if (lean) { const old = S; S = views[0].t; if (U.tSky2.value === old) U.tSky2.value = S; old.dispose(); }      // the first picture is never looked at again
  }
  const joined = [];

  // what is under this point of the picture? x, y from -1 to 1. Gives the part (null: the room itself) and how far away it is
  const ids = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { tParts: U.tParts }, vertexShader: `${PARTS} in float aPart; out float vId0; out vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); if (aPart > 0.5) { mat4 m = partAt(aPart); m[3].w = 1.0; m[0].w = m[1].w = m[2].w = 0.0; w = m * w; } vId0 = aPart; vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: 'in float vId0; in vec3 vP; layout(location = 0) out vec4 frag; void main(){ float vId = floor(vId0 + 0.5); float d = clamp(distance(vP, cameraPosition) / 25.0, 0.0, 0.999) * 255.0; frag = vec4(mod(vId, 256.0) / 255.0, floor(vId / 256.0) / 255.0, floor(d) / 255.0, fract(d)); }', side: THREE.DoubleSide }), dot = new THREE.WebGLRenderTarget(1, 1), four = new Uint8Array(4);
  const pick = (camera, x, y) => {
    const up = group.parent, sc = pick.scene || (pick.scene = new THREE.Scene()), keep = [renderer.getRenderTarget(), renderer.autoClear], K = 4096, aspect = camera.aspect, wide = Math.round(K * aspect); camera.setViewOffset(wide, K, Math.floor((x + 1) / 2 * wide), Math.floor((1 - y) / 2 * K), 1, 1); for (const a of airy) a.visible = false; sc.overrideMaterial = ids; sc.add(group); renderer.autoClear = true; renderer.setRenderTarget(dot); renderer.render(sc, camera); renderer.readRenderTargetPixels(dot, 0, 0, 1, 1, four);      // three.js takes the aspect from these numbers
    camera.aspect = aspect; camera.clearViewOffset(); if (up) up.add(group); else sc.remove(group); for (const a of airy) a.visible = true; renderer.setRenderTarget(keep[0]); renderer.autoClear = keep[1]; const id = four[0] + four[1] * 256, spec = parts[id - 1]; return { part: spec ? byId.get(spec.id) : null, far: (four[2] + four[3] / 255) / 255 * 25 };
  };

  // things that move; what lies on them or in them (spec.on) goes with them, out of sight too. part('stage.table1.stool2').turn(0.4) | .slide(1) | .move(dx, dy, dz) in the axes of part.at (y up, z south) | .show(false) | .glow(0.5), a flame, or a lantern's paper, lit by itself; a second number is the time it takes in ms. .pose('1') goes to one of spec.poses, for positions that are more than one hinge or slide. part.at tells where its middle is now
  const byId = new Map(), fresh = [], going = new Set(); let moonOld = false; const mat = new THREE.Matrix4(), to = new THREE.Matrix4(), axis = new THREE.Vector3(), turned = new THREE.Quaternion(), ease = t => t * t * (3 - 2 * t);
  const stir = (list, after, { blocks, place }, zone) => { list.forEach((spec, k0) => {
    const i = after + k0, lo = new THREE.Vector3(...spec.lo), hi = new THREE.Vector3(...spec.hi), mid = lo.clone().add(hi).multiplyScalar(0.5), block = blocks.find(b => b.userData.box.containsPoint(mid) && b.userData.box.intersectsBox(new THREE.Box3(lo, hi))) || blocks[0], s = { turn: 0, slide: 0, x: 0, y: 0, z: 0, pose: 1, glow: 0, show: spec.hidden ? 0 : 1 }, own = new THREE.Matrix4(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qn = new THREE.Quaternion(), va = new THREE.Vector3(), vb = new THREE.Vector3(), vn = new THREE.Vector3(), pv = spec.pivot, run = new Map(), rest = new THREE.Box3(lo, hi), now = new THREE.Box3();
    const put = () => {
      axis.set(...(spec.hinge ? spec.hinge.axis : [0, 1, 0])).normalize(); qn.slerpQuaternions(qa, qb, s.pose); vn.lerpVectors(va, vb, s.pose); mat.makeRotationFromQuaternion(turned.setFromAxisAngle(axis, s.turn).premultiply(qn)); const d = spec.slide || [0, 0, 0];
      to.makeTranslation(pv[0] + vn.x + s.x + d[0] * s.slide, pv[1] + vn.y + s.y + d[1] * s.slide, pv[2] + vn.z + s.z + d[2] * s.slide).multiply(mat).multiply(mat.makeTranslation(-pv[0], -pv[1], -pv[2])); if (me.under) to.premultiply(me.under.own); own.copy(to); me.gone = s.show <= 0 || !!(me.under && me.under.gone); if (me.gone) to.multiply(mat.makeScale(1e-6, 1e-6, 1e-6)); const e = to.elements, o = (i + 1) * 16; now.copy(rest).applyMatrix4(to);
      where[o + 12] = s.glow; tParts.needsUpdate = true; let same = true; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const q = o + r * 4 + c, was = where[q]; where[q] = e[c * 4 + r]; same &&= where[q] === was; } if (same) return; where[o + 15] = Math.min(1, now.min.distanceTo(rest.min) / 0.6); zone.old = moonOld = true; still = '';
      const all = block.userData.box.clone().union(now); block.userData.reach = (block.userData.reach || block.userData.box.clone()).union(all); block.geometry.boundingBox = block.userData.reach.clone().applyMatrix4(place.clone().invert()); block.geometry.boundingBox.getBoundingSphere(block.geometry.boundingSphere); for (const k of me.load) k.put();
    };
    const go = (k, v, ms) => { if (!ms) { run.delete(k); s[k] = v; put(); } else { run.set(k, { a: s[k], b: v, t: 0, ms }); going.add(me); } return me; };
    const aim = (p, ms) => { qa.slerp(qb, s.pose); va.lerp(vb, s.pose); qb.set(...p.quat); vb.set(...p.move); s.pose = 0; return go('pose', 1, ms); };
    const me = { id: spec.id, spec, state: s, own, put, under: null, gone: false, load: [], turn: (v, ms) => go('turn', v, ms), slide: (v, ms) => go('slide', v, ms), pose: (name, ms) => spec.poses && spec.poses[name] ? aim(spec.poses[name], ms) : me, show: v => go('show', v ? 1 : 0), glow: (v, ms) => go('glow', v, ms), move: (x, y, z, ms) => { go('x', x, ms); go('y', y, ms); return go('z', z, ms); }, on(other) { if (me.under) me.under.load.splice(me.under.load.indexOf(me), 1); me.under = other || null; if (other) other.load.push(me); put(); return me; }, home: ms => { if (spec.poses) aim({ quat: [0, 0, 0, 1], move: [0, 0, 0] }, ms); for (const k of ['turn', 'slide', 'x', 'y', 'z']) go(k, 0, ms); return go('show', 1); },
      get at() { return mid.clone().applyMatrix4(to.set(...where.slice((i + 1) * 16, (i + 1) * 16 + 12), 0, 0, 0, 1)); }, step(ms) { for (const [k, r] of run) { r.t += ms; s[k] = r.a + (r.b - r.a) * ease(Math.min(1, r.t / r.ms)); if (r.t >= r.ms) run.delete(k); } put(); return run.size; } };
    if (byId.has(spec.id)) throw new Error('two things are called ' + spec.id); byId.set(spec.id, me); fresh.push(me);
  }); wake(fresh.splice(0)); };
  // whole things and their states (docs/manor-horror/objects.md): set('hall.vaseW', 'broken') | set('hall.door3', 'open', 1500). A part is there only in the states of its `shown`
  const REST = new Set(['shut', 'whole', 'out', '0']), KIND = { shut: 'leaf', open: 'leaf', whole: 'whole', broken: 'whole', lit: 'flame', out: 'flame' }, states = new Map();
  const set = (thing, value, ms) => { const now = states.get(thing); if (!now) return null; const kind = KIND[value] || 'pose'; now[kind] = String(value); const all = Object.values(now); for (const p of byId.values()) { const c = p.spec; if (c.thing !== thing) continue; if (c.shown) { const on = c.shown.every(v => all.includes(v)); if (on !== !!p.state.show) p.show(on); } if ((c.state || 'leaf') !== kind) continue; if (c.hinge) p.turn(REST.has(now[kind]) ? 0 : c.hinge.turn, ms); if (c.slide) p.slide(REST.has(now[kind]) ? 0 : 1, ms); if (c.poses) p.pose(value, ms); } return now; };
  const rides = (a, b) => { for (; b; b = b.under) if (b === a) return true; return false; };
  const wake = list => { for (const p of list) if (p.spec.thing && !states.has(p.spec.thing)) states.set(p.spec.thing, { ...p.spec.start });
    for (const p of list) { const q = byId.get(p.spec.on); if (q && !rides(p, q)) { p.under = q; q.load.push(p); } } for (const p of list) if (p.spec.hidden) p.put(); for (const p of list) { const v = p.spec.start && p.spec.start[p.spec.state || 'leaf']; if (v !== undefined && !REST.has(String(v)) && (p.spec.hinge || p.spec.slide)) set(p.spec.thing, v); } };
  stir(parts.slice(), 0, first, zones[0]);
  // step: moves what moves. The moon's shadows are drawn anew for one room in a frame, only where somebody can see it, and at most seven times a second while a door swings
  return { group, blocks, uniforms: U, parts: byId, part: id => byId.get(id), states, set, step(ms) { for (const p of going) if (!p.step(ms)) going.delete(p); if (!moonOld || U.uMoonColor.value.b <= 0) return; moonOld = false; let one = false; for (const z of zones) if (z.old) { moonOld = true; z.wait = (z.wait || 0) - ms; if (!one && z.wait <= 0 && z.blocks.some(b => b.visible)) { one = true; z.wait = 150; moonOf(z); } } }, casters, airy, shade, before, zones, sights, behind,
    // the numbers of the room this place is in (its moon, its reflections), for people who stand there: x as in the room's axes
    here(x, y = 0) { let z = zones[0], small = Infinity; for (const q of zones) { if (q.gate && x > q.gate.x) z = q; if (q.area) { const [a, b, c, d] = q.area, w = (c - a) * (d - b); if (x > a && x < c && y > b && y < d && w < small) { z = q; small = w; } } } return z.U; },      // the room round this place on the plan (x east, y north)
    renderer, surface, mirror, moonShadow, lampShadow, join, smaller, sets, lean, get waiting() { return jobs.length; }, ready: (x, y) => sets.every(q => !lean.wants(q.base, x, y) || !q.gone && !q.away) && !jobs.length,      // ready: everything that somebody at x, y has to see is on the graphics chip
    /* a lean page: the first room's own reflections and shadows. ground: as in moonShadow() */
    prepare(ground) { if (ground) { zones[0].ground = ground; zones[0].old = moonOld = true; } if (!zones[0].ready) { zones[0].ready = true; prepare(zones[0]); } },
     surroundings, pick, head: h,
    // the lanterns of the others: up to four of { x, y, z, w } (w = strength, 0 = out), as in LIGHT.lamp of the game
    others(list) { U.uMore.value.forEach((m, i) => { const l = list[i]; if (l) m.set(l.x, l.y, l.z, l.w); else m.w = 0; }); },
    // a glowing sheet, for example the paper screen of the shadow play. at: its middle; w, h: its size; color: [r, g, b], how bright one patch of it is; turn: radians round the vertical. shade 0..1: the shadows of `uLamp` are used for it as well, for a scene in which the lantern hangs in the middle of the sheet. pane(null) puts it out
    pane(o) { if (!o) { U.uPaneColor.value.setRGB(0, 0, 0); return; } const { at, w, h, color, turn = 0, shade = 0 } = o; U.uPaneAt.value.set(...at); U.uPaneX.value.set(Math.cos(turn) * w / 2, 0, -Math.sin(turn) * w / 2); U.uPaneY.value.set(0, h / 2, 0); U.uPaneColor.value.setRGB(...color); U.uPaneShade.value = shade; },
    // call this before drawing each frame. `sides`: how many of the six sides of the lantern's shadow to draw anew this time (2 is enough on a phone); blocks further than `near` metres are drawn in their rougher version
    update(camera = null, { sides = 6, near = 9 } = {}) {
      const L = U.uLamp.value, p = v.set(L.x, L.y, L.z); if (lean) { if (!still) { for (let i = 0; i < 6; i++) stale.add(i); still = 'yes'; } sides = jobs.length && !stale.size ? 1 : Math.min(sides, 2); }      // never many redraws in one picture on a phone
      if (!still) { lampShadow(); still = 'yes'; } else if (stale.size || L.w > 0 && (casters.length || U.uLampAt.value.some(a => a.distanceToSquared(p) > 2.5e-5))) lampShadow(sides);
      if (camera) { for (const f of before) f(camera); hide(camera.getWorldPosition(eyeAt)); if (lean) attend(eyeAt); }
      for (const b of blocks) range(b, camera && b.userData.box.distanceToPoint(camera.position) > near ? 'far' : 'full');
    },
    dispose() { joined.forEach(t => t.dispose()); for (const z of zones) { z.moon.dispose(); z.probe.dispose(); } for (const t of [col, nrm, art, ...sheets, tTable, tParts, S, cube, blank, dot]) t.dispose(); ids.dispose(); blocks.forEach(b => b.geometry.dispose()); surface.dispose(); depthOnly.dispose(); shape.dispose(); } };
}
