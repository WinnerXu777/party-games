// What cannot be seen need not be drawn. Every solid wall higher than a grown person (the blocks one cannot walk through) hides what is behind it, up to the line from the eye over its top.
// The circle round the eye is cut into BINS directions; each remembers how high the walls on that side reach. The walls are gone through from near to far, and every piece of the city is asked when its own distance comes.
const BINS = 1024, TAU = Math.PI * 2, K = BINS / TAU;
/** slim: a wall is taken a little smaller than it is, because the block that stops a walker is often wider than what one sees. blocks: { x0, y0, x1, y1, z0, z1 } */
export function sight(blocks, { high = 2.3, long = 1, part = 4, slim = .25 } = {}) {
  const X = [], Y = [], U = [], V = [], Z = []; for (let b of blocks) { if ((b.hide ?? b.z1) - b.z0 < high || Math.max(b.x1 - b.x0, b.y1 - b.y0) < long) continue; const l = Math.max(slim, b.lean || 0), e = Math.min(l, (b.x1 - b.x0) * .3), g = Math.min(l, (b.y1 - b.y0) * .3); b = { ...b, x0: b.x0 + e, x1: b.x1 - e, y0: b.y0 + g, y1: b.y1 - g }; const w = b.x1 - b.x0, d = b.y1 - b.y0; const n = Math.max(1, Math.ceil(w / part)), m = Math.max(1, Math.ceil(d / part)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { X.push(b.x0 + w * i / n); U.push(b.x0 + w * (i + 1) / n); Y.push(b.y0 + d * j / m); V.push(b.y0 + d * (j + 1) / m); Z.push(b.hide ?? b.z1); } }
  const n = X.length, far = new Float32Array(n), top = new Float32Array(BINS), steps = new Float32Array(BINS * 16), many = new Uint8Array(BINS), inside = (x, y, x0, y0, x1, y1) => x > x0 && x < x1 && y > y0 && y < y1;
  /** the directions between which a box lies: [first, how many], in bins */
  const span = (x, y, x0, y0, x1, y1) => { const c = Math.atan2((y0 + y1) / 2 - y, (x0 + x1) / 2 - x); let a = 0, b = 0; for (let i = 0; i < 4; i++) { let d = Math.atan2((i & 2 ? y1 : y0) - y, (i & 1 ? x1 : x0) - x) - c; if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU; if (d < a) a = d; if (d > b) b = d; } return [(c + a + TAU) * K, (c + b + TAU) * K]; };
  /** list: pieces with a box b; sets hid on each. p: the eye. Pieces nearer than `near` are never hidden */
  function look(list, p, near = 12, reach = 90) {
    const { x, y, z } = p, walls = []; eye = [x, y, z]; top.fill(-9); many.fill(0); for (let i = 0; i < n; i++) { const a = Math.max(Math.abs(X[i] - x), Math.abs(U[i] - x)), b = Math.max(Math.abs(Y[i] - y), Math.abs(V[i] - y)); far[i] = Math.hypot(a, b); if (far[i] < reach && !inside(x, y, X[i] - .1, Y[i] - .1, U[i] + .1, V[i] + .1)) walls.push(i); } walls.sort((a, b) => far[a] - far[b]);
    const ask = []; for (const o of list) { o.hid = false; const b = o.b; if (!b) continue; const a = Math.max(b.min.x - x, 0, x - b.max.x), c = Math.max(b.min.y - y, 0, y - b.max.y); o.away = Math.hypot(a, c); if (o.away > near) ask.push(o); } ask.sort((a, b) => a.away - b.away);
    let w = 0; const wall = i => { const h = Z[i] - z, d = h > 0 ? far[i] : Math.max(.3, Math.hypot(Math.max(X[i] - x, 0, x - U[i]), Math.max(Y[i] - y, 0, y - V[i]))), s = h / d, [a, b] = span(x, y, X[i], Y[i], U[i], V[i]); for (let k = Math.ceil(a - .01); k <= b + .01; k++) { const q = k & BINS - 1; if (top[q] >= s) continue; top[q] = s; const c = many[q] < 8 ? many[q]++ : 7; steps[q * 16 + c * 2] = far[i]; steps[q * 16 + c * 2 + 1] = s; } };
    for (const o of ask) {
      while (w < walls.length && far[walls[w]] <= o.away) wall(walls[w++]);
      const b = o.b, h = b.max.z - z, s = h / (h > 0 ? o.away : Math.hypot(Math.max(x - b.min.x, b.max.x - x), Math.max(y - b.min.y, b.max.y - y))), [a, c] = span(x, y, b.min.x, b.min.y, b.max.x, b.max.y); let hid = true; for (let k = Math.floor(a); k <= c + 1 && hid; k++) if (top[k & BINS - 1] < s) hid = false; o.hid = hid; }
    while (w < walls.length) wall(walls[w++]);
  }
  let eye = null;
  /** is somebody at x, y whose head is at z behind a wall, as the last look() saw it? */
  look.behind = (x, y, z, r = .5) => {
    if (!eye) return false; const dx = x - eye[0], dy = y - eye[1], d = Math.hypot(dx, dy); if (d < 8) return false; const a = (Math.atan2(dy, dx) + TAU) * K, w = r / d * K, s = (z - eye[2]) / d; for (const k of [a - w, a, a + w]) { const q = Math.round(k) & BINS - 1; let h = -9; for (let i = 0; i < many[q] && steps[q * 16 + i * 2] <= d; i++) h = steps[q * 16 + i * 2 + 1]; if (h < s) return false; } return true;
  };
  return look;
}
/** cuts the corners of a wide shape into squares, so that only those in view are drawn: gives back lists of corners */
export function squares(s, size = 36) { const { p, f, n } = s, M = new Map(); for (let i = 0; i < n; i += 3) { const a = f[i] * 3, b = f[i + 1] * 3, c = f[i + 2] * 3, k = Math.floor((p[a] + p[b] + p[c]) / 3 / size) * 1000 + Math.floor((p[a + 1] + p[b + 1] + p[c + 1]) / 3 / size); let l = M.get(k); if (!l) M.set(k, l = []); l.push(f[i], f[i + 1], f[i + 2]); } return [...M.values()].map(l => Uint32Array.from(l)); }
