/* Bump Island: the deterministic bump simulation, shared by the phone (to animate), the engine (the truth) and the computer players.
   One module, browser (window.BumpSim) and Node (module.exports). Rules for this file, because every machine must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.min / Math.max / Math.abs, plus Math.sqrt (exactly specified by IEEE 754, so identical everywhere).
       Never Math.sin, Math.cos, Math.pow, Math.exp or friends: engines are allowed to differ in the last digit. Headings are a table.
     - every number that matters lives in plain JSON objects.
   One round: every live blob gets a push (a heading and a strength 1 to 3) at the same instant, then the world runs STEPS fixed steps.
   Per step, in this order: move, blob-to-blob collisions (pairs in blob order), post collisions, friction, edge check. A blob whose centre leaves
   the floe is out and stops being simulated. Whoever is still on the ice at the end keeps their position and loses their speed.
   The simulation knows blobs, not players: with teams the engine decides who owns which blob.
   Islands (MAPS): "round" is a circle, "long" is a tall oval, "pinball" is a circle with ice posts that throw blobs back. Every island is described
   by one radius that shrinks 12 a round; SHAPE stretches it sideways and up and down. */
(function (root) {
"use strict";

const R0 = 100, SHRINK = 12, BLOB_R = 8, STEPS = 180, SAMPLE = 3, MAX_ROUNDS = 8;
const FRICTION = 0.985, PUSH = 0.5;                            // PUSH: units per step per strength point, at the first step
const RESTITUTION = 1.3, MIN_KICK = 0.6;                       // over 1 on purpose: a hit gives back more than it took, and even a soft touch shoves (units per step, each)
const POST_BOUNCE = 1.4, POST_MIN = 1.1, POST_MAX = 2.2;       // speed after a post = POST_BOUNCE times the speed before it, kept between the two limits

const MAPS = ["round", "long", "pinball"];
const SHAPE = { round: [1, 1], long: [0.8, 1.3], pinball: [1, 1] };

/* sixteen unit vectors, clockwise from straight up (x to the right, y down) */
const HEADINGS = [[0, -1],
  [0.382683, -0.92388], [0.707107, -0.707107], [0.92388, -0.382683], [1, 0],
  [0.92388, 0.382683], [0.707107, 0.707107], [0.382683, 0.92388], [0, 1],
  [-0.382683, 0.92388], [-0.707107, 0.707107], [-0.92388, 0.382683], [-1, 0],
  [-0.92388, -0.382683], [-0.707107, -0.707107], [-0.382683, -0.92388]];

/* directions of the starting spots, blob 0 at the top, then clockwise (written for a ring of radius 60; START_SCALE brings it in to 45) */
const START_SCALE = { round: [0.75, 0.75], long: [0.64, 0.82], pinball: [0.75, 0.75] };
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
  const ring = START[Math.max(2, Math.min(8, n | 0))], k = START_SCALE[map] || START_SCALE.round;
  return ring.map((_, i) => { const p = ring[(i + (turn | 0)) % ring.length]; return { x: p[0] * k[0], y: p[1] * k[1], alive: true }; });
}
function radiusFor(round) { return Math.max(0, R0 - SHRINK * (round - 1)); }
/* how far out a spot is, squared, in the island's own radius units: a blob is on the ice while this is at most radius * radius */
function depth(b, map) { const k = SHAPE[map] || SHAPE.round, x = b.x / k[0], y = b.y / k[1]; return x * x + y * y; }
const inside = (b, radius, map) => b.alive && depth(b, map) <= radius * radius;
/* the posts still standing: a post sinks when the edge reaches it */
function postsFor(map, n, radius) {
  if (map !== "pinball") return [];
  return POSTS[Math.max(2, Math.min(8, n | 0))].filter(p => Math.sqrt(p[0] * p[0] + p[1] * p[1]) + p[2] <= radius);
}

/* one round. blobs: [{x, y, alive}]. plans: per blob null (stands still) or { dir 0..15, strength 1..3 } (ignored for blobs that are not alive).
   Returns { blobs (new array), frames (one entry per SAMPLE steps plus the start; each is [[x, y] per blob]), outs: [{ blob, step }],
   hits: [{ step, a, b, v, spin, pa, pb }] }: v is the closing speed, spin the sideways speed (signed), pa and pb where the two were. A hit on a post has b: null and post: [x, y, r].
   Inputs are not changed. */
function resolve(blobs, plans, radius, map) {
  const n = blobs.length, B = [], outs = [], frames = [], hits = [], posts = postsFor(map, n, radius);
  for (let i = 0; i < n; i++) {
    const b = blobs[i], p = plans[i], h = p && b.alive ? HEADINGS[p.dir] : null;
    B.push({ x: b.x, y: b.y, vx: h ? h[0] * PUSH * p.strength : 0, vy: h ? h[1] * PUSH * p.strength : 0, alive: !!b.alive });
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
    for (let i = 0; i < n; i++) {
      const b = B[i]; if (!b.alive) continue;
      b.vx *= FRICTION; b.vy *= FRICTION;
      if (!inside(b, radius, map)) { b.alive = false; outs.push({ blob: i, step: s }); }
    }
    if (s % SAMPLE === 0) snap();
  }
  return { blobs: B.map(b => ({ x: b.x, y: b.y, alive: b.alive })), frames, outs, hits };
}

/* after a round the floe shrinks: marks (in place) every live blob now outside the radius as out, and returns them as [{ blob, depth }] */
function shrink(blobs, radius, map) {
  const outs = [];
  blobs.forEach((b, i) => { if (b.alive && !inside(b, radius, map)) { b.alive = false; outs.push({ blob: i, depth: depth(b, map) }); } });
  return outs;
}

/* the heading that points most nearly at the middle of the floe (lowest index on ties) */
function towardCentre(b) {
  let best = 0, bd = -Infinity;
  for (let k = 0; k < 16; k++) { const d = -b.x * HEADINGS[k][0] - b.y * HEADINGS[k][1]; if (d > bd + 1e-9) { bd = d; best = k; } }
  return best;
}

const api = { R0, SHRINK, BLOB_R, STEPS, SAMPLE, MAX_ROUNDS, FRICTION, PUSH, RESTITUTION, MIN_KICK, HEADINGS, MAPS, SHAPE, startBlobs, radiusFor, depth, inside, postsFor, resolve, shrink, towardCentre };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BumpSim = api;
})(typeof window !== "undefined" ? window : this);
