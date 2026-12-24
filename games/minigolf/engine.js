/* Putt Garden (mini-golf): rules engine. Contract: games/minigolf/BRIEF.md. Pure functions, no DOM, no Math.random.
   A putt is simulated here with fixed 1/120 s steps (no randomness), so every phone and the server get the same path. The path is returned in
   view().lastShot so the page only has to animate it. Balls do not collide with each other. */
(function (root) {
"use strict";

const W = 100, H = 160, BALL_R = 1.6, DT = 1 / 120, MAX_STEPS = 3600, SAMPLE_EVERY = 4;
const SPEED_PER_POWER = 1.2, DECEL = 50, SAND_DECEL = 260, WALL_E = 0.75, BUMPER_E = 1.1, BUMPER_MIN = 35, CUP_SPEED = 55, STOP_SPEED = 1.5, MAX_STROKES = 8, SPEED_CAP = 150;
const clone = o => JSON.parse(JSON.stringify(o));
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;

function allCourses() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/courses.json").holes; } catch (e) {} }
  return (root.GameContent && root.GameContent["minigolf/courses"] && root.GameContent["minigolf/courses"].holes) || [];
}

/* ---------- course geometry ----------
   outline  the hole's own edge: a closed list of corner points (a hole without one is a plain w by h rectangle)
   sand, water, slope areas  a rectangle [x, y, w, h] or a list of corner points
   slopes   { area, push: [ax, ay] }: speed added per second while the ball is on it; always weaker than the grass, so a ball can stop there
   mills    { kind, at, len, blades, start, step }: blades fixed for one putt, turned `step` degrees by every stroke the player has on the hole */
const near0 = (p, x0, y0, ex, ey) => { const l2 = ex * ex + ey * ey || 1, t = Math.max(0, Math.min(1, ((p[0] - x0) * ex + (p[1] - y0) * ey) / l2)); return [x0 + t * ex, y0 + t * ey]; };
function inPoly(x, y, pts) {
  let hit = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit; }
  return hit;
}
const inArea = (x, y, a) => Array.isArray(a[0]) ? inPoly(x, y, a) : x >= a[0] && x <= a[0] + a[2] && y >= a[1] && y <= a[1] + a[3];
const outlineOf = c => { const w = c.w || W, h = c.h || H; return c.outline || [[0, 0], [w, 0], [w, h], [0, h]]; };
const edges = pts => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return [p[0], p[1], q[0], q[1]]; });
const HUB_R = 2.4;
function bladeSegs(m) {
  return Array.from({ length: m.blades }, (_, i) => { const a = (m.angle + i * 360 / m.blades) * Math.PI / 180; return [m.at[0], m.at[1], m.at[0] + Math.cos(a) * m.len, m.at[1] + Math.sin(a) * m.len]; });
}
const geoCache = new WeakMap();                                          // a course object is never changed once it is played on
function geometry(c) {
  let g = geoCache.get(c); if (g) return g;
  const outline = outlineOf(c), mills = c.mills || [];
  const segs = edges(outline).concat(c.walls || [], ...mills.map(bladeSegs)).map(w => ({
    x: w[0], y: w[1], ex: w[2] - w[0], ey: w[3] - w[1],
    x0: Math.min(w[0], w[2]) - BALL_R, x1: Math.max(w[0], w[2]) + BALL_R, y0: Math.min(w[1], w[3]) - BALL_R, y1: Math.max(w[1], w[3]) + BALL_R
  }));
  g = { outline, segs, hubs: mills.map(m => m.at), sand: c.sand || [], water: c.water || [], slopes: c.slopes || [], bumpers: c.bumpers || [] };
  geoCache.set(c, g); return g;
}

/* ---------- physics ---------- */
function simulate(course, from, angleDeg, power) {
  const a = angleDeg * Math.PI / 180, sp = Math.max(0, Math.min(100, power)) * SPEED_PER_POWER, cupR = course.cupRadius || 3.2, g = geometry(course);
  let x = from[0], y = from[1], vx = Math.cos(a) * sp, vy = Math.sin(a) * sp;
  const path = [[r1(x), r1(y)]], bounces = [], hits = []; let result = "rolled", step = 0;
  const hit = (kind, n) => { if (bounces.length < 40) { bounces.push([r1(x), r1(y)]); hits.push(n == null ? { i: path.length, kind } : { i: path.length, kind, n }); } };
  for (; step < MAX_STEPS; step++) {
    let speed = Math.hypot(vx, vy);
    if (speed < STOP_SPEED) break;
    for (const s of g.slopes) if (inArea(x, y, s.area)) { vx += s.push[0] * DT; vy += s.push[1] * DT; }
    speed = Math.hypot(vx, vy) || 1e-9;
    const sand = g.sand.some(r => inArea(x, y, r)), ns = Math.min(SPEED_CAP, Math.max(0, speed - (sand ? SAND_DECEL : DECEL) * DT)); vx *= ns / speed; vy *= ns / speed;
    const ox = x, oy = y; let touched = false;
    x += vx * DT; y += vy * DT;
    for (const w of g.segs) {
      if (x < w.x0 || x > w.x1 || y < w.y0 || y > w.y1) continue;
      const l2 = w.ex * w.ex + w.ey * w.ey || 1, t = Math.max(0, Math.min(1, ((x - w.x) * w.ex + (y - w.y) * w.ey) / l2)), cx = w.x + t * w.ex, cy = w.y + t * w.ey;
      let dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
      if (d < BALL_R) {
        touched = true;
        if (d < 1e-9) { dx = -w.ey; dy = w.ex; d = Math.hypot(dx, dy) || 1; } const nx = dx / d, ny = dy / d, vn = vx * nx + vy * ny;
        if (vn < 0) { vx -= (1 + WALL_E) * vn * nx; vy -= (1 + WALL_E) * vn * ny; hit("wall"); }
        x = cx + nx * BALL_R; y = cy + ny * BALL_R;
      }
    }
    for (const b of g.hubs) {
      const dx = x - b[0], dy = y - b[1], d = Math.hypot(dx, dy) || 1e-9, rr = HUB_R + BALL_R;
      if (d < rr) { touched = true; const nx = dx / d, ny = dy / d, vn = vx * nx + vy * ny; if (vn < 0) { vx -= (1 + WALL_E) * vn * nx; vy -= (1 + WALL_E) * vn * ny; hit("wall"); } x = b[0] + nx * rr; y = b[1] + ny * rr; }
    }
    for (const [bn, b] of g.bumpers.entries()) {
      let dx = x - b[0], dy = y - b[1], d = Math.hypot(dx, dy); const rr = b[2] + BALL_R;
      if (d < rr) {
        touched = true;
        if (d < 1e-9) { dx = 1; dy = 0; d = 1; } const nx = dx / d, ny = dy / d, vn = vx * nx + vy * ny;
        if (vn < 0) { vx -= (1 + BUMPER_E) * vn * nx; vy -= (1 + BUMPER_E) * vn * ny; const s2 = Math.hypot(vx, vy); if (s2 < BUMPER_MIN) { vx *= BUMPER_MIN / s2; vy *= BUMPER_MIN / s2; } hit("bumper", bn); }
        x = b[0] + nx * rr; y = b[1] + ny * rr;
      }
    }
    if (touched && !inPoly(x, y, g.outline)) { x = ox; y = oy; vx *= -WALL_E; vy *= -WALL_E; }   // squeezed between two edges: step back instead of slipping out
    if (g.water.some(r => inArea(x, y, r))) { result = "water"; path.push([r1(x), r1(y)]); break; }
    if (Math.hypot(x - course.cup[0], y - course.cup[1]) < cupR && Math.hypot(vx, vy) < CUP_SPEED) { result = "holed"; path.push([r1(course.cup[0]), r1(course.cup[1])]); break; }
    if (step % SAMPLE_EVERY === 0) path.push([r1(x), r1(y)]);
  }
  if (result === "rolled") path.push([r1(x), r1(y)]);
  const end = result === "holed" ? [course.cup[0], course.cup[1]] : result === "water" ? from.slice() : [r2(x), r2(y)];
  return { path, end, result, bounces, hits };
}

/* ---------- game flow ---------- */
function newGame(config) {
  const n = Math.max(1, Math.min(6, config.players | 0 || 1)), all = allCourses(), o = Object.assign({ holes: 9 }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const holes = [3, 6, 9].includes(+o.holes) ? Math.min(+o.holes, all.length) : Math.min(9, all.length);
  const s = { n, names, options: { holes, course: "garden" }, hole: 0, scorecard: Array.from({ length: n }, () => []), winner: null, lastShot: null };
  return startHole(s, 0);
}
function startHole(s, idx) {
  const c = allCourses()[idx], t = Object.assign({}, s, { hole: idx, phase: "aim" });
  t.balls = Array.from({ length: s.n }, () => c.tee.slice()); t.strokes = Array(s.n).fill(0); t.done = Array(s.n).fill(false); t.lastShot = null; t.turn = 0; return t;
}
const holeOf = s => allCourses()[s.hole];
/* the hole as player p meets it: every mill has turned one step for each stroke p has taken here, so all players get the same sequence */
function courseFor(s, p) {
  const c = holeOf(s); if (!c.mills || !c.mills.length) return c;
  const n = p == null ? 0 : s.strokes[p] || 0;
  return Object.assign({}, c, { mills: c.mills.map(m => Object.assign({}, m, { angle: (m.start + m.step * n) % 360 })) });
}
/* a blade that turns onto a resting ball pushes it aside; the ball stays put if there is no free spot next to it */
function clearOfMills(c, ball) {
  if (!c.mills || !c.mills.length) return ball;
  const g = geometry(c), gap = BALL_R + 0.05; let [x, y] = ball, moved = false;
  const over = () => {
    for (const w of g.segs) { const q = near0([x, y], w.x, w.y, w.ex, w.ey), d = Math.hypot(x - q[0], y - q[1]); if (d < BALL_R - 0.02) return { q, d, r: gap, n: [-w.ey, w.ex] }; }
    for (const b of g.hubs) { const d = Math.hypot(x - b[0], y - b[1]); if (d < HUB_R + BALL_R - 0.02) return { q: b, d, r: HUB_R + gap, n: [0, 1] }; }
    return null;
  };
  for (let k = 0; k < 12; k++) {
    const o = over(); if (!o) break; moved = true;
    const nx = o.d > 1e-6 ? (x - o.q[0]) / o.d : o.n[0] / Math.hypot(o.n[0], o.n[1]), ny = o.d > 1e-6 ? (y - o.q[1]) / o.d : o.n[1] / Math.hypot(o.n[0], o.n[1]);
    x = o.q[0] + nx * o.r; y = o.q[1] + ny * o.r;
  }
  if (!moved || over() || !inPoly(x, y, g.outline) || g.water.some(a => inArea(x, y, a))) return ball;
  return [r2(x), r2(y)];
}
const cupDist = (s, i) => Math.hypot(s.balls[i][0] - holeOf(s).cup[0], s.balls[i][1] - holeOf(s).cup[1]);
function nextPlayer(s, from) {                                           // the player farthest from the cup who is still playing (ties: first in seat order after the last shooter)
  let best = -1, bd = -1; for (let k = 1; k <= s.n; k++) { const i = (from + k) % s.n; if (s.done[i]) continue; const d = cupDist(s, i); if (d > bd + 1e-9) { bd = d; best = i; } }
  return best;
}

function view(s, p) {
  const c = courseFor(s, s.turn), cs = allCourses();
  const v = {
    id: "minigolf", phase: s.phase, hole: s.hole + 1, holes: s.options.holes, me: p, turn: s.phase === "aim" ? s.turn : null, names: s.names.slice(), options: clone(s.options),
    course: { name: c.name, scene: c.scene || "garden", w: c.w || W, h: c.h || H, par: c.par, tee: c.tee.slice(), cup: c.cup.slice(), cupRadius: c.cupRadius || 3.2, ballRadius: BALL_R, walls: clone(c.walls || []), sand: clone(c.sand || []), water: clone(c.water || []), bumpers: clone(c.bumpers || []),
      outline: clone(outlineOf(c)), slopes: clone(c.slopes || []), bridges: clone(c.bridges || []), mills: (c.mills || []).map(m => ({ kind: m.kind, at: m.at.slice(), len: m.len, blades: m.blades, step: m.step, angle: m.angle })) },
    balls: s.balls.map((b, i) => (s.done[i] && s.strokesHoled && s.strokesHoled[i] ? null : b.slice())), strokes: s.strokes.slice(), done: s.done.slice(),
    scorecard: clone(s.scorecard), pars: cs.slice(0, s.options.holes).map(h => h.par), totals: s.scorecard.map(r => r.reduce((a, b) => a + b, 0))
  };
  v.balls = s.balls.map((b, i) => (s.done[i] && s.holed && s.holed[i] ? null : b.slice()));
  if (s.lastShot) v.lastShot = clone(s.lastShot);
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function actions(s, p) {
  if (s.phase === "holeOver") return p === s.turn ? [{ type: "next" }] : [];
  if (s.phase !== "aim" || p !== s.turn) return [];
  const c = courseFor(s, p), t = waypoint(c, s.balls[p]), ang = Math.atan2(t[1] - s.balls[p][1], t[0] - s.balls[p][0]) * 180 / Math.PI;
  return [{ type: "putt", angle: r2((ang + 360) % 360), power: 50 }, { type: "putt", angle: r2((ang + 360 + 20) % 360), power: 30 }, { type: "putt", angle: r2((ang + 360 - 20) % 360), power: 70 }];
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "holeOver") {
    if (a.type !== "next") throw new Error("Continue to the next hole.");
    if (s.hole + 1 >= s.options.holes) { const tot = s.scorecard.map(r => r.reduce((x, y) => x + y, 0)), best = Math.min(...tot); s.winner = tot.indexOf(best); s.phase = "over"; events.push({ type: "gameOver", winner: s.winner, tie: tot.filter(t => t === best).length > 1 }); return { state: s, events }; }
    return { state: startHole(s, s.hole + 1), events };
  }
  if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
  if (a.type !== "putt") throw new Error("Choose a move.");
  const angle = +a.angle, power = +a.power;
  if (!isFinite(angle) || !isFinite(power)) throw new Error("Aim first: set a direction and power.");
  if (power < 1) throw new Error("Give the putt some power.");
  const c = courseFor(s, p), sim = simulate(c, s.balls[p], ((angle % 360) + 360) % 360, Math.min(100, power));
  s.strokes[p]++; events.push({ type: "putt", player: p, angle: r2(angle), power: r2(Math.min(100, power)) });
  sim.bounces.slice(0, 12).forEach(b => events.push({ type: "bounced", x: b[0], y: b[1] }));
  let result = sim.result;
  if (result === "water") { s.strokes[p]++; events.push({ type: "splash", player: p }); }
  s.balls[p] = sim.end;
  if (result === "holed") { s.done[p] = true; s.holed = s.holed || Array(s.n).fill(false); s.holed[p] = true; events.push({ type: "holed", player: p, strokes: s.strokes[p] }); }
  else if (s.strokes[p] >= MAX_STROKES) { s.strokes[p] = MAX_STROKES; s.done[p] = true; result = "out"; }
  s.lastShot = { player: p, path: sim.path, dt: DT * SAMPLE_EVERY, bounces: sim.hits, result: result === "out" ? "out" : result, strokes: s.strokes[p] };
  if (c.mills) s.lastShot.mills = c.mills.map(m => m.angle);                // where the blades stood during this putt
  if (s.done.every(Boolean)) {
    s.phase = "holeOver"; s.turn = p; s.holed = null; s.scorecard.forEach((row, i) => row.push(s.strokes[i])); events.push({ type: "holeOver", hole: s.hole + 1 });
  } else { s.turn = nextPlayer(s, p); s.balls[s.turn] = clearOfMills(courseFor(s, s.turn), s.balls[s.turn]); }
  return { state: s, events };
}

function waitingOn(s) { return s.phase === "over" ? [] : [s.turn]; }
function autoplay(s, p) { return s.phase === "holeOver" ? { type: "next" } : actions(s, p)[0]; }

/* ---------------- computer players ----------------
   A bot gets the course geometry in the view, so it can try putts with the same simulation the game uses. It rates every try by how far the ball would end
   from the cup measured along open ground (a distance map that goes round walls and water), and prefers a putt that drops. hard tries many angles and powers and
   aims exactly; medium tries fewer and wobbles a little; easy points at the cup, or at the next corner on the way to it, and guesses the power. */
function distanceMap(course) {                                           // BFS over a 2-unit grid from the cup, blocked by the outline, walls and water
  const g = 2, cols = Math.ceil((course.w || W) / g), rows = Math.ceil((course.h || H) / g), dist = new Float32Array(cols * rows).fill(1e9), blocked = new Uint8Array(cols * rows);
  const outline = outlineOf(course), lines = edges(outline).concat(course.walls || []), hubs = (course.mills || []).map(m => m.at), clear = BALL_R + 0.6;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const p = [i * g + g / 2, j * g + g / 2];
    blocked[j * cols + i] = !inPoly(p[0], p[1], outline) || (course.water || []).some(r => inArea(p[0], p[1], r)) ||
      lines.some(w => { const q = near0(p, w[0], w[1], w[2] - w[0], w[3] - w[1]); return Math.hypot(p[0] - q[0], p[1] - q[1]) < clear; }) ||
      hubs.some(b => Math.hypot(p[0] - b[0], p[1] - b[1]) < HUB_R + clear) || (course.bumpers || []).some(b => Math.hypot(p[0] - b[0], p[1] - b[1]) < b[2] + clear) ? 1 : 0;
  }
  const q = [], ci = Math.floor(course.cup[0] / g), cj = Math.floor(course.cup[1] / g); dist[cj * cols + ci] = 0; q.push([ci, cj]);
  for (let h = 0; h < q.length; h++) { const [i, j] = q[h], d = dist[j * cols + i]; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const ni = i + di, nj = j + dj, nd = d + (di && dj ? 1.41 : 1); if (ni < 0 || nj < 0 || ni >= cols || nj >= rows) continue; const k = nj * cols + ni; if (blocked[k] || dist[k] <= nd + 0.01) continue; dist[k] = nd; q.push([ni, nj]); } }
  return { dist, blocked, cols, rows, g };
}
const mapCache = new Map();
function mapFor(course) { const key = JSON.stringify([course.w, course.h, course.outline, course.walls, course.water, course.bumpers, (course.mills || []).map(m => m.at), course.cup]); let m = mapCache.get(key); if (!m) { if (mapCache.size > 30) mapCache.clear(); m = distanceMap(course); mapCache.set(key, m); } return m; }
function cellAt(m, p) {                                                  // the open cell the ball stands on; hard against an edge, the best open one beside it
  const i = Math.max(0, Math.min(m.cols - 1, Math.floor(p[0] / m.g))), j = Math.max(0, Math.min(m.rows - 1, Math.floor(p[1] / m.g)));
  if (m.dist[j * m.cols + i] < 1e9) return [i, j];
  let best = [i, j], bd = 1e9;
  for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= m.cols || b >= m.rows) continue; const d = m.dist[b * m.cols + a] + Math.hypot(di, dj); if (d < bd) { bd = d; best = [a, b]; } }
  return best;
}
const distAt = (m, p) => { const [i, j] = cellAt(m, p); return m.dist[j * m.cols + i] * m.g; };
function waypoint(course, from) {                                        // the farthest point on the way to the cup that can be putted at in a straight line
  const m = mapFor(course), open = p => { const k = Math.floor(p[1] / m.g) * m.cols + Math.floor(p[0] / m.g); return !m.blocked[k]; };
  let [i, j] = cellAt(m, from), best = null;
  for (let k = 0; k < 400 && m.dist[j * m.cols + i] > 0 && m.dist[j * m.cols + i] < 1e9; k++) {
    let ni = i, nj = j, bd = m.dist[j * m.cols + i];
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= m.cols || b >= m.rows) continue; if (m.dist[b * m.cols + a] < bd) { bd = m.dist[b * m.cols + a]; ni = a; nj = b; } }
    if (ni === i && nj === j) break; i = ni; j = nj;
    const p = m.dist[j * m.cols + i] === 0 ? course.cup.slice() : [i * m.g + m.g / 2, j * m.g + m.g / 2], len = Math.hypot(p[0] - from[0], p[1] - from[1]);
    let clear = true; for (let t = 4; t < len && clear; t += 1) clear = open([from[0] + (p[0] - from[0]) * t / len, from[1] + (p[1] - from[1]) * t / len]);
    if (clear) best = p; else if (best) break;
  }
  return best || course.cup.slice();
}
function botDecide(v, level, mem, rng) {
  if (v.phase === "holeOver") return { type: "next" };
  const r = rng || Math.random, c = v.course, from = v.balls[v.me];
  if (level === "easy") { const to = waypoint(c, from), d0 = Math.hypot(to[0] - from[0], to[1] - from[1]), ang = Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI + (r() - 0.5) * 16, pw = Math.min(100, Math.max(10, Math.sqrt(2 * DECEL * (d0 + 4)) / SPEED_PER_POWER * (0.8 + r() * 0.4))); return { type: "putt", angle: r2(((ang % 360) + 360) % 360), power: r2(pw) }; }
  const m = mapFor(c), nAng = level === "hard" ? 120 : 48, powers = level === "hard" ? [12, 22, 32, 42, 52, 62, 72, 82, 92, 100] : [20, 40, 60, 80, 100];
  let best = null, bs = Infinity;
  for (let i = 0; i < nAng; i++) {
    const ang = (i * 360 / nAng + (level === "hard" ? 0 : r() * 4)) % 360;
    for (const pw of powers) {
      const sim = simulate(c, from, ang, pw); let sc = sim.result === "holed" ? -1000 + pw * 0.05 : sim.result === "water" ? 400 : distAt(m, sim.end) + (sim.bounces.length ? 0.5 : 0);
      if (sc < bs) { bs = sc; best = { ang, pw }; }
    }
  }
  if (level === "hard") {                                                // refine the best putt a little around its angle and power
    const b0 = best; for (let da = -2; da <= 2; da += 1) for (let dp = -6; dp <= 6; dp += 3) { const ang = b0.ang + da, pw = Math.max(5, Math.min(100, b0.pw + dp)), sim = simulate(c, from, ((ang % 360) + 360) % 360, pw), sc = sim.result === "holed" ? -1000 + pw * 0.05 : sim.result === "water" ? 400 : distAt(m, sim.end); if (sc < bs) { bs = sc; best = { ang, pw }; } }
  }
  const wob = level === "hard" ? 0 : 3.2;                                // the medium bot does not aim perfectly
  return { type: "putt", angle: r2((((best.ang + (r() - 0.5) * 2 * wob) % 360) + 360) % 360), power: r2(Math.min(100, best.pw * (level === "hard" ? 1 : 0.94 + r() * 0.12))) };
}

const GameEngine = {
  id: "minigolf", minPlayers: 1, maxPlayers: 6,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scorecard.map(r => -r.reduce((a, b) => a + b, 0));                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["holes"],
  botLevels: ["easy", "medium", "hard"], botDecide, simulate
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
