/* Putt Garden (mini-golf): rules engine. Contract: games/minigolf/BRIEF.md. Pure functions, no DOM, no Math.random.
   A putt is simulated here with fixed 1/120 s steps (no randomness), so every phone and the server get the same path. The path is returned in
   view().lastShot so the page only has to animate it. Balls do not collide with each other. */
(function (root) {
"use strict";

const W = 100, H = 160, BALL_R = 1.6, DT = 1 / 120, MAX_STEPS = 3600, SAMPLE_EVERY = 4;
const SPEED_PER_POWER = 1.2, DECEL = 50, SAND_DECEL = 260, ICE_DECEL = 10, PIPE_TRIPS = 4, LOOP_KEEP = 0.85, WALL_E = 0.75, BUMPER_E = 1.1, BUMPER_MIN = 35, CUP_SPEED = 55, STOP_SPEED = 1.5, MAX_STROKES = 8, SPEED_CAP = 150;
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
   ice      an area with a fifth of the normal grip
   decks    { area, cycle: [0 | 1] }: a drawbridge over water, down (1) or up (0), one step along its cycle for every stroke the player has on the hole
   pipes    { in, r, out, dir, speed }: a ball that reaches the mouth comes out at the other end, always the same way and just as fast
   loops    { in, out, half, min }: a loop across a narrow lane. At speed `min` or more the ball goes round and on; slower, it rolls back. The far end is a one-way flap
   cup2     { at, extra }: a second, easier cup that adds strokes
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
  const loops = (c.loops || []).map(l => { const d = Math.hypot(l.out[0] - l.in[0], l.out[1] - l.in[1]); return { l, d, ux: (l.out[0] - l.in[0]) / d, uy: (l.out[1] - l.in[1]) / d }; });
  g = { outline, segs, hubs: mills.map(m => m.at), sand: c.sand || [], ice: c.ice || [], water: c.water || [], decks: (c.decks || []).filter(d => d.down), pipes: c.pipes || [], loops, slopes: c.slopes || [], bumpers: c.bumpers || [] };
  geoCache.set(c, g); return g;
}

const inWater = (g, x, y) => g.water.some(a => inArea(x, y, a)) && !g.decks.some(d => inArea(x, y, d.area));

/* ---------- physics ---------- */
function simulate(course, from, angleDeg, power) {
  const a = angleDeg * Math.PI / 180, sp = Math.max(0, Math.min(100, power)) * SPEED_PER_POWER, cupR = course.cupRadius || 3.2, g = geometry(course);
  let x = from[0], y = from[1], vx = Math.cos(a) * sp, vy = Math.sin(a) * sp;
  const path = [[r1(x), r1(y)]], bounces = [], hits = []; let result = "rolled", step = 0, trips = 0, inCup = 0, rolled = 0;
  const hit = (kind, n) => { if (bounces.length < 40) { bounces.push([r1(x), r1(y)]); hits.push(n == null ? { i: path.length, kind } : { i: path.length, kind, n }); } };
  steps: for (; step < MAX_STEPS; step++) {
    let speed = Math.hypot(vx, vy);
    if (speed < STOP_SPEED) break;
    for (const s of g.slopes) if (inArea(x, y, s.area)) { vx += s.push[0] * DT; vy += s.push[1] * DT; }
    speed = Math.hypot(vx, vy) || 1e-9;
    const grip = g.sand.some(r => inArea(x, y, r)) ? SAND_DECEL : g.ice.some(r => inArea(x, y, r)) ? ICE_DECEL : DECEL, ns = Math.min(SPEED_CAP, Math.max(0, speed - grip * DT)); vx *= ns / speed; vy *= ns / speed;
    const ox = x, oy = y; let touched = false;
    x += vx * DT; y += vy * DT; rolled += ns * DT;
    for (const { l, d, ux, uy } of g.loops) {
      const a0 = (ox - l.in[0]) * ux + (oy - l.in[1]) * uy, a1 = (x - l.in[0]) * ux + (y - l.in[1]) * uy, side = (y - l.in[1]) * ux - (x - l.in[0]) * uy;
      if (Math.abs(side) > l.half) continue;
      if (a0 < 0 && a1 >= 0) {
        const v = vx * ux + vy * uy, round = v >= l.min, n = round ? 20 : 14;
        hits.push({ i: path.length, kind: "loop", len: n, round });
        for (let k = 1; k <= n; k++) {                                    // the ride itself, one path point at a time: round the loop, or part of the way up and back
          const t = round ? k / n : 0.3 * Math.sin(k / n * Math.PI), f = round ? t * d : 0, w = t * 2 * Math.PI, fx = f + Math.sin(w) * 5.5, sd = side * (1 - t) - (1 - Math.cos(w)) * 5;
          path.push([r1(l.in[0] + ux * fx - uy * sd), r1(l.in[1] + uy * fx + ux * sd)]);
        }
        if (round) { x = l.out[0] + ux * 0.2; y = l.out[1] + uy * 0.2; vx = ux * v * LOOP_KEEP; vy = uy * v * LOOP_KEEP; }
        else { x = l.in[0] - uy * side - ux * 0.2; y = l.in[1] + ux * side - uy * 0.2; const back = Math.max(14, v * 0.6); vx = -ux * back; vy = -uy * back; }
        continue steps;
      }
      if (a0 >= d && a1 < d) { const v = vx * ux + vy * uy; vx -= (1 + WALL_E) * v * ux; vy -= (1 + WALL_E) * v * uy; x += ux * (d - a1 + 0.05); y += uy * (d - a1 + 0.05); hit("wall"); }
    }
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
    const pipe = trips < PIPE_TRIPS && g.pipes.find(q => Math.hypot(x - q.in[0], y - q.in[1]) < q.r);
    if (pipe) {
      trips++; path.push(pipe.in.slice()); hits.push({ i: path.length, kind: "pipe", n: g.pipes.indexOf(pipe) }); path.push(pipe.out.slice());
      const d = pipe.dir * Math.PI / 180; x = pipe.out[0]; y = pipe.out[1]; vx = Math.cos(d) * pipe.speed; vy = Math.sin(d) * pipe.speed; continue;
    }
    if (inWater(g, x, y)) { result = "water"; path.push([r1(x), r1(y)]); break; }
    if (Math.hypot(x - course.cup[0], y - course.cup[1]) < cupR && Math.hypot(vx, vy) < CUP_SPEED) { result = "holed"; path.push([r1(course.cup[0]), r1(course.cup[1])]); break; }
    if (course.cup2 && Math.hypot(x - course.cup2.at[0], y - course.cup2.at[1]) < cupR && Math.hypot(vx, vy) < CUP_SPEED) { result = "holed"; inCup = 1; path.push(course.cup2.at.slice()); break; }
    if (step % SAMPLE_EVERY === 0) path.push([r1(x), r1(y)]);
  }
  if (result === "rolled") path.push([r1(x), r1(y)]);
  const end = result === "holed" ? (inCup ? course.cup2.at.slice() : course.cup.slice()) : result === "water" ? from.slice() : [r2(x), r2(y)];
  return { path, end, result, bounces, hits, cup: inCup, rolled };
}

/* ---------- game flow ----------
   options.play: "turns"     one ball at a time, the farthest from the cup next. For one phone that goes round, and for a single player.
                 "together"  (what a room gets when nobody says otherwise) everybody putts whenever they are ready; balls never touch. Each hole has HOLE_MS: a putt made in time
                             counts to its end, and whoever is not in by then gets one stroke more than they took, and never less than LATE_OVER over par, so that waiting
                             never pays. The view has shots[seat] (the last putt of each player on this hole, n counts up) instead of turn and lastShot. */
const HOLE_MS = 60000, LATE_OVER = 2;
/* Which holes a round visits. Each garden runs from easy to hard. A short round takes one or two holes from every third of a garden, so it differs from time to time
   and still gets harder; "both" plays the garden by day first and the fair by night after it. */
const PLACES = ["garden", "fair"];
function roundOf(count, place, rng) {
  const all = allCourses(), of = p => all.map((c, i) => i).filter(i => (all[i].place || "garden") === p);
  const pick = (ids, n) => {
    if (n >= ids.length) return ids; const out = [];
    for (let k = 0; k < n; k++) { const a = Math.floor(k * ids.length / n), b = Math.floor((k + 1) * ids.length / n); out.push(ids[a + (rng ? Math.floor(rng() * (b - a)) : 0)]); }
    return out;
  };
  if (place !== "both") return pick(of(place), count);
  return pick(of("garden"), Math.ceil(count / 2)).concat(pick(of("fair"), Math.floor(count / 2)));
}
function newGame(config, rng) {
  const n = Math.max(1, Math.min(6, config.players | 0 || 1)), o = Object.assign({ holes: 9, course: "garden" }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const want = [3, 6, 9, 18].includes(+o.holes) ? +o.holes : 9, course = want === 18 ? "both" : PLACES.concat("both").includes(o.course) ? o.course : "garden", list = roundOf(want, course, rng), play = n > 1 && o.play !== "turns" ? "together" : "turns";
  const s = { n, names, options: { holes: list.length, course, play }, list, putts: 0, hole: 0, scorecard: Array.from({ length: n }, () => []), winner: null, lastShot: null, stats: Array.from({ length: n }, () => ({ longest: 0, bounces: 0, splashes: 0, aces: 0, first: 0 })) };
  return startHole(s, 0);
}
const together = s => s.options.play === "together";
function startHole(s, idx) {
  const c = allCourses()[s.list[idx]], t = Object.assign({}, s, { hole: idx, phase: "aim" });
  t.balls = Array.from({ length: s.n }, () => c.tee.slice()); t.strokes = Array(s.n).fill(0); t.done = Array(s.n).fill(false); t.lastShot = null; t.turn = 0;
  if (together(s)) { t.shots = Array(s.n).fill(null); t.trails = Array.from({ length: s.n }, () => []); t.inOrder = []; t.late = Array(s.n).fill(false); t.horn = null; t.holed = Array(s.n).fill(false); }
  return t;
}
const holeOf = s => allCourses()[s.list[s.hole]];
/* the hole as player p meets it: every mill and drawbridge has moved one step for each stroke p has taken here, so all players get the same sequence */
function courseFor(s, p) {
  const c = holeOf(s); if (!c.mills && !c.decks) return c;
  const n = p == null ? 0 : s.strokes[p] || 0;
  return Object.assign({}, c, {
    mills: (c.mills || []).map(m => Object.assign({}, m, { angle: (m.start + m.step * n) % 360 })),
    decks: (c.decks || []).map(d => Object.assign({}, d, { down: d.cycle[n % d.cycle.length], next: d.cycle[(n + 1) % d.cycle.length] }))
  });
}
/* a blade that turns onto a resting ball pushes it aside; the ball stays put if there is no free spot next to it. A drawbridge that goes up tips the ball off at the nearer end */
function clearOfMills(c, ball) {
  const deck = (c.decks || []).find(d => !d.down && inArea(ball[0], ball[1], d.area));
  if (deck) { const [, y0, , h] = deck.area; return [ball[0], r2(ball[1] - y0 < h / 2 ? y0 - BALL_R - 0.4 : y0 + h + BALL_R + 0.4)]; }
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
  if (!moved || over() || !inPoly(x, y, g.outline) || inWater(g, x, y)) return ball;
  return [r2(x), r2(y)];
}
const cupDist = (s, i) => Math.hypot(s.balls[i][0] - holeOf(s).cup[0], s.balls[i][1] - holeOf(s).cup[1]);
function nextPlayer(s, from) {                                           // the player farthest from the cup who is still playing (ties: first in seat order after the last shooter)
  let best = -1, bd = -1; for (let k = 1; k <= s.n; k++) { const i = (from + k) % s.n; if (s.done[i]) continue; const d = cupDist(s, i); if (d > bd + 1e-9) { bd = d; best = i; } }
  return best;
}

/* the course as the player whose view this is meets it now */
function courseOf(v) {
  if (!v.myMills) return v.course;
  return Object.assign({}, v.course, { mills: v.course.mills.map((m, i) => Object.assign({}, m, { angle: v.myMills[i] })), decks: v.course.decks.map((d, i) => Object.assign({}, d, v.myDecks[i])) });
}
function view(s, p) {
  const all = together(s), c = courseFor(s, all ? null : s.turn), cs = allCourses();
  const v = {
    id: "minigolf", phase: s.phase, hole: s.hole + 1, holes: s.options.holes, me: p, turn: s.phase === "aim" && !all ? s.turn : null, names: s.names.slice(), options: clone(s.options),
    course: { name: c.name, place: c.place || "garden", no: s.list[s.hole], scene: c.scene || "plain", w: c.w || W, h: c.h || H, par: c.par, tee: c.tee.slice(), cup: c.cup.slice(), cupRadius: c.cupRadius || 3.2, ballRadius: BALL_R, walls: clone(c.walls || []), sand: clone(c.sand || []), water: clone(c.water || []), bumpers: clone(c.bumpers || []),
      outline: clone(outlineOf(c)), slopes: clone(c.slopes || []), bridges: clone(c.bridges || []), ice: clone(c.ice || []), pipes: clone(c.pipes || []), loops: clone(c.loops || []), decks: (c.decks || []).map(d => ({ area: d.area.slice(), down: d.down, next: d.next })), drums: !!c.drums,
      mills: (c.mills || []).map(m => ({ kind: m.kind, at: m.at.slice(), len: m.len, blades: m.blades, step: m.step, angle: m.angle })) },
    balls: s.balls.map((b, i) => (s.done[i] && s.holed && s.holed[i] ? null : b.slice())), strokes: s.strokes.slice(), done: s.done.slice(),
    scorecard: clone(s.scorecard), pars: s.list.map(i => cs[i].par), totals: s.scorecard.map(r => r.reduce((a, b) => a + b, 0))
  };
  if (c.cup2) v.course.cup2 = clone(c.cup2);
  if (s.lastShot) v.lastShot = clone(s.lastShot);
  if (all && p != null && (c.mills || c.decks)) {                         // everybody meets the mills and drawbridges by their own strokes: see courseOf(view)
    const own = courseFor(s, p); v.myMills = own.mills.map(m => m.angle); v.myDecks = own.decks.map(d => ({ down: d.down, next: d.next }));
  }
  if (all) { v.shots = clone(s.shots); v.inOrder = s.inOrder.slice(); v.late = s.late.slice(); v.horn = s.horn; if (s.phase === "holeOver") v.trails = clone(s.trails); if (v.turn == null) delete v.turn; }
  if (s.phase === "over") { v.winner = s.winner; v.awards = awards(s); }
  return v;
}

/* Small prizes that were truly earned, best first; the shared ending gives each player at most one, so everybody who earned any is listed. 10 course units are drawn as one metre. */
function awards(s) {
  const st = s.stats, out = [], cs = allCourses(), pars = s.list.map(i => cs[i].par), one = (seat, title, detail, vars) => out.push({ seat, title, detail, vars: vars || {} }); if (!st) return out;
  const top = (list, least, title, detail) => { const m = Math.max(...list); if (m >= least) list.forEach((x, i) => { if (x === m) one(i, title, typeof detail === "function" ? detail(m) : detail, { n: title === "Longest putt" ? (m / 10).toFixed(1) : m }); }); };
  top(st.map(x => x.aces), 1, "Hole in one", m => m === 1 ? "Straight in with the first putt" : "Straight in with the first putt, {n} times");
  top(st.map(x => x.longest), 20, "Longest putt", "Holed it from {n} m away");
  const under = s.scorecard.map(r => r.filter((x, h) => x < pars[h]).length); top(under, 2, "Birdie hunter", "Under par on {n} holes");
  top(st.map(x => x.first || 0), 2, "Quick off the tee", "First in the hole {n} times");
  top(st.map(x => x.bounces), 3, "Most bounces", "Bounced {n} times on the way round");
  top(st.map(x => x.splashes), 1, "Wettest ball", m => m === 1 ? "One trip into the water" : "Went into the water {n} times");
  s.scorecard.forEach((r, i) => { if (r.length > 2 && r.every((x, h) => x <= pars[h])) one(i, "Steady hands", "Par or better on every hole"); });
  const worst = s.scorecard.map(r => Math.max(0, ...r)); worst.forEach((m, i) => { if (m >= 5) one(i, "Never gave up", "Took {n} strokes on {hole} and played on", { n: m, hole: cs[s.list[s.scorecard[i].indexOf(m)]].name }); });
  return out;
}
/* rooms: the hole's scorecard moves on by itself once everybody has seen it */
function autoNext(s) { return s.phase === "holeOver" ? { key: "hole" + s.hole, seat: s.turn, action: { type: "next" }, after: 1500 + (together(s) ? SHOW_MS + rollMs(s) : 0) } : null; }
/* together: the last putt still has to roll out on every phone, and then everybody's way round is drawn at once */
const SHOW_MS = 3600, rollMs = s => Math.min(7000, Math.max(0, ...s.shots.filter(x => x && x.last).map(x => x.path.length * 1000 * x.dt)) + 1200);
/* the clock of a hole that everybody plays at once */
function deadline(s) { return s.phase === "aim" && together(s) ? { key: "hole" + s.hole, ms: HOLE_MS, action: { type: "timeUp" } } : null; }

function actions(s, p) {
  if (s.phase === "holeOver") return p === s.turn ? [{ type: "next" }] : [];
  if (s.phase !== "aim" || p == null || (together(s) ? s.done[p] : p !== s.turn)) return [];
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
  if (a.type === "timeUp") {                                               // the clock of the hole, never a player
    if (p !== null || !together(s)) throw new Error("Only the clock can end the hole.");
    s.done.forEach((d, i) => { if (!d) { s.strokes[i] = Math.min(MAX_STROKES, Math.max(s.strokes[i] + 1, holeOf(s).par + LATE_OVER)); s.done[i] = s.late[i] = true; } });
    events.push({ type: "timeUp", late: s.late.map((x, i) => (x ? i : -1)).filter(i => i >= 0) }); finishHole(s, 0, events); return { state: s, events };
  }
  if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Only players can putt.");
  if (a.type === "horn") {                                                 // together: one honk a hole, for somebody who is in while others still play
    if (!together(s) || !s.holed[p]) throw new Error("The horn is for players whose ball is in.");
    if (s.horn !== null) throw new Error("The horn has already been blown on this hole.");
    s.horn = p; events.push({ type: "horn", player: p }); return { state: s, events };
  }
  if (together(s) ? s.done[p] : p !== s.turn) throw new Error(together(s) ? "You are done with this hole." : "It is " + s.names[s.turn] + "'s turn.");
  if (a.type !== "putt") throw new Error("Choose a move.");
  const angle = +a.angle, power = +a.power;
  if (!isFinite(angle) || !isFinite(power)) throw new Error("Aim first: set a direction and power.");
  if (power < 1) throw new Error("Give the putt some power.");
  const c = courseFor(s, p), from = s.balls[p], sim = simulate(c, from, ((angle % 360) + 360) % 360, Math.min(100, power));
  s.strokes[p]++; events.push({ type: "putt", player: p, angle: r2(angle), power: r2(Math.min(100, power)) });
  sim.bounces.slice(0, 12).forEach(b => events.push({ type: "bounced", x: b[0], y: b[1] }));
  let result = sim.result;
  if (result === "water") { s.strokes[p]++; events.push({ type: "splash", player: p }); }
  const extra = result === "holed" && sim.cup ? c.cup2.extra : 0, st = s.stats[p]; s.strokes[p] = Math.min(MAX_STROKES, s.strokes[p] + extra);
  st.bounces += sim.hits.filter(h => h.kind === "wall" || h.kind === "bumper").length; if (result === "water") st.splashes++;
  if (result === "holed") { const cup = sim.cup ? c.cup2.at : c.cup; st.longest = Math.max(st.longest, Math.round(Math.hypot(cup[0] - from[0], cup[1] - from[1]))); if (s.strokes[p] === 1) st.aces++; }
  s.balls[p] = sim.end;
  if (result === "holed") { s.done[p] = true; s.holed = s.holed || Array(s.n).fill(false); s.holed[p] = true; events.push({ type: "holed", player: p, strokes: s.strokes[p] }); }
  else if (s.strokes[p] >= MAX_STROKES) { s.strokes[p] = MAX_STROKES; s.done[p] = true; result = "out"; }
  const shot = { player: p, path: sim.path, dt: DT * SAMPLE_EVERY, bounces: sim.hits, result, strokes: s.strokes[p] };
  if (extra) shot.extra = extra;                                            // went in the easy cup
  if (c.mills && c.mills.length) shot.mills = c.mills.map(m => m.angle);    // where the blades and bridges stood during this putt
  if (c.decks && c.decks.length) shot.decks = c.decks.map(d => d.down);
  if (together(s)) {
    shot.n = ++s.putts; s.shots[p] = shot; s.trails[p].push(...trailOf(sim));
    if (result === "holed") { s.inOrder.push(p); if (s.inOrder.length === 1) st.first = (st.first || 0) + 1; }
    if (!s.done[p]) s.balls[p] = clearOfMills(courseFor(s, p), s.balls[p]);
  } else s.lastShot = shot;
  if (s.done.every(Boolean)) finishHole(s, p, events);
  else if (!together(s)) { s.turn = nextPlayer(s, p); s.balls[s.turn] = clearOfMills(courseFor(s, s.turn), s.balls[s.turn]); }
  return { state: s, events };
}

function finishHole(s, p, events) {
  if (together(s)) s.shots.forEach(x => { if (x) x.last = x.n === s.putts; }); else s.holed = null;
  s.phase = "holeOver"; s.turn = p; s.scorecard.forEach((row, i) => row.push(s.strokes[i])); events.push({ type: "holeOver", hole: s.hole + 1 });
}
/* a putt as lines to draw at the end of the hole: every other point, and a new line where a pipe takes the ball somewhere else */
function trailOf(sim) {
  const out = [], cuts = sim.hits.filter(h => h.kind === "pipe").map(h => h.i).concat(sim.path.length); let from = 0;
  cuts.forEach(to => { const part = sim.path.slice(from, to); out.push(part.filter((q, i) => i % 2 === 0 || i === part.length - 1)); from = to; });
  return out.filter(l => l.length > 1);
}
function waitingOn(s) { return s.phase === "over" ? [] : s.phase === "aim" && together(s) ? s.done.map((d, i) => (d ? -1 : i)).filter(i => i >= 0).sort((a, b) => lastPutt(s, a) - lastPutt(s, b)) : [s.turn]; }
/* whoever has waited longest is named first, so computer players take turns instead of one of them running ahead */
const lastPutt = (s, i) => (s.shots[i] ? s.shots[i].n : 0);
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
    blocked[j * cols + i] = !inPoly(p[0], p[1], outline) || (course.water || []).some(r => inArea(p[0], p[1], r)) && !(course.decks || []).some(d => inArea(p[0], p[1], d.area)) ||
      lines.some(w => { const q = near0(p, w[0], w[1], w[2] - w[0], w[3] - w[1]); return Math.hypot(p[0] - q[0], p[1] - q[1]) < clear; }) ||
      hubs.some(b => Math.hypot(p[0] - b[0], p[1] - b[1]) < HUB_R + clear) || (course.bumpers || []).some(b => Math.hypot(p[0] - b[0], p[1] - b[1]) < b[2] + clear) ? 1 : 0;
  }
  const q = [], ci = Math.floor(course.cup[0] / g), cj = Math.floor(course.cup[1] / g); dist[cj * cols + ci] = 0; q.push([ci, cj]);
  const cell = p => [Math.floor(p[0] / g), Math.floor(p[1] / g)], jump = (at, d) => { const [i, j] = cell(at), k = j * cols + i; if (dist[k] > d) { dist[k] = d; q.push([i, j]); } };
  const ends = (course.pipes || []).map(e => { const r = simulate(course, e.out, e.dir, e.speed / SPEED_PER_POWER).end; let at = cell(r); if (blocked[at[1] * cols + at[0]]) at = cell(e.out); return { in: e.in, at }; });   // where the pipe leaves a ball
  if (course.cup2) jump(course.cup2.at, 20 * course.cup2.extra);            // a stroke is worth about 40 units of ground
  for (let h = 0; h < q.length; h++) { const [i, j] = q[h], d = dist[j * cols + i];
    for (const e of ends) if (e.at[0] === i && e.at[1] === j) jump(e.in, d + 6);
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const ni = i + di, nj = j + dj, nd = d + (di && dj ? 1.41 : 1); if (ni < 0 || nj < 0 || ni >= cols || nj >= rows) continue; const k = nj * cols + ni; if (blocked[k] || dist[k] <= nd + 0.01) continue; dist[k] = nd; q.push([ni, nj]); } }
  return { dist, blocked, cols, rows, g };
}
const mapCache = new Map();
function mapFor(course) { const key = JSON.stringify([course.w, course.h, course.outline, course.walls, course.water, course.bumpers, (course.mills || []).map(m => m.at), (course.decks || []).map(d => d.area), course.pipes, course.cup, course.cup2]); let m = mapCache.get(key); if (!m) { if (mapCache.size > 30) mapCache.clear(); m = distanceMap(course); mapCache.set(key, m); } return m; }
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
  const r = rng || Math.random, c = courseOf(v), from = v.balls[v.me];
  if (level === "easy") { const to = waypoint(c, from), d0 = Math.hypot(to[0] - from[0], to[1] - from[1]), ang = Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI + (r() - 0.5) * 16, pw = Math.min(100, Math.max(10, Math.sqrt(2 * DECEL * (d0 + 4)) / SPEED_PER_POWER * (0.8 + r() * 0.4))); return { type: "putt", angle: r2(((ang % 360) + 360) % 360), power: r2(pw) }; }
  const m = mapFor(c), nAng = level === "hard" ? 120 : 48, powers = level === "hard" ? [12, 22, 32, 42, 52, 62, 72, 82, 92, 100] : [20, 40, 60, 80, 100];
  const rate = (sim, pw) => sim.result === "holed" ? (sim.cup ? -500 : -1000) + pw * 0.05 : sim.result === "water" ? 400 :
    distAt(m, sim.end) + (sim.bounces.length ? 0.5 : 0) + (Math.hypot(sim.end[0] - from[0], sim.end[1] - from[1]) < 2 ? 12 : 0);      // a putt that goes nowhere is a stroke wasted
  let best = null, bs = Infinity;
  for (let i = 0; i < nAng; i++) {
    const ang = (i * 360 / nAng + (level === "hard" ? 0 : r() * 4)) % 360;
    for (const pw of powers) {
      const sim = simulate(c, from, ang, pw); const sc = rate(sim, pw);
      if (sc < bs) { bs = sc; best = { ang, pw }; }
    }
  }
  if (level === "hard") {                                                // refine the best putt a little around its angle and power
    const b0 = best; for (let da = -2; da <= 2; da += 1) for (let dp = -6; dp <= 6; dp += 3) { const ang = b0.ang + da, pw = Math.max(5, Math.min(100, b0.pw + dp)), sim = simulate(c, from, ((ang % 360) + 360) % 360, pw), sc = rate(sim, pw); if (sc < bs) { bs = sc; best = { ang, pw }; } }
  }
  const wob = level === "hard" ? 0 : 3.2;                                // the medium bot does not aim perfectly
  return { type: "putt", angle: r2((((best.ang + (r() - 0.5) * 2 * wob) % 360) + 360) % 360), power: r2(Math.min(100, best.pw * (level === "hard" ? 1 : 0.94 + r() * 0.12))) };
}

const GameEngine = {
  id: "minigolf", minPlayers: 1, maxPlayers: 6,
  newGame, view, actions, act, awards, autoNext, deadline, courseOf, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scorecard.map(r => -r.reduce((a, b) => a + b, 0));                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["holes", "course", "play"],
  botLevels: ["easy", "medium", "hard"], botDecide, simulate
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
