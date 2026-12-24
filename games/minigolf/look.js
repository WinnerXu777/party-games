/* Putt Garden: the look. One persistent course canvas (sharp at any devicePixelRatio), real-time shot playback, the garden art and the effects.
   No rules live here: everything comes from game.view(). index.html owns the screens, input and sound and calls into PuttLook. */
(function (root) {
"use strict";

const W = 100, H = 160;            // course units (engine space) of a one-screen hole; a hole may be longer
const M = 5;                       // garden always kept visible around the course, in course units
const FOLLOW_ZOOM = 1.4, INTRO_MS = 1000, STATIC_PX = 7e6;
const F = root.PuttFair;           // look-fair.js: the Night Fair and the newer parts
/* The engine steps the ball at 1/120 s and keeps every 4th position (SAMPLE_EVERY = 4 in engine.js), so one path point is 1/30 s of real time.
   Playing the path at that rate shows the real speed: a full-power putt takes about 2.5 s, a tap-in a fraction of a second. */
const PTS_PER_SEC = 30, SPEED = 1.0;
const BALL_VIS = 1.9;              // drawn ball radius (the engine's collision radius is 1.6)
const CANDY = [
  { top: "#FF9157", side: "#B9471A", hi: "rgba(255,226,206,.85)", grain: "rgba(150,58,18,.22)" },   // orange
  { top: "#FF8DBA", side: "#B23F74", hi: "rgba(255,226,238,.85)", grain: "rgba(150,40,90,.2)" },    // pink
  { top: "#79DDB9", side: "#25876A", hi: "rgba(222,255,242,.9)", grain: "rgba(20,110,80,.2)" }      // mint
];

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = {
  out: t => 1 - Math.pow(1 - t, 3),
  inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  back: t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2)
};
function seeded(seed) { let a = seed | 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h; }
function mix(c1, c2, t) {
  const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
  const r = Math.round(lerp(a >> 16, b >> 16, t)), g = Math.round(lerp(a >> 8 & 255, b >> 8 & 255, t)), bl = Math.round(lerp(a & 255, b & 255, t));
  return "rgb(" + r + "," + g + "," + bl + ")";
}
function powerColor(p) { return p < 50 ? mix("#3FBF5A", "#FFB21E", p / 50) : mix("#FFB21E", "#EE3B33", (p - 50) / 50); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
/* An area (sand, water, slope) is a rectangle [x, y, w, h] or a list of corner points, as in engine.js. Drawing only: the engine decides what the ball does. */
const isPoly = a => Array.isArray(a[0]);
const corners = a => isPoly(a) ? a : [[a[0], a[1]], [a[0] + a[2], a[1]], [a[0] + a[2], a[1] + a[3]], [a[0], a[1] + a[3]]];
function inArea(x, y, a) {
  const p = corners(a); let hit = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) hit = !hit;
  return hit;
}
function boxOf(a) { const p = corners(a), xs = p.map(q => q[0]), ys = p.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys); return [x, y, Math.max(...xs) - x, Math.max(...ys) - y]; }
function edgeDist(x, y, pts) {
  let best = 1e9;
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], t = clamp(((x - a[0]) * ex + (y - a[1]) * ey) / (ex * ex + ey * ey || 1), 0, 1); best = Math.min(best, Math.hypot(x - a[0] - t * ex, y - a[1] - t * ey)); }
  return best;
}
function areaPath(ctx, a, r) {         // the area with softly rounded corners
  const p = corners(a), n = p.length; ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const q = p[i], b = p[(i + n - 1) % n], c = p[(i + 1) % n], lb = Math.hypot(b[0] - q[0], b[1] - q[1]) || 1, lc = Math.hypot(c[0] - q[0], c[1] - q[1]) || 1, d = Math.min(r || 0, lb / 2, lc / 2);
    const s = [q[0] + (b[0] - q[0]) / lb * d, q[1] + (b[1] - q[1]) / lb * d], e = [q[0] + (c[0] - q[0]) / lc * d, q[1] + (c[1] - q[1]) / lc * d];
    i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); ctx.quadraticCurveTo(q[0], q[1], e[0], e[1]);
  }
  ctx.closePath();
}
const outlineOf = c => c.outline || corners([0, 0, c.w || W, c.h || H]);

/* ---------- R3 tween, R8 count-up ---------- */
let reducedFn = () => false;
function tween(ms, fn, done) {
  if (reducedFn()) { fn(1); done && done(); return; }
  const t0 = performance.now();
  (function step(now) { const k = Math.min(1, (now - t0) / ms); fn(k); k < 1 ? requestAnimationFrame(step) : done && done(); })(t0);
}
function countUp(el, from, to, ms) { tween(ms || 650, k => { el.textContent = Math.round(from + (to - from) * ease.out(k)); }); }

/* ---------- R6 themed burst: petals and grass blades ---------- */
function burst(x, y, opts) {
  if (reducedFn()) return;
  const o = Object.assign({ count: 110, spread: 1, colors: ["#FF8DBA", "#FFD84D", "#FFFFFF", "#FF7A3D", "#6CC551", "#3E9A3A"], up: 1 }, opts);
  const cv = document.createElement("canvas"), dpr = Math.min(3, window.devicePixelRatio || 1);
  cv.className = "fx-overlay"; cv.setAttribute("aria-hidden", "true");
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const R = Math.random, parts = [];
  for (let i = 0; i < o.count; i++) {
    const a = -Math.PI / 2 + (R() - .5) * Math.PI * 1.5 * o.spread, sp = 3 + R() * 7.5;
    const blade = R() < .32;
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * o.up - 2, rot: R() * 6.3, vr: (R() - .5) * .35,
      c: blade ? (R() < .5 ? "#6CC551" : "#3E9A3A") : o.colors[(R() * o.colors.length) | 0], blade, s: 3.5 + R() * 4, life: 1.4 + R() * .45 });
  }
  const t0 = performance.now();
  (function step(now) {
    const t = (now - t0) / 1000; ctx.clearRect(0, 0, innerWidth, innerHeight); let alive = false;
    for (const p of parts) {
      if (t > p.life) continue; alive = true;
      p.vy += .28; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.globalAlpha = clamp((p.life - t) / .45, 0, 1); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
      if (p.blade) { ctx.beginPath(); ctx.moveTo(0, -p.s * 1.3); ctx.quadraticCurveTo(p.s * .45, 0, 0, p.s * 1.3); ctx.quadraticCurveTo(-p.s * .2, 0, 0, -p.s * 1.3); ctx.fill(); }
      else { ctx.beginPath(); ctx.ellipse(0, 0, p.s * .55, p.s, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(-p.s * .15, -p.s * .3, p.s * .18, p.s * .4, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    if (alive && t < 2.2) requestAnimationFrame(step); else cv.remove();
  })(t0);
}

/* ---------- the course ---------- */
function createCourse(opts) {
  const o = Object.assign({ reduced: () => false, colors: [], onBounce: null, onRoll: null, onDrop: null, onSplash: null, onOut: null }, opts);
  reducedFn = o.reduced;
  const cv = document.createElement("canvas");
  cv.className = "course-canvas"; cv.tabIndex = 0;
  cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Mini-golf course");
  const ctx = cv.getContext("2d");
  const stat = document.createElement("canvas"), sctx = stat.getContext("2d");
  let size = { w: 0, h: 0, k: 1, dpr: 1 }, pad = { top: 0, bottom: 0 }, staticKey = "", view = null, aim = null, shot = null, fx = [], flashes = new Map(), grooves = [], grooveHole = -1;
  let flagPop = -1e9, raf = 0, mounted = false, noisePat = null, ss = 1, cat = null, bulbs = [], bigWheel = null, sky = [];
  /* The canvas runs to the edges of the screen. pad is what lies over it (names above, controls below): the course is fitted between them.
     Camera: the point shown in the middle of that free part, in course units, and a zoom (1 = a one-screen hole fits). It eases toward camTarget() every frame. */
  let world = { x: -M, y: -M, w: W + 2 * M, h: H + 2 * M, z: 1 }, cam = { x: W / 2, y: H / 2, z: 1 }, camHole = null, introT0 = null, overview = false, lastNow = 0;
  let decks = { shown: [], from: [], to: [], t0: -1e9 }, flagShake = -1e9;
  let ghosts = new Map(), way = null, hurry = false;      // everybody at once: the other players' balls, the lines drawn when the hole ends, and the last ten seconds
  let mills = { shown: [], from: [], to: [], t0: -1e9 };

  /* R1: backing store by devicePixelRatio, redrawn when the CSS size changes */
  function fitBacking() {
    const w = cv.clientWidth, h = cv.clientHeight; if (w < 2 || h < 2) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1), id = [w, h, dpr, pad.top, pad.bottom].join(); if (id === size.id) return;
    size = { id, w, h, dpr, k: Math.min(w / (W + 2 * M), (h - pad.top - pad.bottom) / (H + 2 * M)) };
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); staticKey = "";
    if (view) { world = worldOf(view.course); if (introT0 == null) cam = camTarget(); } draw();
  }
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitBacking) : null;
  if (ro) ro.observe(cv);

  /* host sets the CSS box and what lies over its top and bottom edge */
  function fit(w, h, p) { cv.style.width = Math.floor(w) + "px"; cv.style.height = Math.floor(h) + "px"; pad = p || { top: 0, bottom: 0 }; fitBacking(); }
  const midY = () => (pad.top + size.h - pad.bottom) / 2;      // the middle of the free part, in CSS pixels from the top
  const camT = c => { const s = size.dpr * size.k * cam.z; c.setTransform(s, 0, 0, s, cv.width / 2 - cam.x * s, midY() * size.dpr - cam.y * s); };
  function toCourse(cx, cy) { const r = cv.getBoundingClientRect(), k = size.k * cam.z; return [(cx - r.left - size.w / 2) / k + cam.x, (cy - r.top - midY()) / k + cam.y]; }   // no clamping: a pull may go past the edge
  function toClient(x, y) { const r = cv.getBoundingClientRect(), k = size.k * cam.z; return [r.left + size.w / 2 + (x - cam.x) * k, r.top + midY() + (y - cam.y) * k]; }
  const seen = z => { const k = size.k * z; return { half: size.w / 2 / k, up: midY() / k, down: (size.h - midY()) / k }; };     // how far the picture reaches from the camera point

  function worldOf(c) {                 // everything that can come into the picture when the whole hole is shown
    const w = c.w || W, h = c.h || H, z = Math.min(1, (size.h - pad.top - pad.bottom) / size.k / (h + 2 * M)), v = seen(z);
    return { x: w / 2 - v.half, y: h / 2 - v.up, w: v.half * 2, h: v.up + v.down, z };
  }
  function held(t) {                    // keep the picture inside the painted garden
    const z = Math.max(t.z, world.z), v = seen(z), mid = (q, a, b) => a > b ? (a + b) / 2 : clamp(q, a, b);
    return { x: mid(t.x, world.x + v.half, world.x + world.w - v.half), y: mid(t.y, world.y + v.up, world.y + world.h - v.down), z };
  }
  function restCam() {                  // the player who is up: a one-screen hole whole; on a long hole their ball in the lower third, with the way to the cup in front of it
    const c = view.course, h = c.h || H, w = c.w || W, whole = overview || (view.together && typeof view.turn !== "number"); if (whole || world.z >= 1 - 1e-6) return held({ x: w / 2, y: h / 2, z: whole ? 0 : 1 });
    const b = (typeof view.turn === "number" && view.balls[view.turn]) || (view.lastShot && c.cup) || c.tee, free = (size.h - pad.top - pad.bottom) / size.k;
    return held({ x: w / 2, y: clamp(b[1] + clamp((c.cup[1] - b[1]) * 2, -free * .2, free * .2), free / 2 - M, h + M - free / 2), z: 1 });
  }
  const camTarget = () => shot ? held({ x: shot.x, y: shot.y, z: o.reduced() ? 1 : FOLLOW_ZOOM }) : restCam();
  function moveCam(now) {
    const dt = clamp((now - lastNow) / 1000, 0, .1); lastNow = now;
    if (o.reduced()) { introT0 = null; cam = camTarget(); return; }
    if (introT0 != null) {              // a new hole opens on the flag and flies to the ball in a second
      const k = (now - introT0) / INTRO_MS, a = held({ x: view.course.cup[0], y: view.course.cup[1], z: 1.7 }), b = restCam(), e = ease.inOut(clamp((k - .12) / .88, 0, 1));
      cam = held({ x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), z: lerp(a.z, b.z, e) }); if (k >= 1) introT0 = null; return;
    }
    const t = camTarget(), f = 1 - Math.exp(-dt * (shot ? 5.5 : 4.2));
    cam = held({ x: lerp(cam.x, t.x, f), y: lerp(cam.y, t.y, f), z: lerp(cam.z, t.z, f) });
  }

  function noise(c) {
    if (noisePat) return noisePat;
    const n = document.createElement("canvas"); n.width = n.height = 128; const x = n.getContext("2d"), R = seeded(7);
    for (let i = 0; i < 2600; i++) { x.fillStyle = R() < .55 ? "rgba(20,60,15," + (.05 + R() * .1) + ")" : "rgba(255,255,230," + (.04 + R() * .09) + ")"; x.fillRect((R() * 128) | 0, (R() * 128) | 0, 1, 1 + (R() < .3 ? 1 : 0)); }
    noisePat = c.createPattern(n, "repeat");
    if (noisePat.setTransform && typeof DOMMatrix !== "undefined") noisePat.setTransform(new DOMMatrix().scale(1 / size.k));   // one noise pixel = one CSS pixel at zoom 1
    return noisePat;
  }

  /* ---------- static layer: garden, hedge, rail, lawn, slopes, sand, water bed, bridges, tee, walls, cup ---------- */
  function buildStatic() {
    const c = view.course, key = view.hole + "|" + c.name + "|" + size.id;
    if (key === staticKey) return; staticKey = key; noisePat = null;
    const x = sctx, R = seeded(hashStr(view.hole + "|" + c.name)), pts = outlineOf(c), no = c.no == null ? view.hole - 1 : c.no, fair = c.place === "fair", T = F.THEMES[fair ? "fair" : "garden"], pal = (T.rails || CANDY)[no % 3], bridges = c.bridges || [];
    ss = Math.min(size.dpr * size.k * FOLLOW_ZOOM, Math.sqrt(STATIC_PX / (world.w * world.h)));
    stat.width = Math.round(world.w * ss); stat.height = Math.round(world.h * ss);
    x.setTransform(ss, 0, 0, ss, -world.x * ss, -world.y * ss);
    const onBridge = (px, py) => bridges.some(b => px > b[0] - 1.5 && px < b[0] + b[2] + 1.5 && py > b[1] + .5 && py < b[1] + b[3] - .5);

    ground(x, R, c, pts);
    bulbs = []; if (fair) bulbs = F.lights(x, pts, onBridge); else hedge(x, R, pts, onBridge);

    // painted rail right on the outline: the edge the ball bounces off
    x.lineJoin = "round";
    x.save(); x.translate(.45, .8); areaPath(x, pts, .8); x.strokeStyle = pal.side; x.lineWidth = 3.2; x.stroke(); x.restore();
    areaPath(x, pts, .8); x.strokeStyle = pal.top; x.lineWidth = 3; x.stroke(); x.strokeStyle = pal.hi; x.lineWidth = 1.3; x.stroke();

    // lawn: light from the top-left, soft mowing stripes at each hole's own angle, noise
    x.save(); areaPath(x, pts, .8); x.clip();
    const cw = c.w || W, ch = c.h || H, lg = x.createLinearGradient(0, 0, cw, ch); lg.addColorStop(0, T.lawn[0]); lg.addColorStop(.55, T.lawn[1]); lg.addColorStop(1, T.lawn[2]);
    x.fillStyle = lg; x.fillRect(-2, -2, cw + 4, ch + 4);
    x.save(); x.translate(cw / 2, ch / 2); x.rotate([0, .5, -.5, 0, .9, 0, -.35, .7, 0][no % 9]); const far = Math.hypot(cw, ch) / 2;
    for (let y = -Math.ceil(far / 14) * 14; y < far; y += 14) { const g = x.createLinearGradient(0, y, 0, y + 14); g.addColorStop(0, "rgba(" + T.stripe + ",0)"); g.addColorStop(.5, "rgba(" + T.stripe + "," + T.stripeA + ")"); g.addColorStop(1, "rgba(" + T.stripe + ",0)"); x.fillStyle = g; x.fillRect(-far, y, far * 2, 14); }
    x.restore();
    x.fillStyle = noise(x); x.fillRect(0, 0, cw, ch);
    if (c.scene === "gazebo") gazeboFloor(x, c, pts);
    if (c.scene === "castle") F.courtyard(x, R);
    (c.ice || []).forEach(a => F.ice(x, () => areaPath(x, a, 4), boxOf(a), R));

    // slopes: light at the top, dark at the bottom, with level lines like a map (moving arrows are drawn live)
    (c.slopes || []).forEach(s => {
      const b = boxOf(s.area), len = Math.hypot(s.push[0], s.push[1]) || 1, dx = s.push[0] / len, dy = s.push[1] / len, hw = (Math.abs(dx) * b[2] + Math.abs(dy) * b[3]) / 2, mx = b[0] + b[2] / 2, my = b[1] + b[3] / 2;
      const g = x.createLinearGradient(mx - dx * hw, my - dy * hw, mx + dx * hw, my + dy * hw); g.addColorStop(0, T.slope[0]); g.addColorStop(.4, T.slope[1]); g.addColorStop(1, T.slope[2]);
      x.save(); areaPath(x, s.area, 2.5); x.fillStyle = g; x.fill(); x.strokeStyle = "rgba(" + T.arrow + ",.4)"; x.lineWidth = .7; x.stroke(); x.clip();
      x.lineWidth = .45; const far = Math.hypot(b[2], b[3]); for (let q = -hw + 3, i = 0; q < hw; q += 4.5 - 1.6 * (q + hw) / (2 * hw), i++) { x.strokeStyle = "rgba(" + T.shade + "," + (.14 + .22 * (q + hw) / (2 * hw)) + ")"; x.beginPath(); x.moveTo(mx + dx * q - dy * far, my + dy * q + dx * far); x.lineTo(mx + dx * q + dy * far, my + dy * q - dx * far); x.stroke(); }
      x.restore();
    });

    // sand: warm gradient, speckles, feathered edge
    (c.sand || []).forEach(s => {
      const b = boxOf(s); x.save();
      areaPath(x, s, 4.5); x.strokeStyle = "rgba(196,160,84,.2)"; x.lineWidth = 3; x.stroke();
      const g = x.createLinearGradient(b[0], b[1], b[0] + b[2], b[1] + b[3]); g.addColorStop(0, "#FBE9B6"); g.addColorStop(1, "#E6C27A");
      x.fillStyle = g; x.fill(); x.strokeStyle = "rgba(186,146,70,.45)"; x.lineWidth = 1; x.stroke(); x.clip();
      for (let i = 0, n = b[2] * b[3] * .5; i < n; i++) { x.fillStyle = R() < .6 ? "rgba(160,118,48,.32)" : "rgba(255,250,230,.6)"; x.beginPath(); x.arc(b[0] + R() * b[2], b[1] + R() * b[3], .12 + R() * .16, 0, 6.3); x.fill(); }
      x.strokeStyle = "rgba(170,126,52,.2)"; x.lineWidth = .3; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(b[0] + b[2] * .5, b[1] + b[3] * .5, 2 + i * 2.6, 1.4 + i * 3.4, 0, 0, 6.3); x.stroke(); }   // raked rings
      x.restore();
    });

    // water bed: lighter shoreline ring, deep-to-light radial gradient (ripples are drawn live)
    (c.water || []).forEach(w => {
      const b = boxOf(w), mx = b[0] + b[2] / 2, my = b[1] + b[3] / 2; x.save();
      areaPath(x, w, 2.5); x.strokeStyle = T.shore[0]; x.lineWidth = 2.6; x.stroke(); x.strokeStyle = T.shore[1]; x.lineWidth = 1.2; x.stroke();
      const g = x.createRadialGradient(mx, my, 1, mx, my, Math.max(b[2], b[3]) * .62);
      g.addColorStop(0, T.water[0]); g.addColorStop(.65, T.water[1]); g.addColorStop(1, T.water[2]); x.fillStyle = g; x.fill(); x.clip();
      x.strokeStyle = "rgba(10,50,90,.28)"; x.lineWidth = 2; x.save(); x.translate(.6, 1); areaPath(x, w, 2.5); x.stroke(); x.restore();
      if (fair) for (let i = 0; i < b[2] * b[3] / 60; i++) F.glow(x, b[0] + R() * b[2], b[1] + R() * b[3], 2 + R() * 2, F.BULBS[i % 4][1], .4);      // lantern light on the water
      else for (let i = 0, n = 0; i < 80 && n < 3 + b[2] * b[3] / 260; i++) { const px = b[0] + R() * b[2], py = b[1] + R() * b[3], s = 1.6 + R() * 1.3; if (!inArea(px, py, w) || edgeDist(px, py, corners(w)) < s + .5) continue; lily(x, px, py, s, R() * 6.3, n % 3 === 0); n++; }
      x.restore();
    });

    bridges.forEach(b => planks(x, b, c.scene !== "lagoon"));

    // the rail and hedge throw a shadow on the grass along the top and left
    x.save(); x.shadowColor = "rgba(" + T.shade + ",.6)"; x.shadowBlur = 2.2 * ss; x.shadowOffsetX = 1 * ss; x.shadowOffsetY = 1.6 * ss; areaPath(x, pts, .8); x.strokeStyle = "rgba(" + T.shade + ",.4)"; x.lineWidth = .7; x.stroke(); x.stroke(); x.restore();
    x.restore();

    // tee mat with two white tee markers
    const t = c.tee; x.save();
    x.fillStyle = "rgba(10,40,10,.25)"; rr(x, t[0] - 7 + .5, t[1] - 3.4 + .7, 14, 6.8, 1.6); x.fill();
    rr(x, t[0] - 7, t[1] - 3.4, 14, 6.8, 1.6); x.fillStyle = "#2F7F33"; x.fill(); x.clip();
    x.strokeStyle = "rgba(255,255,255,.08)"; x.lineWidth = .25; for (let i = -14; i < 14; i += 1.1) { x.beginPath(); x.moveTo(t[0] + i, t[1] - 4); x.lineTo(t[0] + i + 7, t[1] + 4); x.stroke(); }
    x.strokeStyle = "rgba(0,0,0,.08)"; for (let i = -14; i < 14; i += 1.1) { x.beginPath(); x.moveTo(t[0] + i + 7, t[1] - 4); x.lineTo(t[0] + i, t[1] + 4); x.stroke(); }
    x.restore();
    rr(x, t[0] - 7, t[1] - 3.4, 14, 6.8, 1.6); x.strokeStyle = "rgba(20,60,25,.55)"; x.lineWidth = .4; x.stroke();
    [-5.2, 5.2].forEach(dx => { x.fillStyle = "rgba(0,0,0,.25)"; x.beginPath(); x.arc(t[0] + dx + .3, t[1] + .4, .95, 0, 6.3); x.fill();
      const g = x.createRadialGradient(t[0] + dx - .35, t[1] - .35, .1, t[0] + dx, t[1], 1); g.addColorStop(0, "#FFFFFF"); g.addColorStop(1, "#C9D3CC"); x.fillStyle = g; x.beginPath(); x.arc(t[0] + dx, t[1], .9, 0, 6.3); x.fill(); });

    F.pipes(x, c.pipes || []); F.loops(x, c.loops || []);

    // cups: dark radial hole, white rim, shadow on the lower lip
    const cr = (c.cupRadius || 3.2) * .86;
    [c.cup].concat(c.cup2 ? [c.cup2.at] : []).forEach(([cx, cy], i) => {
    if (i) { F.disc(x, cx, cy, cr + 2.6, "rgba(255,216,77,.28)"); x.setLineDash([1.4, 1.1]); x.strokeStyle = "#FFD84D"; x.lineWidth = .5; x.beginPath(); x.arc(cx, cy, cr + 2.4, 0, 6.3); x.stroke(); x.setLineDash([]); }
    x.strokeStyle = "rgba(0,0,0,.28)"; x.lineWidth = .8; x.beginPath(); x.arc(cx + .15, cy + .2, cr + .55, .15 * Math.PI, .85 * Math.PI); x.stroke();
    const cg = x.createRadialGradient(cx + .2, cy + .3, 0, cx, cy, cr); cg.addColorStop(0, "#020503"); cg.addColorStop(.55, "#0B1B11"); cg.addColorStop(1, "#2D4B35");
    x.fillStyle = cg; x.beginPath(); x.arc(cx, cy, cr, 0, 6.3); x.fill();
    x.strokeStyle = "rgba(0,0,0,.45)"; x.lineWidth = .9; x.beginPath(); x.arc(cx, cy, cr - .45, 1.1 * Math.PI, 1.9 * Math.PI); x.stroke();
    x.strokeStyle = "#F4FBEF"; x.lineWidth = .45; x.beginPath(); x.arc(cx, cy, cr, 0, 6.3); x.stroke();
    });

    // loose walls on the grass: candy-painted timber with a shadow, a darker side face and a lit top face
    const line = (w, dx, dy) => { x.beginPath(); x.moveTo(w[0] + dx, w[1] + dy); x.lineTo(w[2] + dx, w[3] + dy); x.stroke(); }, walls = c.walls || [];
    if (c.scene === "castle") { F.castle(x, walls, ss); return; }
    x.lineCap = "round";
    x.save(); x.shadowColor = "rgba(15,45,20,.45)"; x.shadowBlur = 2 * ss; x.shadowOffsetX = ss; x.shadowOffsetY = 1.4 * ss; x.strokeStyle = pal.side; x.lineWidth = 3; walls.forEach(w => line(w, .5, .75)); x.restore();
    x.strokeStyle = pal.top; x.lineWidth = 2.5; walls.forEach(w => line(w, 0, 0));
    x.strokeStyle = pal.hi; x.lineWidth = .32; walls.forEach(w => line(w, -.5, -.6));
    x.lineCap = "butt";
    if (c.scene === "gazebo") gazeboPosts(x, pts);
  }

  /* ---------- the garden around the course ---------- */
  const disc = (x, px, py, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(px, py, r, 0, 6.3); x.fill(); };
  function flower(x, fx, fy, col, s) {
    disc(x, fx + .35 * s, fy + .45 * s, 1.5 * s, "rgba(0,0,0,.16)");
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; disc(x, fx + Math.cos(a) * .95 * s, fy + Math.sin(a) * .95 * s, .72 * s, col); }
    disc(x, fx, fy, .55 * s, "#FFC23A"); disc(x, fx - .18 * s, fy - .2 * s, .2 * s, "rgba(255,255,255,.7)");
  }
  function lily(x, px, py, s, a, bloom) {
    x.fillStyle = "rgba(6,40,70,.3)"; x.beginPath(); x.ellipse(px + .4, py + .6, s, s * .9, 0, 0, 6.3); x.fill();
    x.fillStyle = "#3FA655"; x.beginPath(); x.moveTo(px, py); x.arc(px, py, s, a, a + 5.7); x.closePath(); x.fill();
    x.strokeStyle = "rgba(210,255,190,.45)"; x.lineWidth = .16; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a + i * .95) * s * .85, py + Math.sin(a + i * .95) * s * .85); x.stroke(); }
    if (!bloom) return;
    [[8, .62, "#F58DB8"], [6, .4, "#FFC4DC"]].forEach(([n, d, col], ring) => { x.fillStyle = col; for (let i = 0; i < n; i++) { const t = i / n * 6.283 + ring * .4; x.save(); x.translate(px + Math.cos(t) * s * d, py + Math.sin(t) * s * d); x.rotate(t); x.beginPath(); x.ellipse(0, 0, s * .42, s * .2, 0, 0, 6.3); x.fill(); x.restore(); } });
    disc(x, px, py, s * .22, "#FFD84D");
  }
  function planks(x, b, rails) {
    x.save(); x.beginPath(); x.rect(b[0], b[1], b[2], b[3]);
    if (rails) { x.save(); x.shadowColor = "rgba(5,30,60,.55)"; x.shadowBlur = 1.6 * ss; x.shadowOffsetX = ss; x.shadowOffsetY = 1.4 * ss; x.fillStyle = "#B98550"; x.fill(); x.restore(); }
    x.clip();
    for (let y = b[1], i = 0; y < b[1] + b[3]; y += 2.6, i++) { x.fillStyle = ["#C99660", "#BE8A53", "#D2A26C"][i % 3]; x.fillRect(b[0], y, b[2], 2.6); x.fillStyle = "rgba(80,44,14,.45)"; x.fillRect(b[0], y, b[2], .3); disc(x, b[0] + .8, y + 1.4, .2, "rgba(60,34,12,.6)"); disc(x, b[0] + b[2] - .8, y + 1.4, .2, "rgba(60,34,12,.6)"); }
    x.restore();
  }
  function tree(x, px, py, r, R) {
    const blossom = R() < .28, tones = blossom ? ["#B84F7E", "#EE86AF", "#FFC1D8"] : R() < .5 ? ["#2C7A3A", "#4BA24C", "#8FD071"] : ["#3A7F2C", "#62AE3F", "#A7DB6E"], puffs = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 6.283 + R() * .4; return [Math.cos(a) * r * .58, Math.sin(a) * r * .58, r * (.4 + R() * .1)]; });
    x.fillStyle = "rgba(20,56,24,.28)"; x.beginPath(); x.ellipse(px + r * .34, py + r * .48, r * 1.02, r * .94, 0, 0, 6.3); x.fill();
    puffs.forEach(p => disc(x, px + p[0] + .4, py + p[1] + .6, p[2], tones[0])); disc(x, px, py, r * .7, tones[0]);
    puffs.forEach(p => disc(x, px + p[0] * .85 - .3, py + p[1] * .85 - .4, p[2] * .82, tones[1])); disc(x, px - .3, py - .4, r * .55, tones[1]);
    for (let i = 0; i < 12; i++) { const a = R() * 6.3, d = R() * r * .62; disc(x, px + Math.cos(a) * d - r * .16, py + Math.sin(a) * d - r * .2, r * (.07 + R() * .08), tones[2]); }
  }
  function bench(x, px, py, a) {
    x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = "rgba(20,56,24,.3)"; rr(x, -5 + .6, -1.8 + 1, 10, 4.2, .6); x.fill();
    x.fillStyle = "#6B4A2C"; x.fillRect(-4.4, -1.6, .8, 4); x.fillRect(3.6, -1.6, .8, 4);
    [["#8C5F36", -2], ["#D29A5E", -.7], ["#C98E52", .5], ["#D29A5E", 1.7]].forEach(p => { x.fillStyle = p[0]; rr(x, -5, p[1], 10, 1, .3); x.fill(); }); x.restore();
  }
  function ground(x, R, c, pts) {
    const { x: X, y: Y, w: GW, h: GH } = world, lagoon = c.scene === "lagoon", fair = c.place === "fair", g = x.createLinearGradient(X, Y, X + GW, Y + GH);
    (lagoon ? ["#8FD4EE", "#58B2E0", "#3C97CE"] : ["#D6EDB0", "#C0E295", "#A9D47E"]).forEach((k, i) => g.addColorStop(i / 2, k)); x.fillStyle = g; x.fillRect(X, Y, GW, GH);
    if (lagoon) {                       // islands in a pond: a sandy shore, then open water
      for (let i = 0; i < 46; i++) { const px = X + R() * GW, py = Y + R() * GH, r = 2 + R() * 4; x.strokeStyle = "rgba(255,255,255," + (.14 + R() * .2) + ")"; x.lineWidth = .4; x.beginPath(); x.arc(px, py, r, -2.7, -.5); x.stroke(); }
      x.lineJoin = "round"; [["rgba(214,243,250,.55)", 20], ["#F0DFA9", 15.5], ["#DCC583", 13]].forEach(s => { areaPath(x, pts, 2); x.strokeStyle = s[0]; x.lineWidth = s[1]; x.stroke(); });
    } else if (!fair) {                 // meadow with soft patches and a gravel path that wanders past the hole
      for (let i = 0; i < 22; i++) { const px = X + R() * GW, py = Y + R() * GH, r = 8 + R() * 14, p = x.createRadialGradient(px, py, 0, px, py, r), k = R() < .5 ? "255,255,220" : "110,176,84"; p.addColorStop(0, "rgba(" + k + ",.3)"); p.addColorStop(1, "rgba(" + k + ",0)"); x.fillStyle = p; x.fillRect(px - r, py - r, r * 2, r * 2); }
      const side = R() < .5 ? 1 : -1, mx = X + GW / 2, q = f => mx + side * GW * f;
      const way = () => { x.beginPath(); x.moveTo(q(.36), Y + GH + 4); x.bezierCurveTo(q(.5), Y + GH * .74, q(-.1), Y + GH * .62, q(-.4), Y + GH * .46); x.bezierCurveTo(q(-.56), Y + GH * .34, q(-.2), Y + GH * .14, q(-.34), Y - 4); x.stroke(); };
      x.lineCap = "butt"; [["rgba(120,100,50,.28)", 11], ["#D9C692", 10], ["#F2E6C4", 8.4]].forEach(s => { x.strokeStyle = s[0]; x.lineWidth = s[1]; way(); });
      x.strokeStyle = "rgba(160,132,80,.4)"; x.lineWidth = 6.4; x.setLineDash([.5, 2.7]); way(); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 3.6; x.setLineDash([.6, 3.9]); way(); x.setLineDash([]);
    }
    if (!fair) { x.fillStyle = noise(x); x.globalAlpha = lagoon ? .35 : .8; x.fillRect(X, Y, GW, GH); x.globalAlpha = 1; }

    // things to look at, kept clear of the course and of each other
    const taken = [], free = (r, near) => {
      for (let i = 0; i < 90; i++) {
        const px = X + r * .7 + R() * (GW - r * 1.4), py = Y + r * .7 + R() * (GH - r * 1.4); if (inArea(px, py, pts)) continue;
        const d = edgeDist(px, py, pts); if (d < r + 5.6 || (near && d > r + 13)) continue;
        if (taken.some(t => Math.hypot(px - t[0], py - t[1]) < r + t[2] + .6)) continue; taken.push([px, py, r]); return [px, py];
      } return null;
    };
    const k = GW * GH / 19800; let p;
    bigWheel = null; sky = [];
    if (fair) {
      if (c.scene === "teapot") taken.push([104, 104, 14], [55, 4, 7]);
      for (let i = 0; i < 400 && !bigWheel; i++) { const r = 30 - i * .035, px = X + R() * GW, py = Y + R() * GH; if (!inArea(px, py, pts) && edgeDist(px, py, pts) > r + 9) { bigWheel = [px, py, r]; taken.push([px, py, r + 4]); } }      // may run off the picture
      if (c.scene === "fireworks") sky = [[14, 20, 13], [86, 28, 12], [22, -6, 10], [80, 0, 11], [4, 44, 9]];
      F.ground(x, R, world, noise(x), free, k); cat = free(4, true); if (c.scene === "teapot") F.teapotUnder(x); return;
    }
    cat = lagoon ? null : free(4, true);
    if (lagoon) {
      for (let i = 0; i < 22; i++) { const s = 1.8 + R() * 1.8; if ((p = free(s + 2.6))) lily(x, p[0], p[1], s, R() * 6.3, i % 3 === 0); }
      return;
    }
    if ((p = free(5.4, true))) bench(x, p[0], p[1], (R() - .5) * .7);
    for (let i = 0; i < 7 * k; i++) { const r = 6 + R() * 3; if ((p = free(r))) tree(x, p[0], p[1], r, R); }
    for (let i = 0; i < 9 * k; i++) { const r = 3.2 + R() * 1.6; if ((p = free(r))) tree(x, p[0], p[1], r, R); }
    for (let i = 0; i < 10 * k; i++) if ((p = free(3.2))) { const col = ["#FF8DBA", "#FFFFFF", "#FFD84D", "#B79BFF", "#FF7A3D"][(R() * 5) | 0]; for (let j = 0; j < 5; j++) flower(x, p[0] + (R() - .5) * 5, p[1] + (R() - .5) * 5, col, .55 + R() * .4); }
    for (let i = 0; i < 8 * k; i++) if ((p = free(1.7))) { x.fillStyle = "rgba(20,56,24,.25)"; x.beginPath(); x.ellipse(p[0] + .5, p[1] + .7, 1.7, 1.2, 0, 0, 6.3); x.fill(); x.fillStyle = "#AEB8AE"; x.beginPath(); x.ellipse(p[0], p[1], 1.6, 1.2, R(), 0, 6.3); x.fill(); disc(x, p[0] - .4, p[1] - .4, .5, "rgba(255,255,255,.5)"); }
  }
  function hedge(x, R, pts, skip) {     // clipped bushes just outside the outline, with a shaded side and a lit top so they stand up
    let area = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; });
    const out = area > 0 ? 1 : -1, bush = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], len = Math.hypot(ex, ey), n = Math.max(1, Math.round(len / 2.7)), nx = ey / len * out, ny = -ex / len * out;
      for (let j = 0; j <= n; j++) { const px = a[0] + ex * j / n, py = a[1] + ey * j / n; if (skip(px, py)) continue; const r = 2.3 + R() * .7; bush.push([px + nx * (r + .9) + (R() - .5) * .4, py + ny * (r + .9) + (R() - .5) * .4, r]); }
    });
    bush.forEach(p => disc(x, p[0] + 1.6, p[1] + 2.4, p[2] * 1.02, "rgba(24,62,26,.26)"));
    bush.forEach(p => disc(x, p[0] + .5, p[1] + 1.1, p[2], "#1E5A27"));
    bush.forEach(p => disc(x, p[0], p[1], p[2], "#2F7A31"));
    bush.forEach(p => disc(x, p[0] - .35, p[1] - .5, p[2] * .78, "#48A043"));
    bush.forEach(p => disc(x, p[0] - .8, p[1] - 1, p[2] * .38, "rgba(176,232,130,.6)"));
    bush.forEach(p => { for (let i = 0; i < 4; i++) { const a = R() * 6.3, d = R() * p[2] * .9; disc(x, p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d, .22 + R() * .18, R() < .5 ? "rgba(20,70,25,.45)" : "rgba(200,244,160,.4)"); } if (R() < .1) flower(x, p[0], p[1], ["#FF8DBA", "#FFFFFF", "#FFD84D"][(R() * 3) | 0], .8); });
  }
  const gazeboRing = pts => { const m = [50, 32]; return pts.filter(p => Math.hypot(p[0] - m[0], p[1] - m[1]) < 30); };
  function gazeboFloor(x, c, pts) {     // pale tiles in rings around the last cup
    const ring = gazeboRing(pts), m = [50, 32]; if (ring.length < 6) return;
    x.save(); areaPath(x, ring, .5); x.clip(); x.fillStyle = "#EAF3D4"; x.fillRect(m[0] - 32, m[1] - 32, 64, 64);
    for (let r = 6, i = 0; r < 36; r += 5.5, i++) for (let a = 0, n = 8 + i * 6; a < n; a++) if ((a + i) % 2) { x.beginPath(); x.arc(m[0], m[1], r, a / n * 6.283, (a + 1) / n * 6.283); x.arc(m[0], m[1], r - 5.5, (a + 1) / n * 6.283, a / n * 6.283, true); x.closePath(); x.fillStyle = "rgba(124,192,150,.34)"; x.fill(); }
    x.strokeStyle = "rgba(60,110,80,.2)"; x.lineWidth = .35; for (let r = 6; r < 36; r += 5.5) { x.beginPath(); x.arc(m[0], m[1], r, 0, 6.3); x.stroke(); }
    x.restore();
  }
  function gazeboPosts(x, pts) {
    const ring = gazeboRing(pts), m = [50, 32], at = ring.map(p => { const d = Math.hypot(p[0] - m[0], p[1] - m[1]); return [p[0] + (p[0] - m[0]) / d * 2, p[1] + (p[1] - m[1]) / d * 2]; });
    at.forEach((a, i) => { const b = at[(i + 1) % at.length]; if (a[1] > 50 && b[1] > 50) return;      // the doorway stays open
      const q = t => [lerp(a[0], b[0], t) + (lerp(a[0], b[0], t) - m[0]) * .1 * Math.sin(t * Math.PI), lerp(a[1], b[1], t) + (lerp(a[1], b[1], t) - m[1]) * .1 * Math.sin(t * Math.PI)];
      x.strokeStyle = "rgba(70,50,30,.6)"; x.lineWidth = .3; x.beginPath(); for (let t = 0; t <= 1; t += .1) { const p = q(t); t ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke();
      for (let k = 1; k < 5; k++) { const p = q(k / 5); disc(x, p[0], p[1], 1.5, "rgba(255,224,120,.35)"); disc(x, p[0], p[1], .75, ["#FFD84D", "#FF8DBA", "#79DDB9", "#FFFFFF"][k - 1]); } });
    at.forEach(p => { disc(x, p[0] + .8, p[1] + 1.2, 2.3, "rgba(20,50,24,.35)"); disc(x, p[0], p[1], 2.2, "#C9B48A"); disc(x, p[0] - .2, p[1] - .3, 1.8, "#FFF7E4"); disc(x, p[0] - .4, p[1] - .6, .7, "#FFFFFF"); });
  }

  /* ---------- live pieces ---------- */
  function drawWater(c, now) {
    const red = o.reduced();
    (c.water || []).forEach((a, wi) => {
      const w = boxOf(a); ctx.save(); areaPath(ctx, a, 2.5); ctx.clip();
      if (c.place !== "fair" && w[2] * w[3] > 700) for (let i = 0; i < 3; i++) koi(w, a, i, red ? 0 : now / 1000, wi);
      for (let i = 0; i < 3; i++) {
        const ph = red ? (i + 1) / 4 : ((now / 3200 + i / 3 + wi * .17) % 1), cx = w[0] + w[2] * (.3 + .2 * i), cy = w[1] + w[3] * (.35 + .15 * ((i + wi) % 3));
        const r = 1.5 + ph * Math.min(w[2], w[3]) * .55;
        ctx.strokeStyle = "rgba(225,245,255," + (red ? .28 : (1 - ph) * .45) + ")"; ctx.lineWidth = .35;
        ctx.beginPath(); ctx.arc(cx, cy, r, -2.6, -.6); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r * .8, .5, 2.4); ctx.stroke();
      }
      ctx.restore();
    });
  }
  function koi(w, a, i, t, wi) {        // fish circling slowly under the surface
    const f = t * (.16 + i * .03) + i * 2.1 + wi, cx = w[0] + w[2] * .52, cy = w[1] + w[3] * .5, ax = w[2] * (.2 + i * .05), ay = w[3] * (.2 + i * .08);
    const x = cx + Math.cos(f) * ax, y = cy + Math.sin(f) * ay; if (!inArea(x, y, a)) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(Math.cos(f) * ay, -Math.sin(f) * ax)); ctx.globalAlpha = .85; const wag = Math.sin(t * 5 + i) * .5;
    ctx.fillStyle = "rgba(5,40,80,.3)"; ctx.beginPath(); ctx.ellipse(.6, 1, 2.6, 1, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = i === 1 ? "#FF7A3D" : "#FFF4E6"; ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-4.2, -1.2 + wag); ctx.lineTo(-3.6, wag * .6); ctx.lineTo(-4.2, 1.2 + wag); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 0, 2.6, 1.05, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = i === 1 ? "#FFF4E6" : "#FF6B35"; ctx.beginPath(); ctx.ellipse(.7, -.1, .9, .7, 0, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.ellipse(-1.2, .1, .6, .5, 0, 0, 6.3); ctx.fill(); ctx.restore();
  }
  function drawSlopes(c, now) {         // small arrows that drift downhill
    (c.slopes || []).forEach(s => {
      const b = boxOf(s.area), len = Math.hypot(s.push[0], s.push[1]) || 1, dx = s.push[0] / len, dy = s.push[1] / len, mx = b[0] + b[2] / 2, my = b[1] + b[3] / 2, R = Math.hypot(b[2], b[3]) / 2, gap = 9, col = F.THEMES[c.place === "fair" ? "fair" : "garden"].arrow, off = o.reduced() ? 0 : now / 1000 * len * .12 % gap;
      ctx.lineWidth = .95; ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (let u = -Math.ceil(R / gap) * gap + off; u < R; u += gap) for (let v = -Math.floor(R / gap) * gap; v <= R; v += gap) {
        const x = mx + dx * u - dy * v, y = my + dy * u + dx * v; if (!inArea(x + dx * 1.5, y + dy * 1.5, s.area) || !inArea(x - dx * 1.5, y - dy * 1.5, s.area)) continue;
        const e = clamp(edgeDist(x, y, corners(s.area)) / 4, 0, 1); ctx.strokeStyle = "rgba(" + col + "," + .9 * e + ")";
        ctx.beginPath(); ctx.moveTo(x - dx * .9 - dy * 1.9, y - dy * .9 + dx * 1.9); ctx.lineTo(x + dx * 1.1, y + dy * 1.1); ctx.lineTo(x - dx * .9 + dy * 1.9, y - dy * .9 - dx * 1.9); ctx.stroke();
      }
      ctx.lineCap = "butt"; ctx.lineJoin = "miter";
    });
  }
  /* windmill sails and the gazebo gate: the engine says where they stand, this only turns them there */
  function aimMills(list, snap) {
    const now = performance.now(), c = view.course.mills || []; if (snap || mills.to.length !== list.length || o.reduced()) { mills = { shown: list.slice(), from: list.slice(), to: list.slice(), t0: -1e9 }; return; }
    if (list.every((a, i) => a === mills.to[i])) return;
    const from = mills.shown.slice(), to = list.map((a, i) => { const sym = 360 / (c[i] ? c[i].blades : 1); return from[i] + (((a - from[i]) % sym) + sym) % sym; });
    mills = { shown: from, from, to: list.slice(), end: to, t0: now }; if (o.onMill && to.some((a, i) => Math.abs(a - from[i]) > 1)) o.onMill();
  }
  function aimDecks(list, snap) {       // drawbridges: 1 down, 0 up
    if (snap || o.reduced() || decks.to.length !== list.length) { decks = { from: list.slice(), to: list.slice(), t0: -1e9 }; return; }
    if (list.every((a, i) => a === decks.to[i])) return; const now = performance.now(); decks = { from: decks.to.map((_, i) => deckAt(i, now)), to: list.slice(), t0: now }; if (o.onMill) o.onMill();
  }
  const deckAt = (i, now) => lerp(decks.from[i], decks.to[i], ease.inOut(clamp((now - decks.t0) / 700, 0, 1)));
  function drawMills(c, now) {
    const k = clamp((now - mills.t0) / 650, 0, 1); if (mills.end) { mills.shown = mills.from.map((a, i) => lerp(a, mills.end[i], ease.inOut(k))); if (k >= 1) { mills.shown = mills.to.slice(); mills.end = null; } }
    (c.mills || []).forEach((m, i) => {
      const [x, y] = m.at, a0 = (mills.shown[i] == null ? m.angle : mills.shown[i]) * Math.PI / 180, gate = m.kind === "gate";
      const blades = fn => { for (let b = 0; b < m.blades; b++) { ctx.save(); ctx.translate(x, y); ctx.rotate(a0 + b * 6.28319 / m.blades); fn(b); ctx.restore(); } };
      ctx.save(); ctx.translate(1.1, 1.7); blades(() => { ctx.fillStyle = "rgba(12,44,18,.32)"; rr(ctx, 1, -1.5, m.len - 1, 3, 1); ctx.fill(); }); ctx.restore();
      blades(b => {
        if (gate) { ctx.fillStyle = "#7A4B22"; rr(ctx, 1, -1.3, m.len - 1, 2.6, 1.1); ctx.fill(); ctx.fillStyle = "#D79A55"; rr(ctx, 1, -1.3, m.len - 1, 1.9, .9); ctx.fill(); ctx.fillStyle = "#FFF7E4"; for (let d = 4; d < m.len - .5; d += 3) ctx.fillRect(d, -1.3, 1.1, 1.9); disc(ctx, m.len - .8, 0, 1.25, "#FFD257"); return; }
        ctx.fillStyle = "#FFFDF5"; rr(ctx, 1, -1.5, m.len - 1, 3, .7); ctx.fill(); ctx.save(); rr(ctx, 1, -1.5, m.len - 1, 3, .7); ctx.clip();
        ctx.fillStyle = m.kind === "ferris" ? ["#FFD257", "#FF8DBA", "#79DDB9"][b % 3] : b % 2 ? "#4AA3DF" : "#FF5A61"; for (let d = 3.4; d < m.len; d += 4.2) { ctx.beginPath(); ctx.moveTo(d, -1.6); ctx.lineTo(d + 2.1, -1.6); ctx.lineTo(d + 1.1, 1.6); ctx.lineTo(d - 1, 1.6); ctx.fill(); }
        ctx.fillStyle = "rgba(0,0,0,.14)"; ctx.fillRect(0, .8, m.len, .8); ctx.restore(); ctx.strokeStyle = "rgba(90,60,30,.7)"; ctx.lineWidth = .3; rr(ctx, 1, -1.5, m.len - 1, 3, .7); ctx.stroke();
        if (m.kind === "ferris") { F.glow(ctx, m.len - 2, 0, 6, F.BULBS[b][1], .5); disc(ctx, m.len - 2, 0, 2, "#3A2333"); disc(ctx, m.len - 2, 0, 1.6, F.BULBS[b][0]); }
      });
      disc(ctx, x + .5, y + .8, 2.8, "rgba(12,44,18,.4)"); disc(ctx, x, y, 2.6, gate ? "#8C5A2B" : "#B23B2E");
      if (!gate) for (let q = 0; q < 8; q += 2) { ctx.fillStyle = "#FFE9D2"; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 2.5, q * .7854 + a0, (q + 1) * .7854 + a0); ctx.fill(); }
      disc(ctx, x, y, .95, "#FFD257"); disc(ctx, x - .25, y - .3, .35, "rgba(255,255,255,.85)");
    });
  }
  function drawCat(now) {               // a cat on the grass, watching the ball
    if (!cat) return; const [x, y] = cat, b = shot || (typeof view.turn === "number" && view.balls[view.turn] ? { x: view.balls[view.turn][0], y: view.balls[view.turn][1] } : { x: view.course.cup[0], y: view.course.cup[1] });
    const a = Math.atan2(b.y - y, b.x - x), hx = x + Math.cos(a) * 1.5, hy = y - .6 + Math.sin(a) * 1.1, sw = o.reduced() ? 0 : Math.sin(now / 700) * .9, fur = "#F2A24B", dk = "#C9762A";
    ctx.fillStyle = "rgba(20,56,24,.3)"; ctx.beginPath(); ctx.ellipse(x + .7, y + 1.4, 3, 2.1, 0, 0, 6.3); ctx.fill();
    ctx.strokeStyle = dk; ctx.lineWidth = .95; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 2, y + 1 - Math.sin(a)); ctx.quadraticCurveTo(x - Math.cos(a) * 4, y + 2.2, x - Math.cos(a) * 4.2 + sw * .5, y + .4 + sw); ctx.stroke(); ctx.lineCap = "butt";
    ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(x, y + .4, 2.7, 2, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = dk; ctx.lineWidth = .4; [-.9, 0, .9].forEach(d => { ctx.beginPath(); ctx.moveTo(x + d, y + 1.1); ctx.lineTo(x + d * 1.1, y + 2.1); ctx.stroke(); });
    ctx.fillStyle = fur; [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(hx + d * 1.55, hy - .4); ctx.lineTo(hx + d * 1.35, hy - 2.2); ctx.lineTo(hx + d * .3, hy - 1.3); ctx.fill(); });
    disc(ctx, hx, hy, 1.65, fur); disc(ctx, hx, hy + .6, .75, "#FFF4E2"); [-.65, .65].forEach(d => disc(ctx, hx + d + Math.cos(a) * .25, hy - .15 + Math.sin(a) * .2, .28, "#23301F")); disc(ctx, hx, hy + .4, .2, "#E0607A");
  }
  function drawBumper(b, now) {
    const t0 = flashes.get(b[0] + "," + b[1]), k = t0 != null && !o.reduced() ? clamp(1 - (now - t0) / 120, 0, 1) : 0, r = b[2] * (1 + .15 * k), [x, y] = b;
    if (view.course.drums) { F.drum(ctx, x, y, r, t0 != null && !o.reduced() ? clamp(1 - (now - t0) / 380, 0, 1) : 0); return; }
    ctx.fillStyle = "rgba(10,40,15,.32)"; ctx.beginPath(); ctx.ellipse(x + .7, y + .9, r * 1.02, r * .96, 0, 0, 6.3); ctx.fill();
    const g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .08, x, y, r); g.addColorStop(0, "#FFC9CB"); g.addColorStop(.45, "#FF5A61"); g.addColorStop(1, "#A31C25");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    ctx.strokeStyle = "rgba(255,206,64,.9)"; ctx.lineWidth = .45; ctx.beginPath(); ctx.arc(x, y, r * .62, 0, 6.3); ctx.stroke();
    ctx.strokeStyle = "#6A1018"; ctx.lineWidth = .35; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.ellipse(x - r * .4, y - r * .45, r * .2, r * .14, -.6, 0, 6.3); ctx.fill();
    if (k > 0) { ctx.fillStyle = "rgba(255,255,255," + k * .75 + ")"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); }
  }
  function drawFlag(c, now, easy) {     // easy: the second cup's own yellow flag with +1 on it
    const [cx, cy] = easy ? c.cup2.at : c.cup, sh = easy || o.reduced() ? 0 : clamp(1 - (now - flagShake) / 1500, 0, 1); if (sh > 0 && sh < 1) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(now / 38) * .2 * sh); ctx.translate(-cx, -cy); }
    const red = o.reduced(), tp = (now - flagPop) / 1000;
    let pop = 0; if (!red && tp >= 0 && tp < 1.4) pop = tp < .14 ? 6 * ease.out(tp / .14) : 6 * Math.exp(-(tp - .14) * 4.2) * Math.cos((tp - .14) * 16);
    const top = cy - 14 - pop;
    // pole shadow on the grass (light from the top-left)
    ctx.strokeStyle = "rgba(10,40,15,.22)"; ctx.lineWidth = .5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 7, cy + 5); ctx.stroke();
    ctx.fillStyle = "rgba(10,40,15,.13)"; ctx.beginPath(); ctx.moveTo(cx + 5.6, cy + 4); ctx.lineTo(cx + 11, cy + 4.5); ctx.lineTo(cx + 7, cy + 5); ctx.fill();
    // pole
    ctx.strokeStyle = "#9AA7A0"; ctx.lineWidth = .62; ctx.beginPath(); ctx.moveTo(cx + .12, cy); ctx.lineTo(cx + .12, top); ctx.stroke();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = .34; ctx.beginPath(); ctx.moveTo(cx - .08, cy); ctx.lineTo(cx - .08, top); ctx.stroke();
    ctx.lineCap = "butt";
    // cloth: three-point sine wave
    const t = red ? 0 : now / 1000, A = .75;
    const w1 = Math.sin(t * 5.2) * A, w2 = Math.sin(t * 5.2 - 1.3) * A * 1.3, w3 = Math.sin(t * 5.2 - 2.4) * A;
    ctx.fillStyle = easy ? "#FFD84D" : hurry ? (red ? "#D8202B" : Math.floor(now / 280) % 2 ? "#FFFFFF" : "#D8202B") : "#FF7A3D"; ctx.beginPath(); ctx.moveTo(cx, top);
    ctx.quadraticCurveTo(cx + 4.5, top + .6 + w1, cx + 9.2, top + 3.2 + w2);
    ctx.quadraticCurveTo(cx + 4.5, top + 5.6 + w3, cx, top + 6.4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.beginPath(); ctx.moveTo(cx, top); ctx.quadraticCurveTo(cx + 4.5, top + .6 + w1, cx + 9.2, top + 3.2 + w2); ctx.quadraticCurveTo(cx + 4.5, top + 2 + w1, cx, top + 2.2); ctx.fill();
    ctx.fillStyle = "rgba(120,30,0,.25)"; ctx.beginPath(); ctx.moveTo(cx, top + 4.4); ctx.quadraticCurveTo(cx + 4.5, top + 4.6 + w3, cx + 9.2, top + 3.2 + w2); ctx.quadraticCurveTo(cx + 4.5, top + 5.6 + w3, cx, top + 6.4); ctx.fill();
    ctx.fillStyle = "#FFD84D"; ctx.beginPath(); ctx.arc(cx, top - .3, .55, 0, 6.3); ctx.fill();
    if (easy) { ctx.fillStyle = "#4A2B00"; ctx.font = "800 4px 'Baloo 2', 'Nunito', sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("+" + c.cup2.extra, cx + .9, top + 3.4 + w1 * .5); }
    if (sh > 0 && sh < 1) ctx.restore();
  }
  function drawBall(x, y, who, s) {
    s = s || {}; const sc = s.scale == null ? 1 : s.scale, r = BALL_VIS * sc, a = s.alpha == null ? 1 : s.alpha;
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    if (!s.noShadow) { const h = s.hop || 0; ctx.fillStyle = "rgba(10,35,15," + (.3 - h * .03) + ")"; ctx.beginPath(); ctx.ellipse(x + (.6 + h * .75) * sc, y + (.8 + h) * sc, r, r * .92, 0, 0, 6.3); ctx.fill(); y -= h * .55; }
    const g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, "#FFFFFF"); g.addColorStop(.62, "#EEF2EE"); g.addColorStop(1, "#B3BFB6");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    PGCrew.ball(ctx, who, x, y, r, { angle: (s.roll || 0) / BALL_VIS * (Math.cos(s.dir || 0) < 0 ? -1 : 1), mood: s.dark ? "cheer" : "calm" });      // the player's animal is printed on the ball and turns as it rolls
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.arc(x - r * .5, y - r * .6, r * .16, 0, 6.3); ctx.fill();
    ctx.strokeStyle = "rgba(31,61,43,.5)"; ctx.lineWidth = .22; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.stroke();
    if (s.dark) { ctx.fillStyle = "rgba(5,20,10," + s.dark + ")"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); }
    ctx.restore();
  }
  function drawAim(now) {
    const a = aim, b = a.ball, rad = a.angle * Math.PI / 180, dx = Math.cos(rad), dy = Math.sin(rad), px = -dy, py = dx, col = powerColor(a.power), cancel = a.drag && a.drag.cancel;
    if (a.drag && !o.reduced()) { ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = .3; ctx.setLineDash([.8, .8]); ctx.beginPath(); ctx.arc(a.drag.start[0], a.drag.start[1], 2.2, 0, 6.3); ctx.stroke(); ctx.setLineDash([]); }
    if (a.drag && !cancel) {               // rubber band behind the ball
      const pl = Math.min(a.drag.len, 30) * .85, bx = b[0] - dx * pl, by = b[1] - dy * pl;
      ctx.strokeStyle = "rgba(120,52,18,.75)"; ctx.lineWidth = .42; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(b[0] + px * 1.6, b[1] + py * 1.6); ctx.lineTo(bx, by); ctx.lineTo(b[0] - px * 1.6, b[1] - py * 1.6); ctx.stroke();
      ctx.fillStyle = "#8C3D12"; ctx.beginPath(); ctx.arc(bx, by, .95, 0, 6.3); ctx.fill(); ctx.fillStyle = "rgba(255,210,170,.6)"; ctx.beginPath(); ctx.arc(bx - .3, by - .3, .32, 0, 6.3); ctx.fill();
      ctx.lineCap = "butt";
    }
    // forward dotted aim line: its length shows power
    const L = 4 + a.power / 100 * 38, alpha = cancel ? .3 : a.drag ? .95 : .7;
    for (let d = 3.4; d < L; d += 2.4) { const f = 1 - d / (L + 6); ctx.fillStyle = "rgba(255,255,255," + alpha * (.45 + .55 * f) + ")"; ctx.beginPath(); ctx.arc(b[0] + dx * d, b[1] + dy * d, .5 + .2 * f, 0, 6.3); ctx.fill(); }
    if (!cancel) { const ex = b[0] + dx * (L + 1), ey = b[1] + dy * (L + 1); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ex + dx * 1.6, ey + dy * 1.6); ctx.lineTo(ex + px * 1.2, ey + py * 1.2); ctx.lineTo(ex - px * 1.2, ey - py * 1.2); ctx.closePath(); ctx.fill(); }
    // power ring
    ctx.lineWidth = .85; ctx.strokeStyle = "rgba(255,255,255,.38)"; ctx.beginPath(); ctx.arc(b[0], b[1], 3.7, 0, 6.3); ctx.stroke();
    if (!cancel) { ctx.strokeStyle = col; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(b[0], b[1], 3.7, -Math.PI / 2, -Math.PI / 2 + 6.283 * a.power / 100); ctx.stroke(); ctx.lineCap = "butt"; }
  }
  function drawFx(now) {
    fx = fx.filter(e => now - e.t0 < e.dur);
    fx.forEach(e => {
      const k = clamp((now - e.t0) / e.dur, 0, 1);
      if (e.kind === "ripple") {
        for (let i = 0; i < 2; i++) { const kk = clamp(k * 1.25 - i * .25, 0, 1); if (kk <= 0) continue; ctx.strokeStyle = "rgba(235,248,255," + (1 - kk) * .9 + ")"; ctx.lineWidth = .6 * (1 - kk) + .15; ctx.beginPath(); ctx.ellipse(e.x, e.y, 1 + kk * 7, (1 + kk * 7) * .8, 0, 0, 6.3); ctx.stroke(); }
        if (e.drops) e.drops.forEach(d => { const t = k * 1.4; if (t > 1) return; ctx.fillStyle = "rgba(220,242,255," + (1 - t) + ")"; ctx.beginPath(); ctx.arc(e.x + d[0] * t * 5, e.y + d[1] * t * 5 - Math.sin(t * Math.PI) * 4, .45, 0, 6.3); ctx.fill(); });
      } else if (e.kind === "ring") {
        ctx.strokeStyle = "rgba(255,255,255," + (1 - k) + ")"; ctx.lineWidth = 1.3 * (1 - k) + .15; ctx.beginPath(); ctx.arc(e.x, e.y, e.r + ease.out(k) * 8, 0, 6.3); ctx.stroke();
      } else if (e.kind === "tag") {
        const fade = k < .15 ? k / .15 : k > .8 ? (1 - k) / .2 : 1, y = e.y - (o.reduced() ? 0 : ease.out(k) * 4);
        ctx.save(); ctx.globalAlpha = fade; ctx.font = "800 4.2px 'Baloo 2', 'Nunito', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const tw = ctx.measureText(e.text).width + 4; const half = seen(cam.z).half - tw / 2 - 2, tx = clamp(e.x, cam.x - half, cam.x + half);
        ctx.fillStyle = "rgba(10,35,20,.25)"; rr(ctx, tx - tw / 2 + .4, y - 3 + .6, tw, 6, 3); ctx.fill();
        ctx.fillStyle = e.bg || "#FFFFFF"; rr(ctx, tx - tw / 2, y - 3, tw, 6, 3); ctx.fill();
        ctx.fillStyle = e.color || "#1F3D2B"; ctx.fillText(e.text, tx, y + .2); ctx.restore();
      }
    });
  }

  function draw(nowIn) {
    if (!view || !view.course || size.w < 2) return;
    const now = nowIn || performance.now(), c = view.course, colors = (view.names || view.balls || []).map((_, i) => o.who(i).color);
    buildStatic(); moveCam(now);
    const v = seen(cam.z);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingQuality = "high"; ctx.drawImage(stat, (cam.x - v.half - world.x) * ss, (cam.y - v.up - world.y) * ss, v.half * 2 * ss, (v.up + v.down) * ss, 0, 0, cv.width, cv.height);
    camT(ctx);
    const still = o.reduced();
    if (bigWheel) F.wheel(ctx, bigWheel, still ? 0 : now); if (bulbs.length && !still) F.twinkle(ctx, bulbs, now);
    drawCat(now); drawWater(c, now); drawSlopes(c, now);
    (c.decks || []).forEach((d, i) => F.deck(ctx, d, decks.to.length ? deckAt(i, now) : d.down, planks));
    if (grooves.length) { ctx.strokeStyle = "rgba(150,108,40,.38)"; ctx.lineWidth = .9; ctx.lineCap = "round"; ctx.lineJoin = "round"; grooves.forEach(g => { if (g.length < 2) return; ctx.beginPath(); ctx.moveTo(g[0][0], g[0][1]); g.forEach(p => ctx.lineTo(p[0], p[1])); ctx.stroke(); }); ctx.lineCap = "butt"; }
    (c.bumpers || []).forEach(b => drawBumper(b, now));
    const sp = shot && shot.player, mine = view.together ? view.me : null, soft = mine != null ? { alpha: .62, scale: .86 } : {};      // your own ball stands out; the others are small and a little see-through
    if (way) drawWays(now);
    ghosts.forEach((g, i) => { if (!g.gone && !way) drawBall(g.x, g.y, o.who(i), { alpha: (soft.alpha || 1) * g.alpha, scale: (soft.scale || 1) * g.scale, roll: g.roll, dir: g.dir }); });
    (view.balls || []).map((b, i) => [b, i]).sort((a, b) => (a[1] === mine) - (b[1] === mine)).forEach(([b, i]) => {
      if (!b || i === sp || ghosts.has(i) || way) return;
      if (view.done && view.done[i]) return;                          // holed balls live on the scorecard chip, not on the course
      if (i === view.turn && !shot && aim && !o.reduced()) {        // breathing ring on the active ball
        const br = 3.1 + .5 * Math.sin(now / 420); ctx.strokeStyle = colors[i]; ctx.globalAlpha = .75; ctx.lineWidth = .45; ctx.beginPath(); ctx.arc(b[0], b[1], br, 0, 6.3); ctx.stroke();
        ctx.globalAlpha = .14; ctx.fillStyle = colors[i]; ctx.fill(); ctx.globalAlpha = 1;
      } else if (i === view.turn && !shot && o.reduced()) { ctx.strokeStyle = colors[i]; ctx.lineWidth = .45; ctx.beginPath(); ctx.arc(b[0], b[1], 3.3, 0, 6.3); ctx.stroke(); }
      drawBall(b[0], b[1], o.who(i), i === mine ? {} : soft);
    });
    if (shot) drawBall(shot.x, shot.y, o.who(shot.player), { scale: shot.scale, alpha: shot.alpha, dark: shot.dark, roll: shot.roll, dir: shot.dir, hop: shot.hop, noShadow: shot.scale < .99 });
    drawMills(c, now); if (c.cup2) drawFlag(c, now, true); drawFlag(c, now);
    if (!still && c.scene === "teapot") F.steam(ctx, now); if (!still && sky.length) F.fireworks(ctx, c.cup, now, sky);
    if (aim && !shot && aim.ball && introT0 == null) drawAim(now);
    drawFx(now); drawPointer(c);
  }
  function drawPointer(c) {             // long holes: where the flag is when it is out of the picture
    const v = seen(cam.z), top = cam.y - v.up + pad.top / size.k / cam.z, vh = (size.h - pad.top - pad.bottom) / size.k / cam.z, below = c.cup[1] > top + vh; if (shot || introT0 != null || (c.cup[1] - 4 > top && !below)) return;
    const s = 1 / cam.z, x = clamp(c.cup[0], cam.x - v.half + 10 * s, cam.x + v.half - 10 * s), y = below ? top + vh - 9 * s : top + 9 * s, d = below ? 1 : -1;
    disc(ctx, x + .4, y + .7, 4.6 * s, "rgba(10,35,20,.3)"); disc(ctx, x, y, 4.6 * s, "#1F3D2B");
    ctx.fillStyle = "#FF7A3D"; ctx.beginPath(); ctx.moveTo(x - 1.2 * s, y - 2.6 * s); ctx.lineTo(x + 2.8 * s, y - 1.2 * s); ctx.lineTo(x - 1.2 * s, y + .3 * s); ctx.fill(); ctx.fillStyle = "#F5FCEB"; ctx.fillRect(x - 1.8 * s, y - 2.8 * s, .6 * s, 5.4 * s);
    ctx.fillStyle = "#1F3D2B"; ctx.beginPath(); ctx.moveTo(x - 2.2 * s, y + d * 4 * s); ctx.lineTo(x + 2.2 * s, y + d * 4 * s); ctx.lineTo(x, y + d * 7.2 * s); ctx.fill();
  }

  /* ---------- the loop ---------- */
  function loop(now) {
    raf = 0; if (!mounted) return;
    if (shot && shot.step) shot.step(now);
    if (ghosts.size) stepGhosts(now);
    if (way) stepWays(now);
    draw(now);
    const ambient = !o.reduced() && !document.hidden;
    if (mounted && (ambient || shot || way || busy() || fx.length)) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && mounted) raf = requestAnimationFrame(loop); }

  /* ---------- shot playback ---------- */
  function bounceIndices(path) {
    const out = []; for (let i = 1; i < path.length - 1; i++) {
      const ax = path[i][0] - path[i - 1][0], ay = path[i][1] - path[i - 1][1], bx = path[i + 1][0] - path[i][0], by = path[i + 1][1] - path[i][1], la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
      if (la < .05 || lb < .05) continue; if ((ax * bx + ay * by) / (la * lb) < .88) out.push(i);   // the direction turns more than ~28°: a bounce
    } return out;
  }
  /* the ball's path, with each ride round a loop laid on the track as it is drawn */
  function rides(ls, c) {
    const path = ls.path.slice(); if (Array.isArray(ls.bounces)) ls.bounces.forEach(h => {
      if (h.kind !== "loop") return; const a = path[Math.max(0, h.i - 1)], l = (c.loops || []).slice().sort((p, q) => Math.hypot(p.in[0] - a[0], p.in[1] - a[1]) - Math.hypot(q.in[0] - a[0], q.in[1] - a[1]))[0]; if (!l) return;
      for (let k = 1; k <= h.len && h.i + k - 1 < path.length; k++) path[h.i + k - 1] = F.onTrack(l, h.round ? k / h.len : .2 * Math.sin(k / h.len * Math.PI));
    });
    return path;
  }
  function play(v) {
    const ls = v.lastShot, c = v.course, path = rides(ls, c), p = ls.player, cup = ls.result === "holed" ? path[path.length - 1] : c.cup, endNear = Math.hypot(path[path.length - 1][0] - cup[0], path[path.length - 1][1] - cup[1]) < 14, ace = ls.result === "holed" && ls.strokes === 1;
    setView(v); introT0 = null; overview = false; if (ls.mills) aimMills(ls.mills, true); if (ls.decks) aimDecks(ls.decks, true);
    return new Promise(resolve => {
      const n = path.length, evs = Array.isArray(ls.bounces) ? ls.bounces : bounceIndices(path).map(i => ({ i, kind: "wall" })), bIdx = evs.map(h => Math.min(n - 1, h.i)), pps = ls.dt ? 1 / ls.dt : PTS_PER_SEC, retSpot = v.balls[p] || path[0], red = o.reduced();
      const s = shot = { player: p, x: path[0][0], y: path[0][1], scale: 1, alpha: 1, dark: 0, roll: 0, dir: Math.atan2(path[Math.min(1, n - 1)][1] - path[0][1], path[Math.min(1, n - 1)][0] - path[0][0]) };
      const finish = () => { shot = null; if (o.onRoll) o.onRoll(0); draw(); resolve(); };
      if (red) {                                                      // reduced motion: jump to the end, show the outcome without movement
        if (ls.result === "holed") { s.alpha = 0; o.onDrop && o.onDrop(v, null); draw(); setTimeout(finish, 1100); }
        else if (ls.result === "water") { s.x = retSpot[0]; s.y = retSpot[1]; o.onSplash && o.onSplash(v); addTag(retSpot[0], retSpot[1] - 5, "+1 stroke", "#FFFFFF", "#257BB5", 1000); draw(); setTimeout(finish, 900); }
        else if (ls.result === "out") { s.alpha = 0; o.onOut && o.onOut(v); addTag(path[n - 1][0], path[n - 1][1] - 5, "Picked up", null, null, 1000); draw(); setTimeout(finish, 900); }
        else { s.x = path[n - 1][0]; s.y = path[n - 1][1]; draw(); setTimeout(finish, 120); }
        return;
      }
      if (grooveHole !== v.hole) { grooves = []; grooveHole = v.hole; }
      let f = 0, bi = 0, lastBuzz = 0, stage = "roll", st0 = 0, prev = null, groove = null, drum = 0, inPipe = 0, ride = null;
      s.step = now => {
        if (!prev) prev = [s.x, s.y, now];
        if (stage === "roll") {
          const near = endNear && s.v > 12 && Math.hypot(s.x - cup[0], s.y - cup[1]) < 14;            // hold the breath: half speed for the last roll to the cup
          if (inPipe) {                                               // under the ground for a moment, then out at the other end
            const e = evs[bi], k = (now - inPipe) / 520; s.scale = Math.max(.3, 1 - k * 3); s.alpha = k < .25 ? 1 - k * 4 : 0; prev[2] = now;
            if (k < 1) { const a = path[e.i - 1], b = path[e.i], q = ease.inOut(clamp((k - .2) / .8, 0, 1)); if (k > .25) { s.x = lerp(a[0], b[0], q); s.y = lerp(a[1], b[1], q); } return; }
            inPipe = 0; bi++; f = e.i; s.scale = 1; s.alpha = 1; prev = [path[e.i][0], path[e.i][1], now]; o.onPart && o.onPart("pipeOut");
          }
          f += Math.min(100, now - prev[2]) / 1000 * pps * SPEED * (ace && f > n - 16 ? .3 : near ? .5 : 1);
          if (ace && f > n - 16 && flagShake < now - 1500) flagShake = now;
          if (evs[bi] && evs[bi].kind === "pipe" && f >= evs[bi].i - 1) { f = evs[bi].i - 1; inPipe = now; o.onRoll && o.onRoll(0); o.onPart && o.onPart("pipeIn"); s.x = path[f][0]; s.y = path[f][1]; return; }
          const i = Math.min(n - 1, Math.floor(f)), j = Math.min(n - 1, i + 1), fr = f - i;
          let x = lerp(path[i][0], path[j][0], fr), y = lerp(path[i][1], path[j][1], fr);
          if (ls.result === "holed") { const w = clamp((f - (n - 7)) / 6, 0, 1); x = lerp(x, cup[0], w * w * .7); y = lerp(y, cup[1], w * w * .7); }
          const dt = Math.max(1, now - prev[2]) / 1000, d = Math.hypot(x - prev[0], y - prev[1]);
          if (d > .01) s.dir = Math.atan2(y - prev[1], x - prev[0]) + Math.PI / 2;
          s.v = i + 1 < n ? Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]) * pps : 0; s.roll += d; s.x = x; s.y = y; s.hop = s.hopT ? s.hopH * Math.max(0, Math.sin(Math.min(1, (now - s.hopT) / 240) * Math.PI)) : 0; o.onRoll && o.onRoll(d / dt); prev = [x, y, now];
          while (bi < bIdx.length && bIdx[bi] <= f) {
            const e = evs[bi]; if (e.kind === "loop") { ride = e; o.onPart && o.onPart(e.round ? "loop" : "loopBack"); bi++; continue; } if (e.kind === "pipe") break;
            const q = path[bIdx[bi]], bump = (c.bumpers || []).find(b => Math.hypot(q[0] - b[0], q[1] - b[1]) < b[2] + 3.2);
            if (bump) flashes.set(bump[0] + "," + bump[1], now);
            s.hopT = now; s.hopH = clamp(s.v / 40, .3, 2.6);
            if (now - lastBuzz > 80) { lastBuzz = now; o.onBounce && o.onBounce(bump ? (c.drums ? "drum" : "bumper") : "wall", bump ? drum++ : 0); }
            bi++;
          }
          if (ride) { const t = (f - ride.i) / ride.len; if (t >= 1) { ride = null; s.scale = 1; } else { const up = Math.sin(clamp(t, 0, 1) * Math.PI) * (ride.round ? 1 : .4); s.scale = 1 + .4 * up; s.hop = up * 5; } }
          const inSand = (c.sand || []).some(r => inArea(x, y, r));
          if (inSand) { if (!groove) { groove = []; grooves.push(groove); } groove.push([x, y]); } else groove = null;
          if (f >= n - 1) {
            o.onRoll && o.onRoll(0); stage = ls.result; st0 = now; s.hop = 0;
            if (ls.result === "holed") { s.x = cup[0]; s.y = cup[1]; flagPop = now; if (ace) flagShake = now; fx.push({ kind: "ring", x: cup[0], y: cup[1], r: (c.cupRadius || 3.2) * .86, t0: now, dur: 600 }); o.onDrop && o.onDrop(v, toClient(cup[0], cup[1])); }
            else if (ls.result === "water") { fx.push({ kind: "ripple", x, y, t0: now, dur: 950, drops: [[-1, -.6], [1, -.8], [-.4, -1], [.5, -.3], [0, -1.1]] }); o.onSplash && o.onSplash(v); }
            else if (ls.result === "out") { o.onOut && o.onOut(v); addTag(x, y - 5, "Picked up", null, null, 1300); }
            else stage = "rest";
          }
        } else if (stage === "holed") {                               // the drop: shrink to 55% and darken over 220 ms, then hold for the banner
          const k = clamp((now - st0) / 220, 0, 1); s.scale = 1 - .45 * ease.inOut(k); s.dark = .55 * k; if (k >= 1) s.alpha = 0;
          if (now - st0 > 1250) finish();
        } else if (stage === "water") {
          const tt = now - st0;
          if (tt < 260) { s.alpha = 1 - tt / 260; s.scale = 1 - .3 * tt / 260; }
          else if (tt < 520) { s.alpha = 0; }
          else { if (!s.back) { s.back = 1; s.x = retSpot[0]; s.y = retSpot[1]; s.scale = 1; addTag(retSpot[0], retSpot[1] - 5, "+1 stroke", "#FFFFFF", "#257BB5", 1100); } s.alpha = clamp((tt - 520) / 280, 0, 1); }
          if (tt > 1250) finish();
        } else if (stage === "out") {
          const tt = now - st0; s.alpha = clamp(1 - tt / 320, 0, 1); if (tt > 1000) finish();
        } else if (stage === "rest") { if (now - st0 > 140) finish(); }
      };
      kick();
    });
  }

  /* ---------- everybody at once ----------
     Your own putt is played by play(). The other balls roll at the same time, each from its own queue, without moving the camera. */
  const busy = i => (i == null ? [...ghosts.values()].some(g => g.cur || g.q.length) : !!(ghosts.get(i) && (ghosts.get(i).cur || ghosts.get(i).q.length)));
  function ghost(i, ls, v) {
    let g = ghosts.get(i); if (!g) ghosts.set(i, g = { x: ls.path[0][0], y: ls.path[0][1], alpha: 1, scale: 1, roll: 0, dir: 0, q: [], cur: null, gone: false });
    g.q.push({ ls, v, path: rides(ls, v.course), pipes: (ls.bounces || []).filter(h => h.kind === "pipe").map(h => h.i), end: v.balls[i] }); if (g.q.length > 3) g.q.splice(0, g.q.length - 3);      // back from another app: only the newest
    kick();
  }
  function stepGhosts(now) {
    ghosts.forEach((g, i) => {
      if (!g.cur) { if (!g.q.length) return; g.cur = g.q.shift(); g.f = 0; g.t = now; g.fade = 0; g.gone = false; g.alpha = g.scale = 1; }
      const s = g.cur, ls = s.ls, n = s.path.length, dt = Math.min(100, now - g.t); g.t = now;
      if (!o.reduced() && g.f < n - 1) {
        const was = g.f, into = s.pipes.find(k => was >= k - 1 && was < k);                       // under the ground for a moment
        g.f = into != null ? Math.min(into, was + dt / 520) : Math.min(n - 1, was + dt / 1000 * (ls.dt ? 1 / ls.dt : PTS_PER_SEC) * SPEED * (1 + .7 * g.q.length));
        const mouth = into == null && s.pipes.find(k => was < k - 1 && g.f > k - 1); if (mouth) g.f = mouth - 1;
        const a = Math.floor(g.f), b = Math.min(n - 1, a + 1), x = lerp(s.path[a][0], s.path[b][0], g.f - a), y = lerp(s.path[a][1], s.path[b][1], g.f - a), d = Math.hypot(x - g.x, y - g.y);
        if (d > .01) g.dir = Math.atan2(y - g.y, x - g.x) + Math.PI / 2; g.roll += d; g.x = x; g.y = y; g.alpha = into != null ? 0 : 1; return;
      }
      if (!o.reduced() && ls.result !== "rolled" && g.fade < 280) {      // into the cup, into the pond, or picked up
        g.fade += dt; const k = clamp(g.fade / 280, 0, 1); if (ls.result === "holed") { g.x = s.path[n - 1][0]; g.y = s.path[n - 1][1]; } g.scale = 1 - .45 * k; g.alpha = 1 - k; return;
      }
      g.cur = null; g.alpha = g.scale = 1; g.gone = !s.end || ls.result === "out"; if (s.end) { g.x = s.end[0]; g.y = s.end[1]; }
      if (ls.result === "holed") { flagPop = now; const e = s.path[n - 1]; fx.push({ kind: "ring", x: e[0], y: e[1], r: (view.course.cupRadius || 3.2) * .86, t0: now, dur: 500 }); }
      o.onGhost && o.onGhost(i, ls);
    });
  }
  /* the end of a hole: everybody's way from the tee to the cup, drawn at the same time in their own colours */
  const WAY_MS = 2300, WAY_HOLD = 800;
  function ways(v) {
    setView(v); overview = false; introT0 = null; ghosts.clear();
    return new Promise(resolve => {
      way = { t0: 0, resolve, seats: (v.trails || []).map((lines, i) => ({ i, lines, n: lines.reduce((a, l) => a + l.length - 1, 0) })).filter(w => w.n > 0) };
      if (!way.seats.length) endWays(); else kick();
    });
  }
  function endWays() { const w = way; way = null; draw(); if (w) w.resolve(); }
  function stepWays(now) { if (!way.t0) way.t0 = now; if (now - way.t0 > (o.reduced() ? 1900 : WAY_MS + WAY_HOLD)) endWays(); }
  function drawWays(now) {
    const k = o.reduced() ? 1 : way.t0 ? clamp((now - way.t0) / WAY_MS, 0, 1) : 0, all = way.seats.length; ctx.lineCap = ctx.lineJoin = "round"; const heads = [];
    way.seats.forEach((w, at) => {
      let left = w.n * k, head = null; const off = (at - (all - 1) / 2) * .7, p = q => [q[0] + off, q[1] + off]; ctx.beginPath();      // side by side, so that nobody's line hides another
      for (const l of w.lines) {
        if (left <= 0 && head) break; const whole = Math.min(l.length - 1, Math.floor(left)); let q = p(l[0]); ctx.moveTo(q[0], q[1]);
        for (let j = 1; j <= whole; j++) { q = p(l[j]); ctx.lineTo(q[0], q[1]); }
        if (whole < l.length - 1) { const a = p(l[whole]), b = p(l[whole + 1]), fr = clamp(left - whole, 0, 1); q = [lerp(a[0], b[0], fr), lerp(a[1], b[1], fr)]; ctx.lineTo(q[0], q[1]); }
        head = q; left -= l.length - 1;
      }
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = o.who(w.i).color; ctx.lineWidth = 1.15; ctx.stroke(); heads.push([head, w]);
    });
    ctx.lineCap = "butt"; ctx.lineJoin = "miter"; heads.forEach(([q, w]) => drawBall(q[0], q[1], o.who(w.i), { scale: .9, roll: w.n * k * 1.6, dark: 0 }));
  }
  cv.addEventListener("pointerdown", () => { if (way && way.t0 && performance.now() - way.t0 > 500) endWays(); });      // a tap moves on

  function addTag(x, y, text, color, bg, dur) { fx.push({ kind: "tag", x, y, text, color, bg, t0: performance.now(), dur: dur || 1300 }); kick(); }

  /* ---------- public ---------- */
  function setView(v) {
    if (v && grooveHole !== v.hole) { grooves = []; grooveHole = v.hole; }
    view = v; const c = v.course, id = v.hole + "|" + c.name, fresh = id !== camHole;
    if (fresh) {
      camHole = id; world = worldOf(c); overview = false; fx = []; ghosts.clear(); hurry = false; cam = restCam(); lastNow = performance.now(); cv.setAttribute("aria-label", "Hole " + v.hole + ", " + c.name + ", par " + c.par);
      introT0 = !o.reduced() && v.phase === "aim" && !v.lastShot && (v.together && v.me != null ? !v.strokes[v.me] : v.strokes.every(n => !n)) ? performance.now() : null;
    }
    ghosts.forEach((g, i) => { if (!g.cur && !g.q.length) ghosts.delete(i); });      // this view is newer than where that ball came to rest
    if (!shot) { aimMills((c.mills || []).map(m => m.angle), fresh); aimDecks((c.decks || []).map(d => d.down), fresh); }
    draw(); kick();
  }
  function setAim(a) { aim = a; draw(); kick(); }
  function mount(slot) { if (cv.parentNode !== slot) slot.appendChild(cv); mounted = true; fitBacking(); draw(); kick(); }
  function unmount() { mounted = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (cv.parentNode) cv.parentNode.removeChild(cv); }
  document.addEventListener("visibilitychange", () => kick());
  window.addEventListener("resize", () => fitBacking());
  return { canvas: cv, fit, mount, unmount, skipIntro: () => { introT0 = null; }, get long() { return !!view && (view.course.h || H) > H; }, get overview() { return overview; }, setOverview: on => { overview = !!on; introT0 = null; draw(); kick(); }, get unitPx() { return size.k; }, setView, setAim, play, ghost, busy, ways, setHurry: on => { hurry = on; }, toCourse, toClient, redraw: () => { draw(); kick(); }, addTag, get playing() { return !!shot; } };
}

root.PuttLook = { createCourse, burst, tween, countUp, ease, MAX_PULL: 30 };
})(window);
