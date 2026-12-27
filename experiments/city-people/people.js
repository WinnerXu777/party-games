// The townspeople: each kind is one shape whose points are read from a texture, one row for each moment of the walk. The cloth was simulated before,
// so folds, skirts and plaits move without any work for the computer, and a whole crowd of one kind is five orders to draw.
import * as THREE from 'three';

const GLSL = `
uniform highp isampler2D tWhere; uniform sampler2D tFacing; uniform vec3 lo, span; uniform float frames, seconds, clock;
attribute vec4 tint; attribute vec2 grain; attribute vec4 gait; attribute vec3 dyeA, dyeB; varying vec4 vTint; varying vec2 vGrain; varying vec3 vA, vB;
ivec2 rowOf(int f) { int w = textureSize(tWhere, 0).x, r = (POINTS + w - 1) / w; return ivec2(gl_VertexID % w, gl_VertexID / w + f * r); }
void moment(out int a, out int b, out float k) { float t = fract(clock / seconds * gait.y + gait.x) * frames; a = int(t); k = t - float(a); a = a % int(frames); b = (a + 1) % int(frames); }
vec3 whereAt(int f) { return lo + (vec3(texelFetch(tWhere, rowOf(f), 0).xyz) + 32768.0) / 65535.0 * span; }
vec3 facingAt(int f) { return texelFetch(tFacing, rowOf(f), 0).xyz * 2.0 - 1.0; }`;
const NORMAL = `int fa, fb; float fk; moment(fa, fb, fk); vec3 objectNormal = normalize(mix(facingAt(fa), facingAt(fb), fk)); vTint = tint; vGrain = grain; vA = dyeA; vB = dyeB;`;
const PLACE = `int ga, gb; float gk; moment(ga, gb, gk); vec3 transformed = mix(whereAt(ga), whereAt(gb), gk);`;

const load = new THREE.TextureLoader();
export const picture = (url, colour, repeat) => { const t = load.load(url); t.flipY = false; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; if (colour) t.colorSpace = THREE.SRGBColorSpace; return t; };

export class Kind {
  constructor(name, base = '') { this.name = name; this.base = base; }
  async load() {
    const [h, buf] = await Promise.all([fetch(`${this.base}people/${this.name}.json`).then(r => r.json()), fetch(`${this.base}people/${this.name}.bin`).then(r => r.arrayBuffer())]); this.h = h; const n = h.points, w = 2048, rows = Math.ceil(n / w), H = rows * h.frames;
    const p = new Int16Array(w * H * 4), q = new Uint8Array(w * H * 4), P = new Int16Array(buf, h.p, n * h.frames * 3), N = new Int8Array(buf, h.n, n * h.frames * 3);
    for (let f = 0; f < h.frames; f++) for (let i = 0; i < n; i++) { const a = (f * rows * w + i) * 4, b = (f * n + i) * 3; for (let k = 0; k < 3; k++) { p[a + k] = P[b + k]; q[a + k] = Math.round((N[b + k] / 127 + 1) * 127.5); } }
    const tw = new THREE.DataTexture(p, w, H, THREE.RGBAIntegerFormat, THREE.ShortType); tw.internalFormat = 'RGBA16I'; const tf = new THREE.DataTexture(q, w, H); for (const t of [tw, tf]) { t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; }
    this.u = { tWhere: { value: tw }, tFacing: { value: tf }, lo: { value: new THREE.Vector3(...h.lo) }, span: { value: new THREE.Vector3(...h.span) }, frames: { value: h.frames }, seconds: { value: h.seconds }, clock: { value: 0 } };
    const at = (a, k, norm) => new THREE.BufferAttribute(a, k, norm); this.shared = { position: at(new Float32Array(n * 3), 3), uv: at(new Float32Array(buf, h.uv, n * 2), 2), tint: at(new Uint8Array(buf, h.c, n * 4), 4, true), grain: at(new Float32Array(buf, h.grain, n * 2), 2) }; this.index = k => new Uint32Array(buf, h.parts[k][0], h.parts[k][1]);
    this.bytes = buf.byteLength; return this;
  }
  wear(material, frag) {                                                           // an ordinary material that finds its points in the texture
    const u = this.u, pts = `#define POINTS ${this.h.points}\n`; const vertex = s => { Object.assign(s.uniforms, u, material.userData.more || {}); s.vertexShader = pts + s.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL).replace('#include <beginnormal_vertex>', NORMAL).replace('#include <begin_vertex>', PLACE); };
    material.onBeforeCompile = s => { vertex(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vTint; varying vec2 vGrain; varying vec3 vA, vB;\n' + (material.userData.head || '')); s.fragmentShader = frag(s.fragmentShader).replace('#include <aomap_fragment>', `float open_ = mix(vTint.a, 1.0, 0.06); reflectedLight.indirectDiffuse *= open_; reflectedLight.indirectSpecular *= open_; reflectedLight.directDiffuse *= mix(0.55, 1.0, smoothstep(0.1, 0.6, vTint.a));`); };
    if (globalThis.GRADE) { const last = material.onBeforeCompile; material.onBeforeCompile = s => { last(s); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', 'vec3 gc = gl_FragColor.rgb; gc = mix(vec3(dot(gc, vec3(.2126, .7152, .0722))), gc, 1.12); gl_FragColor.rgb = mix(gc, gc * gc * (3. - 2. * gc), .45);'); }; }      // only for films: the look that the page of the houses adds afterwards
    material.customProgramCacheKey = () => this.name + material.name; const depth = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); depth.onBeforeCompile = vertex; depth.customProgramCacheKey = () => this.name + 'depth'; return [material, depth];
  }
  materials(cloth) {
    const n = this.name, b = this.base + 'people/', side = THREE.DoubleSide; const M = {};
    const weave = new THREE.MeshStandardMaterial({ map: picture(b + n + '_cut.jpg'), normalMap: picture(b + n + '_cutn.jpg'), roughness: .93, side }); weave.name = 'cloth'; weave.userData.more = { tWeave: { value: cloth.col }, tWeaveN: { value: cloth.nor } }; weave.userData.head = 'uniform sampler2D tWeave, tWeaveN;';
    M.cloth = this.wear(weave, s => s.replace('#include <map_fragment>', `vec3 cut = texture2D(map, vMapUv).rgb; int what = int(vTint.r * 8.0 + 0.5); vec2 g_ = vGrain * 3.2; vec3 thread = texture2D(tWeave, g_).rgb; float th = dot(thread, vec3(0.33)) / 0.52;
        vec3 dye = what == 0 ? mix(vA, vA * 0.30 + 0.008, cut.g) : what == 1 ? vB : what == 2 ? vec3(0.016, 0.016, 0.019) : vec3(0.42, 0.38, 0.31); float worn = what == 0 ? cut.r / 0.62 : what == 1 ? 0.9 + 0.22 * texture2D(tWeave, vGrain * 0.31).r / 0.5 - 0.1 : 1.0;
        diffuseColor.rgb = pow(dye, vec3(mix(1.0, 0.92, clamp(worn - 1.0, 0.0, 1.0)))) * worn * mix(1.0, th, 0.8);`)
      .replace('#include <normal_fragment_maps>', `if (what <= 1) { vec3 mapN = (what == 0 ? texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0 : vec3(0.0, 0.0, 1.0)); vec3 tn = texture2D(tWeaveN, g_).xyz * 2.0 - 1.0; mapN.xy = mapN.xy * 0.9 + tn.xy * 0.8; normal = normalize(tbn * mapN); }`)
      .replace('#include <opaque_fragment>', `{ float rim = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0); outgoingLight += diffuseColor.rgb * reflectedLight.indirectDiffuse * rim * 0.5; }\n#include <opaque_fragment>`));
    const skinned = s => s.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(vec3(0.50, 0.47, 0.41), diffuseColor.rgb, vTint.r);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (max(diffuseColor.r, diffuseColor.g) < 0.09) normal = normalize(mix(normal, nonPerturbedNormal, 0.85));').replace('#include <opaque_fragment>', `{ // light creeps a little way through skin: the edge of the shade is red
        outgoingLight -= totalSpecular * 0.65 * (1.0 - smoothstep(0.03, 0.12, max(diffuseColor.r, diffuseColor.g)));       // hair shines less than skin
        outgoingLight += diffuseColor.rgb * vec3(0.10, 0.04, 0.03) * reflectedLight.indirectDiffuse * vTint.r; }\n#include <opaque_fragment>`);
    for (const [k, f, nn] of [['head', 'head', 'headn'], ['skin', 'skin', 'skinn']]) { const m = new THREE.MeshStandardMaterial({ map: picture(b + n + `_${f}.jpg`, true), normalMap: picture(b + n + `_${nn}.jpg`), normalScale: new THREE.Vector2(.8, -.8), roughness: .56 }); m.name = k; M[k] = this.wear(m, skinned); }
    if (this.h.parts.hair) { const m = new THREE.MeshStandardMaterial({ map: picture(b + n + '_hair.png', true), alphaTest: .35, roughness: .5, side }); m.name = 'hair'; M.hair = this.wear(m, s => s.replace('#include <opaque_fragment>', 'outgoingLight -= totalSpecular * 0.9;\n#include <opaque_fragment>')); }      // strips of hair seen from the edge would shine white
    const things = new THREE.MeshStandardMaterial({ roughness: .8, side }); things.name = 'things'; things.userData.more = { tStraw: { value: cloth.straw } }; things.userData.head = 'uniform sampler2D tStraw;'; M.things = this.wear(things, s => s.replace('#include <map_fragment>', 'diffuseColor.rgb = vTint.rgb; if (vGrain.x > 0.5) diffuseColor.rgb *= 0.35 + 1.5 * dot(texture2D(tStraw, vGrain).rgb, vec3(0.6));')); return M;
  }
  crowd(people, cloth) {                                                           // people: [{ phase, rate, a: colour of the jacket, b: of the trousers }]
    this.M ||= this.materials(cloth); const n = people.length, g = new THREE.Group(); this.meshes = []; const inst = (k, f) => { const a = new Float32Array(n * k); people.forEach((p, i) => a.set(f(p), i * k)); return new THREE.InstancedBufferAttribute(a, k); };
    const own = { gait: inst(4, p => [p.phase, p.rate || 1, 0, 0]), dyeA: inst(3, p => new THREE.Color(p.a).toArray()), dyeB: inst(3, p => new THREE.Color(p.b).toArray()) };
    for (const k of Object.keys(this.h.parts)) { const geo = new THREE.BufferGeometry(); Object.assign(geo.attributes, this.shared, own); for (const [a, v] of Object.entries({ ...this.shared, ...own })) geo.setAttribute(a, v); geo.setAttribute('normal', this.shared.position); geo.setIndex(new THREE.BufferAttribute(this.index(k), 1)); const [m, d] = this.M[k], o = new THREE.InstancedMesh(geo, m, n); o.customDepthMaterial = d; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); this.meshes.push(o); }
    this.people = people; return g;
  }
  place(t) {                                                                       // everybody on their way at time t; the step and the way fit, so that no foot slides
    this.u.clock.value = t; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 0, 1), s = new THREE.Vector3(), v = new THREE.Vector3();
    this.people.forEach((p, i) => { const d = (t / this.h.seconds * (p.rate || 1) + p.phase) * this.h.stride * (p.size || 1), [x, y, a] = p.way(d); m.compose(v.set(x, y, p.z || 0), q.setFromAxisAngle(up, a), s.setScalar(p.size || 1)); for (const o of this.meshes) o.setMatrixAt(i, m); }); for (const o of this.meshes) o.instanceMatrix.needsUpdate = true;
  }
}
