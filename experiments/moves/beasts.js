// Oxen, camels, donkeys and the small animals (beasts.py). The same calls as Horses (horses.js): await new Beasts('ox').load(), then trip(), herd(), at(), point(). Clips: stand eat walk trot lie, and start stop walk_trot trot_walk head_down head_up lie_down get_up between them.
import * as THREE from 'three';
import { open } from './moves.js';
import { Horses, glsl } from './horses.js';
// tint, how much of the picture's own colours stays, how light
export const COLOURS = {
  ox: { yellow: ['#e0a860', .55, 1.75], red: ['#d08a58', .7, 1.35], brown: ['#ffffff', 1, 1], black: ['#8a8078', .2, .55], buffalo: ['#a09a94', .06, .95] }, cow: { yellow: ['#d8a468', .35, .85], pied: ['#ffffff', 1, .9] }, camel: { sand: ['#ffffff', 1, 1], dark: ['#c08a60', .8, .75], pale: ['#fff2dc', .7, 1.2] }, donkey: { grey: ['#ffffff', 1, 1], brown: ['#c09070', .8, .75], dark: ['#7a6a60', .5, .55] },
  goat: { brown: ['#ffffff', 1, 1], black: ['#4a443e', .3, .6], white: ['#fff8ea', .15, 2.1] }, sheep: { white: ['#ffffff', 1, 1], cream: ['#f0dcb8', .9, .95] }, pig: { black: ['#3c3836', .15, .42], pied: ['#6a605a', .3, .6], pink: ['#ffffff', 1, 1] }, dog: { pied: ['#ffffff', 1, .9], yellow: ['#c08a50', .35, .85], black: ['#3a3430', .2, .4] }, hen: { brown: ['#ffffff', 1, 1], yellow: ['#e8b468', .8, 1.3], black: ['#40403e', .3, .5] }, rooster: { brown: ['#ffffff', 1, 1] }, duck: { brown: ['#ffffff', 1, 1], white: ['#fffaf0', .1, 2.2] }, goose: { grey: ['#ffffff', 1, 1], white: ['#fffaf0', .1, 1.9] } };
export class Beasts extends Horses {
  constructor(kind) { super(); this.kind = kind; this.size = 1; this.pre = ''; }
  async load(base = 'moves/') {
    const picture = (u, c) => new THREE.TextureLoader().loadAsync(base + u).then(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (c) t.colorSpace = THREE.SRGBColorSpace; return t; }), k = this.kind, [all, buf, col, nor] = await Promise.all([fetch(base + 'beasts.json').then(r => r.json()), open(`${base}beast_${k}.bin.gz`), picture(`beast_${k}.jpg`, true), picture(`beast_${k}_n.jpg`)]), j = all[k];
    this.j = j; this.B = j.names.length; this.buf = buf; this.col = col; this.nor = nor; this.names = j.names; this.ix = Object.fromEntries(j.names.map((n, i) => [n, i])); this.clips = Object.fromEntries(j.clips.map(c => [c.id, c])); this.rows = j.rows; this.tex = this.unpack(); this.geo = Object.fromEntries([...j.lod.map((m, i) => ['lod' + i, this.mesh(m)]), ...Object.entries(j.wear).map(([n, m]) => [n, this.mesh(m)])]); this.mat = this.material(); this.depth = this.material(true); return this;
  }
  mesh(m) {
    const g = new THREE.BufferGeometry(), b = this.buf, view = (k, T) => new T(b, m[k][0], m[k][1]), P = view('P', Int16Array), N = view('N', Int8Array), U = view('U', Int16Array), kind = new Uint8Array(N.length / 4); for (let i = 0; i < kind.length; i++) kind[i] = N[i * 4 + 3]; const set = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(a, s)), int = new THREE.BufferAttribute(view('I', Uint8Array), 4); int.gpuType = THREE.IntType;
    set('position', Float32Array.from(P, v => v / 8000), 3); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); set('uv', Float32Array.from(U, v => v / 4096), 2); set('aKind', Float32Array.from(kind), 1); g.setAttribute('aBone', int); g.setAttribute('aWeight', new THREE.BufferAttribute(view('W', Uint8Array), 4, true)); g.setIndex(new THREE.BufferAttribute(view('T', Uint32Array), 1)); return g;
  }
  material(depth) {
    const m = depth ? new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ side: THREE.DoubleSide }), wool = ['sheep', 'camel', 'goat'].includes(this.kind);
    m.onBeforeCompile = s => {
      s.uniforms.tHorse = { value: this.tex }; s.uniforms.tCol = { value: this.col }; s.uniforms.tNor = { value: this.nor };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + glsl(this.B).replace('attribute vec4 aPart;', 'attribute float aKind;') + (depth ? '' : 'attribute vec4 cBody, cPoint, cMane; varying vec4 vA; varying vec3 vB, vRest; varying vec2 vMore; varying vec2 vU;'))
        .replace('#include <beginnormal_vertex>', depth ? '' : 'mat4 now_ = hnow(); vec3 objectNormal = normalize(mat3(now_) * normal); vU = uv; vRest = position; vMore = vec2(aKind, cMane.w); vA = aKind < .5 ? cBody : vec4(cMane.rgb, 1.); vB = cPoint.rgb;')
        .replace('#include <begin_vertex>', (depth ? 'mat4 now_ = hnow(); ' : '') + 'vec3 transformed = (now_ * vec4(position, 1.)).xyz;');
      if (!depth) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D tCol, tNor; varying vec4 vA; varying vec3 vB, vRest; varying vec2 vMore; varying vec2 vU; int kind_; float rough_;
float hh_(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float nn_(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hh_(i), hh_(i + vec3(1,0,0)), f.x), mix(hh_(i + vec3(0,1,0)), hh_(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh_(i + vec3(0,0,1)), hh_(i + vec3(1,0,1)), f.x), mix(hh_(i + vec3(0,1,1)), hh_(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
        .replace('#include <map_fragment>', `kind_ = int(vMore.x + .5); vec3 c_; float w_ = .5 + .5 * sin(vU.x * 1100.) * sin(vU.y * 1100.);
if (kind_ == 0) { vec3 t_ = texture2D(tCol, vU).rgb; c_ = mix(vec3(dot(t_, vec3(.3, .55, .15))), t_, vA.a) * vA.rgb * vMore.y; rough_ = ${wool ? '.95' : '.80'}; }
else if (kind_ == 4) { c_ = vA.rgb * (.72 + .3 * w_); vec2 q_ = fract(vU * 7.) - .5; float f_ = smoothstep(.36, .33, abs(q_.x) + abs(q_.y)) - smoothstep(.24, .21, abs(q_.x) + abs(q_.y)); c_ = mix(c_, vB, f_ * .55); rough_ = .92; }
else if (kind_ == 5) { c_ = vec3(.075, .035, .02) * (.7 + .6 * nn_(vRest * 55.)); rough_ = .6; } else if (kind_ == 6) { c_ = vec3(.40, .33, .20); rough_ = .35; } else if (kind_ == 7) { c_ = vB * (.75 + .3 * w_); rough_ = .9; } else if (kind_ == 8) { c_ = vec3(.16, .085, .042) * (.6 + .7 * nn_(vRest * vec3(18., 60., 60.))); rough_ = .7; }
else if (kind_ == 9) { float s_ = .5 + .5 * sin(vU.x * 330. + 1.6 * sign(sin(vU.y * 210.))); c_ = vec3(.36, .235, .10) * (.45 + .75 * s_) * (.8 + .4 * nn_(vRest * 24.)); rough_ = .9; } else if (kind_ == 10) { c_ = vec3(.27, .19, .105) * (.62 + .34 * w_) * (.72 + .5 * nn_(vRest * 9.)); rough_ = .97; } else { c_ = vec3(.045, .04, .036) * (.7 + .5 * nn_(vRest * 70.)); rough_ = .5; }
diffuseColor.rgb = c_;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rough_;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = kind_ == 6 ? .85 : 0.;')
        .replace('#include <normal_fragment_maps>', `if (kind_ == 0) { vec3 a_ = texture2D(tNor, vU).xyz * 2. - 1.; vec3 e0 = dFdx(-vViewPosition), e1 = dFdy(-vViewPosition); vec2 s0 = dFdx(vU), s1 = dFdy(vU); vec3 N_ = normal, q1 = cross(e1, N_), q0 = cross(N_, e0), T_ = q1 * s0.x + q0 * s1.x, B_ = q1 * s0.y + q0 * s1.y; float det_ = max(dot(T_, T_), dot(B_, B_)), sc_ = det_ == 0. ? 0. : inversesqrt(det_); normal = normalize(mat3(T_ * sc_, B_ * sc_, N_) * a_); }`);
    };
    m.customProgramCacheKey = () => 'beast' + this.B + wool + !!depth; return m;
  }
  look(h, k, col) { const all = COLOURS[this.kind], [t, sat, gain] = Array.isArray(h.coat) ? h.coat : all[h.coat] || Object.values(all)[k % Object.keys(all).length], f = .88 + .24 * (((Math.sin(k * 78.2 + 1) * 43758.5) % 1 + 1) % 1), v = (c, w) => { const a = col(c); return [a.r, a.g, a.b, w]; }, L = { cBody: v(t, sat), cPoint: v(h.trim || '#b08a3c', 0), cMane: v(h.cloth || '#6e2018', gain * f) }; return { coat: L, wear: L }; }
}
