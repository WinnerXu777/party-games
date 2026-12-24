/* Boomhill: the deterministic artillery maths, shared by the phone (to animate), the engine (the truth) and the computer players.
   Browser (window.BoomSim) and Node (module.exports). No Math.random, no Date.now, no trig, no square roots, no Math.pow: only + - * / and
   Math.floor / Math.round / Math.min / Math.max / Math.abs, so every device gets the same answer. Angles come from a table of whole degrees.
   The hill is an array of W integer ground heights (y grows UP here: 0 is the bottom). Tanks are { x, hp, alive }; a tank always rests on the ground at its column.
   Above the hill there can be a second layer: hi[x] and lo[x] are the top and the underside of a slab (a bridge or a floating island), both 0 where there
   is none. A tank or crate stands on whichever surface is under it (`y`, the height of its tracks); if that surface is blown away it drops.
   volley() flies any number of shells at the same time, step by step (a step goes in seat order, craters apply the moment a shell lands), and returns
   what happened without changing its inputs; a single shot is a volley of one. */
(function (root) {
"use strict";

const W = 160, G = 0.035, SPEED = 0.023, WIND_K = 0.0015, TANK_R = 5, TANK_H = 3, MUZZLE = 5, SELF_STEPS = 10, MAX_STEPS = 420, HP = 160;
/* r: crater radius, dmg: damage of a direct hit, ammo: how many a tank starts with (-1: no limit).
   split: opens at the top of its flight into three small shells. digger: drills on through the ground and goes off inside the hill (or under a tank).
   bounce: skips off the ground twice before it goes off. dirt: builds a hill instead of digging one, and hurts nobody.
   magnet: digs nothing; every tank is pulled up to PULL columns toward it, the way it would drive. */
const WEAPONS = { shell: { r: 9, dmg: 45, ammo: -1 }, boulder: { r: 15, dmg: 70, ammo: 3 }, split: { r: 7, dmg: 34, ammo: 1 }, digger: { r: 12, dmg: 60, ammo: 1 }, bounce: { r: 10, dmg: 55, ammo: 1 }, dirt: { r: 13, dmg: 0, ammo: 1 }, magnet: { r: 8, dmg: 25, ammo: 1 } };
const LIMITED = ["boulder", "split", "digger", "bounce", "dirt", "magnet"], PULL = 5, HIGHEST = 95, DRILL = 16, HOPS = 2, SPREAD = 0.32;
const DRIVE = 10, CLIMB = 3, GAP = 9;                  // a tank may drive up to 10 columns before it fires, up steps of at most 3, and never into another tank
const CRATE_R = 5, FLOOD_DMG = 10;

/* [cos, sin] for 0..180 whole degrees */
const ANGLES = [
  [1,0],[0.999848,0.017452],[0.999391,0.034899],[0.99863,0.052336],[0.997564,0.069756],[0.996195,0.087156],[0.994522,0.104528],[0.992546,0.121869],[0.990268,0.139173],
  [0.987688,0.156434],[0.984808,0.173648],[0.981627,0.190809],[0.978148,0.207912],[0.97437,0.224951],[0.970296,0.241922],[0.965926,0.258819],[0.961262,0.275637],[0.956305,0.292372],
  [0.951057,0.309017],[0.945519,0.325568],[0.939693,0.34202],[0.93358,0.358368],[0.927184,0.374607],[0.920505,0.390731],[0.913545,0.406737],[0.906308,0.422618],[0.898794,0.438371],
  [0.891007,0.45399],[0.882948,0.469472],[0.87462,0.48481],[0.866025,0.5],[0.857167,0.515038],[0.848048,0.529919],[0.838671,0.544639],[0.829038,0.559193],[0.819152,0.573576],
  [0.809017,0.587785],[0.798636,0.601815],[0.788011,0.615661],[0.777146,0.62932],[0.766044,0.642788],[0.75471,0.656059],[0.743145,0.669131],[0.731354,0.681998],[0.71934,0.694658],
  [0.707107,0.707107],[0.694658,0.71934],[0.681998,0.731354],[0.669131,0.743145],[0.656059,0.75471],[0.642788,0.766044],[0.62932,0.777146],[0.615661,0.788011],[0.601815,0.798636],
  [0.587785,0.809017],[0.573576,0.819152],[0.559193,0.829038],[0.544639,0.838671],[0.529919,0.848048],[0.515038,0.857167],[0.5,0.866025],[0.48481,0.87462],[0.469472,0.882948],
  [0.45399,0.891007],[0.438371,0.898794],[0.422618,0.906308],[0.406737,0.913545],[0.390731,0.920505],[0.374607,0.927184],[0.358368,0.93358],[0.34202,0.939693],[0.325568,0.945519],
  [0.309017,0.951057],[0.292372,0.956305],[0.275637,0.961262],[0.258819,0.965926],[0.241922,0.970296],[0.224951,0.97437],[0.207912,0.978148],[0.190809,0.981627],[0.173648,0.984808],
  [0.156434,0.987688],[0.139173,0.990268],[0.121869,0.992546],[0.104528,0.994522],[0.087156,0.996195],[0.069756,0.997564],[0.052336,0.99863],[0.034899,0.999391],[0.017452,0.999848],
  [0,1],[-0.017452,0.999848],[-0.034899,0.999391],[-0.052336,0.99863],[-0.069756,0.997564],[-0.087156,0.996195],[-0.104528,0.994522],[-0.121869,0.992546],[-0.139173,0.990268],
  [-0.156434,0.987688],[-0.173648,0.984808],[-0.190809,0.981627],[-0.207912,0.978148],[-0.224951,0.97437],[-0.241922,0.970296],[-0.258819,0.965926],[-0.275637,0.961262],[-0.292372,0.956305],
  [-0.309017,0.951057],[-0.325568,0.945519],[-0.34202,0.939693],[-0.358368,0.93358],[-0.374607,0.927184],[-0.390731,0.920505],[-0.406737,0.913545],[-0.422618,0.906308],[-0.438371,0.898794],
  [-0.45399,0.891007],[-0.469472,0.882948],[-0.48481,0.87462],[-0.5,0.866025],[-0.515038,0.857167],[-0.529919,0.848048],[-0.544639,0.838671],[-0.559193,0.829038],[-0.573576,0.819152],
  [-0.587785,0.809017],[-0.601815,0.798636],[-0.615661,0.788011],[-0.62932,0.777146],[-0.642788,0.766044],[-0.656059,0.75471],[-0.669131,0.743145],[-0.681998,0.731354],[-0.694658,0.71934],
  [-0.707107,0.707107],[-0.71934,0.694658],[-0.731354,0.681998],[-0.743145,0.669131],[-0.75471,0.656059],[-0.766044,0.642788],[-0.777146,0.62932],[-0.788011,0.615661],[-0.798636,0.601815],
  [-0.809017,0.587785],[-0.819152,0.573576],[-0.829038,0.559193],[-0.838671,0.544639],[-0.848048,0.529919],[-0.857167,0.515038],[-0.866025,0.5],[-0.87462,0.48481],[-0.882948,0.469472],
  [-0.891007,0.45399],[-0.898794,0.438371],[-0.906308,0.422618],[-0.913545,0.406737],[-0.920505,0.390731],[-0.927184,0.374607],[-0.93358,0.358368],[-0.939693,0.34202],[-0.945519,0.325568],
  [-0.951057,0.309017],[-0.956305,0.292372],[-0.961262,0.275637],[-0.965926,0.258819],[-0.970296,0.241922],[-0.97437,0.224951],[-0.978148,0.207912],[-0.981627,0.190809],[-0.984808,0.173648],
  [-0.987688,0.156434],[-0.990268,0.139173],[-0.992546,0.121869],[-0.994522,0.104528],[-0.996195,0.087156],[-0.997564,0.069756],[-0.99863,0.052336],[-0.999391,0.034899],[-0.999848,0.017452],
  [-1,0]
];

const SQRT = []; { let s = 0; for (let n = 0; n <= 400; n++) { while ((s + 1) * (s + 1) <= n) s++; SQRT.push(s); } }      // floor(sqrt(n)) for the crater circle

const intIn = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
function makeTerrain(rng) {
  const pts = []; let h = intIn(rng, 30, 70);
  for (let i = 0; i <= W / 16; i++) { pts.push(h); h = Math.max(20, Math.min(80, h + intIn(rng, -18, 18))); }
  const raw = []; for (let x = 0; x < W; x++) { const seg = Math.floor(x / 16), k = x % 16, a = pts[seg], b = pts[seg + 1]; raw.push(a + Math.floor((b - a) * k / 16)); }
  return raw.map((v, x) => x === 0 || x === W - 1 ? v : Math.floor((raw[x - 1] + 2 * v + raw[x + 1]) / 4));
}
function slots(n, rng) {                                           // one starting column per seat, evenly spread, order shuffled by the seed
  const xs = []; for (let i = 0; i < n; i++) xs.push(Math.floor(W * (2 * i + 1) / (2 * n)));
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)), t = xs[i]; xs[i] = xs[j]; xs[j] = t; }
  return xs;
}
const tankY = (terrain, tank) => (tank.y === undefined ? terrain[tank.x] : tank.y) + TANK_H;          // the middle of a tank

/* ---------------- landscapes ---------------- */
/* kinds: hills, peaks (twin peaks), canyon (with a bridge), islands (floating), lake. water: height of the water (0: none); lake: the columns it starts from.
   ends: a bridge falls where it is no longer joined to one of these columns (null: the slabs float by themselves). */
const KINDS = ["hills", "peaks", "canyon", "islands", "lake"];
const none = () => { const a = []; for (let x = 0; x < W; x++) a.push(0); return a; };
function through(pts) {                                            // whole heights along straight lines between [x, h] points, softened once
  const raw = []; let i = 0; for (let x = 0; x < W; x++) { while (i < pts.length - 2 && pts[i + 1][0] <= x) i++; const a = pts[i], b = pts[i + 1]; raw.push(a[1] + Math.floor((b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))); }
  return raw.map((v, x) => x === 0 || x === W - 1 ? v : Math.floor((raw[x - 1] + 2 * v + raw[x + 1]) / 4));
}
function makeLand(rng, kind) {
  const k = KINDS.includes(kind) ? kind : KINDS[intIn(rng, 0, KINDS.length - 1)], land = { kind: k, g: null, hi: none(), lo: none(), water: 0, lake: [], ends: null }, j = (v, d) => v + intIn(rng, -d, d);
  if (k === "hills") land.g = makeTerrain(rng);
  else if (k === "peaks") { const a = j(46, 5), b = j(114, 5); land.g = through([[0, j(34, 5)], [18, j(30, 5)], [a - 10, j(62, 3)], [a, j(84, 4)], [a + 10, j(60, 3)], [j(80, 4), j(20, 3)], [b - 10, j(60, 3)], [b, j(84, 4)], [b + 10, j(62, 3)], [142, j(30, 5)], [160, j(34, 5)]]); }
  else if (k === "canyon") {
    const h = j(58, 4), a = j(50, 3), b = j(110, 3); land.g = through([[0, j(h + 6, 4)], [22, j(h - 3, 3)], [a, h], [a + 9, j(24, 3)], [j(80, 6), j(12, 2)], [b - 9, j(24, 3)], [b, h], [138, j(h - 3, 3)], [160, j(h + 6, 4)]]);
    for (let x = a - 2; x <= b + 2; x++) { land.hi[x] = h + 1; land.lo[x] = h - 5; } land.ends = [a - 2, b + 2];
  } else if (k === "islands") {
    land.g = through([[0, j(26, 6)], [30, j(14, 4)], [60, j(20, 5)], [90, j(13, 4)], [125, j(20, 5)], [160, j(28, 6)]]);
    const n = 5; for (let i = 0; i < n; i++) { const c = 16 + 32 * i, hw = intIn(rng, 9, 13), h = i % 2 ? j(68, 7) : j(46, 6); for (let x = Math.max(0, c - hw); x <= Math.min(W - 1, c + hw); x++) { const d = Math.abs(x - c); land.hi[x] = h + (d < hw - 2 ? 1 : 0); land.lo[x] = h - 6 - Math.floor((hw - d) * 0.6); } }
  } else {
    const w = land.water = 38; land.g = through([[0, j(62, 5)], [20, j(50, 4)], [46, j(46, 2)], [54, 36], [60, j(22, 2)], [66, 32], [70, j(47, 2)], [90, j(47, 2)], [94, 32], [100, j(22, 2)], [106, 36], [114, j(46, 2)], [140, j(50, 4)], [160, j(62, 5)]]); land.lake = [60, 100]; void w;
  }
  return land;
}
/* which columns are under water: everything below the water line that is joined to the lake, so a crater beside it fills up */
function flood(g, water, lake) {
  const wet = g.map(() => false); if (!water) return wet;
  for (const c of lake) { for (let x = c; x >= 0 && g[x] < water; x--) wet[x] = true; for (let x = c + 1; x < W && g[x] < water; x++) wet[x] = true; }
  return wet;
}
const topAt = (land, x) => (land.hi[x] > land.lo[x] ? land.hi[x] : land.g[x]);
const restAt = (g, hi, lo, x, y) => (hi[x] > lo[x] && y >= hi[x] ? hi[x] : g[x]);         // what something at height y in column x ends up standing on
/* drive: from column x, height y, `dx` columns (sign is the direction). others: [x] of the tanks in the way. Returns the columns passed, [[x, y]], first the start. */
function drive(land, x, y, dx, others) {
  const path = [[x, y]], dir = dx > 0 ? 1 : -1;
  for (let i = 0; i < Math.min(DRIVE, Math.abs(dx)); i++) {
    const nx = x + dir; if (nx < 4 || nx > W - 5 || others.some(o => Math.abs(o[0] - nx) < GAP && Math.abs(o[0] - nx) < Math.abs(o[0] - x) && Math.abs(o[1] - y) < 8)) break;
    const slab = land.hi[nx] > land.lo[nx]; let ny;
    if (slab && land.hi[nx] <= y + CLIMB && land.hi[nx] >= land.g[nx]) ny = land.hi[nx]; else if (slab && land.lo[nx] < y + 6 && land.hi[nx] > y) break; else ny = land.g[nx];
    if (ny > y + CLIMB) break; x = nx; y = ny; path.push([x, y]);
  }
  return path;
}

/* terrain: [W ints]; tanks: [{ x, y, hp, alive }]; shots: [{ seat, angle 0..180, power 10..100, weapon }]; wind: -5..5; up: { hi, lo, ends } (optional).
   Returns { terrain, hi, lo (new), damage: [per tank], ys, xs: [where every tank ends up], shots: [{ seat, weapon, angle, power, start, path: [[x, y]] every 2 steps,
   impact: [x, y] | null, radius, hits: [{ seat, dmg }], kid?, marks?, pulls?: [{ seat, path }] }] }. A splitting shell adds three more entries (kid: true) whose path begins `start` path points into the flight. */
function volley(terrain, tanks, shots, wind, up) {
  const T = terrain.slice(), hi = up ? up.hi.slice() : none(), lo = up ? up.lo.slice() : none(), ends = up && up.ends, damage = tanks.map(() => 0), fl = [], out = [], Y = tanks.map(t => t.y === undefined ? T[t.x] : t.y), X = tanks.map(t => t.x);
  const add = (s, x, y, vx, vy, start, kid) => { fl.push({ x, y, vx, vy, on: true, w: s.weapon, seat: s.seat, age: 0, dig: 0, hops: HOPS, kid }); const o = { seat: s.seat, weapon: s.weapon, angle: s.angle, power: s.power, start, path: [[x, y]], impact: null, radius: 0, hits: [] }; if (kid) o.kid = true; out.push(o); };
  for (const s of shots) { const a = ANGLES[s.angle], t = tanks[s.seat]; add(s, t.x, Y[s.seat] + MUZZLE, a[0] * s.power * SPEED, a[1] * s.power * SPEED, 0, false); }
  function explode(i, px, py) {
    const f = fl[i], w = WEAPONS[f.w], r = w.r, cx = Math.round(px), cy = Math.round(py), R2 = (r + 4) * (r + 4), onTop = X.map((x, j) => hi[x] > lo[x] && Y[j] >= hi[x]);
    tanks.forEach((t, j) => {
      if (!t.alive || !w.dmg) return; const dx = X[j] - cx, dy = Y[j] + TANK_H - cy, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const d = Math.max(1, Math.floor(w.dmg * (R2 - d2) / R2)); out[i].hits.push({ seat: j, dmg: d }); damage[j] += d; }
    });
    if (f.w === "magnet") {                                          // the nearest tank first, so nobody blocks the way of the one behind
      out[i].pulls = []; tanks.map((t, j) => j).filter(j => tanks[j].alive).sort((a, b) => Math.abs(X[a] - cx) - Math.abs(X[b] - cx) || a - b).forEach(j => {
        const go = Math.max(-PULL, Math.min(PULL, cx - X[j])), way = drive({ g: T, hi, lo }, X[j], Y[j], go, tanks.map((t, k) => k).filter(k => k !== j && tanks[k].alive).map(k => [X[k], Y[k]]));
        if (way.length > 1) { X[j] = way[way.length - 1][0]; Y[j] = way[way.length - 1][1]; out[i].pulls.push({ seat: j, path: way }); }
      });
    } else for (let x = Math.max(0, cx - r); x <= Math.min(W - 1, cx + r); x++) {
      if (f.w === "dirt") { const d = SQRT[r * r - (x - cx) * (x - cx)]; if (hi[x] > lo[x] && cy >= lo[x]) hi[x] = Math.max(hi[x], Math.min(HIGHEST, hi[x] + d)); else T[x] = Math.max(T[x], Math.min(hi[x] > lo[x] ? lo[x] - 1 : HIGHEST, T[x] + d)); continue; }
      const d = SQRT[r * r - (x - cx) * (x - cx)], a = Math.max(0, cy - d), b = Math.min(T[x], cy + d); if (b > a) T[x] -= b - a;
      if (hi[x] > lo[x] && cy + d > lo[x] && cy - d < hi[x]) { const below = cy - d - lo[x], above = hi[x] - cy - d; if (above > below) lo[x] = cy + d; else hi[x] = cy - d; if (hi[x] - lo[x] < 2) hi[x] = lo[x] = 0; }
    }
    if (ends) { const ok = none(); for (const e of ends) for (const dir of [-1, 1]) for (let x = e; x >= 0 && x < W && hi[x] > lo[x]; x += dir) ok[x] = 1; for (let x = 0; x < W; x++) if (!ok[x]) hi[x] = lo[x] = 0; }      // a cut bridge falls
    if (f.w !== "magnet") tanks.forEach((t, j) => { Y[j] = onTop[j] && hi[X[j]] > lo[X[j]] ? hi[X[j]] : restAt(T, hi, lo, X[j], Y[j]); });
    out[i].impact = [cx, cy]; out[i].radius = r;
  }
  const r2 = v => Math.round(v * 100) / 100, solid = (c, y) => y <= T[c] || (hi[c] > lo[c] && y <= hi[c] && y >= lo[c]);
  const near = (i, f) => { for (let j = 0; j < tanks.length; j++) { const t = tanks[j]; if (!t.alive || (j === f.seat && f.age <= SELF_STEPS)) continue; const dx = f.x - X[j], dy = f.y - (Y[j] + TANK_H); if (dx * dx + dy * dy <= TANK_R * TANK_R) return true; } return false; };
  for (let step = 1; step <= MAX_STEPS; step++) {
    let live = false;
    for (let i = 0; i < fl.length; i++) {
      const f = fl[i]; if (!f.on) continue; live = true; f.age++;
      if (!f.dig) { f.vx += wind * WIND_K; f.vy -= G; } f.x += f.vx; f.y += f.vy;
      if (step % 2 === 0) out[i].path.push([r2(f.x), r2(f.y)]);
      const end = () => { f.on = false; out[i].path.push([r2(f.x), r2(f.y)]); };
      if (f.x < 0 || f.x >= W || f.y < -20) { end(); continue; }
      const col = Math.floor(f.x), inside = solid(col, f.y), tank = near(i, f);
      if (f.dig) { f.dig--; if (tank || !inside || !f.dig || f.y < 2) { end(); explode(i, f.x, Math.max(1, f.y)); } continue; }
      if (tank) { end(); explode(i, f.x, Math.max(f.y, T[col])); continue; }
      if (inside) {
        if (f.w === "digger") { const m = Math.max(Math.abs(f.vx), Math.abs(f.vy)); f.vx = f.vx * 1.15 / m; f.vy = f.vy * 1.15 / m; f.dig = DRILL; out[i].drill = out[i].path.length; continue; }
        if (f.w === "bounce" && f.hops > 0) {
          const onSlab = !(f.y <= T[col]), under = onSlab && f.vy > 0; f.hops--;
          if (under) { f.y = lo[col] - 0.5; f.vy = -f.vy * 0.8; } else {
            const surf = x => { const q = Math.max(0, Math.min(W - 1, x)); return onSlab && hi[q] > lo[q] ? hi[q] : T[q]; }, nx = -(surf(col + 2) - surf(col - 2)), ny = 4, dot = f.vx * nx + f.vy * ny, len = nx * nx + ny * ny;
            if (dot < 0) { f.vx = (f.vx - 2 * dot * nx / len) * 0.82; f.vy = (f.vy - 2 * dot * ny / len) * 0.82; } f.y = surf(col) + 0.6; f.x = Math.max(0, Math.min(W - 0.01, f.x)); }
          f.age = Math.max(f.age, SELF_STEPS); (out[i].marks = out[i].marks || []).push([r2(f.x), r2(f.y)]); continue;
        }
        end(); explode(i, f.x, f.y <= T[col] ? T[col] : f.y); continue;
      }
      if (f.w === "split" && !f.kid && (f.age > SELF_STEPS && f.vy <= 0.05)) {
        end(); out[i].burst = [r2(f.x), r2(f.y)]; for (const d of [-SPREAD, 0, SPREAD]) add({ seat: f.seat, weapon: "split", angle: out[i].angle, power: out[i].power }, r2(f.x), r2(f.y), f.vx + d, f.vy, out[i].path.length - 1, true);
      }
    }
    if (!live) break;
  }
  return { terrain: T, hi, lo, damage, ys: Y, xs: X, shots: out };
}

const api = { W, G, SPEED, WIND_K, TANK_R, TANK_H, MUZZLE, SELF_STEPS, MAX_STEPS, HP, WEAPONS, LIMITED, PULL, DRIVE, CLIMB, GAP, CRATE_R, FLOOD_DMG, KINDS, ANGLES, makeTerrain, makeLand, flood, topAt, restAt, drive, slots, tankY, volley };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BoomSim = api;
})(typeof window !== "undefined" ? window : this);
