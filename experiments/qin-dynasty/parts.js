// The parts of a Qin house, made for this city only: walls of pounded earth and of mud on lath between dark posts, plank doors with bronze plates,
// straight roofs of grey pan and cover tiles with round eave discs (clouds, deer, whirls), thatch, stairs of stamped hollow bricks, plain railings.
// Every part is made with its front at the south; all measures are arguments.
import { box, beam, rod, pot, net, sheet, plate, painted, picture, roundel, trim, at, floor, solid, U, rnd, mix, clamp, add, sub, cross, unit, len } from './kit.js';

export const COL = { post: '#3b271d', black: '#1c1816', red: '#641f17', beam: '#4d382a', raw: '#7b6145', lime: '#d6ccb4', warm: '#c4b08a', mud: '#a98d66', earth: '#a08a6a', tile: '#666b6d', old: '#5a5f60', brick: '#74777a', cinnabar: '#7c2e20', stone: '#8d897f' };

// ---- walls
const cuts = (a, b, more, cell) => { const s = [a, ...more.filter(v => v > a + .02 && v < b - .02).sort((p, q) => p - q), b].filter((v, i, l) => !i || v - l[i - 1] > .005), o = [a]; for (let i = 1; i < s.length; i++) { const n = Math.max(1, Math.ceil((s[i] - s[i - 1]) / cell)); for (let j = 1; j <= n; j++) o.push(mix(s[i - 1], s[i], j / n)); } return o; };
/** one flat face in the plane y, looking to -y (or +y when back), with holes [x0, x1, z0, z1]; top(x): a sloping upper edge */
export function face(stuff, x0, x1, z0, z1, y, { back = false, holes = [], top = null, k = 1, cell = .75 } = {}) {
  const X = cuts(x0, x1, holes.flatMap(h => [h[0], h[1]]), cell), Z = cuts(z0, z1, holes.flatMap(h => [h[2], h[3]]), cell), P = [], N = [], T = [], n = [0, back ? 1 : -1, 0], W = X.length;
  for (const z of Z) for (const x of X) { P.push([x, y, top ? Math.min(z, top(x)) : z]); N.push(n); } const open = (x, z) => holes.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]);
  for (let i = 0; i < Z.length - 1; i++) for (let j = 0; j < W - 1; j++) { if (open((X[j] + X[j + 1]) / 2, (Z[i] + Z[i + 1]) / 2)) continue; const a = i * W + j; T.push(a, a + 1, a + W + 1, a, a + W + 1, a + W); } net(stuff[0], P, N, T, { tint: stuff[1], k, wrap: true });
}
/** a wall from x0 to x1, its outer face on y = 0, t thick, going in to y = t */
export function wall(x0, x1, z0, z1, t, { holes = [], out = ['lime', COL.lime], inn = out, block = true, cap = false, ends = false } = {}) {
  face(out, x0, x1, z0, z1, 0, { holes }); face(inn, x0, x1, z0, z1, t, { back: true, holes });
  const strip = (P, n) => sheet(inn[0], P, 1, 1, { tint: inn[1], normal: () => n, uv: (a, b, p) => [p[0] + p[1], p[2] + p[1] * .3] });
  for (const [a, b, c, d] of holes) { strip((u, v) => [a, u * t, mix(c, d, v)], [1, 0, 0]); strip((u, v) => [b, u * t, mix(c, d, v)], [-1, 0, 0]); if (d < z1 - .01) strip((u, v) => [mix(a, b, v), u * t, d], [0, 0, -1]); if (c > z0 + .01) strip((u, v) => [mix(a, b, v), u * t, c], [0, 0, 1]); }
  if (cap) sheet(out[0], (u, v) => [mix(x0, x1, v), u * t, z1], 1, Math.ceil((x1 - x0) / 1.2), { tint: out[1], normal: () => [0, 0, 1] }); if (ends) for (const [x, s] of [[x0, -1], [x1, 1]]) sheet(out[0], (u, v) => [x, u * t, mix(z0, z1, v)], 1, 3, { tint: out[1], normal: () => [s, 0, 0], uv: (a, b, p) => [p[1], p[2]] });
  if (block) { let a = x0; for (const h of [...holes].sort((p, q) => p[0] - q[0])) { if (h[0] > a + .01) solid(a, 0, h[0], t, z0, z1); if (h[2] >= z0 + .35 && h[1] > Math.max(a, h[0])) solid(Math.max(a, h[0]), 0, h[1], t, z0, z1, { hide: h[2] }); a = Math.max(a, h[1]); } if (a < x1) solid(a, 0, x1, t, z0, z1); }
}
/** a flat ground */
export function ground(m, x0, y0, x1, y1, z, { tint, k = 1, cell = 1.2, walk = true, skip = null } = {}) { const nx = Math.max(1, Math.ceil((x1 - x0) / cell)), ny = Math.max(1, Math.ceil((y1 - y0) / cell)); if (!skip) sheet(m, (a, b) => [mix(x0, x1, b), mix(y0, y1, a), z], ny, nx, { tint, k, normal: () => [0, 0, 1], uv: (a, b, p) => [p[0], p[1]] }); if (walk) floor(x0, y0, x1, y1, z); }
/** pounded earth that leans in: a wall foot, a terrace. lean on the sides named in `sides`; the layers and the washed-out places are in its shape */
export function mound(x0, y0, x1, y1, z0, z1, lean, { sides = 'snew', tint = COL.earth, top = 'dirt', rough = .05, block = true, cell = 1 } = {}) {
  const H = z1 - z0, L = c => sides.includes(c) ? lean : 0, X = (a, t) => mix(x0 + L('w') * t, x1 - L('e') * t, a), Y = (a, t) => mix(y0 + L('s') * t, y1 - L('n') * t, a), wash = (a, t, o) => (t > .985 ? .3 : 1) * rough * (Math.sin(a * 1.31 + o) * .6 + Math.sin(a * 3.7 + t * 5 + o * 2) * .35 + Math.sin(a * .47 + t * 3 - o) * .8 - 1.2 * (1 - t) ** 6), rows = Math.max(2, Math.ceil(H / cell));
  for (const c of sides) { const ns = c === 's' || c === 'n', W = ns ? x1 - x0 : y1 - y0, n = Math.max(1, Math.ceil(W / cell)), o = { s: 1, e: 4, n: 7, w: 9 }[c]; sheet('earth', (t, b) => { const e = b > 0 && b < 1 ? 1 : 0; return ns ? [X(b, t), c === 's' ? y0 + L('s') * t - wash(X(b, t), t, o) * e : y1 - L('n') * t + wash(X(b, t), t, o) * e, mix(z0, z1, t)] : [c === 'w' ? x0 + L('w') * t - wash(Y(b, t), t, o) * e : x1 - L('e') * t + wash(Y(b, t), t, o) * e, Y(b, t), mix(z0, z1, t)]; }, rows, n, { tint, flip: c === 'n' || c === 'w', uv: (t, b, p) => [ns ? p[0] : p[1], p[2]] }); }
  if (top) ground(top, x0 + L('w'), y0 + L('s'), x1 - L('e'), y1 - L('n'), z1, { walk: false, tint: top === 'dirt' ? '#a08860' : undefined }); if (block) solid(x0, y0, x1, y1, z0, z1, { lean });
}
/** a terrace of earth under a house, its edge held by hollow bricks (or by a timber sill for poor houses) */
export function terrace(x0, y0, x1, y1, z1, { edge = 'brick', top = 'dirt', tint, z0 = -.25 } = {}) {
  const M = edge === 'brick' ? ['hollow', COL.brick] : edge === 'stone' ? ['ashlar', COL.stone] : ['earth', COL.earth]; box(M[0], x0, y0, z0, x1, y1, z1 - (edge === 'brick' ? .1 : .0), { tint: M[1], skip: 'z- z+', r: .02, seg: 1.2 }); const e = edge === 'brick' ? .34 : .0;
  if (e) for (const [a, b, c, d] of [[x0 - .03, y0 - .03, x1 + .03, y0 + e], [x0 - .03, y1 - e, x1 + .03, y1 + .03], [x0 - .03, y0 + e, x0 + e, y1 - e], [x1 - e, y0 + e, x1 + .03, y1 - e]]) box('hollow', a, b, z1 - .11, c, d, z1, { tint: COL.brick, k: 1.06, r: .02, skip: 'z-' }); ground(top, x0 + e, y0 + e, x1 - e, y1 - e, z1, { tint, walk: false }); floor(x0, y0, x1, y1, z1); if (z1 > .45) solid(x0, y0, x1, y1, -.2, z1);
}

// ---- timber
/** a post on a flat stone; round or squared */
export function post(x, y, z0, z1, r = .12, { tint = COL.post, round = true, foot = true, cap = 0, block = true, m = 'lacquer' } = {}) {
  if (foot) pot('stone', x, y, z0, [[r * 2, -.05], [r * 1.9, .03], [r * 1.5, .06]], { sides: 9, tint: '#86827a' }); if (round) rod(m, [x, y, z0 + .03], [x, y, z1], r * 1.04, { r1: r * .93, sides: 12, tint, cap: false }); else box(m, x - r, y - r, z0 + .03, x + r, y + r, z1, { tint, skip: 'z- z+' });
  if (cap) saddle(x, y, z1, cap, { tint }); if (block) solid(x - r, y - r, x + r, y + r, z0, z1);
}
/** what lies on a post under the beam in Qin times: a cushion block and one straight arm */
export function saddle(x, y, z, s, { tint = COL.post, turn = 0 } = {}) { at(x, y, z, () => { rod('lacquer', [0, 0, 0], [0, 0, .13 * s], .2 * s, { prof: [[0, .17 * s], [.5, .2 * s], [1, .26 * s]], sides: 4, twist: Math.PI / 4, flat: true, tint }); box('lacquer', -.2 * s, -.2 * s, .13 * s, .2 * s, .2 * s, .24 * s, { tint }); plate('lacquer', [[-.62, .5], [-.62, .4], [-.4, .24], [.4, .24], [.62, .4], [.62, .5]].map(p => [p[0] * s, p[1] * s]), -.09 * s, .18 * s, { tint }); }, { turn }); }
export const saddleH = s => .5 * s;
/** a railing: posts, two bars, slanting laths. a, b: [x, y] or [x, y, z] */
export function rail(a, b, z = 0, { h = .92, tint = COL.red, gap = 1.6, laths = true, block = true } = {}) {
  const A = [a[0], a[1], a[2] ?? z], B = [b[0], b[1], b[2] ?? z], D = sub(B, A), n = Math.max(1, Math.round(Math.hypot(D[0], D[1]) / gap)), P = (t, q) => add(add(A, D, t), [0, 0, q]); for (let i = 0; i <= n; i++) { const p = P(i / n, 0); box('lacquer', p[0] - .045, p[1] - .045, p[2] - .02, p[0] + .045, p[1] + .045, p[2] + h + .06, { tint }); }
  for (const q of [.14, h * .72, h]) beam('lacquer', P(0, q), P(1, q), .05, q === h ? .08 : .05, { tint }); if (laths) trim(() => { for (let i = 0; i < n; i++) { beam('lacquer', P(i / n, .16), P((i + 1) / n, h * .7), .025, .04, { tint }); beam('lacquer', P(i / n, h * .7), P((i + 1) / n, .16), .025, .04, { tint }); } });
  if (block) { const s = Math.max(1, Math.round(Math.hypot(D[0], D[1]) / (Math.abs(D[2]) > .05 ? .7 : 99))); for (let i = 0; i < s; i++) { const p = P(i / s, 0), q = P((i + 1) / s, 0); solid(Math.min(p[0], q[0]) - .05, Math.min(p[1], q[1]) - .05, Math.max(p[0], q[0]) + .05, Math.max(p[1], q[1]) + .05, Math.min(p[2], q[2]), Math.max(p[2], q[2]) + h); } }
}
/** steps from y0 (at z0) up to y1 (at z1). m: 'hollow' bricks, 'slab', or 'boards' for a wooden stair one can see through */
export function steps(x0, x1, y0, y1, z0, z1, { m = 'hollow', rise = .19, sides = true, tint } = {}) {
  const n = Math.max(1, Math.round((z1 - z0) / rise)), d = (y1 - y0) / n, h = (z1 - z0) / n, wood = m === 'boards'; for (let i = 0; i < n; i++) wood ? box('boards', x0 + .04, y0 + i * d - .03, z0 + (i + 1) * h - .05, x1 - .04, y0 + (i + 1) * d + .03, z0 + (i + 1) * h, { grain: 0, tint: tint || COL.raw }) : box(m, x0, y0 + i * d - .015, z0 + i * h - .03, x1, y0 + (i + 1) * d + .02, z0 + (i + 1) * h, { tint: tint || (m === 'hollow' ? COL.brick : COL.stone), grain: 0, skip: 'z- y+', seg: 1.5, r: .012 });
  if (sides) for (const [x, s] of [[x0, -1], [x1, 1]]) wood ? beam('timber', [x, y0 - .12, z0 + .02], [x, y1, z1 - .04], .07, .26, { tint: tint || COL.beam }) : at(x + (s > 0 ? .0 : -.26), 0, 0, () => plateX('hollow', [[y0 - .1, z0 - .1], [y0 - .1, z0 + .16], [y1, z1 + .14], [y1, z0 - .1]], .26, COL.brick)); floor(x0, y0, x1, y1, z0, z1, 'y');
}
const plateX = (m, pts, t, tint) => at(0, 0, 0, () => plate(m, pts, -t, t, { tint }), { turn: 1 });
/** a floor of planks with beams below; hole: [x0, y0, x1, y1] for a stair */
export function deck(x0, y0, x1, y1, z, { hole = null, tint = COL.raw, beams = 1.2, t = .07 } = {}) {
  const list = hole ? [[x0, y0, x1, hole[1]], [x0, hole[3], x1, y1], [x0, hole[1], hole[0], hole[3]], [hole[2], hole[1], x1, hole[3]]] : [[x0, y0, x1, y1]]; for (const [a, b, c, d] of list) if (c - a > .03 && d - b > .03) { box('boards', a, b, z - t, c, d, z, { tint, grain: 0, r: .004 }); floor(a, b, c, d, z); }
  trim(() => { const n = Math.max(1, Math.round((x1 - x0) / beams)); for (let i = 0; i <= n; i++) { const x = mix(x0 + .1, x1 - .1, i / n); for (const [a, b] of hole && x > hole[0] - .1 && x < hole[2] + .1 ? [[y0, hole[1]], [hole[3], y1]] : [[y0, y1]]) if (b - a > .2) box('timber', x - .07, a, z - t - .2, x + .07, b, z - t, { grain: 1, tint: COL.beam }); } });
}

// ---- windows and doors, each in a hole x0..x1, z0..z1 of a wall t thick
export function windowBars(x0, x1, z0, z1, t, { kind = 'bars', tint = COL.post } = {}) {
  const f = .075; for (const [a, b, c, d] of [[x0 - .05, x1 + .05, z0 - .06, z0 + f], [x0 - .05, x1 + .05, z1 - f, z1 + .06], [x0 - .02, x0 + f, z0, z1], [x1 - f, x1 + .02, z0, z1]]) box('lacquer', a, -.025, c, b, t + .025, d, { tint });
  trim(() => { const y = t / 2, W = x1 - x0 - 2 * f, H = z1 - z0 - 2 * f; if (kind === 'bars') { const n = Math.max(2, Math.round(W / .15)); for (let i = 1; i < n; i++) rod('lacquer', [x0 + f + W * i / n, y, z0 + f], [x0 + f + W * i / n, y, z1 - f], .032, { sides: 4, flat: true, cap: false, tint }); }
    else { const n = Math.max(2, Math.round(W / .3)), m = Math.max(2, Math.round(H / .3)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = x0 + f + W * i / n, b = x0 + f + W * (i + 1) / n, c = z0 + f + H * j / m, d = z0 + f + H * (j + 1) / m; beam('lacquer', [a, y, c], [b, y, d], .026, .03, { tint }); beam('lacquer', [a, y + .012, d], [b, y + .012, c], .026, .03, { tint }); } } });
}
/** plank doors that stand open inwards; ring: a bronze plate with a ring */
export function door(x0, x1, z0, z1, t, { leaves = 2, open = 1.45, tint = '#4a3022', frame = COL.post, ring = false } = {}) {
  const f = .1; box('lacquer', x0 - .04, -.04, z0, x0 + f, t + .04, z1, { tint: frame }); box('lacquer', x1 - f, -.04, z0, x1 + .04, t + .04, z1, { tint: frame }); box('lacquer', x0 - .16, -.05, z1 - .03, x1 + .16, t + .05, z1 + .14, { tint: frame, grain: 0 }); box('timber', x0, 0, z0 - .02, x1, t, z0 + .045, { tint: COL.beam, grain: 0 });
  const W = (x1 - x0 - 2 * f) / leaves, H = z1 - z0 - .08; for (const s of leaves === 2 ? [-1, 1] : [-1]) at(s < 0 ? x0 + f : x1 - f, t, z0 + .05, () => { box('boards', .01, -.05, 0, W, 0, H, { tint, grain: 2 }); for (const z of [.22, H - .3]) box('timber', .03, -.0, z, W - .03, .035, z + .1, { tint: COL.beam, grain: 0 }); if (ring) trim(() => mask(W - .16, -.05, H * .5, .8)); }, { angle: (s < 0 ? 1 : -1) * open, mirror: s > 0 });
}
/** a bronze beast mask with a ring */
export function mask(x, y, z, s = 1) { at(x, y, z, () => { plate('bronze', [[-.1, .08], [-.075, .13], [-.03, .09], [0, .12], [.03, .09], [.075, .13], [.1, .08], [.085, -.02], [.03, -.1], [-.03, -.1], [-.085, -.02]].map(p => [p[0] * s, p[1] * s]), -.02, .024); for (const q of [-1, 1]) rod('bronze', [q * .04 * s, -.02, .035 * s], [q * .04 * s, -.04, .035 * s], .018 * s, { r1: .006, sides: 7 }); let l = null; for (let i = 0; i <= 12; i++) { const a = i / 12 * 6.283, p = [Math.sin(a) * .075 * s, -.032, -.1 * s + Math.cos(a) * .075 * s]; if (l) rod('bronze', l, p, .01 * s, { sides: 5, cap: false }); l = p; } }); }
/** the bronze sleeves that held the wall timbers of a palace together */
export const sleeve = (x0, x1, y, z, h = .13) => trim(() => { box('bronze', x0, y - .015, z - h / 2, x1, y + .02, z + h / 2, { r: .004 }); const n = Math.max(1, Math.round((x1 - x0) / .16)); for (let i = 0; i < n; i++) { const x = mix(x0, x1, (i + .5) / n); rod('bronze', [x, y - .015, z], [x, y - .035, z], .03, { r1: .012, sides: 4, flat: true }); } });

// ---- roofs
/** one side of a roof. A, B: the ends of the eave, left and right from outside; il, ir: how far the top begins later on the left and right; up: from the eave to the top */
function side(A, B, up, il, ir, { straw = false, tint = COL.tile, rafters = true, disc = 'eave cloud', wood = COL.beam, under = 'boards' } = {}) {
  const E = sub(B, A), W = len(E), e = unit(E), L = len(up), n = unit(cross(e, up)), N = n[2] < 0 ? n.map(v => -v) : n, P = (x, t, h = 0) => [A[0] + e[0] * x + up[0] * t + N[0] * h, A[1] + e[1] * x + up[1] * t + N[1] * h, A[2] + e[2] * x + up[2] * t + N[2] * h], X = (b, t) => mix(il * t, W - ir * t, b), cols = Math.max(2, Math.ceil(W / 1.1)), rows = Math.max(2, Math.ceil(L / 1.1)), top = x => Math.min(1, il > .01 ? x / il : 1, ir > .01 ? (W - x) / ir : 1);
  if (straw) { const H = .26, wob = (x, t) => .045 * Math.sin(x * 2.1 + t * 7 + A[0]) + .03 * Math.sin(x * 6.3 - t * 11); sheet('thatch', (t, b) => { const x = X(b, t); return P(x, t, H + wob(x, t)); }, rows * 2, cols * 2, { tint, uv: (t, b) => [X(b, t), t * L] }); sheet('thatch', (a, b) => { const x = b * W, p = P(x, -.05 * a * (1 + Math.sin(x * 11) * .7), H * (1 - a) + wob(x, 0) * (1 - a)); return p; }, 2, cols * 4, { tint, k: .7, both: true, uv: (a, b) => [b * W, a * .3] }); }
  else { sheet('tile', (t, b) => P(X(b, t), t, .05), rows, cols, { tint, k: .72, normal: () => N, uv: (t, b) => [X(b, t), t * L] }); const m = Math.max(1, Math.round(W / .4)), p = W / m; for (let i = 0; i < m; i++) { const x = (i + .5) * p, T = top(x); if (T * L < .15) continue; const q = Math.max(1, Math.round(T * L / 2)), off = Math.floor(rnd() * 6) * .4; sheet('tile', (a, b) => { const g = Math.PI * b; return add(P(x, a * T, .04 + .085 * Math.sin(g)), e, -.088 * Math.cos(g)); }, q, 5, { tint, k: U(.92, 1.12), normal: (a, b) => { const g = Math.PI * b; return add(N.map(v => v * Math.sin(g)), e, -Math.cos(g)); }, uv: (a, b) => [off + b * .36, a * T * L] }); if (disc) trim(() => roundel(disc, add(P(x, 0, .075), unit(up), -.012), unit([-up[0], -up[1], 0]), .088, { sides: 10 })); }
    sheet('tile', (a, b) => P(b * W, 0, mix(-.01, .055, a)), 1, cols, { tint, k: .6, flip: true, uv: (a, b) => [b * W, a * .1] }); }
  sheet(under, (t, b) => P(X(b, t), t, -.004), rows, cols, { flip: true, normal: () => N, tint: straw ? '#8a7448' : COL.raw, uv: (t, b) => [t * L, X(b, t)] }); beam('timber', P(0, .004, -.05), P(W, .004, -.05), .07, .1, { tint: wood });
  if (rafters) trim(() => { const m = Math.max(2, Math.round(W / .42)); for (let i = 0; i < m; i++) { const x = (i + .5) * W / m, T = top(x); if (T * L > .3) rod('timber', P(x, .015, -.055), P(x, T, -.055), .042, { sides: 5, tint: wood, cap: true }); } });
}
/** a roof that runs round a building between its lower and its upper storey: outer walls o, inner walls i, both [x0, y0, x1, y1]; z: top of the lower wall */
export function skirt(o, i, z, { over = .9, slope = .48, tint, disc } = {}) { const [a, b, c, d] = [o[0] - over, o[1] - over, o[2] + over, o[3] + over], ze = z - over * slope, H = (i[1] - b) * slope, q = { tint: tint || COL.tile, disc }, l = i[0] - a, r = c - i[2], f = i[1] - b, k = d - i[3]; side([a, b, ze], [c, b, ze], [0, f, H], l, r, q); side([c, d, ze], [a, d, ze], [0, -k, H], r, l, q); side([a, d, ze], [a, b, ze], [l, 0, H], k, f, q); side([c, b, ze], [c, d, ze], [-r, 0, H], f, k, q); for (const [p, e] of [[[a, b], [i[0], i[1]]], [[c, b], [i[2], i[1]]], [[a, d], [i[0], i[3]]], [[c, d], [i[2], i[3]]]]) ridge([p[0], p[1], ze + .03], [e[0], e[1], ze + H], .7, { tint: q.tint, ends: false }); return ze + H; }
/** ridge tiles laid in courses with half round ones on top; the end shows a big half disc */
export function ridge(a, b, s = 1, { tint = COL.tile, ends = true, disc = 'eave whirl' } = {}) {
  const u = unit(sub(b, a)); for (const [w, z] of [[.3, .02], [.24, .13], [.19, .23]]) beam('tile', add(a, [0, 0, 1], z * s), add(b, [0, 0, 1], z * s), w * s, .1 * s, { tint, k: .85, r: .012 }); rod('tile', add(a, [0, 0, 1], .29 * s), add(b, [0, 0, 1], .29 * s), .1 * s, { sides: 9, tint }); if (ends) for (const [p, q] of [[a, -1], [b, 1]]) { const c = add(p, u, q * .03); trim(() => roundel(disc, add(c, [0, 0, 1], .17 * s), u.map(v => v * q), .2 * s, { sides: 14 })); }
}
/** a roof over the box x0..x1, y0..y1 whose walls end at z. kind: 'gable', 'hip', 'straw'. Gives the height of its ridge */
export function roof(x0, y0, x1, y1, z, { kind = 'gable', over = .85, out = .5, slope = .48, tint, gable = ['daub', COL.mud], disc, rafters = true, s = 1, t = .22 } = {}) {
  const D = y1 - y0, hip = kind === 'hip', straw = kind === 'straw', H = (D / 2 + over) * slope, ze = z - over * slope, zr = ze + H, a = x0 - (hip ? over : out), b = x1 + (hip ? over : out), c = y0 - over, d = y1 + over, m = (y0 + y1) / 2, o = { straw, tint: tint || (straw ? '#8f7a4a' : COL.tile), disc, rafters }, k = hip ? Math.min((b - a) / 2 - .01, D / 2 + over) : 0, up = [0, (d - c) / 2, H];
  side([a, c, ze], [b, c, ze], up, k, k, o); side([b, d, ze], [a, d, ze], [0, -up[1], H], k, k, o); const R0 = [a + k, m, zr], R1 = [b - k, m, zr];
  if (hip) { const uw = [k, 0, H]; side([a, d, ze], [a, c, ze], uw, up[1], up[1], o); side([b, c, ze], [b, d, ze], [-k, 0, H], up[1], up[1], o); for (const [p, q] of [[[a, c], R0], [[a, d], R0], [[b, c], R1], [[b, d], R1]]) ridge([p[0], p[1], ze + .03], q, .72 * s, { tint: o.tint, ends: false }); ridge(R0, R1, s, { tint: o.tint }); }
  else { if (straw) { for (const q of [-1.6, -.8, 0, .8, 1.6]) rod('thatch', [a - .04, m + q * .14, zr + .31 - q * q * .035], [b + .04, m + q * .14, zr + .31 - q * q * .035], .12, { sides: 8, tint: o.tint, k: .9 }); trim(() => { for (let x = a + .35; x < b; x += .95) { for (const q of [-1, 1]) rod('timber', [x, m + q * .5, zr + .1], [x + .06, m - q * .12, zr + .52], .025, { sides: 5, tint: COL.raw }); } }); } else ridge([a, m, zr], [b, m, zr], s, { tint: o.tint });
    for (const x of [a + .02, b - .02]) for (const [q, y] of [[1, c], [-1, d]]) beam('timber', [x, y, ze + .0], [x, m, zr + .0], .05, .2, { tint: COL.beam }); if (gable) for (const [x, q, back] of [[x0, -1, 0], [x1, 1, 0], [x0 + t, 1, 1], [x1 - t, -1, 1]]) at(x, y0, 0, () => face(gable, 0, D, z - .02, zr - .02, 0, { back: q < 0, top: y => z - .02 + slope * Math.min(y, D - y) }), { turn: 1 }); }
  return zr;
}
/** the frame under a roof: tie beams, short posts, purlins, at the lines xs */
export function frame(xs, y0, y1, z, zr, { tint = COL.beam, r = .1, slope = .48 } = {}) {
  const m = (y0 + y1) / 2, D = y1 - y0; for (const x of xs) { rod('timber', [x, y0 + .14, z - .04], [x, y1 - .14, z - .04], r * 1.15, { sides: 9, tint }); rod('timber', [x, m, z + .05], [x, m, zr - .16], r * .8, { sides: 8, tint }); const h = slope * D * .25; if (D > 3.4) { for (const y of [y0 + D * .25, y1 - D * .25]) rod('timber', [x, y, z + .05], [x, y, z + h - .1], r * .7, { sides: 7, tint }); rod('timber', [x, y0 + D * .2, z + h - .12], [x, y1 - D * .2, z + h - .12], r * .8, { sides: 8, tint }); } }
  const a = Math.min(...xs), b = Math.max(...xs); return [a, b];
}
export const purlins = (x0, x1, y0, y1, z, zr, { slope = .48, tint = COL.beam, r = .085 } = {}) => { const m = (y0 + y1) / 2, D = y1 - y0; for (const [y, h] of [[m, zr - z - .15], ...(D > 3.4 ? [[y0 + D * .25, slope * D * .25 - .14], [y1 - D * .25, slope * D * .25 - .14]] : [])]) rod('timber', [x0, y, z + h], [x1, y, z + h], r, { sides: 8, tint }); };
/** a board with seal characters over a door */
export function board(name, x, y, z, w) { const h = name.length > 0 ? w * .588 : w; void h; const R = SIGN[name] ?? 1.7, H = w / R; at(x, y, z, () => { box('lacquer', -w / 2 - .05, 0, -H / 2 - .05, w / 2 + .05, .06, H / 2 + .05, { tint: COL.black }); picture('sign ' + name, -w / 2, w / 2, -H / 2, H / 2, -.004, { rough: .6 }); }); }
const SIGN = Object.fromEntries('stable granary jail garrison wine lacquer iron weaver potter healer butcher'.split(' ').map(n => [n, .95]));
/** a plain black banner on a pole; the Qin held black in honour. No writing is known on Qin flags */
export function banner(x, y, z, H = 6.4, { w = 1.0, h = 3.1 } = {}) { pot('stone', x, y, z - .1, [[.3, 0], [.28, .35], [.16, .42]], { sides: 10 }); solid(x - .22, y - .22, x + .22, y + .22, z, z + 2); rod('lacquer', [x, y, z + .2], [x, y, z + H], .055, { r1: .035, sides: 8, tint: COL.red }); rod('lacquer', [x - .1, y - .07, z + H - .3], [x + w + .15, y - .07, z + H - .3], .025, { sides: 6, tint: COL.red }); pot('bronze', x, y, z + H, [[.04, 0], [.07, .05], [.05, .12], [.02, .3]], { sides: 8 }); for (const s of [-1, 1]) painted('banner', (a, b) => [x + .06 + (s < 0 ? a : 1 - a) * w, y - .07 + s * .004, z + H - .32 - b * h], 4, 10, { wave: 1, normal: () => [0, s, 0] }); }
