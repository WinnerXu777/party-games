// Houses and towers, put together from parts.js. A house stands with its front at the south, on y = 0, its middle on x = 0, and goes in to y = d.
import { sheet, box, beam, rod, floor, solid, room, trim, tiny, at, mix, U, rnd, pick, picture } from './kit.js';
import { wall, platform, column, bracket, band, lattice, doors, hip, gable, stairs, rail, deck, nameBoard, RED, DEEP, BLACK, WOOD, WHITE, CREAM, GREY, PALE } from './parts.js';

/** how far a wall goes on behind the brackets, up to the roof */
export const riseOf = (b, jut = 0) => b ? 0.62 * b + 0.12 + (jut ? 0.3 + jut * 0.55 : 0) : 0.1;
/** one side of a house: bays between columns. S wall, W barred window, X lozenge window, H small high window, D double door, G open passage, C open over a counter, O open, N nothing at all */
export function side(W, code, z, h, { out = ['plaster', WHITE], inn = ['plaster', CREAM], col = RED, r = 0.16, brackets = 0, jut = 0, ring = true, studs = 0, mural = null, strips = true, high = 0, eight = false, paint = 'band red', cols = true, base = true, doorH = 2.5, doorW = 1.9, ends = true, colTint = null, leaf = DEEP, up = 0 } = {}) {
  const n = code.length, b = W / n, t = 0.2, holes = [], X = i => -W / 2 + i * b, top = z + h, hb = riseOf(brackets, jut);
  [...code].forEach((c, i) => { const a = X(i), e = X(i + 1), m = (a + e) / 2, dw = Math.min(b - 2 * r - 0.1, doorW) / 2, dh = Math.min(h - 0.35, doorH);
    if (c === 'W' || c === 'X') holes.push([a + r + 0.2, e - r - 0.2, z + 0.92, top - 0.55, c]); else if (c === 'H') holes.push([m - Math.min(0.6, b * 0.28), m + Math.min(0.6, b * 0.28), top - 1.35, top - 0.6, c]); else if (c === 'D') holes.push([m - dw, m + dw, z, z + dh, c]); else if (c === 'G') holes.push([a + r + 0.02, e - r - 0.02, z, top - 0.32, c]); else if (c === 'C') holes.push([a + r + 0.02, e - r - 0.02, z + 0.86, top - 0.32, c]); else if (c === 'O' || c === 'N') holes.push([a, e, z, top - 0.32, c]); });
  at(0, -t / 2, 0, () => { wall(-W / 2, W / 2, z, top + hb, t, { holes, out, inn }); if (up > hb) sheet(inn[0], (a, q) => [mix(-W / 2, W / 2, q), t, mix(top + hb, top + up, a)], 1, n * 2, { tint: inn[1], normal: () => [0, 1, 0], uv: (a, q, p) => [p[0], p[2]] });
    for (const h of holes) { if (h[4] === 'W' || h[4] === 'X' || h[4] === 'H') lattice(h[0], h[1], h[2], h[3], t, { kind: h[4] === 'X' ? 'lozenge' : 'bars', tint: col }); if (h[4] === 'D') doors(h[0], h[1], h[2], h[3], t, { frame: col, ring, studs, tint: leaf }); if (h[4] === 'C') { box('boards', h[0] - 0.02, -0.28, h[2] - 0.06, h[1] + 0.02, t + 0.3, h[2] + 0.02, { tint: PALE, grain: 0 }); trim(() => { for (let x = h[0]; x < h[1]; x += 0.5) box('timber', x, -0.05, h[3] - 0.02, x + 0.06, 0.02, h[3] + 0.3, {}); }); } } });
  if (cols) for (let i = ends ? 0 : 1; i < (ends ? n : n); i++) if (!(code[i] === 'N' && code[i - 1] === 'N')) column(X(i), 0, z, top, r, { tint: colTint || col, eight, base });
  box('lacquer', -W / 2, -0.15, top - 0.32, W / 2, 0.15, top - 0.02, { tint: col, grain: 0 }); trim(() => band(paint, -W / 2 + 0.1, W / 2 - 0.1, top - 0.29, top - 0.05, -0.153));
  if (strips) for (let i = 0; i < n; i++) if ('SWXH'.includes(code[i])) { for (const q of code[i] === 'S' ? [0.9, h * 0.58] : [0.84]) box('timber', X(i) + r, -0.135, z + q - 0.06, X(i + 1) - r, -0.08, z + q + 0.06, { tint: col === RED ? '#64251c' : col, grain: 0 }); }
  if (brackets) for (let i = 0; i < n + 1; i++) { if (i === n && !ends) continue; bracket(X(i), -0.13, top - 0.02, brackets, { out: jut, tint: col }); if (i < n && b > 2.6) trim(() => { beam('lacquer', [(X(i) + X(i + 1)) / 2 - 0.3, -0.11, top], [(X(i) + X(i + 1)) / 2, -0.11, top + 0.4 * brackets], 0.1, 0.13, { tint: col }); beam('lacquer', [(X(i) + X(i + 1)) / 2 + 0.3, -0.11, top], [(X(i) + X(i + 1)) / 2, -0.11, top + 0.4 * brackets], 0.1, 0.13, { tint: col }); }); }
  if (brackets && jut) beam('lacquer', [-W / 2 - 0.3, -0.13 - jut, top + 0.62 * brackets + 0.28], [W / 2 + 0.3, -0.13 - jut, top + 0.62 * brackets + 0.28], 0.18, 0.18, { tint: col });
  return hb;
}
/** the four sides around a box, codes = [front, right, back, left] */
export function sides(w, d, codes, z, h, o = {}) { side(w, codes[0], z, h, o); at(w / 2, d / 2, 0, () => side(d, codes[1], z, h, { ...o, ...o.flank }), { turn: 1 }); at(0, d, 0, () => side(w, codes[2], z, h, { ...o, ...o.flank }), { turn: 2 }); at(-w / 2, d / 2, 0, () => side(d, codes[3], z, h, { ...o, ...o.flank }), { turn: 3 }); }

/** the roof over a box w x d whose walls end at height z */
export function cover(w, d, z, { kind = 'hip', over = 1.1, slope = 0.52, q = 0.78, frame = true, n = 3, bird = false, size = 0.8, fill, tint, ...more } = {}) {
  const z0 = z - over * slope + 0.12, half = Math.min(w, d) / 2 + over, z1 = z0 + (d / 2 + over) * slope, o = [-w / 2 - over, -over, w / 2 + over, d + over];
  if (kind === 'hip') { const k = Math.min(w / 2 + over, (d / 2 + over) * q); hip(o, z0, [-w / 2 - over + k, d / 2, w / 2 + over - k, d / 2], z1, { ridgeSize: size, bird, tint, ...more }); }
  else gable([-w / 2 - (more.side ?? 0.55), -over, w / 2 + (more.side ?? 0.55), d + over], z0, z1, { walls: Object.assign([-w / 2, w / 2], { y0: 0, y1: d, z: z }), fill, ridgeSize: size, straw: kind === 'straw', tint, ...more });
  const kk = kind === 'hip' ? Math.min(w / 2 + over, (d / 2 + over) * q) : 0, end = zz => kk ? w / 2 + over - kk * (zz - z0) / (z1 - z0) - 0.25 : w / 2, e1 = kk ? w / 2 + over - kk : w / 2 + 0.1, e2 = Math.min(w / 2, end(z + (z1 - z) * 0.45 + 0.24));
  if (frame) { box('timber', -e1, d / 2 - 0.1, z1 - 0.42, e1, d / 2 + 0.1, z1 - 0.2, { grain: 0, tint: WOOD }); for (let i = 1; i < n; i++) { const x = -w / 2 + i * w / n; if (Math.abs(x) > e1 + 0.05) { box('timber', x - 0.13, 0, z - 0.42, x + 0.13, d, z - 0.08, { grain: 1, tint: WOOD }); continue; } box('timber', x - 0.13, 0, z - 0.42, x + 0.13, d, z - 0.08, { grain: 1, tint: WOOD }); box('timber', x - 0.09, d / 2 - 0.09, z - 0.08, x + 0.09, d / 2 + 0.09, z1 - 0.4, { tint: WOOD }); const m = (z1 - z) * 0.45; box('timber', x - 0.09, d * 0.25, z + m - 0.12, x + 0.09, d * 0.75, z + m + 0.08, { grain: 1, tint: WOOD }); for (const y of [0.27, 0.73]) box('timber', x - 0.08, d * y - 0.08, z - 0.08, x + 0.08, d * y + 0.08, z + m - 0.1, { tint: WOOD }); } for (const y of [0.25, 0.75]) box('timber', -e2, d * y - 0.08, z + (z1 - z) * 0.45 + 0.08, e2, d * y + 0.08, z + (z1 - z) * 0.45 + 0.24, { grain: 0, tint: WOOD }); }
  return z1;
}
/** a whole house of one storey */
export function house({ w, d, h = 3, base = 0.36, apron = 0.9, codes, name, note = '', inside, board, boardW = 1.7, roof = {}, stepW = 2.4, steps = null, floorOf = 'brick', plinth = 'ashlar', back = false, lamps, ...o }) {
  platform(-w / 2 - apron, -apron, w / 2 + apron, d + apron, 0, base, { top: floorOf, m: plinth, topTint: o.topTint }); const run = Math.max(0.35, base * 1.7), n = steps ?? 1;
  const st = () => stairs(-stepW / 2, stepW / 2, -apron - run, -apron, 0, base, { m: base > 0.45 ? 'slab' : 'stone', step: 0.18, cheeks: base > 0.45, tint: '#94917f' }); if (n) st(); if (back) at(0, d, 0, st, { turn: 2 });
  sides(w, d, codes, base, h, o); const hb = riseOf(o.brackets, o.jut), z1 = cover(w, d, base + h + hb, { n: codes[0].length, over: 1.1 + (o.jut || 0) * 0.8, ...roof });
  if (board) trim(() => nameBoard(board, 0, -0.32 - (o.jut ? 0.1 : 0), base + h - 0.05 + (o.brackets ? 0.2 : 0), boardW)); if (name) room(name, note, -w / 2, -0.1, w / 2, d + 0.1, base, z1);
  if (inside) at(0, 0, base, () => tiny(() => inside({ w, d, h, z1: z1 - base }))); return { top: z1, floor: base };
}

/** a tower of several floors. levels: [{ h: floor to floor, codes, inside, name, note }]; each floor is a little smaller by step. A stair goes up at the back wall */
export function tower({ w, d, base = 0.6, apron = 0.8, levels, step = 0.35, over = 1.15, balcony = 0.75, skirt = true, roof = {}, stepW = 2, floorOf = 'brick', plinth = 'ashlar', board, stairW = 1.05, ...o }) {
  platform(-w / 2 - apron, -apron, w / 2 + apron, d + apron, 0, base, { top: floorOf, m: plinth }); if (stepW) stairs(-stepW / 2, stepW / 2, -apron - Math.max(0.35, base * 1.7), -apron, 0, base, { m: base > 0.45 ? 'slab' : 'stone', cheeks: base > 0.45, tint: '#94917f' });
  let z = base, y0 = 0, W = w, D = d, hole = null;
  levels.forEach((l, i) => { const last = i === levels.length - 1, sk = l.skirt ?? skirt, L = { ...o, ...l.o }, next = levels[i + 1], hc = last ? l.h : l.h - (sk ? Math.max(0.95, next.balcony ?? balcony ? riseOf(L.brackets, L.jut) + 0.3 : 0) : 0.3);
    at(0, y0, 0, () => { sides(W, D, l.codes, z, hc, { ...L, base: i === 0, up: last ? 0 : l.h - hc - 0.1 }); const hb = riseOf(L.brackets, L.jut); if (l.name) room(l.name, l.note || '', -W / 2, -0.1, W / 2, D + 0.1, z, z + l.h);
      if (l.board) trim(() => nameBoard(l.board, 0, -0.32, z + hc - 0.1, l.boardW || 1.6));
      if (!last) { const Z = z + l.h, H = l.h, lane = d - step * (levels.length - 1) - 0.3 - stairW - (i % 2) * (stairW + 0.12) - y0, run = H * 0.98, m = i % 2 ? -1 : 1, xs = -W / 2 + 0.35 + step, xe = xs + run, cut = xs + run * (1 - 2.15 / H);
        at(0, 0, 0, () => { at(0, lane, 0, () => stairs(-stairW, 0, xs, xe, z, Z, { m: 'boards', tint: WOOD, step: 0.2 }), { turn: 3 }); }, { mirror: m > 0 });
        const h = m > 0 ? [-xe, lane - 0.0, -cut, lane + stairW] : [cut, lane, xe, lane + stairW], b = next.balcony ?? (sk ? balcony : 0), s = step - b;
        deck(-W / 2 + s, s, W / 2 - s, D - s, Z, { hole: h }); trim(() => { rail([h[0], h[1] - 0.04], [h[2], h[1] - 0.04], Z, { knob: false }); const e = m > 0 ? h[2] : h[0]; rail([e, h[1]], [e, h[3]], Z, { knob: false }); if (i % 2 || step) rail([h[0], h[3] + 0.04], [h[2], h[3] + 0.04], Z, { knob: false }); });
        if (b) { const e = step - b + 0.08, a = -W / 2 + e, c = W / 2 - e, f = D - e; for (const [p, q, n] of [[[a, e], [c, e], 'front'], [[c, e], [c, f], 'right'], [[c, f], [a, f], 'back'], [[a, f], [a, e], 'left']]) { if (next.gap === n) { const m = (e + f) / 2; rail(p, [p[0], m + (p[1] < m ? -1.4 : 1.4)], Z); rail([p[0], m + (q[1] < m ? -1.4 : 1.4)], q, Z); } else rail(p, q, Z, { kind: l.railKind || 'bars' }); } for (let k = 0; k <= 3; k++) trim(() => { for (const y of [0, D]) box('lacquer', mix(a, c, k / 3) - 0.08, y ? D - step - 0.1 : s - 0.02, Z - 0.42, mix(a, c, k / 3) + 0.08, y ? D - s + 0.02 : step + 0.1, Z - 0.18, { tint: RED, grain: 1 }); }); }
        if (sk) hip([-W / 2 - over, -over, W / 2 + over, D + over], z + hc + hb - over * 0.5 + 0.1, [-W / 2 + step * 0.6, step * 0.6, W / 2 - step * 0.6, D - step * 0.6], z + hc + hb + 0.18, { ridgeSize: 0.6, top: false, tint: roof.tint }); }
      else cover(W, D, z + hc + hb, { n: Math.max(2, l.codes[0].length), over: over + 0.1, size: 0.75, ...roof });
      if (l.inside) at(0, 0, z, () => tiny(() => l.inside({ w: W, d: D, h: hc }))); });
    z += l.h; y0 += step; W -= 2 * step; D -= 2 * step; });
  return z;
}
