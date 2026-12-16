/* Putt Garden (mini-golf): rules engine. Contract: games/minigolf/BRIEF.md. Pure functions, no DOM, no Math.random.
   A putt is simulated here with fixed 1/120 s steps (no randomness), so every phone and the server get the same path. The path is returned in
   view().lastShot so the page only has to animate it. Balls do not collide with each other. */
(function (root) {
"use strict";

const W = 100, H = 160, BALL_R = 1.6, DT = 1 / 120, MAX_STEPS = 3600, SAMPLE_EVERY = 4;
const SPEED_PER_POWER = 1.2, WALL_E = 0.75, WALL_SLIP = 0.97, BUMPER_E = 1.1, BUMPER_MIN = 35, CUP_SPEED = 55, STOP_SPEED = 1.5, MAX_STROKES = 8;
/* Rolling friction: a small constant drag (the felt) plus a drag that grows with speed (air and surface), so a ball sheds speed quickly at first and then rolls out
   slowly, as a real ball does. Sand is the same idea with a much heavier constant. Rails are WALL_HALF thick on each side of their line. */
const ROLL_A = 15, ROLL_B = 0.5, SAND_A = 140, SAND_B = 1.5, WALL_HALF = 1.0, CUP_PULL = 120, SAMPLE_DT = SAMPLE_EVERY * DT, WALL_R = BALL_R + WALL_HALF;
const clone = o => JSON.parse(JSON.stringify(o));
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;

function allCourses() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/courses.json").holes; } catch (e) {} }
  return (root.GameContent && root.GameContent["minigolf/courses"] && root.GameContent["minigolf/courses"].holes) || [];
}

/* ---------- physics ---------- */
const BORDER = [[WALL_HALF, WALL_HALF, W - WALL_HALF, WALL_HALF], [W - WALL_HALF, WALL_HALF, W - WALL_HALF, H - WALL_HALF], [W - WALL_HALF, H - WALL_HALF, WALL_HALF, H - WALL_HALF], [WALL_HALF, H - WALL_HALF, WALL_HALF, WALL_HALF]];
const inRect = (p, r) => p[0] >= r[0] && p[0] <= r[0] + r[2] && p[1] >= r[1] && p[1] <= r[1] + r[3];

function simulate(course, from, angleDeg, power) {
  const a = angleDeg * Math.PI / 180, sp = Math.max(0, Math.min(100, power)) * SPEED_PER_POWER, cupR = course.cupRadius || 3.2;
  let x = from[0], y = from[1], vx = Math.cos(a) * sp, vy = Math.sin(a) * sp;
  const walls = BORDER.concat(course.walls || []), path = [[r1(x), r1(y)]], bounces = []; let result = "rolled", step = 0;
  for (; step < MAX_STEPS; step++) {
    const sand = (course.sand || []).some(r => inRect([x, y], r)), speed = Math.hypot(vx, vy);
    if (speed < STOP_SPEED) break;
    const ns = Math.max(0, speed - (sand ? SAND_A + SAND_B * speed : ROLL_A + ROLL_B * speed) * DT); vx *= ns / speed; vy *= ns / speed;
    x += vx * DT; y += vy * DT;
    for (const w of walls) {
      const ex = w[2] - w[0], ey = w[3] - w[1], l2 = ex * ex + ey * ey || 1, t = Math.max(0, Math.min(1, ((x - w[0]) * ex + (y - w[1]) * ey) / l2)), cx = w[0] + t * ex, cy = w[1] + t * ey;
      let dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
      if (d < WALL_R) {
        if (d < 1e-9) { dx = -ey; dy = ex; d = Math.hypot(dx, dy) || 1; } const nx = dx / d, ny = dy / d, vn = vx * nx + vy * ny;
        if (vn < 0) { const vt = vx * -ny + vy * nx; vx = -ny * vt * WALL_SLIP + nx * -WALL_E * vn; vy = nx * vt * WALL_SLIP + ny * -WALL_E * vn; if (bounces.length < 40) bounces.push([r1(x), r1(y)]); }
        x = cx + nx * WALL_R; y = cy + ny * WALL_R;
      }
    }
    for (const b of course.bumpers || []) {
      let dx = x - b[0], dy = y - b[1], d = Math.hypot(dx, dy); const rr = b[2] + BALL_R;
      if (d < rr) {
        if (d < 1e-9) { dx = 1; dy = 0; d = 1; } const nx = dx / d, ny = dy / d, vn = vx * nx + vy * ny;
        if (vn < 0) { vx -= (1 + BUMPER_E) * vn * nx; vy -= (1 + BUMPER_E) * vn * ny; const s2 = Math.hypot(vx, vy); if (s2 < BUMPER_MIN) { vx *= BUMPER_MIN / s2; vy *= BUMPER_MIN / s2; } if (bounces.length < 40) bounces.push([r1(x), r1(y)]); }
        x = b[0] + nx * rr; y = b[1] + ny * rr;
      }
    }
    if ((course.water || []).some(r => inRect([x, y], r))) { result = "water"; path.push([r1(x), r1(y)]); break; }
    const cd = Math.hypot(x - course.cup[0], y - course.cup[1]);
    if (cd < cupR) {                                                     // over the cup: a slow ball drops (an off-centre one must be slower), a fast one skips over and bends a little
      const sp = Math.hypot(vx, vy);
      if (sp < CUP_SPEED * (1 - 0.4 * (cd / cupR))) { result = "holed"; path.push([r1(course.cup[0]), r1(course.cup[1])]); break; }
      if (cd > 1e-6) { const pull = CUP_PULL * (1 - cd / cupR) * DT; vx += (course.cup[0] - x) / cd * pull; vy += (course.cup[1] - y) / cd * pull; }
    }
    if (step % SAMPLE_EVERY === 0) path.push([r1(x), r1(y)]);
  }
  if (result === "rolled") path.push([r1(x), r1(y)]);
  const end = result === "holed" ? [course.cup[0], course.cup[1]] : result === "water" ? from.slice() : [r2(x), r2(y)];
  return { path, end, result, bounces };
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
const cupDist = (s, i) => Math.hypot(s.balls[i][0] - holeOf(s).cup[0], s.balls[i][1] - holeOf(s).cup[1]);
function nextPlayer(s, from) {                                           // the player farthest from the cup who is still playing (ties: first in seat order after the last shooter)
  let best = -1, bd = -1; for (let k = 1; k <= s.n; k++) { const i = (from + k) % s.n; if (s.done[i]) continue; const d = cupDist(s, i); if (d > bd + 1e-9) { bd = d; best = i; } }
  return best;
}

function view(s, p) {
  const c = holeOf(s), cs = allCourses();
  const v = {
    id: "minigolf", phase: s.phase, hole: s.hole + 1, holes: s.options.holes, me: p, turn: s.phase === "aim" ? s.turn : null, names: s.names.slice(), options: clone(s.options),
    course: { name: c.name, w: W, h: H, par: c.par, tee: c.tee.slice(), cup: c.cup.slice(), cupRadius: c.cupRadius || 3.2, ballRadius: BALL_R, walls: clone(c.walls || []), sand: clone(c.sand || []), water: clone(c.water || []), bumpers: clone(c.bumpers || []) },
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
  const c = holeOf(s), ang = Math.atan2(c.cup[1] - s.balls[p][1], c.cup[0] - s.balls[p][0]) * 180 / Math.PI;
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
  const c = holeOf(s), sim = simulate(c, s.balls[p], ((angle % 360) + 360) % 360, Math.min(100, power));
  s.strokes[p]++; events.push({ type: "putt", player: p, angle: r2(angle), power: r2(Math.min(100, power)) });
  sim.bounces.slice(0, 12).forEach(b => events.push({ type: "bounced", x: b[0], y: b[1] }));
  let result = sim.result;
  if (result === "water") { s.strokes[p]++; events.push({ type: "splash", player: p }); }
  s.balls[p] = sim.end;
  if (result === "holed") { s.done[p] = true; s.holed = s.holed || Array(s.n).fill(false); s.holed[p] = true; events.push({ type: "holed", player: p, strokes: s.strokes[p] }); }
  else if (s.strokes[p] >= MAX_STROKES) { s.strokes[p] = MAX_STROKES; s.done[p] = true; result = "out"; }
  s.lastShot = { player: p, path: sim.path, dt: SAMPLE_DT, result: result === "out" ? "out" : result, strokes: s.strokes[p] };
  if (s.done.every(Boolean)) {
    s.phase = "holeOver"; s.turn = p; s.holed = null; s.scorecard.forEach((row, i) => row.push(s.strokes[i])); events.push({ type: "holeOver", hole: s.hole + 1 });
  } else s.turn = nextPlayer(s, p);
  return { state: s, events };
}

function waitingOn(s) { return s.phase === "over" ? [] : [s.turn]; }
function autoplay(s, p) { return s.phase === "holeOver" ? { type: "next" } : actions(s, p)[0]; }

/* ---------------- computer players ----------------
   A bot gets the course geometry in the view, so it can try putts with the same simulation the game uses. It rates every try by how far the ball would end
   from the cup measured along open ground (a distance map that goes round walls and water), and prefers a putt that drops. hard tries many angles and powers and
   aims exactly; medium tries fewer and wobbles a little; easy just points at the cup and guesses the power. */
function distanceMap(course) {                                           // BFS over a 2-unit grid from the cup, blocked by walls and water
  const g = 2, cols = Math.ceil(W / g), rows = Math.ceil(H / g), dist = new Float32Array(cols * rows).fill(1e9), blocked = new Uint8Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const p = [i * g + g / 2, j * g + g / 2]; let b = (course.water || []).some(r => inRect(p, r));
    if (!b) for (const w of course.walls || []) { const ex = w[2] - w[0], ey = w[3] - w[1], l2 = ex * ex + ey * ey || 1, t = Math.max(0, Math.min(1, ((p[0] - w[0]) * ex + (p[1] - w[1]) * ey) / l2)); if (Math.hypot(p[0] - (w[0] + t * ex), p[1] - (w[1] + t * ey)) < WALL_R + 0.4) { b = true; break; } }
    blocked[j * cols + i] = b ? 1 : 0;
  }
  const q = [], ci = Math.floor(course.cup[0] / g), cj = Math.floor(course.cup[1] / g); dist[cj * cols + ci] = 0; q.push([ci, cj]);
  for (let h = 0; h < q.length; h++) { const [i, j] = q[h], d = dist[j * cols + i]; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= cols || nj >= rows) continue; const k = nj * cols + ni; if (blocked[k] || dist[k] <= d + 1) continue; dist[k] = d + (di && dj ? 1.41 : 1); q.push([ni, nj]); } }
  return { dist, cols, g };
}
const mapCache = new Map();
function mapFor(course) { const key = JSON.stringify([course.walls, course.water, course.cup]); let m = mapCache.get(key); if (!m) { if (mapCache.size > 30) mapCache.clear(); m = distanceMap(course); mapCache.set(key, m); } return m; }
const distAt = (m, p) => { const i = Math.max(0, Math.min(m.cols - 1, Math.floor(p[0] / m.g))), j = Math.max(0, Math.min(Math.floor(H / m.g) - 1, Math.floor(p[1] / m.g))); return m.dist[j * m.cols + i] * m.g; };
function botDecide(v, level, mem, rng) {
  if (v.phase === "holeOver") return { type: "next" };
  const r = rng || Math.random, c = v.course, from = v.balls[v.me], toCup = Math.atan2(c.cup[1] - from[1], c.cup[0] - from[0]) * 180 / Math.PI, d0 = Math.hypot(c.cup[0] - from[0], c.cup[1] - from[1]);
  if (level === "easy") { const ang = toCup + (r() - 0.5) * 24, pw = Math.min(100, Math.max(10, d0 * 0.78 * (0.75 + r() * 0.5))); return { type: "putt", angle: r2(((ang % 360) + 360) % 360), power: r2(pw) }; }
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
