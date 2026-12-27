// The Stand-In as the dead see it. Caleb's figure (actors.js) stays as it is: this takes a finished one and changes what it is made of. Skin that lay in the damp (art/dead.py), two holes torn into it where a face would have eyes,
// and wet eyes behind them that follow whoever looks; hair that has come out of the water and clings to the face; a robe out of the ground.
import * as THREE from 'three';
import { LIGHT, clamp } from './house.js';

const EYE = [0.0345, 0.8755], SINK = 0.020, BALL = 0.0165, V = (x, y, z) => new THREE.Vector3(x, y, z);      // the holes: beside the middle and up, in the numbers of the model; how deep the skin sinks round them; an eye
const load = async (src, color) => { const im = new Image(); im.src = 'img/' + src + '.webp'; await im.decode(); const t = new THREE.Texture(im); t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; };
let sheets = null; const skins = () => sheets || (sheets = Promise.all([load('dead-a', true), load('dead-b', true), load('dead-a-n'), load('dead-b-n')]));
const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* the skin sinks in round the eyes, and the cheeks fall in. All figures share one shape, so this is done once */
function sink(g) {
  if (g.userData.sunk) return; g.userData.sunk = true; for (const k of ['position', 'normal']) { const a = g.attributes[k], b = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { b[i * 3] = a.getX(i); b[i * 3 + 1] = a.getY(i); b[i * 3 + 2] = a.getZ(i); } g.setAttribute(k, new THREE.BufferAttribute(b, 3)); } const p = g.attributes.position;      // the file packs them too roughly to work on
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.005, y = p.getY(i), z = p.getZ(i); if (z > -0.03) continue; const a = Math.abs(x), r = Math.hypot((a - EYE[0]) / 0.027, (y - EYE[1]) / 0.020), c = Math.hypot((a - 0.050) / 0.018, (y - 0.800) / 0.034); p.setZ(i, z + SINK * Math.exp(-(r ** 3)) + 0.007 * Math.exp(-c * c)); }
  p.needsUpdate = true; g.computeVertexNormals();
}
/* the pale plates that stand behind the closed eyes and the mouth (three round patches of the sheet) go */
function unplug(g) { if (g.userData.sunk) return; g.userData.sunk = true; const u = g.attributes.uv, i = Array.from(g.index.array), out = []; for (let t = 0; t < i.length; t += 3) { const x = u.getX(i[t]), y = u.getY(i[t]); if (y > 0.68 && (x < 0.25 || x > 0.71 && y > 0.83)) continue; out.push(i[t], i[t + 1], i[t + 2]); } g.setIndex(out); }
/* an eye, from the pupil in the middle of its front to the back: a point of a pupil, an iris that has gone milky, and a white that is not white any more */
let ball = null; function eyeball() {
  if (ball) return ball; const W = 512, H = 256, c = document.createElement('canvas'), x = c.getContext('2d'), r = dice(5); c.width = W; c.height = H; const at = a => a / 180 * H, g = x.createLinearGradient(0, 0, 0, H);
  for (const [a, k] of [[0, '#020202'], [5.5, '#030303'], [7.5, '#5b6058'], [17, '#8b9084'], [25, '#3a3e38'], [28, '#0e0e0c'], [32, '#8f8a7c'], [48, '#7d5f52'], [68, '#43120f'], [180, '#1c0605']]) g.addColorStop(a / 180, k); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 240; i++) { x.strokeStyle = `rgba(${r() < 0.5 ? '30,34,30' : '190,196,180'},${0.10 + 0.25 * r()})`; const u = r() * W; x.beginPath(); x.moveTo(u, at(7)); x.lineTo(u + (r() - 0.5) * 5, at(26)); x.stroke(); }
  for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(105,12,10,${0.35 + 0.5 * r()})`; x.lineWidth = 0.5 + 1.5 * r(); let u = r() * W, v = at(95); const end = at(33 + 26 * r()); x.beginPath(); x.moveTo(u, v); while (v > end) { u += (r() - 0.5) * 11; v -= 3 + 3 * r(); x.lineTo(u, v); } x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; const geo = new THREE.SphereGeometry(BALL, 28, 20); geo.rotateX(-Math.PI / 2);      // its pole looks forward, along -z
  geo.setAttribute('uv', geo.attributes.uv.clone()); const uv = geo.attributes.uv; geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(uv.count * 3).fill(1), 3)); return (ball = { t, geo });
}
/* wet locks that hang from the hairline over the face and stick to it. gap: where one eye looks out */
let locks = null; function fringe(face) {
  if (locks) return locks; const p = face.attributes.position, pts = []; for (let i = 0; i < p.count; i++) if (p.getZ(i) < -0.02) pts.push([p.getX(i), p.getY(i), p.getZ(i)]);
  const skin = (x, y) => { let s = 0, w = 0; for (const [a, b, z] of pts) { const d = (a - x) ** 2 + (b - y) ** 2, k = Math.exp(-d / 0.00008); s += k * z; w += k; } return w > 0.02 ? s / w : null; }, r = dice(21), pos = [], uv = [], col = [], idx = [], N = 16;
  for (let l = 0; l < 40; l++) {
    const side = l % 3 ? 1 : -1, x0 = -0.005 + side * (side > 0 ? 0.006 + 0.050 * r() : r() < 0.35 ? 0.008 + 0.009 * r() : 0.050 + 0.012 * r()), lean = side * (side > 0 ? 0.002 + 0.016 * r() : x0 > -0.03 ? -0.004 : 0.006), len = l % 4 ? 0.20 + 0.16 * r() : 0.08 + 0.08 * r(), w = 0.0035 + 0.0065 * r(), u = r() * 0.95, bow = (r() - 0.5) * 0.016, off = 0.003 + 0.005 * r(); let z = -0.1; const from = pos.length / 3;
    for (let i = 0; i <= N; i++) { const k = i / N, y = 0.962 - len * k, x = x0 + lean * Math.sqrt(k) + bow * Math.sin(k * 5 + l), q = y > 0.765 ? skin(x, y) : null; z = q === null ? Math.min(z, -0.112) : Math.max(q, i ? z - 0.012 : -1); const e = w * (1 - 0.75 * k * k);
      for (const s of [-1, 1]) { pos.push(x + s * e, y, z - off - (s * side > 0 ? 0 : 0.0012)); uv.push(u + (s > 0 ? 0.035 : 0), 1 - k * 0.92); col.push(0.9, 0.5, 0.5); } if (i) { const a = from + i * 2; idx.push(a - 2, a - 1, a, a - 1, a + 1, a); } }
  }
  locks = new THREE.BufferGeometry(); locks.setIndex(idx); locks.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); locks.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); locks.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); locks.computeVertexNormals(); return locks;
}
const patch = (m, a, b, more = {}) => { if (!m.fragmentShader.includes(a)) return console.warn('the dead: the shader has changed'); m.fragmentShader = m.fragmentShader.replace(a, b); Object.assign(m.uniforms, more); m.needsUpdate = true; };

/* body: a Stand-In's (standIn().body, or stranger().body). Can be called again, and does it only once */
export async function dead(body) {
  if (body.dead) return body; body.dead = true; const [ac, bc, an, bn] = await skins(), near = body.near, M = Object.fromEntries(Object.entries(near).map(([n, m]) => [n, m.material])), head = body.m.info.bones.indexOf('head');
  for (const b of [near.face, body.far.face]) if (b) sink(b.geometry); for (const b of [near.back, body.far.back]) if (b) unplug(b.geometry);
  const f = M.face.uniforms; f.tMap.value = ac; f.tMap2.value = bc; f.tDetail.value = an; f.tDetail2.value = bn; f.uColor.value.set('#ffffff'); f.uInner.value.set('#ffffff'); f.uCold.value = 0.68; f.uBump.value = 3.4;
  patch(M.face, 'vec3 e = normalize(cameraPosition - vW);', `{ vec2 q = vec2(abs(vUv.x - 0.5) - 0.138, vUv.y - 0.722); q.y += 0.10 * q.x; float hole = length(q / vec2(0.082, 0.036)) + 0.10 * sin(vUv.x * 71.0) * sin(vUv.x * 173.0 + 1.0); if (hole < 1.0) discard; } vec3 e = normalize(cameraPosition - vW);`);
  M.gums.uniforms.uShow.value = 0; M.back.uniforms.uColor.value.set('#6a6c64'); M.hands.uniforms.uColor.value.set('#4b4e48'); M.hands.uniforms.uCold.value = 0.97; M.hands.uniforms.uRough.value = 0.42; M.teeth.uniforms.uColor.value.set('#6e5f3c');
  const h = M.hair.uniforms; h.uColor.value.set('#020202'); h.uSheen.value = 0.16; h.uCold.value = 0.8;
  for (const [m, c] of [[M.robe, '#2b2b27'], [M.under, '#23221e']]) { m.uniforms.uColor.value.set(c); m.uniforms.uTrim.value.set(c); m.uniforms.uSheen.value = 0.25; m.uniforms.uRough.value = 1; m.uniforms.uCold.value = 0.75; }
  M.robe.uniforms.uInner.value.set('#15120e'); patch(M.robe, 'rough = mix(rough, 0.98, w.g);', 'rough = mix(rough, 0.98, w.g); { float a = texture2D(tWear, vUv * 0.37 + 0.2).r, b = texture2D(tWeave, vUv * 1.3).b, k = smoothstep(0.35, 0.75, a * 0.7 + b * 0.5); c *= mix(0.30, 1.0, k); rough = mix(0.72, rough, k); }');      // wet and dirty in large patches
  /* behind the holes */
  const to = new THREE.Group(); to.matrixAutoUpdate = false; to.matrix.copy(body.sk.boneInverses[head]); body.at.head.add(to); const { t, geo } = eyeball();
  const d = { ...M.teeth.defines }, eyeM = new THREE.ShaderMaterial({ defines: d, vertexShader: M.teeth.vertexShader, fragmentShader: M.teeth.fragmentShader, uniforms: { ...M.teeth.uniforms, tMap: { value: t }, uColor: { value: new THREE.Color('#a8aaa6') }, uRough: { value: 0.20 }, uCold: { value: 0.70 }, uBump: { value: 0 } } }), pit = new THREE.MeshBasicMaterial({ color: '#000000', side: THREE.BackSide }), eyes = [];
  for (const s of [-1, 1]) {
    const at = V(s * EYE[0] - 0.005, EYE[1] - 0.001, -0.054), dark = new THREE.Mesh(new THREE.SphereGeometry(0.030, 16, 12), pit), e = new THREE.Mesh(geo, eyeM), m = new THREE.Matrix4(), q = new THREE.Quaternion(), l = V(), p = V(), k = V(1, 1, 1); dark.position.copy(at); dark.scale.set(0.95, 0.75, 0.58); e.position.copy(at); e.frustumCulled = dark.frustumCulled = false;
    e.onBeforeRender = (r, sc, cam) => {                                              // both look at whoever looks, and never quite stand still
      const w = performance.now() / 1000, j = Math.floor(w * 1.7 + s * 0.02), n = Math.sin(j * 91.7) * 0.05; m.copy(to.matrixWorld).invert(); l.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(m).sub(at); const yaw = clamp(Math.atan2(-l.x, -l.z), -0.75, 0.75) + n * body.gaze.stray, up = clamp(Math.atan2(l.y, Math.hypot(l.x, l.z)), -0.5, 0.5) + 0.6 * n * body.gaze.stray;
      q.setFromEuler(new THREE.Euler(up, yaw, 0, 'YXZ')); p.copy(at); m.compose(p, q, k); e.matrixWorld.multiplyMatrices(to.matrixWorld, m);
    };
    to.add(dark, e); eyes.push(e, dark);
  }
  const throat = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), pit); throat.position.set(-0.005, 0.790, -0.078); throat.scale.set(0.034, 0.036, 0.034); Object.defineProperty(throat, 'visible', { get: () => M.teeth.visible }); throat.frustumCulled = false; to.add(throat);      // nothing is behind the teeth but the dark
  const wet = new THREE.Mesh(fringe(near.face.geometry), M.hair); wet.frustumCulled = false; to.add(wet); body.gaze = { stray: 1, eyes, wet }; const apart = body.apart.bind(body); body.apart = d => { apart(d); to.visible = !body.away || d < 14; }; return body;
}
/* the Stand-In of the house (cast.js): as soon as its body has arrived */
export function raise(spook) { const wait = () => (spook.body ? dead(spook.body).catch(e => { console.warn('it stays as it was:', e.message); }) : setTimeout(wait, 150)); wait(); return spook; }
