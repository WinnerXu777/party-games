// How the people of the Han city move. Every body has the same thirteen bones; an act says, for a moment in time, where the two hands are,
// how the back bends, where the head looks and how a tool lies. The arms then find their own way to the hands.
// All in metres, as seen by the body: it stands at 0, 0 and looks to -y, so its right hand is at -x.
import { BONES, clamp, mix } from './kit.js';
export const B = { hip: 0, chest: 1, head: 2, armR: 3, foreR: 4, handR: 5, armL: 6, foreL: 7, handL: 8, legR: 9, legL: 10, tool: 11, lid: 12 };
const S = Math.sin, C = Math.cos, PI = Math.PI, smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, frac = v => v - Math.floor(v);
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, lerp = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

// ---- the body at rest, for one who stands; one who sits is moved by SEAT
export const SEAT = [0, .03, -.62];
export const REST = { hip: [0, 0, .98], waist: [0, 0, 1.08], neck: [0, .012, 1.40], eyes: [0, -.066, 1.5385], shoulder: [.172, .004, 1.305], elbow: [.222, .0, 1.04], grip: [.19, -.31, 1.045], leg: [.085, 0, .88] };
const sided = (p, q) => [p[0] * q, p[1], p[2]], UP = Math.hypot(...sub(REST.elbow, REST.shoulder)), FORE = Math.hypot(...sub(REST.grip, REST.elbow));

// ---- small matrices, three rows of four
const mul = (a, b) => { const o = new Array(12); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) o[i * 4 + j] = a[i * 4] * b[j] + a[i * 4 + 1] * b[4 + j] + a[i * 4 + 2] * b[8 + j] + (j === 3 ? a[i * 4 + 3] : 0); return o; };
const put = (m, p) => [0, 1, 2].map(i => m[i * 4] * p[0] + m[i * 4 + 1] * p[1] + m[i * 4 + 2] * p[2] + m[i * 4 + 3]);
/** turned about a point: x: forward bend, y: leaning to a side, z: turning; then moved */
const about = (p, x = 0, y = 0, z = 0, go = [0, 0, 0]) => { const a = C(x), b = S(x), c = C(y), d = S(y), e = C(z), f = S(z), r = [e * c, e * d * b - f * a, e * d * a + f * b, f * c, f * d * b + e * a, f * d * a - e * b, -d, c * b, c * a]; const o = [r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0]; for (let i = 0; i < 3; i++) o[i * 4 + 3] = p[i] + go[i] - (r[i * 3] * p[0] + r[i * 3 + 1] * p[1] + r[i * 3 + 2] * p[2]); return o; };
/** three axes that belong to a direction and a hint for the second one */
const axes = (d, h) => { d = unit(d); const y = unit(sub(h, [d[0] * dot(d, h), d[1] * dot(d, h), d[2] * dot(d, h)])); return [d, y, cross(d, y)]; };
/** carries what lay at p with the axes a to P with the axes A */
const carry = (p, a, P, A) => { const o = new Array(12); for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) o[i * 4 + j] = A[0][i] * a[0][j] + A[1][i] * a[1][j] + A[2][i] * a[2][j]; o[i * 4 + 3] = P[i] - o[i * 4] * p[0] - o[i * 4 + 1] * p[1] - o[i * 4 + 2] * p[2]; } return o; };
const DOWN = [0, .3, -1];

// ---- the acts. t: time in seconds; o: what the place asks for. They give { R, L: hands, rA, lA: the way the held thing points, bend, turn, lean, nod, look, go: the hips, tool: [foot of the tool, its way up], feet }
const strike = (t, up = .55, hit = .13) => { const f = frac(t); return f < up ? smooth(0, up, f) : f < up + hit ? 1 - ((f - up) / hit) ** 2 : 0; };
const now = (t, every, long) => { const f = frac(t / every) * every; return smooth(0, .5, f) * smooth(long, long - .5, f); };
const breath = t => S(t * 1.5) * .006;
const line = (foot, way, k) => add(foot, way, k);
export const ACT = {
  // hands joined in the sleeves
  idle: t => ({ R: [-.028, -.25, 1.05 + breath(t)], L: [.028, -.262, 1.075 + breath(t)], lean: S(t * .31) * .015, turn: S(t * .23) * .05, look: S(t * .37) * .35 + S(t * .17) * .2, nod: S(t * .29) * .05 }),
  easy: t => ({ R: [-.25, -.06 + S(t * .4) * .015, .80], L: [.25, -.08, .80], rA: [0, -1, .2], lA: [0, -1, .2], lean: S(t * .31) * .02, look: S(t * .41) * .4, nod: S(t * .3) * .05 }),
  talk: t => { const k = now(t, 5, 3.2), g = S(t * 3.1) * .04; return { R: lerp([-.05, -.25, 1.05], [-.25, -.40 + g * .6, 1.17 + g], k), L: lerp([.03, -.262, 1.07], [.17, -.36, 1.05 - g], k * .6), rA: lerp([0, 0, 1], [.5, .2, .8], k), turn: S(t * .7) * .06, nod: .05 + S(t * 2.3) * .06 * k, look: S(t * .5) * .1 }; },
  listen: t => ({ ...ACT.idle(t), nod: .04 + .12 * Math.max(0, S(t * 2.2)) * now(t + 2, 7, 1.6), look: S(t * .4) * .08 }),
  bow: t => { const k = now(t, 11, 2.6); return { R: lerp([-.028, -.25, 1.05], [-.03, -.36, 1.24], k), L: lerp([.028, -.262, 1.07], [.03, -.372, 1.255], k), bend: k * .5, nod: k * .15, look: (1 - k) * S(t * .4) * .25 }; },
  call: t => { const k = now(t, 6, 3), g = S(t * 7) * .06 * k; return { R: lerp([-.2, -.2, .96], [-.31, -.33 + g, 1.33 + g], k), L: [.16, -.24, .99], rA: lerp([0, -.3, 1], [.2, -.5, .8], k), turn: S(t * .5) * .16, look: S(t * .5) * .4, nod: -.05 * k }; },
  // work at a table or a stove: o.h the height of the work, o.y how far away
  hammer: (t, o) => { const k = strike(t * .72), h = o.h ?? .7; return { R: lerp([-.10, -.36, h + .07], [-.25, -.12, 1.52], k), rA: lerp([.05, -1, -.02], [.1, .35, 1], k), L: [.17, -.33, h + .10], lA: [-.35, -1, -.1], bend: mix(.36, .1, k), nod: .22, turn: mix(.1, -.12, k) }; },
  chop: (t, o) => { const go = now(t, 7, 5.2), k = strike(t * 1.9, .5, .2) * go, h = o.h ?? .7; return { R: [-.12 + S(t * .9) * .05, -.36, h + .09 + k * .15], rA: [0, -1, .12 + k * .7], L: [.13 + S(t * .9) * .05, -.38, h + .055], lA: [-1, -.4, 0], bend: .24, nod: .3 }; },
  stir: (t, o) => { const h = o.h ?? .8, a = t * 1.7, r = o.r ?? .09; return { R: [-.1 + C(a) * r, -(o.y ?? .38) + S(a) * r, h + .34], rA: [-.12 + C(a) * .1, .35, .9], L: [.17, -.29, h + .22], lA: [-.4, -1, .2], bend: o.y ? .3 : .16, nod: .28, lean: S(a) * .01 }; },
  pound: (t, o) => { const h = o.h ?? .42, k = strike(t * 1.1, .5, .16); return { R: [-.02, -.36, h + .27 + k * .16], rA: [.02, 0, 1], L: [.13, -.34, h + .12], lA: [-.8, -.6, .1], bend: .26, nod: .28 }; },
  knead: (t, o) => { const h = o.h ?? .5, k = .5 + .5 * S(t * 2.5), g = .5 + .5 * S(t * 2.5 - .7); return { R: [-.10, -.27 - k * .16, h + .07 - k * .02], L: [.10, -.27 - g * .16, h + .07 - g * .02], rA: [.4, -.8, .5], lA: [-.4, -.8, .5], bend: .34 + k * .12, nod: .16 }; },
  show: (t, o) => { const h = o.h ?? .9, k = now(t, 8, 4.5), g = now(t + 3, 8, 3); return { R: lerp([-.17, -.26, h + .05], [-.12, -.42, h + .2], k), L: lerp([.17, -.26, h + .05], [.1, -.40, h + .16], Math.max(k, g)), rA: lerp([.2, -.8, .4], [.6, -.2, .7], k), lA: [-.4, -.7, .5], bend: .1 + g * .1, nod: .12, look: S(t * .6) * .3 }; },
  weigh: t => { const k = now(t, 9, 5), g = S(t * 1.8) * .01; return { R: lerp([-.10, -.34, 1.14], [-.06, -.38, 1.36 + g], k), rA: [0, -.05, 1], L: lerp([.18, -.32, 1.08], [.07 + S(t * 1.1) * .05, -.40, 1.18], k), lA: [0, -.5, .8], nod: .05 - k * .06, look: -.1 }; },
  pour: t => { const k = now(t, 7, 3.6); return { R: lerp([-.17, -.32, 1.08], [-.05, -.35, 1.24], k), rA: lerp([0, 0, 1], [.95, 0, .35], k), L: [.15, -.35, 1.06], lA: [0, 0, 1], nod: .16 + k * .1, bend: .04 }; },
  fan: (t, o) => { const w = S(t * 7) * now(t, 9, 7), h = o.h ?? 0; return { R: [-.08 + w * .05, -.40, 1.05 + h], rA: [-.25 + w * .55, -.55, .8], L: [.16, -.24, 1.0], bend: o.bend ?? .1, nod: .14 }; },
  // field and yard
  hoe: t => { const f = frac(t * .42), k = f < .5 ? smooth(0, .5, f) : f < .66 ? 1 - ((f - .5) / .16) ** 2 : 0, pull = smooth(.72, .95, f) * .14, foot = lerp([-.02, -1.0 + pull, .01], [-.06, -.93, 1.12], k), way = unit(lerp([-.12, .72, .62], [-.16, .97, -.02], k)); return { tool: [foot, way], R: line(foot, way, .78), L: line(foot, way, 1.12), rA: way, lA: way, bend: mix(.62, .16, k), nod: mix(-.1, .1, k), go: [0, mix(.06, 0, k), mix(-.05, 0, k)], feet: [[-.16, 0], [.14, 0]] }; },
  sweep: t => { const a = t * 2.1, x = S(a) * .34, foot = [x - .05, -.66 - C(a * 2) * .04, .02 + Math.max(0, C(a)) * .05], way = unit(sub([-.14, -.17, 1.30], foot)); return { tool: [foot, way], R: line(foot, way, .92), L: line(foot, way, 1.24), rA: way, lA: way, bend: .3, nod: .12, turn: x * .45, look: 0 }; },
  pick: t => { const k = now(t, 3.4, 2.0), g = now(t + 1.7, 3.4, 2.0); return { R: lerp([-.16, -.32, 1.02], [-.17, -.38, 1.68], k), L: lerp([.16, -.32, 1.02], [.2, -.38, 1.62], g * .9), rA: lerp([0, -.4, .9], [0, -.8, .5], k), lA: [0, -.6, .7], nod: -.32 * Math.max(k, g) + .1, turn: (g - k) * .08 }; },
  winnow: t => { const k = Math.max(0, S(t * 3.4)); return { tool: [[0, -.40, 1.02 + k * .13], unit([0, .25 + k * .15, 1])], R: [-.23, -.32, 1.02 + k * .13], L: [.23, -.32, 1.02 + k * .13], rA: [0, -1, .1], lA: [0, -1, .1], bend: .1 - k * .06, nod: .2 }; },
  haul: (t, o) => { const Y = -(o.y ?? .4), f = t * .55, a = frac(f), b = frac(f + .5), h = u => u < .5 ? [0, Y, 1.50 - smooth(0, .5, u) * .62] : [0, Y, .88 + smooth(.5, 1, u) * .62], w = u => u < .5 ? 0 : S((u - .5) * 2 * PI) * .10; const p = h(a), q = h(b); return { R: [-.012 - w(a), p[1] + w(a) * .4, p[2]], L: [.012 + w(b), q[1] + w(b) * .4, q[2]], rA: [0, 0, 1], lA: [0, 0, 1], bend: (o.y ? .3 : .14) + S(f * 2 * PI * 2) * .06, nod: .2, feet: [[-.14, 0], [.12, 0]] }; },
  tread: t => { const k = strike(t * .55, .55, .2); return { R: [-.24, -.27, 1.10], L: [.24, -.27, 1.10], rA: [1, -.1, 0], lA: [-1, -.1, 0], bend: .12 + k * .05, nod: .25, go: [0, 0, k * .015], feet: [[.20, .05 + k * .09], [0, 0]] }; },
  punt: t => { const k = .5 + .5 * S(t * .8), foot = [-.62, mix(.30, -.06, k), -.7], way = unit([.24, mix(-.46, -.10, k), 1.6]); return { tool: [foot, way], R: line(foot, way, 1.66 + .2), L: line(foot, way, 1.42), rA: way, lA: way, bend: mix(.26, .04, k), turn: -.35, look: .35, feet: [[-.14, 0], [.16, 0]] }; },
  turn: (t, o) => { const a = t * 1.5, h = o.h ?? .8, c = [0, -.46 + S(a) * .15, h + .03]; return { R: [-.09 + C(a) * .17, c[1], c[2]], L: [.05 + C(a) * .17, c[1] - .03, c[2]], rA: [0, 0, 1], lA: [0, 0, 1], bend: .3 - S(a) * .10, turn: C(a) * -.08, nod: .15 }; },
  dip: t => { const f = frac(t / 7), k = smooth(0, .22, f) * smooth(.55, .38, f), s = S(t * 5) * .02 * k; return { tool: [[s, -.52, 1.0 - k * .24], unit([0, k * -.12, 1])], R: [-.28 + s, -.40, 1.02 - k * .24], L: [.28 + s, -.40, 1.02 - k * .24], rA: [0, -1, .1], lA: [0, -1, .1], bend: .12 + k * .36, nod: .22 }; },
  // on the mat
  write: t => { const g = now(t, 9, 7), x = S(t * .8) * .06, j = S(t * 9) * .008 * g; return { R: [-.09 + x + j, -.42, .43 + (1 - g) * .06 + j * .6], rA: [.1 + j * 4, .1, 1], L: [.18, -.36, .37], lA: [-.7, -.7, .1], bend: .24, nod: .2, look: -x }; },
  readMat: t => ({ R: [-.18, -.33, .52 + breath(t)], L: [.18, -.33, .52 + breath(t)], tool: [[0, -.36, .53 + breath(t)], unit([0, .5, .9])], rA: [0, -.3, 1], lA: [0, -.3, 1], bend: .06, nod: .24 + S(t * .3) * .05, look: S(t * .9) * .12 }),
  drink: t => { const k = now(t, 8, 2.8); return { R: lerp([-.15, -.33, .46], [-.03, -.20, .83], k), rA: lerp([0, 0, 1], [0, .5, .9], k), L: lerp([.13, -.24, .38], [.05, -.21, .80], k * .9), nod: mix(.06, -.12, smooth(.6, 1, k)), look: S(t * .5) * .35 * (1 - k), lean: S(t * .3) * .02 }; },
  chat: t => { const p = ACT.talk(t); return { ...p, R: add(p.R, [0, .03, -.60]), L: add(p.L, [0, .03, -.60]) }; },
  sit: t => ({ R: [-.028, -.215, .42 + breath(t)], L: [.028, -.225, .44 + breath(t)], look: S(t * .33) * .25, nod: S(t * .27) * .05, lean: S(t * .3) * .012 }),
  zither: t => { const a = S(t * 2.6), b = S(t * 1.7 + 1); return { R: [-.20 + a * .07, -.35 + S(t * 5.2) * .03, .33 + Math.max(0, S(t * 5.2)) * .03], L: [.20 + b * .13, -.37, .32 + Math.max(0, S(t * 3.4)) * .02], rA: [.5, -.9, .3], lA: [-.5, -.9, .3], bend: .22, nod: .2, look: b * .2, lean: b * .03 }; },
  dice: t => { const k = now(t, 6, 2.4), g = S(t * 14) * .015 * k; return { R: lerp([-.14, -.3, .40], [-.04, -.42, .52 + g], k), L: lerp([.14, -.25, .38], [.03, -.42, .51 + g], k), rA: [.4, -.6, .7], lA: [-.4, -.6, .7], bend: .16, nod: .2 }; },
  weave: t => { const f = frac(t / 2.6), x = f < .3 ? mix(-1, 1, smooth(0, .3, f)) : f < .5 ? 1 : f < .8 ? mix(1, -1, smooth(.5, .8, f)) : -1, k = Math.max(smooth(.3, .38, f) * smooth(.5, .42, f), smooth(.8, .88, f) * smooth(1, .92, f)); return { R: [-.27 + Math.max(0, -x) * -.04 + Math.max(0, x) * .04, -.36 + k * .07, .52], L: [.27 + Math.max(0, x) * .04 - Math.max(0, -x) * .04, -.36 + k * .07, .52], tool: [[x * .2, -.40, .50], [0, 0, 1]], rA: [.3, -.9, .3], lA: [-.3, -.9, .3], bend: .14 - k * .08, nod: .2, look: x * -.15 }; },
  spin: t => { const a = t * 3, k = .5 + .5 * S(t * .9); return { R: [-.24 + C(a) * .055, -.42, .55 + S(a) * .055], rA: [0, -1, .1], L: lerp([.14, -.36, .5], [.34, -.12, .68], k), lA: [.4, -.5, .7], nod: .12, look: k * .3, bend: .08 }; },
  // music and state
  drum: (t, o) => { const h = o.h ?? 1.2, a = strike(t * 1.15, .45, .14), b = strike(t * 1.15 + .5, .45, .14); return { R: lerp([-.13, -.34, h - .02], [-.24, -.12, h + .33], a), L: lerp([.13, -.34, h - .02], [.24, -.12, h + .33], b), rA: lerp([.1, -1, .05], [0, -.3, 1], a), lA: lerp([-.1, -1, .05], [0, -.3, 1], b), turn: (a - b) * -.12, bend: .06, nod: .04 }; },
  chime: (t, o) => { const f = Math.floor(t * .8), x = [-.28, .1, .3, -.1, .22, -.2, 0][((f % 7) + 7) % 7], k = strike(t * .8, .6, .14), h = o.h ?? 1.25; return { R: lerp([x - .08, -.38, h], [x - .16, -.24, h + .13], k), rA: lerp([.1, -1, .1], [0, -.5, .9], k), L: [.18, -.22, h - .3 + breath(t)], look: x * 1.1, turn: x * .5, nod: -.05 }; },
  spear: t => ({ R: [-.27, -.25, 1.12], rA: [0, 0, 1], L: [.235, -.05, .82], lA: [0, -1, .2], look: S(t * .22) * .5 * smooth(.2, .6, Math.abs(S(t * .11))), lean: S(t * .3) * .008 }),
  pole: t => ({ R: [-.20, -.24, 1.30], rA: [0, -1, .1], L: [.24, -.06 + S(t * .8) * .03, .82], lA: [0, -1, .2], look: S(t * .3) * .3, nod: .03 }),
  tray: t => ({ R: [-.20, -.31, 1.09 + breath(t)], L: [.20, -.31, 1.09 + breath(t)], rA: [.5, -.9, .1], lA: [-.5, -.9, .1], tool: [[0, -.36, 1.12 + breath(t)], [0, 0, 1]], look: S(t * .35) * .3, nod: .06 }),
  read: t => ({ R: [-.17, -.33, 1.13 + breath(t)], L: [.17, -.33, 1.13 + breath(t)], rA: [0, -.35, 1], lA: [0, -.35, 1], tool: [[0, -.36, 1.13 + breath(t)], unit([0, .55, .9])], nod: .26 + S(t * .3) * .04, look: S(t * .9) * .12 }),
  gaze: t => { const k = now(t, 13, 8); return { R: lerp([-.028, -.25, 1.05], [-.17, -.21, 1.585], k), rA: lerp([0, 0, 1], [1, -.2, .2], k), L: [.05, -.25, 1.05], nod: -.3 * k - .06, look: S(t * .3) * .4, bend: -.05 * k }; },
  // from place to place, t is the step here; o.arms: an act that keeps the hands busy meanwhile, o.k: 0 when standing still
  walk: (t, o) => { const a = t, g = o.k ?? 1, w = S(a) * g, p = o.arms ? ACT[o.arms](t * .3) : { R: [-.245, -.05 + w * .15, .80 + Math.abs(w) * .02], L: [.245, -.05 - w * .15, .80 + Math.abs(w) * .02], rA: [0, -1, .25], lA: [0, -1, .25] }; return { ...p, look: S(a * .05) * .25, bend: .035, turn: w * (o.arms ? .02 : .06), go: [w * .012, 0, (Math.abs(C(a)) * .02 - .012) * g], feet: [[-w * .24, Math.max(0, C(a)) * .055 * g], [w * .24, Math.max(0, -C(a)) * .055 * g]] }; }
};
export const SITS = new Set(['write', 'readMat', 'drink', 'chat', 'sit', 'zither', 'dice', 'weave', 'spin']);

// ---- the animals of beasts.js: neck, head: how far they bend down, side: looking left or right, pitch: the whole body, tail, legs: fore right, fore left, hind right, hind left
export const G = { body: 0, neck: 1, head: 2, foreR: 3, foreL: 4, hindR: 5, hindL: 6, tail: 7, wheel: 9 };
const hop = (t, every) => { const n = Math.floor(t / every), h = i => frac(S(i * 12.9898) * 43758.5) * 2 - 1; return mix(h(n - 1), h(n), smooth(0, .12, frac(t / every))); };
export const BEAST = {
  stand: t => ({ neck: S(t * .31) * .05 + .03, head: S(t * .43) * .05, side: hop(t, 5.3) * .35, tail: S(t * 1.7) * .25 * now(t, 7, 3), pitch: S(t * 1.3) * .004 }),
  chew: t => ({ ...BEAST.stand(t), head: .06 + S(t * 5) * .025 }),
  graze: t => { const k = now(t, 15, 11); return { neck: k * 1.0 + S(t * .8) * .03, head: k * .28 + S(t * 4.5) * .04 * k, side: S(t * .5) * .14 * k + hop(t, 6) * .3 * (1 - k), tail: S(t * 1.9) * .3 * now(t, 6, 3) }; },
  root: t => ({ neck: .34 + S(t * 2.1) * .10, head: .22 + S(t * 3.3) * .08, side: S(t * .7) * .3, tail: S(t * 6) * .3 }),
  peck: t => { const w = now(t, 6.5, 4.2), k = strike(t * 1.7, .35, .2) * w, d = w * .75 + k * .5; return { pitch: d * .34, neck: d * .95, head: d * .35, side: hop(t, 1.1) * .7 * (1 - w * .8) }; },
  scan: t => ({ neck: S(t * .3) * .04, side: hop(t, 1.3) * .8, head: hop(t + 9, 1.3) * .12 }),
  sit: t => ({ neck: S(t * .5) * .05, head: S(t * .37) * .06, side: hop(t, 4) * .5, tail: S(t * 7) * .35 * now(t, 9, 4) }),
  swim: t => ({ go: [0, 0, S(t * 1.6) * .008 - .02], neck: S(t * 3.2) * .10, side: hop(t, 3) * .4, pitch: S(t * 1.6) * .02 }),
  dance: t => { const k = now(t, 17, 6); return { neck: -.12 * k + S(t * 2.2) * .10 * k + S(t * .4) * .04, side: hop(t, 2.3) * .5, go: [0, 0, Math.abs(S(t * 2.2)) * .05 * k], head: -.2 * k }; },
  walk: (t, o) => { const g = o.k ?? 1, a = .36 * g; return { legs: [S(t) * a, -S(t) * a, -S(t + .5) * a, S(t + .5) * a], neck: (o.low || 0) + S(t * 2) * .035 * g, head: S(t * 2 + 1) * .03 * g, side: S(t * .11) * .15, tail: S(t * .5) * .3, go: [0, 0, Math.abs(S(t)) * .012 * g], pitch: S(t * 2) * .008 * g }; },
  roll: () => ({})
};
function beastly(f, t, d, first, eye) {
  const K = f.beast, o = f.o, p = (BEAST[f.act] || BEAST.roll)(t * (f.act === 'walk' || f.act === 'roll' ? 1 : f.pace) + f.when * (f.act === 'roll' ? 0 : 1), o), out = [];
  // a water mill: the wheel turns on the x axis at height o.z; four hammers rise as its pegs pass and fall again (pivot o.y behind the axle)
  if (f.act === 'mill') { const w = t * .9 + f.when; for (let i = 0; i < BONES; i++) out[i] = about([0, 0, 0]); out[G.wheel] = about([0, 0, o.z], w); for (let i = 0; i < 4; i++) { const c = frac(w / 2.0944 + i * .25), up = c < .72 ? c / .72 : 1 - (c - .72) / .1; out[1 + i] = about([0, o.y, o.z], -.32 * Math.max(0, up)); } return write(f, out, d, first); }
  if (f.act === 'roll') { out[G.wheel] = about([0, 0, .66], t / (o.rate || 6.5) / .66); for (let i = 0; i < BONES; i++) out[i] ||= about([0, 0, 0]); return write(f, out, d, first); }
  const P = ([y, z]) => [0, y, z], base = K.bird ? [0, .02, K.fore[1] || .05] : [0, 0, .5], body = out[G.body] = about(base, p.pitch || 0, 0, 0, p.go || [0, 0, 0]);
  let side = p.side || 0, neck = p.neck || 0, want = 0; if (eye) { const l = Math.hypot(eye[0], eye[1]), a = Math.atan2(eye[0], -eye[1]); if (l < 4.5 && l > .4 && Math.abs(a) < 2) { want = smooth(4.5, 3, l) * .85; f.a = clamp(a, -.9, .9); } }
  f.see = (f.see || 0) + (want - (f.see || 0)) * .05; side = mix(side, f.a || 0, f.see); neck = mix(neck, neck * .35, f.see);
  out[G.neck] = mul(body, about(P(K.neck), neck, 0, side * .55)); out[G.head] = mul(out[G.neck], about(P(K.head), p.head || 0, 0, side * .45));
  const L = p.legs || [0, 0, 0, 0], bird = K.bird ? [0, .02, .16 + (K.neck[1] > .5 ? .56 : 0)] : null; [G.foreR, G.foreL, G.hindR, G.hindL].forEach((b, i) => { out[b] = mul(about([0, 0, 0], 0, 0, 0, p.go || [0, 0, 0]), about(bird || P(i < 2 ? K.fore : K.hind), L[i] * (bird ? 1.3 : 1), 0, 0, [0, 0, (1 - C(L[i])) * (bird ? bird[2] : K.fore[1]) + Math.max(0, i % 3 ? -C(t) : C(t)) * (p.legs ? .02 * (K.fore[1] > 0 ? K.fore[1] : .3) : 0)])); });
  out[G.tail] = mul(body, about(P(K.tail), 0, 0, p.tail || 0)); for (let i = 0; i < BONES; i++) out[i] ||= body; write(f, out, d, first);
}

/** the bones of one body at the time t, written into the numbers d from the place first on. eye: where the visitor's head is, as seen by the body, or null */
export function pose(f, t, d, first, eye = null) {
  if (f.beast) return beastly(f, t, d, first, eye);
  const o = f.o || {}, sit = f.sit, s0 = sit ? SEAT : [0, 0, 0], at = k => add(REST[k], s0), p = ACT[f.act](t * (f.act === 'walk' ? 1 : f.pace) + f.when, o), out = [];
  const hip = about(at('hip'), 0, 0, 0, p.go || [0, 0, 0]), chest = mul(hip, about(at('waist'), (p.bend || 0) * (sit ? .8 : 1), p.lean || 0, p.turn || 0)), neck = at('neck');
  // someone who comes near is looked at
  let look = p.look || 0, nod = p.nod || 0, want = 0; if (eye) { const v = sub(eye, put(chest, neck)), l = Math.hypot(v[0], v[1]), a = Math.atan2(v[0], -v[1]); if (l < 3.6 && l > .3 && Math.abs(a) < 1.9) { want = smooth(3.6, 2.4, l) * smooth(1.9, 1.3, Math.abs(a)); f.a = clamp(a - (p.turn || 0), -1.15, 1.15); f.b = clamp(-Math.atan2(v[2] - .12, l), -.35, .35) - (p.bend || 0) * .8; } }
  f.see = (f.see || 0) + (want * (f.busy ? .55 + .45 * S(t * .5 + f.when) : 1) - (f.see || 0)) * .06; if (f.see > .003) { look = mix(look, f.a || 0, f.see); nod = mix(nod, f.b || 0, f.see); }
  const head = mul(chest, about(neck, nod, 0, look)), blink = frac((t + f.when * 7) / (3.1 + frac(f.when) * 2)) < .035 ? 1 : 0; out[B.hip] = hip; out[B.chest] = chest; out[B.head] = head; out[B.lid] = mul(head, about(at('eyes'), blink * .52));
  // arms
  for (let [q, H, way, a, b, c] of [[-1, p.R, p.rA, B.armR, B.foreR, B.handR], [1, p.L, p.lA, B.armL, B.foreL, B.handL]]) {
    const rs = add(sided(REST.shoulder, q), s0), re = add(sided(REST.elbow, q), s0), rg = add(sided(REST.grip, q), s0), Sh = put(chest, rs); let v = sub(H, Sh), l = Math.hypot(...v), far = (UP + FORE) * .992; const n = unit(v); if (l > far) { H = add(Sh, n, far); l = far; } if (l < .16) l = .16;
    const x = (UP * UP - FORE * FORE + l * l) / (2 * l), y = Math.sqrt(Math.max(1e-5, UP * UP - x * x)), pole = [q * .55, .42, -.75], e = unit(sub(pole, [n[0] * dot(n, pole), n[1] * dot(n, pole), n[2] * dot(n, pole)])), E = add(add(Sh, n, x), e, y);
    out[a] = carry(rs, axes(sub(re, rs), sub(rg, re)), Sh, axes(sub(E, Sh), sub(H, E))); out[b] = carry(re, axes(sub(rg, re), DOWN), E, axes(sub(H, E), DOWN)); const w = way || [0, 0, 1], fd = sub(H, E); out[c] = carry(rg, axes([0, 0, 1], sub(rg, re)), H, axes(w, Math.abs(dot(unit(w), unit(fd))) > .97 ? add(fd, [0, 0, -.2]) : fd));
  }
  // legs and tool
  [B.legR, B.legL].forEach((b, i) => { const g = p.feet?.[i] || [0, 0], h = sided(at('leg'), i ? 1 : -1); out[b] = sit ? hip : mul(hip, about(h, Math.asin(clamp(g[0] / .88, -.6, .6)), 0, 0, [0, 0, g[1] + (1 - C(g[0] / .88)) * .5 - (p.go ? p.go[2] : 0)])); });
  out[B.tool] = p.tool ? carry([0, 0, 0], axes([0, 0, 1], [0, -1, 0]), p.tool[0], axes(p.tool[1], [0, -1, .02])) : chest;
  write(f, out, d, first);
}
/** bones as seen by the body → as seen by the world */
function write(f, out, d, first) {
  const T = f.T, W = [T.c * T.m, -T.s, 0, T.p[0], T.s * T.m, T.c, 0, T.p[1], 0, 0, 1, T.p[2]], V = [W[0], W[4], 0, -(W[0] * T.p[0] + W[4] * T.p[1]), W[1], W[5], 0, -(W[1] * T.p[0] + W[5] * T.p[1]), 0, 0, 1, -T.p[2]];
  for (let i = 0; i < BONES; i++) { const m = mul(mul(W, out[i]), V); for (let j = 0; j < 12; j++) d[(first + i) * 12 + j] = m[j]; }
}
/** where a point of the world is, as seen by a body */
export const seenBy = (f, p) => { const T = f.T, x = p[0] - T.p[0], y = p[1] - T.p[1]; return [(T.c * x + T.s * y) * T.m, T.c * y - T.s * x, p[2] - T.p[2]]; };
