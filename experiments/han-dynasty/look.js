// How the Han city looks: its stuffs, its light by day, evening and night, water, sky, haze and the camera's own work.
// The world is z-up, in metres, as in kit.js. All light here is our own: one sun or moon with two shadow maps, the light that was worked out before
// for every corner (tools/bake.cpp: open sky, sunlight thrown back by walls and ground, lamps), and the sky itself for what shines.
import * as THREE from 'three';
import { LAYERS, KINDS } from './kit.js';

const V3 = (...a) => new THREE.Vector3(...a), rad = d => d * Math.PI / 180, dirOf = (c, e) => V3(Math.sin(rad(c)) * Math.cos(rad(e)), Math.cos(rad(c)) * Math.cos(rad(e)), Math.sin(rad(e)));
const COMMON = /* glsl */`
precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform float uTime, uClip; uniform vec3 uSun, uSunCol, uNine[9], uBounce, uLampCol, uFogCol; uniform vec4 uFog, uMood; uniform sampler2D uSky; uniform vec3 uSkyK;
uniform sampler2DShadow uNear, uFar; uniform mat4 uNearM, uFarM; uniform vec2 uTexel; uniform float uShadowOn;
float hash(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec2 skyUV(vec3 d) { return vec2(atan(-d.y, d.x) / 6.2831853 + .5, 1. - (90. - degrees(asin(clamp(d.z, -.2, 1.)))) / 102.); }
vec3 skyAt(vec3 d, float lod) { vec3 c = textureLod(uSky, skyUV(d), lod).rgb; return (c + c * c * c * 1.2) * uSkyK; }
vec3 soft(vec3 n) { return max(vec3(0.), uNine[0] + uNine[1] * n.y + uNine[2] * n.z + uNine[3] * n.x + uNine[4] * n.x * n.y + uNine[5] * n.y * n.z + uNine[6] * (3. * n.z * n.z - 1.) + uNine[7] * n.x * n.z + uNine[8] * (n.x * n.x - n.y * n.y)); }
float shadeAt(vec3 p, vec3 n, float s, int taps) {
  if (uShadowOn < .5) return 1.; float c = clamp(dot(n, uSun), 0., 1.), sl = sqrt(1. - c * c); vec4 a = uNearM * vec4(p + n * (.012 + .05 * sl), 1.); vec3 q = a.xyz * .5 + .5; float e = max(abs(a.x), abs(a.y)); float r = 1., g = s * 6.2831853; vec2 k = vec2(cos(g), sin(g));
  if (e < .97 && q.z < 1.) { r = 0.; for (int i = 0; i < taps; i++) { float f = (float(i) + .5) / float(taps), w = float(i) * 2.399963; vec2 o = sqrt(f) * vec2(cos(w), sin(w)); o = vec2(o.x * k.x - o.y * k.y, o.x * k.y + o.y * k.x); r += texture(uNear, vec3(q.xy + o * uTexel.x * 2.1, q.z - .00012)); } r /= float(taps); }
  if (e > .85) { vec4 b = uFarM * vec4(p + n * (.05 + .16 * sl), 1.); vec3 t = b.xyz * .5 + .5; float h = 1.; if (max(abs(b.x), abs(b.y)) < 1.) { h = 0.; for (int i = 0; i < 4; i++) { float w = float(i) * 1.5708 + g; h += texture(uFar, vec3(t.xy + vec2(cos(w), sin(w)) * uTexel.y * 1.1, t.z - .0004)); } h *= .25; } r = mix(r, h, smoothstep(.85, .96, e)); } return r; }
float haze(vec3 a, vec3 b) { float l = length(b - a), dz = (b.z - a.z) / uFog.y; float k = abs(dz) < .001 ? 1. : (1. - exp(-dz)) / dz; return 1. - exp(-uFog.x * exp(-max(a.z, 0.) / uFog.y) * l * k); }
vec3 airOf(vec3 d) { vec3 f = normalize(vec3(d.xy, max(.05, d.z * .5 + .04))); float g = max(dot(d, uSun), 0.); return mix(uFogCol, skyAt(f, 6.), .7) + uSunCol * (.05 * pow(g, 6.) + .10 * pow(g, 48.)) * uFog.z; }
vec3 air(vec3 c, vec3 p) { vec3 v = p - cameraPosition; return mix(c, airOf(normalize(v)), haze(cameraPosition, p)); }
`;
const LIGHT = /* glsl */`
in vec3 vP, vN; in vec4 vL, vD; out vec4 O;
vec3 lampDir() { vec2 e = vD.xy * 2. - 1.; vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x < 0. ? -1. : 1., n.y < 0. ? -1. : 1.); return normalize(n + 1e-4); }
vec3 light(vec3 albedo, vec3 N, vec3 G, float rough, float metal, float thin, float seed) {
  vec3 V = normalize(cameraPosition - vP); float sky = pow(vL.x, 1.5), back = mix(vL.y, vL.z, uMood.y); back = pow(back, 1.6); if (thin > .82) sky = mix(sky, 1., .36); float lamp = vL.w * vL.w * 4.; vec3 ld = lampDir(); float nl = dot(N, uSun), sh = 0.;
  if (dot(G, uSun) > -.02 || thin > 0.) sh = shadeAt(vP, thin > 0. ? uSun : G, seed, TAPS); float flick = 1. + .07 * sin(uTime * 9.1 + vP.x * .7) * sin(uTime * 5.3 + vP.y * .6);
  vec3 amb = soft(N) * sky; amb = mix(amb, dot(amb, vec3(.25, .6, .15)) * vec3(1.08, 1., .86), clamp(1. - sky * 1.4, 0., .8)); amb += uBounce * back + uMood.z; vec3 lampE = uLampCol * lamp * flick, dif = amb + lampE * (.4 + .9 * max(dot(N, ld), 0.)) + uSunCol * sh * mix(max(nl, 0.), abs(nl) * .6 + .35, thin);
  vec3 F0 = mix(vec3(.04), albedo, metal), R = reflect(-V, N); float nv = clamp(dot(N, V), .02, 1.), a = rough * rough; vec3 F = F0 + (max(vec3(1. - rough), F0) - F0) * pow(1. - nv, 5.);
  float so = clamp(sky * 1.3 + (sky - 1.) * .3, 0., 1.); vec3 spec = (skyAt(vec3(R.xy, max(R.z, -.1)), rough * 7.5) * so * mix(1., .35, smoothstep(.0, -.5, R.z)) + (uBounce * back + lampE * .35) * .8) * F * (1. - .55 * rough);
  vec3 H = normalize(V + uSun); float nh = max(dot(N, H), 0.), d = nh * nh * (a * a - 1.) + 1.; vec3 lob = F0 * a * a / (d * d * 4. * mix(1., max(dot(uSun, H), .1), .8) + 1e-5) * .8; if (thin < .5) spec += uSunCol * sh * max(nl, 0.) * min(lob, vec3(6.));
  vec3 h2 = normalize(V + ld); float n2 = max(dot(N, h2), 0.), d2 = n2 * n2 * (a * a - 1.) + 1.; spec += lampE * max(dot(N, ld), 0.) * min(F0 * a * a / (d2 * d2 * 4. + 1e-4), vec3(5.));
  vec3 o = albedo * (1. - .65 * metal) * dif + spec; return o.r + o.g + o.b < 1e4 ? max(o, 0.) : vec3(0.); }
`;
const VERT = /* glsl */`
in vec4 tint; in vec4 aLight; in vec4 aDir; out vec3 vP, vN; out vec4 vL, vD, vC; out vec2 vT; uniform float uBaked;
#ifdef CLOTH
vec3 wave(vec3 p, float a) { float t = uTime * 2.4 + p.x * 1.7 + p.y * 1.3; return p + vec3(sin(t + p.z * 3.) * .10, cos(t * .83 + p.z * 2.6) * .14, sin(t * 1.4) * .03) * a * a; }
#endif
#ifdef FOLK
in vec4 aBone; uniform highp sampler2D uBones;
mat4 bone(float i) { ivec2 q = ivec2(int(i) % 256 * 3, int(i) / 256); return transpose(mat4(texelFetch(uBones, q, 0), texelFetch(uBones, q + ivec2(1, 0), 0), texelFetch(uBones, q + ivec2(2, 0), 0), vec4(0., 0., 0., 1.))); }
#endif
#ifdef LEAF
vec3 wave(vec3 p, float a) { float t = uTime * 1.1 + p.x * .35 + p.y * .28; float g = .6 + .4 * sin(uTime * .37 + p.x * .05); return p + vec3(sin(t) + .4 * sin(t * 3.1 + p.z), cos(t * .8) * .7, .25 * sin(t * 2.3)) * a * .09 * g; }
#endif
void main() {
#ifdef FOLK
  mat4 J = bone(aBone.x) * (1. - aBone.z / 65535.) + bone(aBone.y) * (aBone.z / 65535.); vec4 w = modelMatrix * (J * vec4(position, 1.)); vN = normalize(mat3(modelMatrix) * (mat3(J) * normal));
#else
  vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal);
#endif
  vC = tint; vT = uv; vL = uBaked > .5 ? aLight : vec4(.85, .45, .3, 0.); vD = aDir;
#ifdef FOLK
  vL.yz = max(vL.yz, vec2(.17, .14)); // people move, so the light worked out for them is never quite dark
#endif
#ifdef CLOTH
  w.xyz = wave(w.xyz, max(0., tint.b * tint.b * 2. - 1.));
#endif
#ifdef LEAF
  w.xyz = wave(w.xyz, tint.a);
#endif
  vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
`;
const STUFF = /* glsl */`
uniform sampler2DArray uMap, uNor; uniform vec4 uKind[KN]; in vec4 vC; in vec2 vT;
void main() { if (vP.z < uClip) discard; int k = int(vC.a * 255. + .5); vec4 K = uKind[k]; vec3 G = normalize(vN + 1e-5), V = cameraPosition - vP; float far = length(V);
  vec3 c = texture(uMap, vec3(vT, K.x)).rgb; vec4 n = texture(uNor, vec3(vT, K.x)); float big = texture(uMap, vec3((vP.xy + vP.z * .7) * .043, 16.)).g, mid = texture(uMap, vec3((vP.xy * .9 + vP.zz * vec2(.8, .5)) * .19, 14.)).g;
  // the way the picture lies on the thing, from how it changes on the screen
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 tx = dFdx(vT), ty = dFdy(vT); vec3 T = dx * ty.y - dy * tx.y, B = dy * tx.x - dx * ty.x; float inv = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); vec2 q = (n.xy * 2. - 1.) * K.w; vec3 N = normalize(T * inv * q.x + B * inv * q.y + G * sqrt(max(.05, 1. - dot(q, q) * .5)));
  float det = det2(tx, ty); if (det < 0.) N = normalize(-T * inv * q.x - B * inv * q.y + G * sqrt(max(.05, 1. - dot(q, q) * .5)));
  vec3 albedo = vC.rgb * vC.rgb * c * 2.; float r = clamp(n.z * K.y, .08, 1.);
  float old = mix(1., .72 + .56 * big, .75) * mix(1., .8 + .4 * mid, .45); albedo *= old; if (far < 14.) albedo *= mix(1., .55 + .9 * texture(uMap, vec3(vT * 4.7, 1.)).g, .45 * smoothstep(14., 5., far)); // nothing is quite even: weather, hands, dust
  if (K.z < .5) { float dust = smoothstep(.55, 0., vP.z - floor((vP.z + 60.) / 1000.) * 1000.) * step(G.z, .5) * smoothstep(.25, .75, mid + .15) * .5; albedo = mix(albedo, vec3(.33, .25, .165), dust * step(-.3, vP.z)); r = mix(r, 1., dust); }
  
#ifdef FOLK
  albedo = mix(vC.rgb * vC.rgb * c * 2., albedo, .45);
#endif
  O = vec4(air(light(min(albedo, vec3(.92)), N, G, r, K.z, 0., hash(gl_FragCoord.xy)), vP), 1.); }
`.replace('void main()', 'float det2(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }\nvoid main()');
const PAINTED = /* glsl */`
uniform sampler2D uPaint; in vec4 vC; in vec2 vT;
void main() { if (vP.z < uClip) discard; vec3 G = normalize(vN); vec3 c = texture(uPaint, vT).rgb * vC.r * vC.r; float cloth = step(.6, vC.b); O = vec4(air(light(c, G, G, clamp(vC.a * 2.55, .1, 1.), 0., cloth * .8, hash(gl_FragCoord.xy)), vP), 1.); }
`;
const LEAVES = /* glsl */`
uniform sampler2D uLeaf; in vec4 vC; in vec2 vT;
void main() { if (vP.z < uClip) discard; vec4 t = texture(uLeaf, vT); vec2 s = vT * vec2(textureSize(uLeaf, 0)); float lod = max(0., .5 * log2(max(dot(dFdx(s), dFdx(s)), dot(dFdy(s), dFdy(s))))), a = t.a * (1. + lod * .22); a = clamp((a - .42) / max(fwidth(a), .02) + .5, 0., 1.); if (a < .06) discard; vec3 G = normalize(vN); if (!gl_FrontFacing) G = normalize(G + .001);
  vec3 c = t.rgb * vC.rgb * vC.rgb * 2.; vec3 V = normalize(vP - cameraPosition); vec3 o = light(c, G, G, 1., 0., .85, hash(gl_FragCoord.xy)); float thru = pow(max(dot(V, uSun), 0.), 3.); o += c * vec3(1.15, 1.1, .5) * uSunCol * thru * .55 * vL.x; O = vec4(air(o, vP), a); }
`;
const GLOW_V = /* glsl */`in vec4 tint; out vec2 vT; out vec3 vP; out vec2 vI; uniform float uFlames; void main() { vT = uv; vI = tint.rg * tint.rg; vec3 p = position; float t = uTime * 7. + vI.y * 40.; p.xy += vec2(sin(t), cos(t * 1.3)) * .012 * uv.y; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`;
const GLOW = /* glsl */`in vec2 vT, vI; in vec3 vP; out vec4 O; uniform float uFlames; void main() { float on = max(uFlames, step(.02, vI.x)); vec2 p = vT * 2. - 1.; float t = uTime * 6. + vI.y * 30.; p.x += .16 * sin(t + vT.y * 5.) * vT.y; float w = mix(.52, .02, smoothstep(.12, 1., vT.y)) * smoothstep(0., .22, vT.y + .05); float b = smoothstep(w, w * .25, abs(p.x)); vec3 c = mix(vec3(1., .33, .06), vec3(1., .78, .36), b * (1. - vT.y * .55)); O = vec4(c * b * 9. * on * uMood.w * (1. - haze(cameraPosition, vP)), 1.); }`;
const SKY_V = /* glsl */`out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 100., 1.); gl_Position.z = gl_Position.w * .99999; }`;
const SKY = /* glsl */`in vec3 vP; out vec4 O; uniform float uStars, uDisc; void main() { vec3 d = normalize(vP); vec3 c = skyAt(d, 0.); c = mix(airOf(d), c, smoothstep(-.02, .22, d.z)); float g = dot(d, uSun); if (uStars > 0.) { vec3 q = d * 210.; vec3 i = floor(q); float h = fract(sin(dot(i, vec3(12.98, 78.2, 37.7))) * 43758.5); float s = smoothstep(.34, 0., length(fract(q) - .5)) * step(.9972, h) * smoothstep(.02, .3, d.z); c += s * uStars * (.4 + .6 * fract(h * 977.)) * vec3(.85, .92, 1.); float m = smoothstep(.99985, .9999, g); c += m * vec3(1., .96, .86) * uDisc * (.8 + .2 * sin(d.x * 900.) * sin(d.z * 700.)); } else c += uSunCol * uDisc * (smoothstep(.99990, .99996, g) * 4. + .02 * pow(max(g, 0.), 900.) * 4.); O = vec4(c, 1.); }`;
const WATER_V = /* glsl */`in vec4 aLight; out vec3 vP; out vec4 vQ; out vec2 vS; uniform mat4 uMirror; void main() { vP = position; vS = vec2(uv.x, 1.); vQ = uMirror * vec4(position, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
const WATER = /* glsl */`in vec3 vP; in vec4 vQ; in vec2 vS; out vec4 O; uniform sampler2D uRipple, uMirrorT; uniform float uMirrorOn;
void main() { vec3 V = normalize(cameraPosition - vP); float far = length(cameraPosition - vP); vec2 p = vP.xy, f = vec2(uTime * .22, uTime * .02);
  vec2 a = texture(uRipple, p * .19 + f * .19).xy, b = texture(uRipple, p.yx * .083 - f.yx * .12).xy, c = texture(uRipple, p * .62 + f * .5).xy, e = texture(uRipple, p * .021 + f * .02).xy; vec2 n = ((a - .5) * .55 + (b - .5) * .7 + (c - .5) * .35 * exp(-far * .03) + (e - .5) * .5) * .2; vec3 N = normalize(vec3(n, 1.));
  float shore = min(vS.x, 1.), fr = .02 + .98 * pow(1. - max(dot(N, V), 0.), 5.); vec3 R = reflect(-V, N); R.z = abs(R.z) + .02; vec3 sky = skyAt(R, 1.5); vec3 m = sky; if (uMirrorOn > .5) { vec2 q = vQ.xy / vQ.w * .5 + .5 + n * vec2(.35, .55) * (.5 + 4. / (4. + far)); m = texture(uMirrorT, clamp(q, .002, .998)).rgb; m = m.r + m.g + m.b < 1e4 ? clamp(m, 0., 60.) : sky; }
  float s = shadeAt(vP, vec3(0., 0., 1.), hash(gl_FragCoord.xy), 6); vec3 deep = vec3(.050, .062, .038), mud = vec3(.20, .15, .085); vec3 body = mix(mud, deep, smoothstep(0., .6, shore)) * (soft(vec3(0., 0., 1.)) * .8 + uSunCol * s * max(uSun.z, 0.) * .7);
  vec3 H = normalize(V + uSun); float g = pow(max(dot(N, H), 0.), 900.) * 22. + pow(max(dot(N, H), 0.), 120.) * .8; float foam = smoothstep(.10, .0, shore + (b.x - .5) * .16) * .35; vec3 o = mix(body, m, clamp(fr * 1.12 + .035, 0., 1.)) + uSunCol * g * s * .55; o = mix(o, vec3(.55, .5, .42) * (soft(vec3(0., 0., 1.)) + uSunCol * s * .4), foam); O = vec4(air(o, vP), 1.); }`;
const SMOKE_V = /* glsl */`in vec4 tint; out vec2 vT; out vec3 vP; out float vA; void main() { float f = fract(uTime * .045 + tint.a); vec3 p = position + vec3(f * f * 7. + sin(uTime * .3 + tint.a * 30.) * .3 * f, f * 2.4, f * 8.); float r = (.25 + f * 1.9) * tint.r * 2.; vec3 x = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vT = uv * 2. - 1.; vP = p + (x * vT.x + y * vT.y) * r; vA = smoothstep(0., .1, f) * (1. - f) * (1. - f); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
const SMOKE = /* glsl */`in vec2 vT; in vec3 vP; in float vA; out vec4 O; void main() { float a = exp(-dot(vT, vT) * 3.2) * vA * .30; if (a < .003) discard; O = vec4(air(vec3(.55, .53, .5) * (soft(vec3(0., 0., 1.)) + uSunCol * .3), vP), a); }`;
const BIRD_V = /* glsl */`in vec4 tint; out vec3 vP; void main() { float k = tint.a * 6.2831853, g = uTime * (.16 + tint.r * .05) + k, R = 24. + tint.g * 46.; vec3 c = position + vec3(cos(g) * R, sin(g) * R * .7, sin(g * 2.3 + k) * 5.); vec3 f = normalize(vec3(-sin(g), cos(g) * .7, cos(g * 2.3 + k) * .12)), s = normalize(cross(f, vec3(0., 0., 1.))); float w = abs(uv.x), flap = sin(uTime * 9. + k * 7.) * step(-.35, sin(uTime * .9 + k * 3.)); vP = c + s * uv.x * .55 + f * (uv.y * .34 - w * .12) + vec3(0., 0., 1.) * flap * w * w * .32; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
const BIRD = /* glsl */`in vec3 vP; out vec4 O; void main() { O = vec4(air(vec3(.025, .025, .03) * (soft(vec3(0., 0., -1.)) + .3 * uSunCol), vP), 1.); }`;
const SCREEN = /* glsl */`out vec2 vT; void main() { vT = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;

const MOODS = {
  day:     { sun: [208, 38], sunCol: [7.6, 6.7, 5.3], sky: 1, nine: 1.0, bounce: [.92, .78, .60], fog: [.00105, 70, .5], fogCol: [1.6, 1.75, 1.95], lamp: 1.0, eve: 0, dark: 0, expo: .40, roomExpo: 3.2, flames: 0, beams: .35, stars: 0, disc: 5, tone: [1.14, 1.16, 1.0], warm: [1.02, 1.0, .97], bloom: .10 },
  evening: { sun: [236, 13], sunCol: [6.6, 3.9, 1.95], sky: .92, nine: .78, bounce: [1.0, .66, .40], fog: [.0013, 45, 1.5], fogCol: [1.5, 1.05, .82], lamp: 1.0, eve: 1, dark: 0, expo: .42, roomExpo: 2.3, flames: 1, beams: 1.0, stars: 0, disc: 4, tone: [1.16, 1.2, 1.0], warm: [1.03, 1.0, .95], bloom: .16 },
  night:   { sun: [160, 58], sunCol: [.105, .125, .17], sky: .045, nine: .05, bounce: [.012, .014, .018], fog: [.0011, 40, .6], fogCol: [.035, .05, .08], lamp: 1.0, eve: 0, dark: .0012, expo: 1.75, roomExpo: 1.05, flames: 1, beams: .25, stars: .8, disc: 2.2, tone: [1.1, 1.06, 1.0], warm: [1.0, 1.0, 1.02], bloom: .22 }
};

export async function look(canvas, { fine = true, say = () => {}, base = '' } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); renderer.autoClear = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.info.autoReset = false; const gl = renderer.getContext(), aniso = Math.min(fine ? 16 : 4, renderer.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene(), shade = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, 0.06, 6000); camera.up.set(0, 0, 1); scene.matrixWorldAutoUpdate = true;
  const loadPic = async url => { const r = await fetch(base + url); if (!r.ok) throw Error('cannot load ' + url); return createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); };
  // ---- pictures
  const need = LAYERS.length * 2 + 5; let got = 0; const tick = v => (say(++got / need), v), dir = fine ? 'tex/fine/' : 'tex/small/';
  async function sheets(size, end, srgb) {
    const data = new Uint8Array(size * size * 4 * LAYERS.length), cv = document.createElement('canvas'); cv.width = cv.height = size; const c = cv.getContext('2d', { willReadFrequently: true });
    await Promise.all(LAYERS.map(async (n, i) => { const b = await loadPic((srgb && fine ? 'tex/fine/' : 'tex/small/') + n + end + '.webp'); c.drawImage(b, 0, 0, size, size); data.set(c.getImageData(0, 0, size, size).data, i * size * size * 4); b.close(); tick(); }));
    const t = new THREE.DataArrayTexture(data, size, size, LAYERS.length); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; renderer.initTexture(t); t.onUpdate = null; t.image.data = null; t.source.data.data = null; return t;
  }
  const flat = async (url, more = {}) => { const b = await loadPic(url), t = new THREE.Texture(b); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.premultiplyAlpha = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = aniso; Object.assign(t, more); t.needsUpdate = true; renderer.initTexture(t); return tick(t); };
  const [map, nor, paint, leaf, ...skies] = await Promise.all([sheets(fine ? 2048 : 1024, '', true), sheets(fine ? 1024 : 512, '_n', false), flat(dir + 'paint.webp'), flat(dir + 'leaves.webp'), ...['day', 'evening', 'night'].map(async n => { const [t, j] = await Promise.all([flat(`sky/${n}.webp`, { wrapS: THREE.RepeatWrapping }), fetch(`${base}sky/${n}.json`).then(r => r.json())]); return { t, nine: nineOf(j) }; })]);
  // sky pictures are stored from the top down
  const sky = Object.fromEntries(['day', 'evening', 'night'].map((n, i) => [n, skies[i]]));
  const kinds = Object.values(KINDS).map(k => new THREE.Vector4(LAYERS.indexOf(k[0]), k[2], k[3], k[4]));
  const target = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
  const shadowMap = n => { const t = new THREE.WebGLRenderTarget(n, n, { depthBuffer: true, format: THREE.RedFormat, type: THREE.UnsignedByteType }); t.depthTexture = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); t.depthTexture.compareFunction = THREE.LessEqualCompare; t.depthTexture.magFilter = t.depthTexture.minFilter = THREE.LinearFilter; return t; };
  const NS = fine ? 4096 : 2048, FS = fine ? 4096 : 2048, near = shadowMap(NS), far = shadowMap(FS), nearCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400), farCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 700); nearCam.up.set(0, 0, 1); farCam.up.set(0, 0, 1);
  const U = { uTime: 0, uClip: -99, uSun: V3(), uSunCol: V3(), uNine: Array.from({ length: 9 }, () => V3()), uBounce: V3(), uLampCol: V3(), uFogCol: V3(), uFog: new THREE.Vector4(), uMood: new THREE.Vector4(), uSky: null, uSkyK: V3(), uNear: near.depthTexture, uFar: far.depthTexture, uNearM: new THREE.Matrix4(), uFarM: new THREE.Matrix4(), uTexel: new THREE.Vector2(1 / NS, 1 / FS), uShadowOn: 1, uMap: map, uNor: nor, uKind: kinds, uPaint: paint, uLeaf: leaf, uBaked: 0, uBones: null, uFlames: 1, uStars: 0, uDisc: 1, uRipple: ripples(), uMirrorT: null, uMirrorOn: 0, uMirror: new THREE.Matrix4() };
  for (const k in U) U[k] = { value: U[k] };
  const mat = (v, f, defs = {}, more = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: v.includes('uniform float uTime') ? v : COMMON + v, fragmentShader: COMMON + f, defines: { TAPS: fine ? 12 : 5, KN: kinds.length, ...defs }, ...more });
  const DEPTH_F = `in vec4 vC; in vec2 vT; uniform sampler2D uLeaf; out vec4 O; void main() {\n#ifdef LEAF\n if (texture(uLeaf, vT).a < .45) discard;\n#endif\n O = vec4(1.); }`;
  const M = { all: mat(VERT, LIGHT + STUFF), folk: mat(VERT, LIGHT + STUFF, { FOLK: 1 }), dFolk: mat(VERT, DEPTH_F, { FOLK: 1 }, { side: THREE.DoubleSide, colorWrite: false }), paint: mat(VERT, LIGHT + PAINTED, { CLOTH: 1 }), leaf: mat(VERT, LIGHT + LEAVES, { LEAF: 1 }, { side: THREE.DoubleSide, alphaToCoverage: true }), glow: mat(GLOW_V, GLOW, {}, { blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, side: THREE.DoubleSide }), water: mat(WATER_V, WATER), sky: mat(SKY_V, SKY, {}, { side: THREE.BackSide, depthWrite: false }), dAll: mat(VERT, DEPTH_F, {}, { side: THREE.DoubleSide, colorWrite: false }), dPaint: mat(VERT, DEPTH_F, { CLOTH: 1 }, { side: THREE.DoubleSide, colorWrite: false }), dLeaf: mat(VERT, DEPTH_F, { LEAF: 1 }, { side: THREE.DoubleSide, colorWrite: false }) };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), M.sky); dome.frustumCulled = false; dome.renderOrder = 5; scene.add(dome);
  function ripples() { const n = 256, W = []; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 46; i++) { const f = 2 + Math.floor(r() ** 1.6 * 22), a = r() * 6.283; W.push([Math.round(Math.cos(a) * f), Math.round(Math.sin(a) * f), r() * 6.283, 1 / (f + 3)]); } const d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let u = 0, v = 0; for (const [a, b, p, k] of W) { const c = Math.cos((a * x + b * y) / n * 6.28318 + p) * k; u += a * c; v += b * c; } const i = (y * n + x) * 4; d[i] = Math.max(0, Math.min(255, 127.5 + u * 22)); d[i + 1] = Math.max(0, Math.min(255, 127.5 + v * 22)); d[i + 2] = 255; d[i + 3] = 255; } const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t; }
  /** the light of the whole sky as nine numbers, already spread over a half ball; under the horizon lies sunlit ground */
  function nineOf(j) { const c = Array.from({ length: 9 }, () => [0, 0, 0]); for (let y = 0; y < j.h; y++) { const t = (y + .5) / j.h * Math.PI, z = Math.cos(t), w = Math.sin(t) * Math.PI / j.h * 2 * Math.PI / j.w; for (let x = 0; x < j.w; x++) { const a = ((x + .5) / j.w - .5) * 2 * Math.PI, X = Math.cos(a) * Math.sin(t), Y = -Math.sin(a) * Math.sin(t); const b = [.282095, .488603 * Y, .488603 * z, .488603 * X, 1.092548 * X * Y, 1.092548 * Y * z, .315392 * (3 * z * z - 1), 1.092548 * X * z, .546274 * (X * X - Y * Y)]; for (let k = 0; k < 3; k++) { let v = Math.min(8, j.rgb[(y * j.w + x) * 3 + k]); if (z < 0) v = [.62, .52, .4][k]; for (let i = 0; i < 9; i++) c[i][k] += v * b[i] * w; } } }
    const A = [1, 2 / 3, 2 / 3, 2 / 3, .25, .25, .25, .25, .25], q = [.282095, .488603, .488603, .488603, 1.092548, 1.092548, .315392, 1.092548, .546274]; return c.map((v, i) => V3(...v).multiplyScalar(A[i] * q[i])); }

  // ---- meshes
  const all = [];
  /** one shape of kit.js as a mesh; bake: its light as { light, dir } */
  function mesh(sort, s, bake, tier = 'big', first = 0) {
    const k = s.k, A = { position: new THREE.BufferAttribute(s.p.slice(0, k * 3), 3), normal: new THREE.BufferAttribute(s.q.slice(0, k * 4), 4, true), uv: new THREE.BufferAttribute(s.t.slice(0, k * 2), 2), tint: new THREE.BufferAttribute(s.c.slice(0, k * 4), 4, true) };
    if (s.b) { const b = new Uint16Array(s.b.subarray(0, k * 4)); for (let i = 0; i < k; i++) { b[i * 4] += first; b[i * 4 + 1] += first; } A.aBone = new THREE.BufferAttribute(b, 4); }
    if (bake) { A.aLight = new THREE.BufferAttribute(bake.light, 4, true); A.aDir = new THREE.BufferAttribute(bake.dir, 4, true); }
    const P = A.position.array, made = pieces(P, s).map(([near, far]) => {
      const box = new THREE.Box3(), v = V3(); for (const i of near) box.expandByPoint(v.fromArray(P, i * 3)); const ball = new THREE.Sphere(box.getCenter(V3())); let q = 0; for (const i of near) q = Math.max(q, ball.center.distanceToSquared(v.fromArray(P, i * 3))); ball.radius = Math.sqrt(q) + (s.b ? .9 : .3);
      const shape = list => { const g = new THREE.BufferGeometry(); for (const n in A) g.setAttribute(n, A[n]); g.setIndex(new THREE.BufferAttribute(k > 65535 ? new Uint32Array(list) : new Uint16Array(list), 1)); g.boundingBox = box; g.boundingSphere = ball; g.index.onUpload(function () { this.array = null; }); return g; };
      const g = shape(near), few = far.length < near.length * .85 ? shape(far) : g, m = new THREE.Mesh(g, M[sort]); m.matrixAutoUpdate = false; m.renderOrder = sort === 'glow' ? 9 : sort === 'leaf' ? 2 : tier === 'tiny' ? 0 : 1; scene.add(m); const o = { m, tier, sort, near: g, far: few, c: ball.center, r: ball.radius, b: box };
      if (sort !== 'glow') { o.s = new THREE.Mesh(few, M[sort === 'folk' ? 'dFolk' : sort === 'all' ? 'dAll' : sort === 'paint' ? 'dPaint' : 'dLeaf']); o.s.matrixAutoUpdate = false; shade.add(o.s); } all.push(o); return o; });
    for (const a of Object.values(A)) a.onUpload(function () { this.array = null; }); return made[0];
  }
  /** the corners of a shape's triangles, all and the few for far off. What is wide, like the land or the grass along the river, comes in pieces, so that what is behind one's back is not drawn */
  function pieces(P, s) {
    let lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (let i = 0; i < s.k; i++) for (const a of [0, 1]) { lo[a] = Math.min(lo[a], P[i * 3 + a]); hi[a] = Math.max(hi[a], P[i * 3 + a]); } const f = s.f.subarray(0, s.n), g = s.g.subarray(0, s.m), wide = Math.hypot(hi[0] - lo[0], hi[1] - lo[1]); if (s.b || wide < 75 || s.n < 36000) return [[f, g]];
    const C = wide > 1000 ? 96 : 48, key = (L, i) => { const x = P[L[i] * 3], y = P[L[i] * 3 + 1]; return Math.max(Math.abs(x), Math.abs(y)) < 192 ? Math.floor(x / C) + ' ' + Math.floor(y / C) : 'off ' + Math.floor(Math.atan2(y, x) * 1.6); }, to = new Map();
    [f, g].forEach((L, n) => { for (let i = 0; i < L.length; i += 3) { const k = key(L, i); let t = to.get(k); if (!t) to.set(k, t = [[], []]); t[n].push(L[i], L[i + 1], L[i + 2]); } }); return [...to.values()].filter(t => t[0].length);
  }
  /** room for the bones of all people: three rows of four numbers each; gives back the numbers and a way to send them */
  function bones(n) { const h = Math.max(1, Math.ceil(n / 256)), d = new Float32Array(768 * h * 4), t = new THREE.DataTexture(d, 768, h, THREE.RGBAFormat, THREE.FloatType); for (let i = 0; i < 256 * h; i++) d[i * 12] = d[i * 12 + 5] = d[i * 12 + 10] = 1; t.needsUpdate = true; U.uBones.value = t; return { d, send: () => { t.needsUpdate = true; } }; }
  /** the river: a net of points [x, y] with, for each, how far it is from the shore (0..1) */
  function water(pts, idx, shore, z, wet = () => true) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap(p => [p[0], p[1], z]), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(shore.flatMap(s => [s, 0]), 2)); g.setIndex(idx); g.computeBoundingSphere(); const m = new THREE.Mesh(g, M.water); m.matrixAutoUpdate = false; m.renderOrder = 3; scene.add(m); river = { m, z, wet }; }
  /** smoke over the kitchens and stoves, birds over the roofs */
  function life(smokes, flocks) { const quads = (list, n, corner, M, tint) => { const p = [], u = [], t = [], x = []; for (const [i, q] of list.entries()) for (let k = 0; k < n; k++) { const f = p.length / 3; for (const c of corner) { p.push(q[0], q[1], q[2]); u.push(...c); t.push(...tint(q, i, k, n)); } for (let j = 2; j < corner.length; j++) x.push(f, f + j - 1, f + j); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('tint', new THREE.Float32BufferAttribute(t, 4)); g.setIndex(x); const m = new THREE.Mesh(g, M); m.frustumCulled = false; m.renderOrder = 8; scene.add(m); return m; };
    quads(smokes, 9, [[0, 0], [1, 0], [1, 1], [0, 1]], mat(SMOKE_V, SMOKE, {}, { transparent: true, depthWrite: false }), (q, i, k, n) => [.5 * Math.min(1.2, q[3]), 0, 0, k / n + i * .13]); birds = quads(flocks, 9, [[0, .5], [-1, 0], [0, -.35], [1, 0]], mat(BIRD_V, BIRD, {}, { side: THREE.DoubleSide }), (q, i, k, n) => [(k * .37) % 1, (k * .61 + i * .2) % 1, 0, k / n * .33 + i * .4]); }
  let river = null, birds = null;

  // ---- the screen
  const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))), flatCam = new THREE.Camera(); quad.frustumCulled = false;
  const pass = (f, u, more = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, vertexShader: SCREEN, fragmentShader: f, depthTest: false, depthWrite: false, ...more }), P = { uA: { value: null }, uB: { value: null }, uC: { value: null }, uD: { value: null }, uStep: { value: new THREE.Vector2() }, uK: { value: new THREE.Vector4() }, uInv: { value: new THREE.Matrix4() }, uProj: { value: new THREE.Matrix4() }, uTone: { value: V3() }, uWarm: { value: V3() }, uExpo: { value: 1 } };
  const run = (m, to) => { quad.material = m; renderer.setRenderTarget(to); renderer.render(quad, flatCam); };
  const down = pass(`precision highp float; in vec2 vT; out vec4 O; uniform sampler2D uA; uniform vec2 uStep; uniform vec4 uK; void main() { vec3 c = vec3(0.); float w = 0.; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) * 2. - 1.; vec3 t = texture(uA, vT + o * uStep).rgb; if (!(t.r + t.g + t.b < 1e5)) t = vec3(0.); t = max(t, 0.); if (uK.x > 0.) t = min(t, vec3(60.)); float k = uK.x > 0. ? 1. / (1. + max(t.r, max(t.g, t.b)) * .2) : 1.; c += t * k; w += k; } O = vec4(c / w, 1.); }`, P);
  const up = pass(`precision highp float; in vec2 vT; out vec4 O; uniform sampler2D uA, uB; uniform vec2 uStep; void main() { vec3 c = vec3(0.); for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) c += texture(uA, vT + vec2(i, j) * uStep).rgb * float((2 - abs(i)) * (2 - abs(j))); O = vec4(mix(texture(uB, vT).rgb, c / 16., .62), 1.); }`, P);
  // near corners get a little darker, and the sun stands as beams in the dusty air
  const mist = mat(SCREEN, /* glsl */`in vec2 vT; out vec4 O; uniform sampler2D uD; uniform mat4 uInv, uProj; uniform vec4 uK;
    vec3 at(vec2 t, float d) { vec4 p = uInv * vec4(vec3(t, d) * 2. - 1., 1.); return p.xyz / p.w; }
    void main() { float d = textureLod(uD, vT, 0.).r; vec3 p = at(vT, d), v = p - cameraPosition; float l = length(v), s = hash(gl_FragCoord.xy); v /= l; float occ = 0.;
      if (l < 120.) { vec3 px = at(vT + vec2(uK.x, 0.), textureLod(uD, vT + vec2(uK.x, 0.), 0.).r) - p, qx = p - at(vT - vec2(uK.x, 0.), textureLod(uD, vT - vec2(uK.x, 0.), 0.).r), py = at(vT + vec2(0., uK.y), textureLod(uD, vT + vec2(0., uK.y), 0.).r) - p, qy = p - at(vT - vec2(0., uK.y), textureLod(uD, vT - vec2(0., uK.y), 0.).r); vec3 n = normalize(cross(dot(px, px) < dot(qx, qx) ? px : qx, dot(py, py) < dot(qy, qy) ? py : qy)); float R = clamp(l * .06, .25, 1.4), sc = R * uK.z / l;
        for (int i = 0; i < 12; i++) { float f = (float(i) + s) / 12., a = float(i) * 2.399963 + s * 6.2831853; vec2 t = vT + vec2(cos(a), sin(a)) * vec2(uK.w, 1.) * f * sc; vec3 q = at(t, textureLod(uD, t, 0.).r) - p; float m = dot(q, q); occ += max(0., dot(q, n) - .02 * R - .0015 * l) / (m + .02 * R * R) * smoothstep(R * R * 1.6, 0., m) ; } occ = clamp(occ * R * .16, 0., .8); }
      float b = 0., L = min(l, 110.); const int ST = 18; for (int i = 0; i < ST; i++) { float f = (float(i) + s) / float(ST); vec3 q = cameraPosition + v * L * f * f; float w = 2. * f / float(ST) * L; vec4 a = uNearM * vec4(q, 1.); float h; if (max(abs(a.x), abs(a.y)) < .98) h = texture(uNear, a.xyz * .5 + .5); else { a = uFarM * vec4(q, 1.); h = max(abs(a.x), abs(a.y)) < .99 ? texture(uFar, a.xyz * .5 + .5) : 1.; } b += h * w * exp(-max(q.z, 0.) / 14.); } float g = dot(v, uSun); O = vec4(b * uFog.w * (.25 + .75 * pow(max(g, 0.), 3.) + 1.6 * pow(max(g, 0.), 24.)), 1. - occ, min(l, 500.), 1.); }`);
  mist.uniforms = { ...U, ...P }; mist.depthTest = false; mist.depthWrite = false;
  const calm = pass(`precision highp float; in vec2 vT; out vec4 O; uniform sampler2D uA; uniform vec2 uStep; void main() { vec4 c = texture(uA, vT); vec2 s = c.xy * .2; float w = .2; for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec4 t = texture(uA, vT + uStep * float(i)); float k = exp(-abs(t.z - c.z) / (c.z * .04 + .05)) * .16; s += t.xy * k; w += k; } O = vec4(s / w, c.z, 1.); }`, P);
  const final = pass(/* glsl */`precision highp float; in vec2 vT; out vec4 O; uniform sampler2D uA, uB, uC; uniform vec4 uK; uniform vec3 uTone, uWarm, uSunC; uniform float uExpo; uniform vec2 uStep;
    vec3 film(vec3 v) { v = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104) * v; v = clamp((log2(max(v, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 a = v * v, b = a * a; v = 15.5 * b * a - 40.14 * b * v + 31.96 * b - 6.868 * a * v + .4298 * a + .1191 * v - .00232; float l = dot(v, vec3(.2126, .7152, .0722)); v = pow(max(v, 0.), vec3(uTone.x * 1.12)); l = dot(v, vec3(.2126, .7152, .0722)); v = l + (v - l) * uTone.y; v = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116) * v; return pow(clamp(v, 0., 1.), vec3(2.2)); }
    void main() { vec3 c = texture(uA, vT).rgb, n = vec3(0.); for (int i = 0; i < 4; i++) { vec2 o = i < 2 ? vec2(float(i) * 2. - 1., 0.) : vec2(0., float(i) * 2. - 5.); n += min(texture(uA, vT + o * uStep).rgb, vec3(20.)); } vec3 e = min(c, vec3(20.)); vec3 sh = (e - n * .25) * uK.z; c = max(c + clamp(sh, -.25 * e, .25 * e), 0.); vec3 m = texture(uC, vT).rgb; c = c * mix(1., m.g, uK.w) + uSunC * m.r; c = mix(c, texture(uB, vT).rgb, uK.x); c *= uExpo * uWarm; vec2 q = vT - .5; c *= 1. - dot(q, q) * .55; c = film(c * uTone.z); c = mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5; O = vec4(c + g / 255., 1.); }`, { ...P, uSunC: U.uSunCol });
  let main, half, half2, glowT = [], glowU = [], mirror, W = 0, H = 0;
  function size(w, h, ratio) { W = Math.max(2, Math.round(w * ratio)); H = Math.max(2, Math.round(h * ratio)); renderer.setPixelRatio(1); renderer.setSize(W, H, false); canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; camera.aspect = w / h; camera.updateProjectionMatrix(); for (const t of [main, half, half2, mirror, ...glowT, ...glowU]) t?.dispose(); main = target(W, H, { samples: 4, depthBuffer: true }); main.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); const a = Math.ceil(W / 2), b = Math.ceil(H / 2); half = target(a, b); half2 = target(a, b); mirror = target(a, b, { depthBuffer: true, samples: fine ? 4 : 0 }); glowT = []; glowU = []; for (let i = 0, x = a, y = b; i < 6 && y > 6; i++, x = Math.ceil(x / 2), y = Math.ceil(y / 2)) { glowT.push(target(x, y)); glowU.push(target(x, y)); } U.uMirrorT.value = mirror.texture; }

  // ---- light and shadow
  let mood = null, name = '', expo = 1, wantFar = true, nearAt = null, box = [-70, -80, 70, 110]; const zero = V3();
  function setMood(n) { mood = MOODS[n]; name = n; if (birds) birds.visible = n !== 'night'; const s = sky[n]; U.uSun.value.copy(dirOf(...mood.sun)); U.uSunCol.value.set(...mood.sunCol); s.nine.forEach((v, i) => U.uNine.value[i].copy(v).multiplyScalar(mood.nine)); const avg = V3(...mood.sunCol); U.uBounce.value.set(mood.bounce[0] * avg.x, mood.bounce[1] * avg.y, mood.bounce[2] * avg.z).multiplyScalar(n === 'night' ? 8 : 1); U.uLampCol.value.set(1, .52, .2).multiplyScalar(mood.lamp * 1.5); U.uFogCol.value.set(...mood.fogCol); U.uFog.value.set(...mood.fog, mood.beams * .012); U.uMood.value.set(0, mood.eve, mood.dark, 1); U.uSky.value = s.t; U.uSkyK.value.set(...{ day: [2.6, 3.65, 5.5], evening: [1.75, 1.6, 1.7], night: [2, 2.2, 2.3] }[n]).multiplyScalar(mood.sky); U.uFlames.value = mood.flames; U.uStars.value = mood.stars; U.uDisc.value = mood.disc; P.uTone.value.set(...mood.tone); P.uWarm.value.set(...mood.warm); wantFar = true; nearAt = null; }
  function aimAt(cam, c, r, n, back) { const d = U.uSun.value; cam.left = cam.bottom = -r; cam.right = cam.top = r; cam.position.copy(c).addScaledVector(d, back); cam.up.set(0, 0, 1); cam.lookAt(c); cam.updateMatrixWorld(); const t = 2 * r / n, q = c.clone().applyMatrix4(cam.matrixWorldInverse), fx = q.x - Math.round(c.dot(V3().setFromMatrixColumn(cam.matrixWorld, 0)) / t) * t, X = V3().setFromMatrixColumn(cam.matrixWorld, 0), Y = V3().setFromMatrixColumn(cam.matrixWorld, 1); const p = cam.position; p.addScaledVector(X, Math.round(p.dot(X) / t) * t - p.dot(X)); p.addScaledVector(Y, Math.round(p.dot(Y) / t) * t - p.dot(Y)); cam.near = 1; cam.far = back * 2; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  /** from how far off the few triangles are enough */
  const FEW = { all: 22, paint: 22, glow: 1e9, folk: 30, leaf: 46 }, off = (o, p) => o.c.distanceTo(p) - o.r;
  function drawShadow(cam, to, pick) { for (const o of all) if (o.s && (o.s.visible = pick(o))) o.s.geometry = off(o, camera.position) < 5 ? o.near : o.far; const v = V3(); renderer.setRenderTarget(to); renderer.clear(true, true, false); renderer.render(shade, cam); void v; }
  const NEAR = 42; let beat = 0; const api = { moving: false, get mood() { return name; } };
  function shadows() { if (wantFar) { const c = V3((box[0] + box[2]) / 2, (box[1] + box[3]) / 2, 5), r = Math.hypot(box[2] - box[0], box[3] - box[1]) / 2 * 1.02; aimAt(farCam, c, r, FS, 330); drawShadow(farCam, far, o => o.tier === 'big' && !o.walks); U.uFarM.value.multiplyMatrices(farCam.projectionMatrix, farCam.matrixWorldInverse); wantFar = false; } const f = V3(); camera.getWorldDirection(f); f.z = 0; f.normalize(); const c = camera.position.clone().addScaledVector(f, NEAR * .55); c.z = 4; beat++; if (nearAt && nearAt.distanceTo(c) < 5 && !(api.moving && beat % 4 === 0)) return; if (nearAt && nearAt.distanceTo(c) < 5) c.copy(nearAt); nearAt = c.clone(); aimAt(nearCam, c, NEAR, NS, 160); drawShadow(nearCam, near, o => off(o, camera.position) < (o.tier === 'tiny' || o.sort === 'paint' ? 18 : 90)); U.uNearM.value.multiplyMatrices(nearCam.projectionMatrix, nearCam.matrixWorldInverse); }
  const see = new THREE.Frustum(), mx = new THREE.Matrix4(), reach = fine ? { big: 1e9, trim: 120, tiny: 40 } : { big: 1e9, trim: 55, tiny: 22 };
  const mCam = new THREE.PerspectiveCamera();
  /** the city wall stands between the eye and a piece, no gate in the way: then the piece need not be drawn. walls: [axis, where its middle is, top, [from, to] of each closed stretch] */
  let walls = []; function hidden(o, p) {
    for (const [ax, at, top, runs] of walls) { const e = p[ax], other = ax === 'x' ? 'y' : 'x', lo = o.b.min[ax], hi = o.b.max[ax]; if (!(e > at + 2.5 && hi < at - 2 || e < at - 2.5 && lo > at + 2)) continue; let a = 1e9, b = -1e9, z = -1e9;
      for (const q of [lo, hi]) { const t = (at - e) / (q - e); for (const w of [o.b.min[other], o.b.max[other]]) { const c = p[other] + (w - p[other]) * t; a = Math.min(a, c); b = Math.max(b, c); } z = Math.max(z, p.z + (o.b.max.z - p.z) * t); }
      if (z < top) for (const [f, t] of runs) if (a > f && b < t) return true; } return false; }
  const last = { p: V3(1e9), f: V3() };
  /** what the water shows; anew: now, else in every second picture, the one in which the shadows rest */
  function reflect(anew) { U.uMirrorOn.value = 0; if (!river) return; camera.updateMatrixWorld(); see.setFromProjectionMatrix(mx.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); if (!see.intersectsObject(river.m) || camera.position.z < river.z || !river.wet(camera.position.x, camera.position.y, camera.position.z)) return; const f = V3(); camera.getWorldDirection(f); const p = camera.position; if (!anew && beat % 2 === 0 && last.p.distanceTo(p) < 1 && last.f.dot(f) > .998) { U.uMirrorOn.value = 1; return; } last.p.copy(p); last.f.copy(f); mCam.copy(camera); mCam.position.set(p.x, p.y, 2 * river.z - p.z); mCam.up.set(0, 0, 1); mCam.lookAt(p.x + f.x, p.y + f.y, 2 * river.z - p.z - f.z); mCam.updateMatrixWorld(); mCam.projectionMatrix.copy(camera.projectionMatrix); river.m.visible = false; U.uClip.value = river.z + .02; for (const o of all) if (o.m.visible = o.tier === 'big' && (o.r > 24 || off(o, p) < 110) || o.tier === 'trim' && off(o, p) < 45) o.m.geometry = o.far; api.mirrored?.(true); renderer.setRenderTarget(mirror); renderer.clear(); renderer.render(scene, mCam); api.mirrored?.(false); river.m.visible = true; U.uClip.value = -99; U.uMirror.value.multiplyMatrices(mCam.projectionMatrix, mCam.matrixWorldInverse); U.uMirrorOn.value = 1; }
  let eye = 1;
  /** one picture; dark: 0 outside .. 1 deep in a room */
  function draw(t, dark = 0, dt = 1) {
    renderer.info.reset(); U.uTime.value = t; camera.updateMatrixWorld(); const anew = !nearAt; shadows(); reflect(anew); const p = camera.position; for (const o of all) { const d = off(o, p); if (o.m.visible = d < reach[o.tier] && !hidden(o, p)) o.m.geometry = d > FEW[o.sort] ? o.far : o.near; } renderer.setRenderTarget(main); renderer.clear(); renderer.render(scene, camera);
    P.uInv.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse); P.uD.value = main.depthTexture; P.uK.value.set(1 / W, 1 / H, .5 / Math.tan(rad(camera.fov / 2)), 1 / camera.aspect); quad.material = mist; mist.uniformsNeedUpdate = true; renderer.setRenderTarget(half); renderer.render(quad, passCam(p)); P.uA.value = half.texture; P.uStep.value.set(1 / half.width, 0); run(calm, half2); P.uA.value = half2.texture; P.uStep.value.set(0, 1 / half.height); run(calm, half);
    let from = main; P.uK.value.set(1, 0, 0, 0); for (const g of glowT) { P.uA.value = from.texture; P.uStep.value.set(.5 / from.width * (from === main ? 1 : 1), .5 / from.height); run(down, g); P.uK.value.x = 0; from = g; } for (let i = glowT.length - 2; i >= 0; i--) { P.uA.value = from.texture; P.uB.value = glowT[i].texture; P.uStep.value.set(1 / from.width, 1 / from.height); run(up, glowU[i]); from = glowU[i]; }
    const want = mood.expo * (1 + (mood.roomExpo - 1) * dark); eye += (want - eye) * (1 - Math.exp(-dt * 2.2)); P.uExpo.value = eye; P.uA.value = main.texture; P.uB.value = from.texture; P.uC.value = half.texture; P.uStep.value.set(1 / W, 1 / H); P.uK.value.set(mood.bloom, 0, .35, fine ? .85 : .7); run(final, null); }
  const pc = new THREE.Camera(); function passCam(p) { pc.position.copy(p); pc.matrixWorld.makeTranslation(p.x, p.y, p.z); pc.matrixWorldAutoUpdate = false; pc.matrixAutoUpdate = false; return pc; }
  return Object.assign(api, { THREE, renderer, scene, shade, camera, U, M, all, mesh, bones, water, life, size, setMood, draw, MOODS, setWalls: w => { walls = w; }, setBox: b => { box = b; wantFar = true; }, dirty: () => { wantFar = true; nearAt = null; }, snapEye: d => { eye = mood.expo * (1 + (mood.roomExpo - 1) * d); }, reach });
}
