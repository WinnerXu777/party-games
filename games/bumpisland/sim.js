/* Bump Island: the deterministic bump simulation, shared by the phone (to animate), the engine (the truth) and the computer players.
   One module, browser (window.BumpSim) and Node (module.exports). Rules for this file, because every machine must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.min / Math.max / Math.abs, plus Math.sqrt (exactly specified by IEEE 754, so identical everywhere).
       Never Math.sin, Math.cos, Math.pow, Math.exp or friends: engines are allowed to differ in the last digit. Headings are a table.
     - every number that matters lives in plain JSON objects.
   One round: every live blob gets a push (a heading and a strength 1 to 3) at the same instant, then the world runs STEPS fixed steps.
   Per step, in this order: move, blob-to-blob collisions (pairs in blob order), posts, the round's surprise, snowballs, friction, edge check. A blob whose centre leaves
   the floe is out and stops being simulated. Whoever is still on the ice at the end keeps their position and loses their speed.
   The simulation knows blobs, not players: with teams the engine decides who owns which blob.
   Islands (MAPS): "round" is a circle, "long" is a tall oval, "pinball" is a circle with ice posts that throw blobs back. Every island is described
   by one radius that shrinks 12 a round; SHAPE stretches it sideways and up and down. "ring" has a hole in the middle that closes as the floe shrinks.
   "twin" is two round floes joined by a bridge, which is gone once the radius is below BRIDGE_R (from round 3).
   A crack breaks one side off for good: cuts is a list of [side 0..3 (top, right, bottom, left), how far out the ice still reaches on that side].
   Surprises (one a round, known before anyone chooses): { kind: "fish", x, y }: whoever touches it first pushes harder next round;
   { kind: "snow", x, y }: a pile that stops the first character to reach it; { kind: "crack", side, at }: breaks off after the slide;
   { kind: "seal", x, y, vx, vy }: slides along a straight line and throws back whoever it meets.
   Snowballs come from the players who are out: { seat, spot 0..7 }, each rolls from the rim straight through the middle and nudges the first character it meets. */
(function (root) {
"use strict";

const R0 = 100, SHRINK = 12, BLOB_R = 8, STEPS = 180, SAMPLE = 3, MAX_ROUNDS = 8;
const FRICTION = 0.985, PUSH = 0.5;                            // PUSH: units per step per strength point, at the first step
const RESTITUTION = 1.3, MIN_KICK = 0.6;                       // over 1 on purpose: a hit gives back more than it took, and even a soft touch shoves (units per step, each)
const POST_BOUNCE = 1.4, POST_MIN = 1.1, POST_MAX = 2.2;       // speed after a post = POST_BOUNCE times the speed before it, kept between the two limits

const STRONGER = 1.35, FISH_R = 6, PILE_R = 8, SEAL_R = 10, SEAL_BOUNCE = 1.1, BALL_R = 4, BALL_V = 1.7;

const MAPS = ["round", "long", "pinball", "ring", "twin"];
const SHAPE = { round: [1, 1], long: [0.8, 1.3], pinball: [1, 1], ring: [1, 1], twin: [0.62, 1.28] };
const HOLE = 0.26;                                              // ring: the hole, as a part of the radius
const TWIN_R = 0.62, TWIN_C = 0.66, BRIDGE_W = 11, BRIDGE_R = 80;   // twin: each floe's radius and how far its middle is from the island's middle, as parts of the radius; half the width of the bridge
const SIDES = ["top", "right", "bottom", "left"];

/* sixteen unit vectors, clockwise from straight up (x to the right, y down) */
const HEADINGS = [[0, -1],
  [0.382683, -0.92388], [0.707107, -0.707107], [0.92388, -0.382683], [1, 0],
  [0.92388, 0.382683], [0.707107, 0.707107], [0.382683, 0.92388], [0, 1],
  [-0.382683, 0.92388], [-0.707107, 0.707107], [-0.92388, 0.382683], [-1, 0],
  [-0.92388, -0.382683], [-0.707107, -0.707107], [-0.382683, -0.92388]];

/* directions of the starting spots, blob 0 at the top, then clockwise (written for a ring of radius 60; START_SCALE brings it in to 45) */
const START_SCALE = { round: [0.75, 0.75], long: [0.64, 0.82], pinball: [0.75, 0.75], ring: [0.98, 0.98] };
const START = {
  2: [[0, -60], [0, 60]],
  3: [[0, -60], [51.961524, 30], [-51.961524, 30]],
  4: [[0, -60], [60, 0], [0, 60], [-60, 0]],
  5: [[0, -60], [57.063391, -18.54102], [35.267115, 48.54102], [-35.267115, 48.54102], [-57.063391, -18.54102]],
  6: [[0, -60], [51.961524, -30], [51.961524, 30], [0, 60], [-51.961524, 30], [-51.961524, -30]],
  7: [[0, -60], [46.909889, -37.409388], [58.495675, 13.351256], [26.033024, 54.058132], [-26.033024, 54.058132], [-58.495675, 13.351256], [-46.909889, -37.409388]],
  8: [[0, -60], [42.426407, -42.426407], [60, 0], [42.426407, 42.426407], [0, 60], [-42.426407, 42.426407], [-60, 0], [-42.426407, -42.426407]]
};

/* pinball ice: [x, y, r] by the number of blobs, so that every starting spot has the same view of the posts */
const FOUR = [[20, -20, 6], [20, 20, 6], [-20, 20, 6], [-20, -20, 6]];
const POSTS = {
  2: FOUR, 4: FOUR,
  3: [[24.248711, -14, 6], [0, 28, 6], [-24.248711, -14, 6]],
  5: [[17.633558, -24.27051, 6], [28.531695, 9.27051, 6], [0, 30, 6], [-28.531695, 9.27051, 6], [-17.633558, -24.27051, 6]],
  6: [[14, -24.248711, 6], [14, 24.248711, 6], [-28, 0, 6]],
  7: [[0, 0, 9]],
  8: [[10.715136, -25.868627, 6], [25.868627, 10.715136, 6], [-10.715136, 25.868627, 6], [-25.868627, -10.715136, 6]]
};

/* turn: which spot blob 0 gets. On the long floe the ends are safer than the sides, so the engine draws it at random. */
function startBlobs(n, map, turn) {
  if (map === "twin") {                                        // the first half on the upper floe, the rest on the lower one
    const m = Math.max(2, Math.min(8, n | 0)), up = Math.floor((m + 1) / 2), out = [];
    for (let i = 0; i < m; i++) { const j = (i + (turn | 0)) % m, low = j >= up, k = low ? j - up : j, c = low ? m - up : up, q = c === 1 ? [0, 0] : START[c][k], f = 0.45, sx = c === 2 ? q[1] * f : q[0] * f, sy = c === 2 ? 0 : q[1] * f; out.push({ x: sx, y: (low ? 1 : -1) * (TWIN_C * R0 - sy), alive: true }); }
    return out;
  }
  const ring = START[Math.max(2, Math.min(8, n | 0))], k = START_SCALE[map] || START_SCALE.round;
  return ring.map((_, i) => { const p = ring[(i + (turn | 0)) % ring.length]; return { x: p[0] * k[0], y: p[1] * k[1], alive: true }; });
}
function radiusFor(round) { return Math.max(0, R0 - SHRINK * (round - 1)); }
/* how far out a spot is, squared, in the island's own radius units: a blob is on the ice while this is at most radius * radius */
function depth(b, map) {
  if (map === "twin") {                                        // the smallest radius at which this spot is on one of the two floes; spots that never are count as far out
    const q = TWIN_C * TWIN_C - TWIN_R * TWIN_R, y = Math.abs(b.y), h = TWIN_C * y, d = h * h - q * (b.x * b.x + b.y * b.y); if (d < 0) return 10 * R0 * R0 + b.x * b.x;
    const need = (h - Math.sqrt(d)) / q; return need * need;
  }
  const k = SHAPE[map] || SHAPE.round, x = b.x / k[0], y = b.y / k[1]; return x * x + y * y;
}
const cutOff = (b, cuts) => !!cuts && cuts.some(c => (c[0] === 0 ? -b.y : c[0] === 1 ? b.x : c[0] === 2 ? b.y : -b.x) > c[1]);
const bridgeAt = (radius, map) => map === "twin" && radius > BRIDGE_R;
/* is this spot ice? */
function onIce(b, radius, map, cuts) {
  if (cutOff(b, cuts)) return false;
  if (map === "twin") {
    const y = Math.abs(b.y) - TWIN_C * radius, r = TWIN_R * radius; if (b.x * b.x + y * y <= r * r) return true;
    return bridgeAt(radius, map) && Math.abs(b.x) <= BRIDGE_W && Math.abs(b.y) <= TWIN_C * radius;
  }
  const d = depth(b, map); if (map === "ring" && d < HOLE * HOLE * radius * radius) return false;
  return d <= radius * radius;
}
const inside = (b, radius, map, cuts) => b.alive && onIce(b, radius, map, cuts);
/* what a crack leaves of the island: the cuts for the next round */
const cutsAfter = (cuts, surprise) => (cuts || []).concat(surprise && surprise.kind === "crack" ? [[surprise.side, surprise.at]] : []);
/* the posts still standing: a post sinks when the edge reaches it */
function postsFor(map, n, radius) {
  if (map !== "pinball") return [];
  return POSTS[Math.max(2, Math.min(8, n | 0))].filter(p => Math.sqrt(p[0] * p[0] + p[1] * p[1]) + p[2] <= radius);
}

/* one round. blobs: [{x, y, alive}]. plans: per blob null (stands still) or { dir 0..15, strength 1..3 } (ignored for blobs that are not alive).
   Returns { blobs (new array), frames (one entry per SAMPLE steps plus the start; each is [[x, y] per blob]), outs: [{ blob, step }],
   hits: [{ step, a, b, v, spin, pa, pb }], got, balls }: v is the closing speed, spin the sideways speed (signed), pa and pb where the two were. A hit on a post has b: null and post: [x, y, r],
   one on the seal b: null and seal: [x, y]. got: { blob, step } for whoever reached the fish or the snow pile, or null.
   balls: [{ seat, spot, x, y, vx, vy, end, hit }]: a snowball starts at x, y, moves vx, vy a step and is gone at step `end`; hit is the blob it nudged or null.
   more (optional): { cuts, surprise, snow: [{ seat, spot }], strong: [blob, ...] }. Inputs are not changed. */
function resolve(blobs, plans, radius, map, more) {
  const n = blobs.length, B = [], outs = [], frames = [], hits = [], posts = postsFor(map, n, radius), M = more || {}, cuts = M.cuts, sp = M.surprise, strong = M.strong || [], balls = (M.snow || []).map(q => ballFrom(q, radius, map)); let got = null;
  for (let i = 0; i < n; i++) {
    const b = blobs[i], p = plans[i], h = p && b.alive ? HEADINGS[p.dir] : null, f = h ? PUSH * p.strength * (strong.includes(i) ? STRONGER : 1) : 0;
    B.push({ x: b.x, y: b.y, vx: h ? h[0] * f : 0, vy: h ? h[1] * f : 0, alive: !!b.alive });
  }
  const snap = () => frames.push(B.map(b => [b.x, b.y]));
  snap();
  const D = 2 * BLOB_R, D2 = D * D;
  for (let s = 1; s <= STEPS; s++) {
    for (let i = 0; i < n; i++) if (B[i].alive) { B[i].x += B[i].vx; B[i].y += B[i].vy; }
    for (let i = 0; i < n; i++) {
      if (!B[i].alive) continue;
      for (let j = i + 1; j < n; j++) {
        if (!B[j].alive) continue;
        const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
        if (d2 >= D2) continue;
        let d = Math.sqrt(d2), nx, ny;
        if (d < 1e-9) { d = 0; nx = 1; ny = 0; } else { nx = dx / d; ny = dy / d; }
        const half = (D - d) / 2;
        a.x -= nx * half; a.y -= ny * half; b.x += nx * half; b.y += ny * half;
        const rv = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (rv > 0) {
          hits.push({ step: s, a: i, b: j, v: rv, spin: (b.vx - a.vx) * ny - (b.vy - a.vy) * nx, pa: [a.x, a.y], pb: [b.x, b.y] });
          const imp = Math.max((1 + RESTITUTION) * rv / 2, MIN_KICK); a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny;
        }
      }
    }
    for (let i = 0; i < n; i++) {
      const b = B[i]; if (!b.alive) continue;
      for (const p of posts) {
        const dx = b.x - p[0], dy = b.y - p[1], gap = BLOB_R + p[2], d2 = dx * dx + dy * dy;
        if (d2 >= gap * gap) continue;
        const d = Math.sqrt(d2), nx = d < 1e-9 ? 0 : dx / d, ny = d < 1e-9 ? 1 : dy / d, vn = b.vx * nx + b.vy * ny;
        b.x = p[0] + nx * gap; b.y = p[1] + ny * gap;
        if (vn < 0) {
          hits.push({ step: s, a: i, b: null, post: p.slice(), v: -vn, spin: b.vy * nx - b.vx * ny, pa: [b.x, b.y], pb: null });
          const back = Math.min(Math.max(-vn * POST_BOUNCE, POST_MIN), POST_MAX) - vn; b.vx += back * nx; b.vy += back * ny;
        }
      }
    }
    if (sp && sp.kind === "seal") for (let i = 0; i < n; i++) {
      const b = B[i]; if (!b.alive) continue; const cx = sp.x + sp.vx * s, cy = sp.y + sp.vy * s, dx = b.x - cx, dy = b.y - cy, gap = BLOB_R + SEAL_R, d2 = dx * dx + dy * dy; if (d2 >= gap * gap) continue;
      const d = Math.sqrt(d2), nx = d < 1e-9 ? 0 : dx / d, ny = d < 1e-9 ? 1 : dy / d, rv = (b.vx - sp.vx) * nx + (b.vy - sp.vy) * ny; b.x = cx + nx * gap; b.y = cy + ny * gap;
      if (rv < 0) { hits.push({ step: s, a: i, b: null, seal: [cx, cy], v: -rv, spin: 0, pa: [b.x, b.y], pb: null }); b.vx -= SEAL_BOUNCE * rv * nx; b.vy -= SEAL_BOUNCE * rv * ny; }
    }
    if (sp && !got && (sp.kind === "fish" || sp.kind === "snow")) for (let i = 0; i < n && !got; i++) {
      const b = B[i], gap = BLOB_R + (sp.kind === "fish" ? FISH_R : PILE_R), dx = b.x - sp.x, dy = b.y - sp.y; if (!b.alive || dx * dx + dy * dy >= gap * gap) continue;
      got = { blob: i, step: s }; if (sp.kind === "snow") { b.vx = 0; b.vy = 0; }
    }
    for (const q of balls) {
      if (q.end !== null) continue; const x = q.x + q.vx * s, y = q.y + q.vy * s;
      for (let i = 0; i < n; i++) { const b = B[i], dx = b.x - x, dy = b.y - y; if (!b.alive || dx * dx + dy * dy >= (BLOB_R + BALL_R) * (BLOB_R + BALL_R)) continue; q.end = s; q.hit = i; b.vx += q.vx / BALL_V * PUSH; b.vy += q.vy / BALL_V * PUSH; break; }
      if (q.end === null && (s >= q.last || posts.some(p => (x - p[0]) * (x - p[0]) + (y - p[1]) * (y - p[1]) < (p[2] + BALL_R) * (p[2] + BALL_R)))) q.end = s;
    }
    for (let i = 0; i < n; i++) {
      const b = B[i]; if (!b.alive) continue;
      b.vx *= FRICTION; b.vy *= FRICTION;
      if (!inside(b, radius, map, cuts)) { b.alive = false; outs.push({ blob: i, step: s }); }
    }
    if (s % SAMPLE === 0) snap();
  }
  return { blobs: B.map(b => ({ x: b.x, y: b.y, alive: b.alive })), frames, outs, hits, got, balls: balls.map(q => ({ seat: q.seat, spot: q.spot, x: q.x, y: q.y, vx: q.vx, vy: q.vy, end: q.end === null ? STEPS : q.end, hit: q.hit })) };
}
/* the 8 places on the rim a snowball can come from: spot 0 at the top, then clockwise */
function rimSpot(spot, radius, map) { const h = HEADINGS[spot * 2], k = SHAPE[map] || SHAPE.round; return [h[0] * k[0] * radius, h[1] * k[1] * radius]; }
function ballFrom(q, radius, map) { const p = rimSpot(q.spot, radius, map), d = Math.sqrt(p[0] * p[0] + p[1] * p[1]); return { seat: q.seat, spot: q.spot, x: p[0], y: p[1], vx: -p[0] / d * BALL_V, vy: -p[1] / d * BALL_V, last: Math.floor(2 * d / BALL_V), end: null, hit: null }; }

/* after a round the floe shrinks: marks (in place) every live blob now outside the radius as out, and returns them as [{ blob, depth }] */
function shrink(blobs, radius, map, cuts) {
  const outs = [];
  blobs.forEach((b, i) => { if (b.alive && !inside(b, radius, map, cuts)) { b.alive = false; outs.push({ blob: i, depth: depth(b, map) }); } });
  return outs;
}

/* the heading that points most nearly at the middle of the floe (lowest index on ties) */
function towardCentre(b) {
  let best = 0, bd = -Infinity;
  for (let k = 0; k < 16; k++) { const d = -b.x * HEADINGS[k][0] - b.y * HEADINGS[k][1]; if (d > bd + 1e-9) { bd = d; best = k; } }
  return best;
}

/* the heading in which a Gentle push ends on the safest ice: the most ice all around it, and none of the way over water. On a round floe that is toward
   the middle; on the ring, toward the middle of the band; on a twin floe, toward the middle of its own half. */
const GENTLE = 31, FEEL = [8, 16, 24, 34, 46, 60];
function safest(b, radius, map, cuts) {
  let best = 0, bs = -Infinity;
  for (let k = 0; k < 16; k++) {
    const h = HEADINGS[k], at = d => ({ x: b.x + h[0] * d, y: b.y + h[1] * d }), end = at(GENTLE); let sc = 0;
    for (const d of [8, 16, 24, GENTLE]) if (!onIce(at(d), radius, map, cuts)) sc -= 200;
    for (const d of FEEL) for (let j = 0; j < 16; j += 2) if (onIce({ x: end.x + HEADINGS[j][0] * d, y: end.y + HEADINGS[j][1] * d }, radius, map, cuts)) sc += 1;
    if (sc > bs) { bs = sc; best = k; }
  }
  return best;
}

const api = { R0, SHRINK, BLOB_R, STEPS, SAMPLE, MAX_ROUNDS, FRICTION, PUSH, RESTITUTION, MIN_KICK, HEADINGS, STRONGER, FISH_R, PILE_R, SEAL_R, BALL_R, BALL_V, HOLE, TWIN_R, TWIN_C, BRIDGE_W, SIDES, MAPS, SHAPE, startBlobs, radiusFor, depth, onIce, bridgeAt, cutsAfter, rimSpot, inside, postsFor, resolve, shrink, towardCentre, safest };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BumpSim = api;
})(typeof window !== "undefined" ? window : this);
