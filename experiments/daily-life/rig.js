// Puts simple figures on the shared skeleton of experiments/people, so that they walk and work with the movements of experiments/moves.
// A figure is made in its own pose, arms hanging. Here every point is moved to where it would be if the figure stood in the rest pose of the
// skeleton, and gets up to four bones; the graphics card does the rest. A person then is three numbers: moment a, moment b, how far between.
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const TALL = 1.661, SCALE = { M: TALL / 1.822, F: TALL / 1.757 };                 // height of a figure, and how much smaller than the skeleton
/** arms of the figure from shoulder to hand, for the left side (+x); the figure looks to -y */
export const HANG = [[0.160, 0, 1.312], [0.225, 0.02, 1.085], [0.205, -0.075, 0.86]];
const STRIPS = ['Skirt FL', 'Skirt SL', 'Skirt BL', 'Skirt BR', 'Skirt SR', 'Skirt FR'];

/** GLSL for the vertex: `clip` holds the two moments and the way between */
export const GLSL = `uniform highp sampler2D tMoves; attribute vec4 clip, aBone, aWeight;
mat4 boneAt(int row, int bone) { int w = textureSize(tMoves, 0).x, i = row * 174 + bone * 3; ivec2 p = ivec2(i % w, i / w); vec4 x = texelFetch(tMoves, p, 0), y = texelFetch(tMoves, p + ivec2(1, 0), 0), z = texelFetch(tMoves, p + ivec2(2, 0), 0); return mat4(x.x, y.x, z.x, 0., x.y, y.y, z.y, 0., x.z, y.z, z.z, 0., x.w, y.w, z.w, 1.); }
mat4 boneNow(float b) { int i = int(b + 0.5); return boneAt(int(clip.x + 0.5), i) * (1. - clip.z) + boneAt(int(clip.y + 0.5), i) * clip.z; }
void alive(inout vec3 p, inout vec3 n, float part, float odd) { mat4 m = boneNow(aBone.x) * aWeight.x; if (aWeight.y > 0.002) m += boneNow(aBone.y) * aWeight.y; if (aWeight.z > 0.002) m += boneNow(aBone.z) * aWeight.z; if (aWeight.w > 0.002) m += boneNow(aBone.w) * aWeight.w; p = (m * vec4(p, 1.)).xyz; n = normalize(mat3(m) * n); }`;

export function rig(skeleton, sex) {
  const S = skeleton[sex], ix = Object.fromEntries(skeleton.names.map((n, i) => [n, i])), at = n => V(...S.at[ix[n]]), K = 1 / SCALE[sex];
  // heights of a figure and of the skeleton that belong together
  const Z = [[0, 0], [0.10, 0.1016], [0.48, 0.498], [0.90, at('Pelvis').z], [1.06, at('Spine').z + 0.04], [1.312, at('L UpperArm').z], [1.425, at('Neck').z - 0.02], [1.47, at('Head').z - 0.03]], lift = z => { let i = 0; while (i < Z.length - 2 && z > Z[i + 1][0]) i++; const [a, b] = Z[i], [c, d] = Z[i + 1]; return b + (z - a) / (c - a) * (d - b); };
  const spineY = z => { const L = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck'].map(at); if (z <= L[0].z) return L[0].y; for (let i = 0; i < 4; i++) if (z < L[i + 1].z) return L[i].y + (L[i + 1].y - L[i].y) * (z - L[i].z) / (L[i + 1].z - L[i].z); return L[4].y; };
  const arms = [1, -1].map(s => { const side = s > 0 ? 'L ' : 'R ', J = HANG.map(p => V(p[0] * s, p[1], p[2])), names = [side + 'UpperArm', side + 'Forearm', side + 'Hand'], R = names.map(at), seg = [0, 1].map(i => { const d = J[i + 1].clone().sub(J[i]), e = R[i + 1].clone().sub(R[i]), l = d.length(), m = e.length(); d.normalize(); e.normalize(); return { d, e, l, m, q: new THREE.Quaternion().setFromUnitVectors(d, e) }; }); return { J, R, seg, bones: names.map(n => ix[n]), clavicle: ix[side + 'Clavicle'] }; });
  const spine = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck'].map(n => [ix[n], at(n).z]);
  const torso = (p, W) => { const z = p.z; let i = 0; while (i < 3 && z > spine[i + 1][1]) i++; const k = smooth(0.25, 1, (z - spine[i][1]) / (spine[i + 1][1] - spine[i][1])); W.push([spine[i][0], 1 - k], [spine[i + 1][0], k]); };
  const trunk = v => { const z = lift(v.z); return V(v.x * K, v.y * K + spineY(z), z); }, turned = (n, q) => n.clone().applyQuaternion(q), head = v => at('Head').add(V(v.x, v.y - 0.004, v.z - 1.47).multiplyScalar(K)).add(V(0, 0, -0.03));
  function point(v, nor, part, o) {
    const W = []; if (o.bone !== undefined) return { p: v, n: nor, W: [[o.bone, 1]] };
    if (part === 4) return { p: head(v), n: nor, W: [[ix.Head, 1]] };
    if (part === 5) { const s = v.x > 0 ? 'L ' : 'R ', z = v.z, foot = smooth(0.14, 0.08, z), knee = smooth(0.54, 0.42, z) * (1 - foot), hip = smooth(0.80, 0.90, z); W.push([ix[s + 'Foot'], foot], [ix[s + 'Calf'], knee], [ix[s + 'Thigh'], (1 - foot - knee) * (1 - hip)], [ix.Pelvis, (1 - foot - knee) * hip]); const p = trunk(v), t = at(s + 'Thigh'), c = at(s + 'Calf'), f = at(s + 'Foot'), a = z > 0.48 ? t.lerp(c, clamp((0.9 - z) / 0.42)) : c.lerp(f, clamp((0.48 - z) / 0.38)); p.x = a.x + (v.x - Math.sign(v.x) * 0.088) * K; p.y = a.y + v.y * K; return { p, n: nor, W }; }
    if (part === 2) {                                                        // arms
      const A = arms[v.x > 0 ? 0 : 1], t = i => v.clone().sub(A.J[i]).dot(A.seg[i].d) / A.seg[i].l, t0 = t(0), t1 = t(1), bend = smooth(-0.2, 0.2, (t1 * A.seg[1].l + (t0 - 1) * A.seg[0].l) / 0.25), hand = smooth(0.90, 1.04, t1), on = smooth(-0.22, 0.14, t0);
      const to = i => { const g = A.seg[i], r = v.clone().sub(A.J[i]), along = r.dot(g.d); r.addScaledVector(g.d, -along).applyQuaternion(g.q).multiplyScalar(K); const over = along > g.l && i ? g.m + (along - g.l) * K : along * g.m / g.l; return r.addScaledVector(g.e, over).add(A.R[i]); };
      const p = to(0).lerp(to(1), bend), n = turned(nor, A.seg[0].q).lerp(turned(nor, A.seg[1].q), bend).normalize(); p.x -= Math.sign(v.x) * 0.034 * (1 - bend) * smooth(1.1, 0.1, t0); p.lerp(trunk(v), 1 - on); W.push([A.bones[0], (1 - bend) * on], [A.bones[1], bend * (1 - hand)], [A.bones[2], bend * hand], [A.clavicle, (1 - bend) * (1 - on)]); return { p, n, W };
    }
    const wide = (v.x / 0.27) ** 2 + (v.y / 0.235) ** 2;
    if (part === 0 || (part === 1 || part === 2 || part === 3) && (v.y < -0.245 || v.y < -0.17 && v.z > 0.7 || Math.abs(v.x) > 0.3)) return { p: V(v.x * K, v.y * K + at('Spine1').y, lift(1.2) + (v.z - 1.2) * K), n: nor, W: [[ix.Spine1, 1]] };    // things carried close to the body
    const p = trunk(v); if (v.z < 0.079 && Math.abs(v.x) > 0.03 && Math.abs(v.x) < 0.14 && wide < 0.72) { const s = v.x > 0 ? 'L ' : 'R '; return { p: p.add(V(at(s + 'Foot').x - Math.sign(v.x) * 0.088 * K, 0, 0)), n: nor, W: [[ix[s + 'Foot'], 0.8], [ix.Pelvis, 0.2]] }; }
    if (v.z < 0.93) {                                                                     // robes and skirts hang on six strips
      const down = smooth(0.93, 0.80, v.z), low = smooth(0.70, 0.52, v.z), a = ((Math.atan2(v.x, -v.y) / Math.PI * 3 - 0.5) % 6 + 6) % 6, i = Math.floor(a), f = a - i, one = ix[STRIPS[i]], two = ix[STRIPS[(i + 1) % 6]];
      if (o.short) { const l = 0.5 + 0.5 * clamp(v.x / 0.09, -1, 1), t = 0.78 * down; W.push([ix.Pelvis, 1 - t], [ix['L Thigh'], t * l], [ix['R Thigh'], t * (1 - l)]); return { p, n: nor, W }; }      // a tunic over trousers goes with the thighs
      const up = down * 0.8 * (1 - low); W.push([ix.Pelvis, 1 - up - low], [one, up * (1 - f)], [two, up * f], [ix[STRIPS[i] + '1'], (1 - f) * low], [ix[STRIPS[(i + 1) % 6] + '1'], f * low]); return { p, n: nor, W };
    }
    if (v.z > 1.40) W.push([ix.Neck, 1]); else torso(p, W); return { p, n: nor, W };
  }
  /** g: a figure's geometry; part(i): the part of the body of a point (1 body, 2 arm, 4 head, 5 leg). With bone everything hangs on that one bone */
  const bind = (g, part, bone) => {
    const P = g.attributes.position, N = g.attributes.normal, o = { bone, short: false }, c = P.count, p = new Float32Array(c * 3), n = new Float32Array(c * 3), B = new Uint8Array(c * 4), W = new Float32Array(c * 4);
    if (part) { let legs = 0; for (let i = 0; i < c; i++) if (part(i) === 5 && P.getZ(i) > 0.5) legs++; let hem = 9; for (let i = 0; i < c; i++) if (part(i) === 1 && P.getZ(i) > 0.12) hem = Math.min(hem, P.getZ(i)); o.short = legs > 0 && hem > 0.4; }
    for (let i = 0; i < c; i++) { const r = point(V(P.getX(i), P.getY(i), P.getZ(i)), V(N.getX(i), N.getY(i), N.getZ(i)).normalize(), part ? part(i) : 0, o); r.p.toArray(p, i * 3); r.n.toArray(n, i * 3); r.W.sort((a, b) => b[1] - a[1]).splice(4); const s = r.W.reduce((a, w) => a + w[1], 0) || 1; r.W.forEach(([b, w], k) => { B[i * 4 + k] = b; W[i * 4 + k] = w / s; }); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setAttribute('aBone', new THREE.BufferAttribute(B, 4)); g.setAttribute('aWeight', new THREE.BufferAttribute(W, 4)); g.deleteAttribute('uv'); return g;
  };
  /** where a socket of the skeleton is at rest, to hang a tool on */
  const socket = name => new THREE.Matrix4().compose(at(name), new THREE.Quaternion(...S.rest[ix[name]]).normalize(), V(1, 1, 1));
  return { bind, socket, at, ix };
}
