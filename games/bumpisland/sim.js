/* Bump Island: the deterministic bump simulation, shared by the phone (to animate), the engine (the truth) and the computer players.
   One module, browser (window.BumpSim) and Node (module.exports). Rules for this file, because every machine must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.min / Math.max / Math.abs, plus Math.sqrt (exactly specified by IEEE 754, so identical everywhere).
       Never Math.sin, Math.cos, Math.pow, Math.exp or friends: engines are allowed to differ in the last digit. Headings are a table.
     - every number that matters lives in plain JSON objects.
   One round: every live blob gets a push (a heading and a strength 1 to 3) at the same instant, then the world runs STEPS fixed steps.
   Per step, in this order: move, blob-to-blob collisions (pairs in seat order), friction, edge check. A blob whose centre leaves the floe is out
   and stops being simulated. Whoever is still on the ice at the end keeps their position and loses their speed. */
(function (root) {
"use strict";

const R0 = 100, SHRINK = 12, BLOB_R = 8, STEPS = 180, SAMPLE = 3, MAX_ROUNDS = 8;
const FRICTION = 0.985, PUSH = 0.4, RESTITUTION = 0.9;        // PUSH: units per step per strength point, at the first step

/* sixteen unit vectors, clockwise from straight up (x to the right, y down) */
const HEADINGS = [[0, -1],
  [0.382683, -0.92388], [0.707107, -0.707107], [0.92388, -0.382683], [1, 0],
  [0.92388, 0.382683], [0.707107, 0.707107], [0.382683, 0.92388], [0, 1],
  [-0.382683, 0.92388], [-0.707107, 0.707107], [-0.92388, 0.382683], [-1, 0],
  [-0.92388, -0.382683], [-0.707107, -0.707107], [-0.382683, -0.92388]];

/* starting spots on a ring of radius 60, seat 0 at the top, then clockwise */
const START = {
  2: [[0, -60], [0, 60]],
  3: [[0, -60], [51.961524, 30], [-51.961524, 30]],
  4: [[0, -60], [60, 0], [0, 60], [-60, 0]],
  5: [[0, -60], [57.063391, -18.54102], [35.267115, 48.54102], [-35.267115, 48.54102], [-57.063391, -18.54102]],
  6: [[0, -60], [51.961524, -30], [51.961524, 30], [0, 60], [-51.961524, 30], [-51.961524, -30]],
  7: [[0, -60], [46.909889, -37.409388], [58.495675, 13.351256], [26.033024, 54.058132], [-26.033024, 54.058132], [-58.495675, 13.351256], [-46.909889, -37.409388]],
  8: [[0, -60], [42.426407, -42.426407], [60, 0], [42.426407, 42.426407], [0, 60], [-42.426407, 42.426407], [-60, 0], [-42.426407, -42.426407]]
};

function startBlobs(n) {
  const ring = START[Math.max(2, Math.min(8, n | 0))];
  return ring.map(p => ({ x: p[0], y: p[1], alive: true }));
}
function radiusFor(round) { return Math.max(0, R0 - SHRINK * (round - 1)); }

/* one round. blobs: [{x, y, alive}] per seat. plans: per seat null or { dir 0..15, strength 1..3 } (ignored for blobs that are not alive).
   Returns { blobs (new array), frames (one entry per SAMPLE steps plus the start; each is [[x, y] per seat]), outs: [{ seat, step }] }. Inputs are not changed. */
function resolve(blobs, plans, radius) {
  const n = blobs.length, B = [], outs = [], frames = [];
  for (let i = 0; i < n; i++) {
    const b = blobs[i], p = plans[i], h = p && b.alive ? HEADINGS[p.dir] : null;
    B.push({ x: b.x, y: b.y, vx: h ? h[0] * PUSH * p.strength : 0, vy: h ? h[1] * PUSH * p.strength : 0, alive: !!b.alive });
  }
  const snap = () => frames.push(B.map(b => [b.x, b.y]));
  snap();
  const D = 2 * BLOB_R, D2 = D * D, R2 = radius * radius;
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
        if (rv > 0) { const imp = (1 + RESTITUTION) * rv / 2; a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny; }
      }
    }
    for (let i = 0; i < n; i++) {
      const b = B[i]; if (!b.alive) continue;
      b.vx *= FRICTION; b.vy *= FRICTION;
      if (b.x * b.x + b.y * b.y > R2) { b.alive = false; outs.push({ seat: i, step: s }); }
    }
    if (s % SAMPLE === 0) snap();
  }
  return { blobs: B.map(b => ({ x: b.x, y: b.y, alive: b.alive })), frames, outs };
}

/* after a round the floe shrinks: marks (in place) every live blob now outside the radius as out, and returns them as [{ seat }] */
function shrink(blobs, radius) {
  const outs = [], R2 = radius * radius;
  blobs.forEach((b, i) => { if (b.alive && b.x * b.x + b.y * b.y > R2) { b.alive = false; outs.push({ seat: i }); } });
  return outs;
}

/* the heading that points most nearly at the middle of the floe (lowest index on ties) */
function towardCentre(b) {
  let best = 0, bd = -Infinity;
  for (let k = 0; k < 16; k++) { const d = -b.x * HEADINGS[k][0] - b.y * HEADINGS[k][1]; if (d > bd + 1e-9) { bd = d; best = k; } }
  return best;
}

const api = { R0, SHRINK, BLOB_R, STEPS, SAMPLE, MAX_ROUNDS, FRICTION, PUSH, RESTITUTION, HEADINGS, startBlobs, radiusFor, resolve, shrink, towardCentre };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BumpSim = api;
})(typeof window !== "undefined" ? window : this);
