// A crowd of dressed people. Everybody of one outfit is one order to draw, and all heads of one sex are one more, whatever their faces.
//   const crowd = await new Crowd({ base: 'kit/', dynasty: 'tang', moves }).load();   scene.add(crowd);
//   const id = crowd.add({ dynasty: 'tang', group: 'worker', sex: 'F', age: 34, build: 0.2, seed: 1234, festival: false, family: 7 });
//   crowd.place(id, x, y, z, yaw);  crowd.gait(id, rowA, rowB, between);  each frame: crowd.update(camera)
// Metres, y up, a person looks along +z at yaw 0. `moves`: { M: DataTexture, F: DataTexture }, float RGBA, three texels a bone (the rows of a 3x4 matrix, z up), bones in the order of skeleton.json, moment after moment: what ../moves/moves.js makes.
import * as THREE from 'three';
import sk from './skeleton.json';
export const BONES = 58, HEAD = 5;

// ---- the same person gets the same face, colours and size for ever
export const chance = seed => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const pick = (r, list) => list[Math.floor(r() * list.length)];
const TONES = { fair: ['#deb391', '#dbad89', '#d9b08e'], home: ['#dcae8a', '#d6a681', '#d2a27e', '#dcb08e'], sun: ['#c08c66', '#b5815c', '#c69370', '#ab7852'] };

const VERTEX = `
uniform highp sampler2D tMoves; attribute uvec4 aBone; attribute vec4 aWeight; attribute vec4 aMore;
attribute vec4 iWhere, iGait, iA, iB, iC, iD;                      // place and yaw; rows a, b, between, size; dye + build; dye + grey; dye + big head; skin + number
varying vec4 vMore; varying vec3 vDyeA, vDyeB, vDyeC, vTone; varying vec4 vOwn; varying vec2 vThread;
mat4 bone(int b, int row) { int w = textureSize(tMoves, 0).x, i = row * 174 + b * 3; ivec2 p = ivec2(i % w, i / w); return mat4(texelFetch(tMoves, p, 0), texelFetch(tMoves, p + ivec2(1, 0), 0), texelFetch(tMoves, p + ivec2(2, 0), 0), vec4(0., 0., 0., 1.)); }      // rows, so points are multiplied from the left
mat4 blend(int row) { return bone(int(aBone.x), row) * aWeight.x + bone(int(aBone.y), row) * aWeight.y + bone(int(aBone.z), row) * aWeight.z + bone(int(aBone.w), row) * aWeight.w; }
float soft0_(float x) { return x > .4 ? x : .02 * log(1. + exp(x / .02)); }                    // never quite flat, so folds of the cloth keep their order
uniform vec3 uLegs[7];                                             // where hip, knee and ankle are at rest, left and right, and the middle of the hips
vec3 at_(vec3 p, int b) { return (vec4(p, 1.) * (bone(b, int(iGait.x)) * (1. - iGait.z) + bone(b, int(iGait.y)) * iGait.z)).xyz; }
// a skirt hangs from the hips; of the swinging strips it takes a part while the person stands and all when the thighs are lifted. Then the legs push it outward, so no leg ever comes through
uniform float uRoom; vec3 legs_(vec3 p, vec2 out_, float extra, float side) { float go = 0.; for (int s = 0; s < 2; s++) { int t = s == 0 ? 14 : 18; vec3 h = at_(uLegs[s * 3], t), k = at_(uLegs[s * 3 + 1], t), f = at_(uLegs[s * 3 + 2], t + 1); bool up = p.z > k.z; vec3 a = up ? h : k, b = up ? k : f; float u = clamp((a.z - p.z) / max(a.z - b.z, .02), 0., 1.), steep = smoothstep(.35, .75, (a.z - b.z) / length(a - b)), r = (up ? mix(.105 + uRoom, .078 + .7 * uRoom, u) : mix(.078 + .7 * uRoom, .066 + .3 * uRoom, u)) * mix(.72, 1., side) + extra; vec2 c = mix(a.xy, b.xy, u) - p.xy; float along = dot(c, out_), off = length(c - out_ * along); go = max(go, soft0_(along + r * sqrt(max(0., 1. - .55 * min(1., off * off / (r * r))))) * (1. - smoothstep(r * .7, r * 3.4, off)) * steep); } p.xy += out_ * go; return p; }
vec3 upright(vec3 p) { p = vec3(p.x, p.z, -p.y); float c = cos(iWhere.w), s = sin(iWhere.w); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
`;
const NORMAL = `mat4 M_ = mat4(0.); float skirt_ = 0.; {
  vec4 lift_ = vec4(0.); mat4 pel_ = bone(0, int(iGait.x)); vec3 t1_ = (vec4(0., 0., -1., 0.) * bone(14, int(iGait.x))).xyz, t2_ = (vec4(0., 0., -1., 0.) * bone(18, int(iGait.x))).xyz; float sit_ = 1. - smoothstep(.45, .80, min(-t1_.z, -t2_.z));
  for (int k_ = 0; k_ < 4; k_++) { float w_ = aWeight[k_]; if (w_ <= 0.) continue; int b_ = int(aBone[k_]); mat4 m_ = bone(b_, int(iGait.x)) * (1. - iGait.z) + bone(b_, int(iGait.y)) * iGait.z; if (b_ >= 35 && b_ <= 46) { skirt_ += w_; m_ = m_ * mix(.28, 1., sit_) + (pel_ * (1. - iGait.z) + bone(0, int(iGait.y)) * iGait.z) * (1. - mix(.28, 1., sit_)); } M_ += m_ * w_; } } vec3 rest_ = REST; vec3 facing_ = FACING;
vec3 objectNormal = normalize(upright((vec4(facing_, 0.) * M_).xyz)); vMore = aMore; vDyeA = iA.rgb; vDyeB = iB.rgb; vDyeC = iC.rgb; vTone = iD.rgb; vOwn = vec4(iA.w, iB.w, iC.w, iD.w); vThread = uv;`;
const PLACE = `vec3 told_ = (vec4(rest_, 1.) * M_).xyz; if (skirt_ > .01) { vec2 o_ = (vec4(normalize(rest_.xy - uLegs[6].xy), 0., 0.) * M_).xy; told_ = mix(told_, legs_(told_, normalize(o_), .008 * mod(floor(aMore.x * 255. + .5), 8.) + iA.w * .03, abs(normalize(rest_.xy - uLegs[6].xy).y)), min(1., skirt_ * 1.6)); } vec3 transformed = upright(told_) * iGait.w + iWhere.xyz;`;

const NOISE = `
uniform sampler2D tWeave, tWeaveN; uniform float uBorder, uSilk; varying vec4 vMore; varying vec3 vDyeA, vDyeB, vDyeC, vTone; varying vec4 vOwn; varying vec2 vThread;
float hash_(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float soft_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash_(i), hash_(i + vec2(1, 0)), f.x), mix(hash_(i + vec2(0, 1)), hash_(i + vec2(1, 1)), f.x), f.y); }`;
// 0-2 dyes, 3 skin, 4 hair, 5 black, 6 gold, 7 straw, 8 white, 9 red, 10 leather, 11 jade, 12 steel, 13 wood
const CLOTH = `
int what = int(floor((vMore.x * 255. + .5) / 8.)); float wear_ = soft_(vThread * 9. + vOwn.w) * .6 + soft_(vThread * 31.) * .4; vec3 th = texture2D(tWeave, vThread * 3.4).rgb; float thread = dot(th, vec3(.333)) / .52; bool cloth = what <= 2 || what == 5 || what == 8 || what == 9;
vec3 dye = what == 0 ? vDyeA : what == 1 ? vDyeB : what == 2 ? vDyeC : what == 3 ? vTone : what == 5 ? vec3(.012, .012, .014) : what == 6 ? vec3(.80, .52, .17) : what == 7 ? vec3(.52, .38, .17) : what == 8 ? vec3(.62, .57, .47) : what == 9 ? vec3(.42, .025, .02) : what == 10 ? vec3(.085, .035, .016) : what == 11 ? vec3(.35, .5, .4) : what == 12 ? vec3(.42, .43, .45) : vec3(.11, .055, .026);
if (cloth) { float t_ = vMore.z * .25; if (what == 0 && uBorder > 0. && t_ < uBorder) dye = vDyeC; float worn = mix(1.18 - .36 * wear_, 1.06 - .12 * wear_, uSilk); dye *= worn * mix(1., thread, mix(.75, .3, uSilk)); 
  if (uSilk > 0. && what <= 1) { vec2 q = vThread / .062; q.x += .5 * mod(floor(q.y), 2.); vec2 c = fract(q) - .5; float a = atan(c.y, c.x), r = length(c); float flower = smoothstep(.03, 0., abs(r - .30 - .05 * cos(a * 8.))) + smoothstep(.02, -.02, r - .10 - .05 * cos(a * 4.)); dye = mix(dye, dye * 1.5 + .025, clamp(flower, 0., 1.) * .32); } }
if (what == 4) { float s1 = soft_(vec2(vThread.x * 900., vThread.y * 14.)), s2 = soft_(vec2(vThread.x * 260., vThread.y * 5.)); dye = mix(vec3(.013, .010, .009), vec3(.36, .35, .335), vOwn.y) * (.55 + .5 * s1 + .4 * s2); }
if (what == 7) dye *= .62 + .7 * soft_(vec2(vThread.x * 160., vThread.y * 260.)) ;
if (what == 10) { vec2 q = vThread / vec2(.030, .045); q.x += .5 * mod(floor(q.y), 2.); vec2 c = fract(q); dye *= .35 + .9 * smoothstep(0., .1, c.x) * smoothstep(1., .9, c.x) * smoothstep(0., .22, c.y); }
diffuseColor.rgb = dye * (what == 3 ? vMore.y * .0 + 1. : 1.);`;

const nearby = (g, k, a) => g.setAttribute(k, a);
async function unzip(url) { const r = await fetch(url); if (!r.ok) throw new Error(url); const b = await r.arrayBuffer(); return new Uint8Array(b, 0, 2)[0] === 31 ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b; }
const image = async url => createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
function pixels(bm) { const c = new OffscreenCanvas(bm.width, bm.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(bm, 0, 0); return x.getImageData(0, 0, bm.width, bm.height).data; }
async function layers(urls, masks, colour) {                                       // many pictures of one size as one texture; masks go into alpha
  const S = 512, n = urls.length, data = new Uint8Array(S * S * 4 * n); await Promise.all(urls.map(async (u, k) => { const [a, m] = await Promise.all([image(u), masks ? image(masks[k]) : null]), p = pixels(a); if (m) { const q = pixels(m); for (let i = 0; i < p.length; i += 4) p[i + 3] = q[i]; } data.set(p, k * S * S * 4); }));
  const t = new THREE.DataArrayTexture(data, S, S, n); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (colour) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
async function withMask(url, mask) { const [a, m] = await Promise.all([image(url), image(mask)]), p = pixels(a), q = pixels(m); for (let i = 0; i < p.length; i += 4) p[i + 3] = q[i]; const t = new THREE.DataTexture(new Uint8Array(p.buffer), a.width, a.height); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }

// ---- lists of people that one mesh draws: six numbers of four per person
const LIST = ['iWhere', 'iGait', 'iA', 'iB', 'iC', 'iD', 'iFace'];
class Many extends THREE.Mesh {
  constructor(geometry, material, depth, most, extra) {
    const g = new THREE.InstancedBufferGeometry(); g.setIndex(geometry.index); for (const k in geometry.attributes) g.setAttribute(k, geometry.attributes[k]); for (const k of LIST) if (k !== 'iFace' || extra) { const a = new THREE.InstancedBufferAttribute(new Float32Array(most * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); }
    super(g, material); this.customDepthMaterial = depth; this.frustumCulled = false; this.castShadow = this.receiveShadow = true; this.list = LIST.filter(k => g.attributes[k]).map(k => g.attributes[k]); g.instanceCount = 0; this.n = 0; this.most = most;
  }
  start() { this.n = 0; }
  put(p) { if (this.n >= this.most) return; const i = this.n++ * 4; for (let k = 0; k < this.list.length; k++) this.list[k].array.set(p[k], i); }
  end() { this.geometry.instanceCount = this.n; this.visible = this.n > 0; if (this.n) for (const a of this.list) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } }
}

export class Crowd extends THREE.Group {
  constructor({ base = 'kit/', dynasty, moves, wardrobe, most = 512, far = [9, 28], weave = 'ground/rough_linen' }) { super(); Object.assign(this, { base, dynasty, wardrobe, most, far, weave }); this.uMoves = { M: { value: moves.M }, F: { value: moves.F } }; const leg = s => ({ value: [14, 15, 16, 18, 19, 20, 0].map(b => new THREE.Vector3(...sk[s].at[b])) }); this.uLegs = { M: leg('M'), F: leg('F') }; this.people = []; this.kinds = {}; this.cam = new THREE.Vector3(); this.frustum = new THREE.Frustum(); this.m4 = new THREE.Matrix4(); this.ball = new THREE.Sphere(); }
  setMoves(m) { this.uMoves.M.value = m.M; this.uMoves.F.value = m.F; }
  async load(names) {
    const T = new THREE.TextureLoader(), pic = (u, c) => { const t = T.load(u); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (c) t.colorSpace = THREE.SRGBColorSpace; return t; }; this.uWeave = { tWeave: { value: pic(this.weave + '_diff.jpg') }, tWeaveN: { value: pic(this.weave + '_nor.jpg') } };
    names = names || Object.keys(this.wardrobe.kinds); await Promise.all([this.heads('M'), this.heads('F'), ...names.map(n => this.outfit(n).catch(e => console.warn('no outfit', n, e.message)))]); return this;
  }
  dress(material, sex, rest, facing, frag, more = {}) {
    const body = NORMAL.replace('REST', rest).replace('FACING', facing), { head = '', ...own } = more;
    const vertex = shade => s => { Object.assign(s.uniforms, { tMoves: this.uMoves[sex], uLegs: this.uLegs[sex] }, own); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + head + VERTEX).replace('#include <begin_vertex>', (shade ? '' : body) + PLACE); if (shade) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', body); };
    const key = sex + rest + facing + frag.length; material.onBeforeCompile = s => { vertex(true)(s); Object.assign(s.uniforms, this.uWeave); s.fragmentShader = frag(s.fragmentShader); }; material.customProgramCacheKey = () => key; const depth = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); depth.onBeforeCompile = vertex(false); depth.customProgramCacheKey = () => key + 'd'; return [material, depth];
  }
  async heads(sex) {
    const h = await (await fetch(`${this.base}head_${sex}.json`)).json(), buf = await (await fetch(`${this.base}head_${sex}.bin`)).arrayBuffer(), n = h.points, F = h.faces.length, f = (k, T) => new T(buf, h[k][0], h[k][1]), at = f('at', Float32Array), sh = f('shapes', Int16Array), same = f('same', Uint32Array), tris = f('tris', Uint32Array);
    // every face as a row: where each point is, and beside it which way it looks
    const half = THREE.DataUtils.toHalfFloat, data = new Uint16Array(n * 2 * F * 4), x = new Float32Array(n * 3), N = new Float32Array(n * 3);
    for (let k = 0; k < F; k++) {
      for (let i = 0; i < n * 3; i++) x[i] = at[i] + sh[k * n * 3 + i] * h.unit; N.fill(0);
      for (let t = 0; t < tris.length; t += 3) { const a = tris[t] * 3, b = tris[t + 1] * 3, c = tris[t + 2] * 3, ux = x[b] - x[a], uy = x[b + 1] - x[a + 1], uz = x[b + 2] - x[a + 2], vx = x[c] - x[a], vy = x[c + 1] - x[a + 1], vz = x[c + 2] - x[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (const p of [a, b, c]) { const s = same[p / 3] * 3; N[s] += nx; N[s + 1] += ny; N[s + 2] += nz; } }
      for (let i = 0; i < n; i++) { const o = (k * n * 2 + i) * 4, q = o + n * 4, s = same[i] * 3, l = Math.hypot(N[s], N[s + 1], N[s + 2]) || 1; for (let j = 0; j < 3; j++) { data[o + j] = half(x[i * 3 + j] - at[i * 3 + j]); data[q + j] = half(N[s + j] / l); } }
    }
    const tShape = new THREE.DataTexture(data, n * 2, F, THREE.RGBAFormat, THREE.HalfFloatType); tShape.needsUpdate = true; const id = k => String(k).padStart(2, '0'), all = [...Array(F).keys()];
    const [faces, bumps, base] = await Promise.all([layers(all.map(k => `${this.base}face_${sex}_${id(k)}.jpg`), all.map(k => `${this.base}face_${sex}_${id(k)}_h.jpg`), true), layers(all.map(k => `${this.base}face_${sex}_${id(k)}_n.jpg`)), withMask(`${this.base}base_${sex}.jpg`, `${this.base}base_${sex}_h.jpg`)]);
    const g = new THREE.BufferGeometry(), A = (a, k, norm) => new THREE.BufferAttribute(a, k, norm); g.setAttribute('position', A(at, 3)); g.setAttribute('uv', A(f('uv', Float32Array), 2)); g.setAttribute('aBone', A(f('bone', Uint8Array), 4)); g.attributes.aBone.gpuType = THREE.IntType; g.setAttribute('aWeight', A(f('weight', Uint8Array), 4, true)); g.setIndex(A(tris, 1));
    const bn = new THREE.TextureLoader().load(`${this.base}base_${sex}_n.jpg`); bn.flipY = false; const more = { tShape: { value: tShape }, tFace: { value: faces }, uRoom: { value: 0 }, tBump: { value: bumps }, uBox: { value: new THREE.Vector3(...h.box) }, head: `#define POINTS ${n}\nuniform highp sampler2D tShape; attribute vec4 iFace; varying vec4 vFace; vec3 of_(int k, int off) { return mix(texelFetch(tShape, ivec2(gl_VertexID + off, int(iFace.x)), 0).xyz, texelFetch(tShape, ivec2(gl_VertexID + off, int(iFace.y)), 0).xyz, iFace.z); }` };
    const mat = new THREE.MeshStandardMaterial({ map: base, normalMap: bn, normalScale: new THREE.Vector2(.8, .8), roughness: .62 }), J = 'vec3(0., 0.00, ' + (sex === 'M' ? '1.587' : '1.522') + ')';
    const [m, d] = this.dress(mat, sex, `position + of_(0, 0) * smoothstep(${J}.z - .060, ${J}.z - .032, position.z); rest_ = mix(rest_, ${J} + (rest_ - ${J}) * iC.w, smoothstep(-.10, .02, rest_.z - ${J}.z)); rest_.xy = mix(rest_.xy, vec2(0., ${sex === 'M' ? '.022' : '.072'}), .26 * smoothstep(${J}.z - .035, ${J}.z - .085, rest_.z))`, 'of_(0, POINTS)', s => s.replace('#include <common>', '#include <common>\nuniform mediump sampler2DArray tFace, tBump; uniform vec3 uBox; varying vec4 vFace; varying vec3 vTone; varying vec4 vOwn; vec4 bump_; float hairy_;')
      .replace('#include <map_fragment>', `vec4 base_ = texture2D(map, vMapUv); vec2 q_ = (vMapUv - uBox.xy) / uBox.z; vec2 dx_ = dFdx(vMapUv) / uBox.z, dy_ = dFdy(vMapUv) / uBox.z; float in_ = step(0., q_.x) * step(q_.x, 1.) * step(0., q_.y) * step(q_.y, 1.); vec4 face_ = textureGrad(tFace, vec3(clamp(q_, .002, .998), vFace.x), dx_, dy_); bump_ = vec4(textureGrad(tBump, vec3(clamp(q_, .002, .998), vFace.x), dx_, dy_).xyz, in_); base_ = mix(base_, face_, in_);
        bool eye_ = vMapUv.y > .625 && vMapUv.x < .38; hairy_ = eye_ ? 0. : base_.a; vec3 mid_ = vec3(.604, .342, .214); vec3 skin_ = base_.rgb / mid_ * vTone; vec3 hair_ = mix(base_.rgb * .62, vec3(dot(base_.rgb, vec3(.33))) * 9. + vec3(.10), vOwn.y);
        if (vOwn.y < -.5) { hair_ = vTone * vec3(.80, .82, .86); } vec2 e_ = (vMapUv - vec2(.2617, .9326)) * vec2(1., 1.); float lid_ = smoothstep(.062, .020, length(e_ + vec2(0., -.012))); diffuseColor.rgb = eye_ ? base_.rgb * mix(.22, .86, lid_) : mix(skin_, hair_, hairy_);`)
      .replace('#include <normal_fragment_maps>', `{ vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2. - 1.; mapN = mix(mapN, bump_.xyz * 2. - 1., bump_.w); mapN.xy *= normalScale; normal = normalize(tbn * mapN); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .74, hairy_); if (vMapUv.y > .8 && vMapUv.x < .38) roughnessFactor = .15;')
      .replace('#include <opaque_fragment>', `{ float skin_l = 1. - hairy_; outgoingLight += diffuseColor.rgb * vec3(.16, .055, .035) * reflectedLight.indirectDiffuse * skin_l; }\n#include <opaque_fragment>`), more);
    const patch = mm => { const was = mm.onBeforeCompile; mm.onBeforeCompile = s => { was(s); s.vertexShader = s.vertexShader.replace('attribute vec4 aMore;', 'const vec4 aMore = vec4(0.);').replace('varying vec4 vMore;', '').replace('vMore = aMore;', 'vFace = iFace;'); }; }; patch(m); patch(d); this['head' + sex] = new Many(g, m, d, this.most, true); this.add_(this['head' + sex]); const g2 = g.clone(); g2.setIndex(A(h.far ? f('far', Uint32Array) : tris, 1)); this['far' + sex] = new Many(g2, m, d, this.most, true); this.add_(this['far' + sex]); this['faces' + sex] = h.faces;
  }
  add_(o) { THREE.Group.prototype.add.call(this, o); }
  async outfit(name) {
    const url = `${this.base}${this.dynasty}_${name}`, [h, buf] = await Promise.all([fetch(url + '.json').then(r => r.json()), unzip(url + '.bin.gz')]), K = { h, near: [] }, un = { uBorder: { value: h.border || 0 }, uSilk: { value: h.silk || 0 }, uRoom: { value: h.skirt ? 0 : .037 } };
    const mat = new THREE.MeshStandardMaterial({ roughness: .92, side: THREE.DoubleSide, normalMap: this.uWeave.tWeaveN.value }), J = 'vec3(0., 0.00, ' + (h.sex === 'M' ? '1.587' : '1.522') + ')';
    const [m, d] = this.dress(mat, h.sex, `position + normal * iA.w * .035 * aMore.w * smoothstep(${J}.z + .02, ${J}.z - .16, position.z); rest_ = mix(rest_, ${J} + (rest_ - ${J}) * iC.w, (aBone.x == 5u || aBone.x == 49u || aBone.x == 50u) ? 1. : 0.)`, 'normal', s => s.replace('#include <common>', '#include <common>\n' + NOISE).replace('#include <map_fragment>', CLOTH).replace('#include <normal_fragment_maps>', `if (cloth) { vec3 tn = texture2D(tWeaveN, vThread * 3.4).xyz * 2. - 1.; tn.xy *= mix(.9, .25, uSilk); normal = normalize(tbn * tn); } else if (what == 4) { float e = soft_(vec2(vThread.x * 700., vThread.y * 9.)) - .5; normal = normalize(tbn * vec3(e * .55, 0., 1.)); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = what == 3 ? .62 : what == 4 ? .74 : what == 6 ? .32 : what == 12 ? .38 : what == 10 ? .6 : what == 11 ? .3 : what == 5 ? .75 : mix(.95, .58, uSilk);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = what == 6 || what == 12 ? .9 : 0.;')
      .replace('#include <aomap_fragment>', `{ float o_ = clamp(vMore.y * 1.25, 0., 1.); reflectedLight.indirectDiffuse *= mix(o_, 1., .08); reflectedLight.indirectSpecular *= what == 4 ? o_ * .35 : o_; reflectedLight.directDiffuse *= mix(.6, 1., smoothstep(.1, .55, o_)); }`)
      .replace('#include <opaque_fragment>', `if (cloth) { float rim = pow(1. - saturate(dot(normal, geometryViewDir)), 3.); outgoingLight += diffuseColor.rgb * reflectedLight.indirectDiffuse * rim * .6; } if (what == 3) outgoingLight += diffuseColor.rgb * vec3(.16, .055, .035) * reflectedLight.indirectDiffuse;\n#include <opaque_fragment>`), un);
    K.near = h.near.map(q => { const g = new THREE.BufferGeometry(), A = (T, at, k, norm) => new THREE.BufferAttribute(new T(buf, at, q.points * k), k, norm); g.setAttribute('position', A(Float32Array, q.at, 3)); g.setAttribute('normal', A(Int8Array, q.facing, 4, true)); g.setAttribute('uv', A(Float32Array, q.uv, 2)); g.setAttribute('aBone', A(Uint8Array, q.bone, 4)); g.attributes.aBone.gpuType = THREE.IntType; g.setAttribute('aWeight', A(Uint8Array, q.weight, 4, true)); g.setAttribute('aMore', A(Uint8Array, q.more, 4, true)); g.setIndex(new THREE.BufferAttribute(new (q.wide ? Uint32Array : Uint16Array)(buf, q.index, q.tris * 3), 1)); const o = new Many(g, m, d, this.most); this.add_(o); return o; }); this.kinds[name] = K;
  }
  // who somebody is -> what they look like. Always the same for the same seed.
  look(who) {
    const W = this.wardrobe, r = chance(who.seed || 1), sex = who.sex || 'M', age = who.age ?? 30, kid = age < 14, list = (W.groups[who.group] || W.groups.worker)[sex]; let kind = who.kind || pick(r, (kid ? W.groups.child[sex] : age > 62 && W.groups.old && !W.special?.includes(who.group) ? W.groups.old[sex] : list) || list); if (!this.kinds[kind]) kind = Object.keys(this.kinds).find(k => this.kinds[k].h.sex === sex && !this.kinds[k].h.child === !kid) || Object.keys(this.kinds)[0];
    const K = W.kinds[kind], h = this.kinds[kind].h, F = this['faces' + h.sex], fits = F.map((f, i) => i).filter(i => !!F[i].far === !!h.far && (h.far || !!F[i].child === kid && (kid || (age > 55 ? (F[i].age || 0) >= .5 : age > 42 ? (F[i].age || 0) > .1 && (F[i].age || 0) < .8 : (F[i].age || 0) < .3)))), fam = who.family != null ? chance(who.family * 7919 + 13) : null; const f0 = pick(r, fits.length ? fits : [0]); let f1 = pick(fam || r, F.map((f, i) => i).filter(i => !F[i].far === !h.far && !F[i].child === !kid)); if (h.far) f1 = f0;
    const mix = (h.far ? 0 : .12 + .33 * r()), col = s => new THREE.Color(s), dye = k => { const c = col(pick(r, K.dyes[k])); const v = .88 + r() * .24; return c.multiplyScalar(v); }, a = dye(0), b = dye(1), c = dye(2), tone = col(pick(r, TONES[K.skin || 'home'])).multiplyScalar(.94 + .12 * r()), grown = kid ? .52 + .036 * Math.min(age, 13) : 1, size = grown * (kid ? 1 : .955 + .09 * r()), build = who.build ?? (r() ** 2) * .85 - .2, grey = h.bald ? -1 : age > 45 ? Math.min(1, (age - 45) / 25) * (.6 + .4 * r()) : 0, big = kid ? 1.30 - .018 * Math.min(age, 13) : 1;
    return { kind, sex: h.sex, size, data: [[0, 0, 0, 0], [0, 0, 0, size], [a.r, a.g, a.b, build], [b.r, b.g, b.b, Math.max(grey, h.bald ? -1 : 0)], [c.r, c.g, c.b, big], [tone.r, tone.g, tone.b, (who.seed || 1) % 97], [f0, f1, mix, h.closed ? 1 : 0]].map(v => Float32Array.from(v)) };
  }
  add(who, ...rest) { if (who.isObject3D) return super.add(who, ...rest); this.people.push(this.look(who)); return this.people.length - 1; }
  place(id, x, y, z, yaw) { const w = this.people[id].data[0]; w[0] = x; w[1] = y; w[2] = z; w[3] = yaw; }
  gait(id, a, b, k) { const g = this.people[id].data[1]; g[0] = a; g[1] = b; g[2] = k; }
  update(camera) {
    camera.updateMatrixWorld(); this.cam.setFromMatrixPosition(camera.matrixWorld); this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); const all = [this.headM, this.headF, this.farM, this.farF, ...Object.values(this.kinds).flatMap(k => k.near)]; for (const m of all) m.start(); const zoom = camera.isPerspectiveCamera ? Math.tan(camera.fov * Math.PI / 360) / Math.tan(25 * Math.PI / 180) : 1;
    for (const p of this.people) { if (p.hidden) continue; const w = p.data[0]; this.ball.center.set(w[0], w[1] + .9, w[2]); this.ball.radius = 3.2; if (!this.frustum.intersectsSphere(this.ball)) continue; const d = this.cam.distanceTo(this.ball.center) * zoom, K = this.kinds[p.kind].near; K[d < this.far[0] ? 0 : d < this.far[1] ? 1 : 2].put(p.data); this[(d < this.far[0] ? 'head' : 'far') + p.sex].put(p.data); }
    for (const m of all) m.end();
  }
}
