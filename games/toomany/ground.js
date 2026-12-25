/* Where one can stand in each region, for the rules: the same ground, tables and walls as in the model (walk.json), so that the ghost walks round things instead of through them.
   The list below is written by `node tools/toomany-ground.js`, never by hand; test-tasks.js says when it is out of date.
   walk: [x0, y0, x1, y1]; solid: [x, y, radius] or [x0, y0, x1, y1] */
(function (root) {
  "use strict";
  const GROUND = {"stage":{"walk":[[-10.3,-10.9,10.3,4.9],[-1.9,-16,1.9,-10.3],[-1.2,3.5,1.2,5.3],[-3.95,5,3.95,10.2],[4.7,4.5,9.9,10.5],[-9.9,4.5,-4.7,10.5],[9.8,1,24.5,2.6],[-24.5,1,-9.8,2.6]],"solid":[[-4.45,4.8,-1.4,5.3],[1.4,4.8,4.45,5.3],[-4.15,5.25,0.4],[-4.15,10.25,0.4],[4.15,5.25,0.4],[4.15,10.25,0.4],[0,8.7,1.2],[-4.7,5,-4.4,11],[-10.8,5,-10.3,11],[4,5,4.7,11],[10.3,5,10.8,11],[-7.2,6.6,0.85],[-8.9,6.2,0.75],[7.3,6.6,0.95],[-9.3,9.6,0.6],[9.3,9.6,0.6],[-6.4,-0.2,1.05],[-3.2,-0.2,1.05],[0,-0.2,1.05],[3.2,-0.2,1.05],[6.4,-0.2,1.05],[-4.8,-3.6,1.05],[-1.6,-3.6,1.05],[1.6,-3.6,1.05],[4.8,-3.6,1.05],[-2.62,3.72,0.55],[-9.08,-9.75,0.6],[-9.68,3.75,0.55],[2.62,3.72,0.55],[9.08,-9.75,0.6],[9.68,3.75,0.55],[-10.8,-11.1,-10.6,0.9],[-10.8,2.7,-10.6,4.6],[10.6,-11.1,10.8,0.9],[10.6,2.7,10.8,4.6],[-10.7,-11.3,-2.1,-11.1],[2.1,-11.3,10.7,-11.1],[-2.3,-11.2,0.4],[2.3,-11.2,0.4],[-14.5,-13.5,1.62],[-13,7.2,1.98],[-17,8.5,1.35],[14.5,-13.5,1.71],[13.4,7,1.98],[17.5,9,1.26],[-24,-10,1.53],[24,-11,1.44],[-11.8,-15.5,1.17],[11.8,-15.5,1.17],[-1.42,9.05,0.42],[-3.42,9.48,0.4],[-8.98,9.85,-5.75,11],[-9.6,8.58,0.18],[-1.62,3.12,-1.27,5],[-4.95,5.3,0.26],[-9.88,5.3,0.26],[-2.32,-10.58,0.22],[1.42,9.05,0.42],[3.42,9.48,0.4],[5.75,9.85,8.98,11],[9.6,8.58,0.18],[1.27,3.12,1.62,5],[4.95,5.3,0.26],[9.88,5.3,0.26],[2.32,-10.58,0.22],[-6.15,6,0.25],[-8.8,5.42,-7.9,5.84],[6.1,6.55,0.25],[8.55,7.25,0.25],[9,6.8,0.3]]}};
  const RADIUS = 0.28, CELL = 0.2, masks = {};
  const free = (k, x, y) => { const g = GROUND[k]; return !g || g.walk.some(r => x >= r[0] + 0.1 && x <= r[2] - 0.1 && y >= r[1] + 0.1 && y <= r[3] - 0.1) && !g.solid.some(c => (c.length === 3 ? Math.hypot(x - c[0], y - c[1]) < c[2] + RADIUS : x > c[0] - RADIUS && x < c[2] + RADIUS && y > c[1] - RADIUS && y < c[3] + RADIUS)); };
  const clear = (k, a, b) => { const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.1); for (let i = 1; i <= n; i++) if (!free(k, a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)) return false; return true; };
  function mask(k) {
    if (masks[k]) return masks[k]; const w = GROUND[k].walk, x0 = Math.min(...w.map(r => r[0])), y0 = Math.min(...w.map(r => r[1])), W = Math.ceil((Math.max(...w.map(r => r[2])) - x0) / CELL) + 1, H = Math.ceil((Math.max(...w.map(r => r[3])) - y0) / CELL) + 1, ok = new Uint8Array(W * H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) ok[j * W + i] = free(k, x0 + i * CELL, y0 + j * CELL) ? 1 : 0; return masks[k] = { x0, y0, W, H, ok };
  }
  /* Where to walk next to get from a to b: b itself when nothing is in between, otherwise the furthest point of the shortest way round that can be walked to straight. Null when there is no way. */
  function toward(k, a, b) {
    if (!GROUND[k] || clear(k, a, b)) return b; const { x0, y0, W, H, ok } = mask(k), at = c => ({ x: x0 + (c % W) * CELL, y: y0 + Math.floor(c / W) * CELL });
    const near = p => { const ci = Math.round((p.x - x0) / CELL), cj = Math.round((p.y - y0) / CELL); let best = -1, d = 1e9; for (let r = 0; r < 14 && (best < 0 || r * CELL < d + CELL); r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) { if (i < 0 || j < 0 || i >= W || j >= H || Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r || !ok[j * W + i]) continue; const e = Math.hypot(x0 + i * CELL - p.x, y0 + j * CELL - p.y); if (e < d) { d = e; best = j * W + i; } } return best; };
    const from = near(a), goal = near(b); if (from < 0 || goal < 0) return null; if (!free(k, a.x, a.y)) return at(from);      // it stands in something: out first
    const next = new Int32Array(W * H).fill(-1), line = [goal]; next[goal] = goal;
    for (let h = 0; h < line.length && next[from] < 0; h++) { const c = line[h], i = c % W; for (const e of [i ? c - 1 : -1, i < W - 1 ? c + 1 : -1, c - W, c + W]) if (e >= 0 && e < W * H && ok[e] && next[e] < 0) { next[e] = c; line.push(e); } }
    if (next[from] < 0) return null; let best = at(from); for (let c = from; ; c = next[c]) { const p = at(c); if (!clear(k, a, p)) { if (c !== from) break; } else best = p; if (c === goal) break; } return Math.hypot(best.x - a.x, best.y - a.y) > 0.01 ? best : at(next[from]);      // always at least one step on
  }
  const api = { GROUND, RADIUS, free, clear, toward };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TooManyGround = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
