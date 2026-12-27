// The townspeople: each kind is one shape whose points are read from a texture, some rows for each moment of standing, turning, starting, walking and stopping. The cloth was simulated before,
// so folds, skirts and plaits move without any work for the computer, and a whole crowd of one kind is five orders to draw.
import * as THREE from 'three';

const GLSL = `
uniform highp isampler2D tWhere; uniform vec3 lo, span;
attribute vec4 tint; attribute vec2 grain; attribute vec3 gait; attribute vec3 dyeA, dyeB; varying vec4 vTint; varying vec2 vGrain; varying vec3 vA, vB;
ivec2 rowOf(int f) { int w = textureSize(tWhere, 0).x, r = (POINTS + w - 1) / w; return ivec2(gl_VertexID % w, gl_VertexID / w + f * r); }
vec3 whereAt(ivec4 p) { return lo + (vec3(p.xyz) + 32768.0) / 65535.0 * span; }
vec3 facingAt(ivec4 p) { int c = p.w + 32768; vec2 e = vec2(float(c & 255), float(c >> 8)) / 127.5 - 1.0; vec3 v = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (v.z < 0.0) v.xy = (1.0 - abs(v.yx)) * vec2(v.x < 0.0 ? -1.0 : 1.0, v.y < 0.0 ? -1.0 : 1.0); return normalize(v); }`;      // gait: the two moments a person is between, and how far
const NORMAL = `ivec4 pa = texelFetch(tWhere, rowOf(int(gait.x)), 0), pb = texelFetch(tWhere, rowOf(int(gait.y)), 0); vec3 objectNormal = normalize(mix(facingAt(pa), facingAt(pb), gait.z)); vTint = tint; vGrain = grain; vA = dyeA; vB = dyeB;`;
const PLACE = `ivec4 qa = texelFetch(tWhere, rowOf(int(gait.x)), 0), qb = texelFetch(tWhere, rowOf(int(gait.y)), 0); vec3 transformed = mix(whereAt(qa), whereAt(qb), gait.z);`;

// Beside the page's own work: mixes the ways of changing into every moment, works out which way each point faces, and packs both into one texture.
function unpack() {
  onmessage = ({ data: { h, buf } }) => {
    const n = h.points, M = h.moments, W = 2048, rows = Math.ceil(n / W), K = h.ways.length, mean = new Float32Array(buf, h.mean, n * 3), mix = new Float32Array(buf, h.mix, M * K), same = new Uint32Array(buf, h.same, n), tris = Object.values(h.parts).map(p => new Uint32Array(buf, p[0], p[1])), ways = h.ways.map(([at, wide]) => wide ? new Int16Array(buf, at, n * 3) : new Int8Array(buf, at, n * 3));
    const all = new Float32Array(n * 3 * M), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let f = 0; f < M; f++) { const x = all.subarray(f * n * 3, (f + 1) * n * 3); for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) x[k * n + i] = mean[i * 3 + k]; for (let k = 0; k < K; k++) { const w = mix[f * K + k], c = ways[k]; for (let i = 0; i < c.length; i++) x[i] += w * c[i]; } for (let k = 0; k < 3; k++) for (let i = k * n; i < k * n + n; i++) { if (x[i] < lo[k]) lo[k] = x[i]; if (x[i] > hi[k]) hi[k] = x[i]; } }
    const span = lo.map((l, k) => hi[k] - l), out = new Int16Array(W * rows * M * 4), N = new Float32Array(n * 3);
    for (let f = 0; f < M; f++) {
      const x = all.subarray(f * n * 3, (f + 1) * n * 3); N.fill(0);
      for (const t of tris) for (let i = 0; i < t.length; i += 3) { const a = t[i], b = t[i + 1], c = t[i + 2], ax = x[a], ay = x[a + n], az = x[a + 2 * n], ux = x[b] - ax, uy = x[b + n] - ay, uz = x[b + 2 * n] - az, vx = x[c] - ax, vy = x[c + n] - ay, vz = x[c + 2 * n] - az, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (const p of [same[a], same[b], same[c]]) { N[p * 3] += nx; N[p * 3 + 1] += ny; N[p * 3 + 2] += nz; } }
      for (let i = 0; i < n; i++) { const o = (f * rows * W + i) * 4, s = same[i] * 3; for (let k = 0; k < 3; k++) out[o + k] = Math.round((x[k * n + i] - lo[k]) / span[k] * 65535) - 32768; let a = N[s], b = N[s + 1], c = N[s + 2]; const l = Math.abs(a) + Math.abs(b) + Math.abs(c) || 1; a /= l; b /= l; if (c < 0) { const q = a; a = (1 - Math.abs(b)) * (q < 0 ? -1 : 1); b = (1 - Math.abs(q)) * (b < 0 ? -1 : 1); } out[o + 3] = (Math.round((a + 1) * 127.5) | Math.round((b + 1) * 127.5) << 8) - 32768; }
    }
    postMessage({ out, lo, span, H: rows * M, W }, [out.buffer]);
  };
}
const beside = (h, buf) => new Promise((yes, no) => { const url = URL.createObjectURL(new Blob([`(${unpack})()`], { type: 'text/javascript' })), w = new Worker(url); w.onmessage = e => { w.terminate(); URL.revokeObjectURL(url); yes(e.data); }; w.onerror = e => no(new Error(e.message)); w.postMessage({ h, buf }); });

const load = new THREE.TextureLoader();
export const picture = (url, colour, repeat) => { const t = load.load(url); t.flipY = false; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; if (colour) t.colorSpace = THREE.SRGBColorSpace; return t; };

export class Kind {
  constructor(name, base = '') { this.name = name; this.base = base; }
  async load() {
    const [h, buf] = await Promise.all([fetch(`${this.base}people/${this.name}.json`).then(r => r.json()), fetch(`${this.base}people/${this.name}.bin.gz`).then(r => r.arrayBuffer()).then(b => new Uint8Array(b, 0, 2)[0] === 31 ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b)]); this.h = h; const n = h.points;      // some servers unpack it on the way
    const { out, lo, span, H, W } = await beside(h, buf); const tw = new THREE.DataTexture(out, W, H, THREE.RGBAIntegerFormat, THREE.ShortType); tw.internalFormat = 'RGBA16I'; tw.minFilter = tw.magFilter = THREE.NearestFilter; tw.generateMipmaps = false; tw.needsUpdate = true;
    this.u = { tWhere: { value: tw }, lo: { value: new THREE.Vector3(...lo) }, span: { value: new THREE.Vector3(...span) } }; this.acts = Object.fromEntries(h.acts.map(a => [a.name, a]));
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
    const weave = new THREE.MeshStandardMaterial({ map: picture(b + n + '_cut.jpg'), normalMap: picture(b + n + '_cutn.jpg'), roughness: this.h.silk ? .62 : .93, side }); weave.name = 'cloth'; weave.userData.more = { tWeave: { value: cloth.col }, tWeaveN: { value: cloth.nor } }; weave.userData.head = 'uniform sampler2D tWeave, tWeaveN;';
    M.cloth = this.wear(weave, s => s.replace('#include <map_fragment>', `vec3 cut = texture2D(map, vMapUv).rgb; int what = int(vTint.r * 8.0 + 0.5); vec2 g_ = vGrain * 3.2; vec3 thread = texture2D(tWeave, g_).rgb; float th = dot(thread, vec3(0.33)) / 0.52;
        vec3 dye = what == 0 ? mix(vA, vA * 0.30 + 0.008, cut.g) : what == 1 ? vB : what == 4 ? mix(vB, vA * 0.30 + 0.008, vTint.g) : what == 5 ? mix(vec3(0.030, 0.052, 0.105), vec3(0.013, 0.022, 0.045), vTint.g) : what == 2 ? vec3(0.016, 0.016, 0.019) : vec3(0.42, 0.38, 0.31); float worn = what == 0 ? cut.r / 0.62 : what == 1 || what == 4 || what == 5 ? 0.9 + 0.22 * texture2D(tWeave, vGrain * 0.31).r / 0.5 - 0.1 : 1.0;
        diffuseColor.rgb = pow(dye, vec3(mix(1.0, 0.92, clamp(worn - 1.0, 0.0, 1.0)))) * worn * mix(1.0, th, 0.8);`)
      .replace('#include <normal_fragment_maps>', `if (what <= 1 || what >= 4) { vec3 mapN = (what == 0 ? texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0 : vec3(0.0, 0.0, 1.0)); vec3 tn = texture2D(tWeaveN, g_).xyz * 2.0 - 1.0; mapN.xy = mapN.xy * 0.9 + tn.xy * 0.8; if (what == 4) { float side_ = smoothstep(0.10, 0.12, abs(mod(vGrain.x + 1.0, 2.0) - 1.0)); mapN.x += side_ * 0.4 * sin(vGrain.x * 210.0); } normal = normalize(tbn * mapN); }`)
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
    this.gait = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); this.gait.setUsage(THREE.DynamicDrawUsage); const own = { gait: this.gait, dyeA: inst(3, p => new THREE.Color(p.a).toArray()), dyeB: inst(3, p => new THREE.Color(p.b).toArray()) };
    for (const k of Object.keys(this.h.parts)) { const geo = new THREE.BufferGeometry(); Object.assign(geo.attributes, this.shared, own); for (const [a, v] of Object.entries({ ...this.shared, ...own })) geo.setAttribute(a, v); geo.setAttribute('normal', this.shared.position); geo.setIndex(new THREE.BufferAttribute(this.index(k), 1)); const [m, d] = this.M[k], o = new THREE.InstancedMesh(geo, m, n); o.customDepthMaterial = d; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); this.meshes.push(o); }
    this.people = people; return g;
  }
  // one moment of an act, u from 0 to 1: the two stored moments, how far between them, and the ground under the person since the act began [x, y, turn]
  moment(act, u) {
    const a = this.acts[act]; u = a.loop ? u - Math.floor(u) : Math.min(1, Math.max(0, u)); const last = a.loop ? a.count : a.count - 1, f = Math.min(u * last, last - 1e-4), i = Math.floor(f), k = f - i, g = a.ground[i], q = a.ground[i + 1]; return { a: a.first + i, b: a.first + (i + 1) % a.count, k, ground: g.map((v, j) => v + (q[j] - v) * k) };
  }
  // a person's day: [['stand', seconds], ['left'], ['start'], ['walk', rounds], ['stop'], ...], from the place [x, y, direction]. When it is over it begins again at the same place
  day(steps, from, { size = 1, rate = 1 } = {}) {
    const S = size * this.h.size, A = this.acts, go = (p, g) => { const c = Math.cos(p[2]), s = Math.sin(p[2]); return [p[0] + S * (c * g[0] - s * g[1]), p[1] + S * (s * g[0] + c * g[1]), p[2] + g[2]]; }, L = []; let at = 0, p = from, way = 0;
    for (const [act, much = 0] of steps) { const o = { act, at, p }; if (act === 'stand') { const w = A.stand; o.long = Math.max(1, Math.round(much / w.seconds)) * w.seconds; } else if (act === 'walk') { const more = ((A.stop.out - A.start.into) % 1 + 1) % 1 + much; o.long = more * A.walk.seconds; o.g = [0, -this.h.stride * more, 0]; way += more; o.more = more; p = go(p, o.g); } else { o.long = A[act].seconds; p = go(p, A[act].ground.at(-1)); } o.long /= rate; at += o.long; L.push(o); }
    const miss = [from[0] - p[0], from[1] - p[1]]; let done = 0; for (const o of L) { o.d0 = way ? done / way : 0; done += o.more || 0; o.d1 = way ? done / way : 0; }      // the few centimetres that are missing at the end are spread over the walks
    const turnOver = ((from[2] - p[2]) / (Math.PI * 2)); if (Math.abs(turnOver - Math.round(turnOver)) > .01) throw new Error('this day does not end the way it began');
    return t => { t = ((t % at) + at) % at; let i = L.length - 1; while (L[i].at > t) i--; const o = L[i], u = (t - o.at) / o.long; let m, g; if (o.act === 'walk') { m = this.moment('walk', A.start.into + u * o.more); g = [0, -this.h.stride * o.more * u, 0]; } else { m = this.moment(o.act, o.act === 'stand' ? (t - o.at) * rate / A.stand.seconds : u); g = m.ground; } const [x, y, a] = go(o.p, g), d = o.d0 + (o.d1 - o.d0) * u; return { ...m, x: x + miss[0] * d, y: y + miss[1] * d, turn: a }; };
  }
  place(t) {                                                                       // everybody where they are at time t. p.at: what day() gives; or p.way with a walk that never ends. The step and the way fit, so that no foot slides
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 0, 1), s = new THREE.Vector3(), v = new THREE.Vector3();
    this.people.forEach((p, i) => { const S = (p.size || 1) * this.h.size; let w; if (p.at) w = p.at(t); else { const r = t / this.h.seconds * (p.rate || 1) + p.phase, [x, y, turn] = p.way(r * this.h.stride * S); w = { ...this.moment(p.act || 'walk', r), x, y, turn }; } this.gait.setXYZ(i, w.a, w.b, w.k); m.compose(v.set(w.x, w.y, p.z || 0), q.setFromAxisAngle(up, w.turn), s.setScalar(S)); for (const o of this.meshes) o.setMatrixAt(i, m); }); this.gait.needsUpdate = true; for (const o of this.meshes) o.instanceMatrix.needsUpdate = true;
  }
}
