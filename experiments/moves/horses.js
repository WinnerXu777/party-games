// Horses in the page: horse.json, horse.bin.gz and two pictures (horse.py). Any number of them in a few draw calls: every horse has its own coat, what it wears, and its own moment. "Bay Horse" by vinish.dev, CC BY 4.0 (the credit has to be shown where the game shows its credits).
import * as THREE from 'three';
import { open } from './moves.js';
const PER_LINE = 21;
export const glsl = (B, WIDE = B * 3 * PER_LINE) => `
uniform highp sampler2D tHorse; attribute vec3 gait; attribute uvec4 aBone; attribute vec4 aPart; attribute vec4 aWeight;
mat4 hboneAt(int row, int bone) { int i = row * ${B * 3} + bone * 3; ivec2 p = ivec2(i % ${WIDE}, i / ${WIDE}); vec4 x = texelFetch(tHorse, p, 0), y = texelFetch(tHorse, p + ivec2(1, 0), 0), z = texelFetch(tHorse, p + ivec2(2, 0), 0); return mat4(x.x, y.x, z.x, 0., x.y, y.y, z.y, 0., x.z, y.z, z.z, 0., x.w, y.w, z.w, 1.); }
mat4 hskin(int row) { return hboneAt(row, int(aBone.x)) * aWeight.x + hboneAt(row, int(aBone.y)) * aWeight.y + hboneAt(row, int(aBone.z)) * aWeight.z + hboneAt(row, int(aBone.w)) * aWeight.w; }
mat4 hnow() { return hskin(int(gait.x)) * (1. - gait.z) + hskin(int(gait.y)) * gait.z; }`;
// body, black points (legs, muzzle), mane and tail; sock: white feet, dapple: lighter rings, pied: white patches, rough: how matt
export const COATS = {
  bay: { body: '#4f2611', points: '#0d0a09', mane: '#0c0a0a', sock: .8 }, darkbay: { body: '#2a170d', points: '#0a0808', mane: '#090808', sock: 0 }, chestnut: { body: '#5f3014', points: '#45210e', mane: '#4a240f', sock: 1 }, sorrel: { body: '#7c481d', points: '#623516', mane: '#a88a5e', sock: 1 },
  black: { body: '#14110f', points: '#0a0909', mane: '#070707', sock: .5 }, grey: { body: '#7d7b76', points: '#3a3a3c', mane: '#55545a', sock: 0, dapple: 1 }, white: { body: '#b5ad9d', points: '#7c736a', mane: '#b9b2a3', sock: 0, dapple: .2 }, dun: { body: '#8c6c42', points: '#241a13', mane: '#17110d', sock: 0 }, pied: { body: '#44210f', points: '#3a1b0f', mane: '#2a1610', sock: 1, pied: 1 } };
const POS = new THREE.Vector3(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 0, 1), SC = new THREE.Vector3(), M4 = new THREE.Matrix4(), CAM = new THREE.Vector3();
export class Horses {
  B = 32; size = .86; pre = 'h_';
  async load(base = 'moves/') {
    const picture = u => new THREE.TextureLoader().loadAsync(base + u), [j, buf, col, nor] = await Promise.all([fetch(base + 'horse.json').then(r => r.json()), open(base + 'horse.bin.gz'), picture('horse_col.png'), picture('horse_nor.png')]);
    this.j = j; this.buf = buf; this.names = j.names; this.ix = Object.fromEntries(j.names.map((k, i) => [k, i])); this.clips = Object.fromEntries(j.clips.map(c => [c.id, c])); this.rows = j.rows; this.tex = this.unpack(); const tiles = (t, srgb) => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d', { willReadFrequently: true }), d = new Uint8Array(512 * 512 * 4 * 4); for (let i = 0; i < 4; i++) { x.drawImage(t.image, 0, -512 * i); d.set(x.getImageData(0, 0, 512, 512).data, 512 * 512 * 4 * i); } const a = new THREE.DataArrayTexture(d, 512, 512, 4); a.wrapS = a.wrapT = THREE.RepeatWrapping; a.minFilter = THREE.LinearMipmapLinearFilter; a.magFilter = THREE.LinearFilter; a.generateMipmaps = true; a.anisotropy = 8; if (srgb) a.colorSpace = THREE.SRGBColorSpace; a.needsUpdate = true; return a; };
    this.col = tiles(col, true); this.nor = tiles(nor, false); this.geo = Object.fromEntries([...j.lod.map((m, i) => ['lod' + i, this.mesh(m)]), ...Object.entries(j.wear).map(([k, m]) => [k, this.mesh(m)])]); this.mat = this.material(); this.depth = this.material(true); return this;
  }
  unpack() {
    const { j, B } = this, WIDE = B * 3 * PER_LINE, w = B * 7, d = new Int16Array(this.buf, j.data[0], j.data[1]).slice(); for (let i = w; i < d.length; i++) d[i] += d[i - w];
    const H = Math.ceil(j.rows / PER_LINE), out = this.now = new Float32Array(WIDE * H * 4), g = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), a = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), inv = j.rest.map(r => new THREE.Quaternion(r[0], r[1], r[2], r[3]).normalize().invert());
    for (let r = 0; r < j.rows; r++) for (let b = 0; b < B; b++) { const i = (r * B + b) * 7; q.set(d[i], d[i + 1], d[i + 2], d[i + 3]).normalize().multiply(inv[b]); p.set(d[i + 4], d[i + 5], d[i + 6]).multiplyScalar(1 / 8000).sub(a.fromArray(j.rest[b], 4).applyQuaternion(q)); const e = g.compose(p, q, one).elements, o = (r * B * 3 + b * 3) * 4; for (let k = 0; k < 3; k++) { out[o + k * 4] = e[k]; out[o + k * 4 + 1] = e[4 + k]; out[o + k * 4 + 2] = e[8 + k]; out[o + k * 4 + 3] = e[12 + k]; } }
    const t = new THREE.DataTexture(out, WIDE, H, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return t;
  }
  mesh(m) {
    const g = new THREE.BufferGeometry(), b = this.buf, at = (k, T, n, norm, int) => { const a = new THREE.BufferAttribute(new T(b, m[k][0], m[k][1]), n, norm); if (int) a.gpuType = THREE.IntType; return a; }, P = new Int16Array(b, m.P[0], m.P[1]), p = new Float32Array(P.length); for (let i = 0; i < P.length; i++) p[i] = P[i] / 8000; const U = new Int16Array(b, m.U[0], m.U[1]), u = new Float32Array(U.length); for (let i = 0; i < U.length; i++) u[i] = U[i] / 1024;
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', at('N', Int8Array, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setAttribute('aPart', at('C', Uint8Array, 4, false)); g.setAttribute('aBone', at('I', Uint8Array, 4, false, true)); g.setAttribute('aWeight', at('W', Uint8Array, 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(b, m.T[0], m.T[1]), 1)); return g;
  }
  material(depth) {
    const m = depth ? new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ roughness: .55, side: THREE.DoubleSide });
    m.onBeforeCompile = s => {
      s.uniforms.tHorse = { value: this.tex }; s.uniforms.tCol = { value: this.col }; s.uniforms.tNor = { value: this.nor };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + glsl(this.B) + (depth ? '' : 'attribute vec4 cBody, cPoint, cMane; varying vec3 vA, vB, vRest; varying vec4 vMore, vPart; varying vec2 vU;'))
        .replace('#include <beginnormal_vertex>', depth ? '' : 'mat4 now_ = hnow(); vec3 objectNormal = normalize(mat3(now_) * normal); vU = uv; vRest = position; vPart = vec4(aPart.x / 255., aPart.y / 255., aPart.z, 0.); vMore = vec4(cBody.w, cPoint.w, cMane.w, aPart.w); vMore.w = fract(cMane.w) > .5 ? 1. : 0.; float k_ = aPart.z; vA = k_ < .5 ? cBody.rgb : k_ < 1.5 ? cMane.rgb : k_ < 2.5 ? mix(vec3(.10, .085, .07), vec3(.24, .19, .14), cBody.w) : k_ < 3.5 ? vec3(1.) : k_ < 4.5 ? cBody.rgb : k_ < 5.5 ? vec3(.075, .035, .02) : k_ < 6.5 ? vec3(.50, .36, .15) : k_ < 7.5 ? cPoint.rgb : vec3(.12, .03, .018); vB = cPoint.rgb;')
        .replace('#include <begin_vertex>', (depth ? 'mat4 now_ = hnow(); ' : '') + 'vec3 transformed = (now_ * vec4(position, 1.)).xyz;');
      if (!depth) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform highp sampler2DArray tCol, tNor; varying vec3 vA, vB, vRest; varying vec4 vMore, vPart; varying vec2 vU; int kind_; float rough_;
float hh_(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float nn_(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hh_(i), hh_(i + vec3(1,0,0)), f.x), mix(hh_(i + vec3(0,1,0)), hh_(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh_(i + vec3(0,0,1)), hh_(i + vec3(1,0,1)), f.x), mix(hh_(i + vec3(0,1,1)), hh_(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
        .replace('#include <map_fragment>', `kind_ = int(vPart.z + .5); vec3 c_ = vA; rough_ = .5;
if (kind_ < 4) { vec3 t_ = texture(tCol, vec3(vU, float(kind_))).rgb; if (kind_ == 0) { c_ = mix(vB, vA, vPart.x); vec3 r_ = vRest + vMore.z; float d_ = smoothstep(.45, .7, nn_(r_ * 16.)) * smoothstep(.85, 1.25, vRest.z) * vPart.x; c_ *= 1. + vMore.y * (.55 * d_ - .12); float pie_ = smoothstep(.50, .54, nn_(r_ * 2.7) * .75 + nn_(r_ * 9.) * .25) * vMore.w; c_ = mix(c_, vec3(.60, .55, .47), max(pie_, vPart.y * vMore.x)); c_ *= .80 + .32 * nn_(vRest * 5.); c_ *= .50 + .55 * t_.r; c_ *= .82 + .36 * nn_(vRest * vec3(90., 34., 90.)); float low_ = smoothstep(1.25, .85, vRest.z) * vPart.x; c_ *= 1. - .22 * low_; rough_ = .74 + .16 * nn_(vRest * 30.); } else if (kind_ == 1) { c_ *= .35 + 1.25 * t_.r * vPart.x; rough_ = .62; } else if (kind_ == 2) { c_ *= t_ * 1.1; rough_ = .7; } else { c_ = t_; rough_ = .10; } }
else { float w_ = .5 + .5 * sin(vU.x * 1100.) * sin(vU.y * 1100.); if (kind_ == 4) { c_ *= .72 + .3 * w_; vec2 q_ = fract(vU * vec2(6.5, 6.5)) - .5; float f_ = smoothstep(.36, .33, length(q_)) - smoothstep(.27, .24, length(q_)) + smoothstep(.13, .10, length(q_)); c_ = mix(c_, vA * 1.0 + vec3(.20, .15, .05), f_ * .55 * vPart.x); rough_ = .92; } else if (kind_ == 5) { c_ *= .7 + .6 * nn_(vRest * 55.); rough_ = .55; } else if (kind_ == 6) rough_ = .32; else if (kind_ == 7) { c_ *= .75 + .3 * w_; rough_ = .9; } else rough_ = .25; }
diffuseColor.rgb = c_;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rough_;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = kind_ == 6 ? .85 : 0.;')
        .replace('#include <normal_fragment_maps>', `if (kind_ < 3) { vec3 a_ = texture(tNor, vec3(vU, float(kind_))).xyz * 2. - 1.; a_.xy *= kind_ == 1 ? .9 : .7; vec3 e0 = dFdx(-vViewPosition), e1 = dFdy(-vViewPosition); vec2 s0 = dFdx(vU), s1 = dFdy(vU); vec3 N_ = normal, q1 = cross(e1, N_), q0 = cross(N_, e0), T_ = q1 * s0.x + q0 * s1.x, B_ = q1 * s0.y + q0 * s1.y; float det_ = max(dot(T_, T_), dot(B_, B_)), sc_ = det_ == 0. ? 0. : inversesqrt(det_); normal = normalize(mat3(T_ * sc_, B_ * sc_, N_) * a_); }`);
    };
    m.customProgramCacheKey = () => 'horse' + !!depth; return m;
  }
  look(h, k, col) { const c = typeof h.coat === 'object' ? h.coat : COATS[h.coat || Object.keys(COATS)[k % 9]], f = .9 + .2 * ((Math.sin(k * 78.2 + 1) * 43758.5) % 1 + 1) % 1; const v = (a, w) => [a.r, a.g, a.b, w]; return { coat: { cBody: v(col(c.body).multiplyScalar(f), c.sock || 0), cPoint: v(col(c.points), c.dapple || 0), cMane: v(col(c.mane), k * 3 + (c.pied ? .7 : 0)) }, wear: { cBody: v(col(h.cloth || '#6e2018'), 0), cPoint: v(col(h.trim || '#b08a3c'), 0), cMane: [0, 0, 0, 0] } }; }
  // horses: [{ at: t => ({ id, u, x, y, z, turn }), coat, size, wear: ['bridle', 'saddle'], cloth: '#..', trim: '#..' }] -> a Group to put in the town (z up). u goes from 0 to 1 through the clip
  herd(list, { near = 14, far = 40 } = {}) {
    const g = new THREE.Group(), n = list.length, col = c => new THREE.Color(c), parts = { ...Object.fromEntries([0, 1, 2].map(i => ['lod' + i, list.map((_, k) => k)])) }; list.forEach((h, k) => { for (const w of h.wear || []) (parts[w] ||= []).push(k); });
    const look = list.map((h, k) => this.look(h, k, col));
    const sets = Object.entries(parts).map(([k, who]) => { const geo = new THREE.BufferGeometry(); Object.assign(geo.attributes, this.geo[k].attributes); geo.setIndex(this.geo[k].index); const o = new THREE.InstancedMesh(geo, this.mat, who.length); o.customDepthMaterial = this.depth; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; const A = {}; for (const [a, s] of [['gait', 3], ['cBody', 4], ['cPoint', 4], ['cMane', 4]]) { A[a] = new THREE.InstancedBufferAttribute(new Float32Array(who.length * s), s); A[a].setUsage(THREE.DynamicDrawUsage); geo.setAttribute(a, A[a]); } g.add(o); return { k, who, o, A, lod: k.startsWith('lod') ? +k[3] : -1 }; });
    const fill = (s, i, h) => { const L = look[h][s.lod < 0 ? 'wear' : 'coat']; for (const a in L) { s.A[a].setXYZW(i, ...L[a]); s.A[a].needsUpdate = true; } }; for (const s of sets) if (s.lod < 0) s.who.forEach((h, i) => fill(s, i, h));
    const was = new Int8Array(n).fill(-1); g.now = [];
    g.place = (t, camera) => {
      camera?.getWorldPosition(CAM); const level = list.map((h, k) => { const w = h.at(t); g.now[k] = { ...w, ...this.at(w.id, w.u), size: h.size || this.size }; if (!camera) return 0; const d = Math.hypot(CAM.x - w.x, CAM.z + w.y); return d < near ? 0 : d < far ? 1 : 2; });
      const again = level.some((v, k) => v !== was[k]); level.forEach((v, k) => was[k] = v);
      for (const s of sets) { const who = s.lod < 0 ? s.who : s.who.filter(k => level[k] === s.lod); s.o.count = who.length; who.forEach((k, i) => { const w = g.now[k]; if (again && s.lod >= 0) fill(s, i, k); s.A.gait.setXYZ(i, w.a, w.b, w.k); s.o.setMatrixAt(i, M4.compose(POS.set(w.x, w.y, w.z || 0), Q.setFromAxisAngle(UP, w.turn), SC.setScalar(w.size))); }); s.A.gait.needsUpdate = true; s.o.instanceMatrix.needsUpdate = true; }
    };
    return g;
  }
  // a ride in a few lines: [['stand', seconds], ['start'], ['walk', rounds], ['walk_trot'], ['trot', rounds], ['trot_gallop'], ['gallop', rounds], ... ['stop'], ['graze', seconds]] along a road (metres -> [x, y, turn], see rides.js), beginning at `from` metres -> t => where the horse is. rider(w) gives the clip of who sits on it, at the same u
  trip(steps, road, { from = 0, size = this.size } = {}) {
    let at = 0, way = from; const L = steps.map(([k, much = 1]) => { const c = this.clips[this.pre + k], quiet = c.loop && !c.stride, n = c.loop ? quiet ? much / c.seconds : much : 1, o = { id: c.id, c, at, way, n, long: n * c.seconds }; at += o.long; way += (c.way ? c.way[c.way.length - 1] : c.stride * n) * size; return o; });
    const f = t => { let i = L.length - 1; while (i && L[i].at > t) i--; const o = L[i], c = o.c, u = Math.max(0, t - o.at) / c.seconds, w = c.way, e = Math.min(1, u) * ((w?.length || 1) - 1), j = Math.floor(e), s = o.way + size * (w ? w[j] + ((w[j + 1] ?? w[j]) - w[j]) * (e - j) : c.stride * u), [x, y, turn] = road(s); return { id: o.id, u: c.loop ? u : Math.min(.9999, u), x, y, z: 0, turn, way: s }; }; f.long = at; f.far = way - from; return f;
  }
  at(id, u) { const c = this.clips[id]; u = c.loop ? u - Math.floor(u) : Math.min(1, Math.max(0, u)); const last = c.loop ? c.count : c.count - 1, f = Math.min(u * last, last - 1e-4), i = Math.floor(f); return { a: c.first + i, b: c.first + (i + 1) % c.count, k: f - i }; }
  // where a point of the horse at rest (metres, z up, size 1) is now, in the town
  point(w, bone, p, out = new THREE.Vector3()) { const e = this.now, B = this.B, r = [w.a, w.b].map(row => { const o = (row * B + this.ix[bone]) * 12; return [0, 1, 2].map(k => e[o + k * 4] * p[0] + e[o + k * 4 + 1] * p[1] + e[o + k * 4 + 2] * p[2] + e[o + k * 4 + 3]); }), q = r[0].map((v, i) => (v * (1 - w.k) + r[1][i] * w.k) * w.size), c = Math.cos(w.turn), s = Math.sin(w.turn); return out.set(w.x + c * q[0] - s * q[1], w.y + s * q[0] + c * q[1], (w.z || 0) + q[2]); }
}
