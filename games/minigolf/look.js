/* Putt Garden: the look. One persistent course canvas (sharp at any devicePixelRatio), real-time shot playback, the garden art and the effects.
   No rules live here: everything comes from game.view(). index.html owns the screens, input and sound and calls into PuttLook. */
(function (root) {
"use strict";

const W = 100, H = 160;            // course units (engine space)
const M = 7;                       // hedge margin around the lawn, in course units
const TW = W + 2 * M, TH = H + 2 * M;
const ASPECT = TW / TH;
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
const inRect = (p, r) => p[0] >= r[0] && p[0] <= r[0] + r[2] && p[1] >= r[1] && p[1] <= r[1] + r[3];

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
  let size = { w: 0, h: 0, k: 1, dpr: 1 }, staticKey = "", view = null, aim = null, shot = null, fx = [], flashes = new Map(), grooves = [], grooveHole = -1;
  let flagPop = -1e9, raf = 0, mounted = false, noisePat = null;

  /* R1: backing store by devicePixelRatio, redrawn when the CSS size changes */
  function fitBacking() {
    const r = cv.getBoundingClientRect(); if (r.width < 2) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    if (Math.abs(r.width - size.w) < .5 && Math.abs(r.height - size.h) < .5 && dpr === size.dpr) return;
    size = { w: r.width, h: r.height, k: r.width / TW, dpr };
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    stat.width = cv.width; stat.height = cv.height; staticKey = ""; noisePat = null; draw();
  }
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitBacking) : null;
  if (ro) ro.observe(cv);

  /* host sets the CSS box; the canvas keeps the course aspect */
  function fit(maxW, maxH) {
    let h = maxH, w = h * ASPECT; if (w > maxW) { w = maxW; h = w / ASPECT; }
    cv.style.width = Math.floor(w) + "px"; cv.style.height = Math.floor(w / ASPECT) + "px";
    fitBacking();
  }
  const unitT = c => c.setTransform(size.dpr * size.k, 0, 0, size.dpr * size.k, size.dpr * size.k * M, size.dpr * size.k * M);
  function toCourse(cx, cy) { const r = cv.getBoundingClientRect(), k = r.width / TW; return [(cx - r.left) / k - M, (cy - r.top) / k - M]; }   // no clamping: a pull may go past the edge
  function toClient(x, y) { const r = cv.getBoundingClientRect(), k = r.width / TW; return [r.left + (x + M) * k, r.top + (y + M) * k]; }

  function noise(c) {
    if (noisePat) return noisePat;
    const n = document.createElement("canvas"); n.width = n.height = 128; const x = n.getContext("2d"), R = seeded(7);
    for (let i = 0; i < 2600; i++) { x.fillStyle = R() < .55 ? "rgba(20,60,15," + (.05 + R() * .1) + ")" : "rgba(255,255,230," + (.04 + R() * .09) + ")"; x.fillRect((R() * 128) | 0, (R() * 128) | 0, 1, 1 + (R() < .3 ? 1 : 0)); }
    noisePat = c.createPattern(n, "repeat");
    if (noisePat.setTransform && typeof DOMMatrix !== "undefined") noisePat.setTransform(new DOMMatrix().scale(1 / size.k));   // one noise pixel = one CSS pixel
    return noisePat;
  }

  /* ---------- static layer: hedge, lawn, sand, water bed, tee, walls, cup ---------- */
  function buildStatic() {
    const c = view.course, key = view.hole + "|" + c.name + "|" + size.w + "|" + size.dpr + "|" + (c.walls || []).length;
    if (key === staticKey) return; staticKey = key;
    const x = sctx, R = seeded(hashStr(key.split("|").slice(0, 2).join("|"))), px = 1 / size.k;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, stat.width, stat.height); unitT(x);

    // lawn: light from the top-left, soft mowing stripes, noise, darker fringe where the grass meets the hedge
    x.save(); rr(x, 0, 0, W, H, 2.5); x.clip();
    const lg = x.createLinearGradient(0, 0, W, H); lg.addColorStop(0, "#79D25C"); lg.addColorStop(.55, "#66C04B"); lg.addColorStop(1, "#56AE3E");
    x.fillStyle = lg; x.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 20) { const g = x.createLinearGradient(0, y, 0, y + 20); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.5, "rgba(255,255,255,.11)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, y, W, 20); }
    x.fillStyle = noise(x); x.fillRect(0, 0, W, H);
    const f = 6 * px;   // 6 px fringe
    [[0, 0, W, f, 0, 0, 0, f], [0, H - f, W, f, 0, H, 0, H - f], [0, 0, f, H, 0, 0, f, 0], [W - f, 0, f, H, W, 0, W - f, 0]].forEach(e => {
      const g = x.createLinearGradient(e[4], e[5], e[6], e[7]); g.addColorStop(0, "rgba(22,70,22,.42)"); g.addColorStop(1, "rgba(22,70,22,0)"); x.fillStyle = g; x.fillRect(e[0], e[1], e[2], e[3]);
    });
    x.restore();

    // sand: warm gradient, speckles, feathered edge
    (c.sand || []).forEach(s => {
      x.save();
      rr(x, s[0] - .6, s[1] - .6, s[2] + 1.2, s[3] + 1.2, 5); x.strokeStyle = "rgba(196,160,84,.18)"; x.lineWidth = 2.2; x.stroke();
      rr(x, s[0], s[1], s[2], s[3], 4.5); const g = x.createLinearGradient(s[0], s[1], s[0] + s[2], s[1] + s[3]); g.addColorStop(0, "#FBE9B6"); g.addColorStop(1, "#E6C27A");
      x.fillStyle = g; x.fill(); x.strokeStyle = "rgba(186,146,70,.38)"; x.lineWidth = 1; x.stroke();
      x.clip();
      for (let i = 0, n = s[2] * s[3] * .5; i < n; i++) { x.fillStyle = R() < .6 ? "rgba(160,118,48,.32)" : "rgba(255,250,230,.6)"; x.beginPath(); x.arc(s[0] + R() * s[2], s[1] + R() * s[3], .12 + R() * .16, 0, 6.3); x.fill(); }
      const ih = x.createLinearGradient(s[0], s[1], s[0], s[1] + 3); ih.addColorStop(0, "rgba(150,110,40,.25)"); ih.addColorStop(1, "rgba(150,110,40,0)"); x.fillStyle = ih; x.fillRect(s[0], s[1], s[2], 3);
      x.restore();
    });

    // water bed: lighter shoreline ring, deep-to-light radial gradient (ripples are drawn live)
    (c.water || []).forEach(w => {
      x.save();
      rr(x, w[0] - 1.1, w[1] - 1.1, w[2] + 2.2, w[3] + 2.2, 6); x.fillStyle = "#C9EAD0"; x.fill();
      rr(x, w[0] - .4, w[1] - .4, w[2] + .8, w[3] + .8, 5.4); x.fillStyle = "#9FD7EE"; x.fill();
      rr(x, w[0], w[1], w[2], w[3], 5); const g = x.createRadialGradient(w[0] + w[2] / 2, w[1] + w[3] / 2, 1, w[0] + w[2] / 2, w[1] + w[3] / 2, Math.max(w[2], w[3]) * .62);
      g.addColorStop(0, "#1C6FAF"); g.addColorStop(.65, "#3A95D6"); g.addColorStop(1, "#6FC0EC"); x.fillStyle = g; x.fill();
      x.clip(); const sh = x.createLinearGradient(w[0], w[1], w[0], w[1] + 4); sh.addColorStop(0, "rgba(10,50,90,.35)"); sh.addColorStop(1, "rgba(10,50,90,0)"); x.fillStyle = sh; x.fillRect(w[0], w[1], w[2], 4);
      x.restore();
    });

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

    // cup: dark radial hole, white rim, shadow on the lower lip
    const cr = (c.cupRadius || 3.2) * .86, [cx, cy] = c.cup;
    x.strokeStyle = "rgba(0,0,0,.28)"; x.lineWidth = .8; x.beginPath(); x.arc(cx + .15, cy + .2, cr + .55, .15 * Math.PI, .85 * Math.PI); x.stroke();
    const cg = x.createRadialGradient(cx + .2, cy + .3, 0, cx, cy, cr); cg.addColorStop(0, "#020503"); cg.addColorStop(.55, "#0B1B11"); cg.addColorStop(1, "#2D4B35");
    x.fillStyle = cg; x.beginPath(); x.arc(cx, cy, cr, 0, 6.3); x.fill();
    x.strokeStyle = "rgba(0,0,0,.45)"; x.lineWidth = .9; x.beginPath(); x.arc(cx, cy, cr - .45, 1.1 * Math.PI, 1.9 * Math.PI); x.stroke();
    x.strokeStyle = "#F4FBEF"; x.lineWidth = .45; x.beginPath(); x.arc(cx, cy, cr, 0, 6.3); x.stroke();

    // walls: candy-painted timber with a shadow on the grass, a darker side face and a lit top face
    const pal = CANDY[(view.hole - 1) % CANDY.length];
    const walls = c.walls || [];
    x.lineCap = "round";
    x.save(); x.shadowColor = "rgba(15,45,20,.45)"; x.shadowBlur = 6 * size.dpr; x.shadowOffsetX = 3 * size.dpr; x.shadowOffsetY = 4 * size.dpr;
    x.strokeStyle = pal.side; x.lineWidth = 3; walls.forEach(w => { x.beginPath(); x.moveTo(w[0] + .5, w[1] + .75); x.lineTo(w[2] + .5, w[3] + .75); x.stroke(); });
    x.restore();
    x.strokeStyle = pal.side; x.lineWidth = 3; walls.forEach(w => { x.beginPath(); x.moveTo(w[0] + .5, w[1] + .75); x.lineTo(w[2] + .5, w[3] + .75); x.stroke(); });
    x.strokeStyle = "rgba(0,0,0,.18)"; x.lineWidth = 2.75; walls.forEach(w => { x.beginPath(); x.moveTo(w[0] + .12, w[1] + .18); x.lineTo(w[2] + .12, w[3] + .18); x.stroke(); });
    x.strokeStyle = pal.top; x.lineWidth = 2.5; walls.forEach(w => { x.beginPath(); x.moveTo(w[0], w[1]); x.lineTo(w[2], w[3]); x.stroke(); });
    x.strokeStyle = pal.grain; x.lineWidth = .18; x.setLineDash([2.4, 1.6, .8, 1.6]); walls.forEach(w => { x.beginPath(); x.moveTo(w[0] + .15, w[1] + .2); x.lineTo(w[2] + .15, w[3] + .2); x.stroke(); }); x.setLineDash([]);
    x.strokeStyle = pal.hi; x.lineWidth = .32; walls.forEach(w => { x.beginPath(); x.moveTo(w[0] - .5, w[1] - .6); x.lineTo(w[2] - .5, w[3] - .6); x.stroke(); });
    x.lineCap = "butt";

    // hedge: overlapping clipped-bush circles all round, with flowers in the corners
    hedge(x, R);
  }

  function hedge(x, R) {
    const pts = [], inset = -M / 2 + .3, step = 3.1;
    const runs = [[inset, inset, W - inset, inset], [W - inset, inset, W - inset, H - inset], [W - inset, H - inset, inset, H - inset], [inset, H - inset, inset, inset]];
    runs.forEach(r => { const len = Math.hypot(r[2] - r[0], r[3] - r[1]), n = Math.ceil(len / step); for (let i = 0; i < n; i++) { const t = i / n; pts.push([lerp(r[0], r[2], t) + (R() - .5) * .6, lerp(r[1], r[3], t) + (R() - .5) * .6, 3.4 + R() * 1.1]); } });
    x.fillStyle = "rgba(12,45,18,.5)"; pts.forEach(p => { x.beginPath(); x.arc(p[0] + .7, p[1] + 1, p[2], 0, 6.3); x.fill(); });
    x.fillStyle = "#2F7A31"; pts.forEach(p => { x.beginPath(); x.arc(p[0], p[1], p[2], 0, 6.3); x.fill(); });
    x.fillStyle = "#43993F"; pts.forEach(p => { x.beginPath(); x.arc(p[0] - .45, p[1] - .5, p[2] * .78, 0, 6.3); x.fill(); });
    x.fillStyle = "rgba(160,222,118,.55)"; pts.forEach(p => { x.beginPath(); x.arc(p[0] - 1.1, p[1] - 1.2, p[2] * .38, 0, 6.3); x.fill(); });
    for (let i = 0; i < pts.length * 5; i++) { const p = pts[(R() * pts.length) | 0], a = R() * 6.3, d = R() * p[2] * .9; x.fillStyle = R() < .5 ? "rgba(20,70,25,.45)" : "rgba(190,240,150,.35)"; x.beginPath(); x.arc(p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d, .25 + R() * .2, 0, 6.3); x.fill(); }
    const flower = (fx, fy, col, s) => {
      x.fillStyle = "rgba(0,0,0,.18)"; x.beginPath(); x.arc(fx + .35, fy + .45, 1.5 * s, 0, 6.3); x.fill();
      x.fillStyle = col; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; x.beginPath(); x.arc(fx + Math.cos(a) * .95 * s, fy + Math.sin(a) * .95 * s, .72 * s, 0, 6.3); x.fill(); }
      x.fillStyle = "#FFC23A"; x.beginPath(); x.arc(fx, fy, .55 * s, 0, 6.3); x.fill(); x.fillStyle = "rgba(255,255,255,.7)"; x.beginPath(); x.arc(fx - .18 * s, fy - .2 * s, .2 * s, 0, 6.3); x.fill();
    };
    const c0 = inset;
    [[c0, c0, 1], [W - c0, c0, -1], [c0, H - c0, 1], [W - c0, H - c0, -1]].forEach((p, i) => {
      flower(p[0] + .6 * p[2], p[1] + (i < 2 ? .4 : -.4), ["#FF8DBA", "#FFFFFF", "#FFD84D", "#FF8DBA"][i], 1.5);
      flower(p[0] + 5 * p[2], p[1] + (i < 2 ? -.8 : .8), ["#FFFFFF", "#FF8DBA", "#FF8DBA", "#FFFFFF"][i], 1.1);
      flower(p[0] + (i < 2 ? .1 : -.1) * p[2], p[1] + (i < 2 ? 5 : -5), "#FFD84D", 1);
    });
  }

  /* ---------- live pieces ---------- */
  function drawWater(c, now) {
    const red = o.reduced();
    (c.water || []).forEach((w, wi) => {
      ctx.save(); rr(ctx, w[0], w[1], w[2], w[3], 5); ctx.clip();
      for (let i = 0; i < 3; i++) {
        const ph = red ? (i + 1) / 4 : ((now / 3200 + i / 3 + wi * .17) % 1), cx = w[0] + w[2] * (.3 + .2 * i), cy = w[1] + w[3] * (.35 + .15 * ((i + wi) % 3));
        const r = 1.5 + ph * Math.min(w[2], w[3]) * .55;
        ctx.strokeStyle = "rgba(225,245,255," + (red ? .28 : (1 - ph) * .45) + ")"; ctx.lineWidth = .35;
        ctx.beginPath(); ctx.arc(cx, cy, r, -2.6, -.6); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r * .8, .5, 2.4); ctx.stroke();
      }
      const g = ctx.createLinearGradient(w[0], w[1], w[0] + w[2] * .6, w[1] + w[3] * .6); g.addColorStop(0, "rgba(255,255,255,.14)"); g.addColorStop(.4, "rgba(255,255,255,0)"); ctx.fillStyle = g; ctx.fillRect(w[0], w[1], w[2], w[3]);
      ctx.restore();
    });
  }
  function drawBumper(b, now) {
    const t0 = flashes.get(b[0] + "," + b[1]), k = t0 != null && !o.reduced() ? clamp(1 - (now - t0) / 120, 0, 1) : 0, r = b[2] * (1 + .15 * k), [x, y] = b;
    ctx.fillStyle = "rgba(10,40,15,.32)"; ctx.beginPath(); ctx.ellipse(x + .7, y + .9, r * 1.02, r * .96, 0, 0, 6.3); ctx.fill();
    const g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .08, x, y, r); g.addColorStop(0, "#FFC9CB"); g.addColorStop(.45, "#FF5A61"); g.addColorStop(1, "#A31C25");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    ctx.strokeStyle = "rgba(255,206,64,.9)"; ctx.lineWidth = .45; ctx.beginPath(); ctx.arc(x, y, r * .62, 0, 6.3); ctx.stroke();
    ctx.strokeStyle = "#6A1018"; ctx.lineWidth = .35; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.ellipse(x - r * .4, y - r * .45, r * .2, r * .14, -.6, 0, 6.3); ctx.fill();
    if (k > 0) { ctx.fillStyle = "rgba(255,255,255," + k * .75 + ")"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); }
  }
  function drawFlag(c, now) {
    const [cx, cy] = c.cup, red = o.reduced(), tp = (now - flagPop) / 1000;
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
    ctx.fillStyle = "#FF7A3D"; ctx.beginPath(); ctx.moveTo(cx, top);
    ctx.quadraticCurveTo(cx + 4.5, top + .6 + w1, cx + 9.2, top + 3.2 + w2);
    ctx.quadraticCurveTo(cx + 4.5, top + 5.6 + w3, cx, top + 6.4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.beginPath(); ctx.moveTo(cx, top); ctx.quadraticCurveTo(cx + 4.5, top + .6 + w1, cx + 9.2, top + 3.2 + w2); ctx.quadraticCurveTo(cx + 4.5, top + 2 + w1, cx, top + 2.2); ctx.fill();
    ctx.fillStyle = "rgba(120,30,0,.25)"; ctx.beginPath(); ctx.moveTo(cx, top + 4.4); ctx.quadraticCurveTo(cx + 4.5, top + 4.6 + w3, cx + 9.2, top + 3.2 + w2); ctx.quadraticCurveTo(cx + 4.5, top + 5.6 + w3, cx, top + 6.4); ctx.fill();
    ctx.fillStyle = "#FFD84D"; ctx.beginPath(); ctx.arc(cx, top - .3, .55, 0, 6.3); ctx.fill();
  }
  function drawBall(x, y, color, s) {
    s = s || {}; const sc = s.scale == null ? 1 : s.scale, r = BALL_VIS * sc, a = s.alpha == null ? 1 : s.alpha;
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    if (!s.noShadow) { ctx.fillStyle = "rgba(10,35,15,.3)"; ctx.beginPath(); ctx.ellipse(x + .6 * sc, y + .8 * sc, r, r * .92, 0, 0, 6.3); ctx.fill(); }
    const g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, "#FFFFFF"); g.addColorStop(.62, "#EEF2EE"); g.addColorStop(1, "#B3BFB6");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.clip();
    const dir = s.dir || -.35, off = Math.sin((s.roll || 0) / BALL_VIS) * r * .55, th = r * .5 * (1 - Math.abs(off) / r * .5);
    ctx.translate(x, y); ctx.rotate(dir); ctx.fillStyle = color; ctx.fillRect(off - th / 2, -r, th, r * 2); ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(off + th / 2 - th * .25, -r, th * .25, r * 2);
    ctx.restore();
    ctx.fillStyle = "rgba(60,80,65,.12)"; [[.35, .3], [-.25, .45], [.5, -.15], [-.1, -.05]].forEach(d => { ctx.beginPath(); ctx.arc(x + d[0] * r, y + d[1] * r, r * .09, 0, 6.3); ctx.fill(); });
    ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.arc(x - r * .42, y - r * .46, r * .24, 0, 6.3); ctx.fill();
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
        const tw = ctx.measureText(e.text).width + 4; const tx = clamp(e.x, tw / 2 + 1, W - tw / 2 - 1);
        ctx.fillStyle = "rgba(10,35,20,.25)"; rr(ctx, tx - tw / 2 + .4, y - 3 + .6, tw, 6, 3); ctx.fill();
        ctx.fillStyle = e.bg || "#FFFFFF"; rr(ctx, tx - tw / 2, y - 3, tw, 6, 3); ctx.fill();
        ctx.fillStyle = e.color || "#1F3D2B"; ctx.fillText(e.text, tx, y + .2); ctx.restore();
      }
    });
  }

  function draw(nowIn) {
    if (!view || !view.course || size.w < 2) return;
    const now = nowIn || performance.now(), c = view.course, colors = o.colors;
    buildStatic();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(stat, 0, 0);
    unitT(ctx);
    drawWater(c, now);
    if (grooves.length) { ctx.strokeStyle = "rgba(150,108,40,.38)"; ctx.lineWidth = .9; ctx.lineCap = "round"; ctx.lineJoin = "round"; grooves.forEach(g => { if (g.length < 2) return; ctx.beginPath(); ctx.moveTo(g[0][0], g[0][1]); g.forEach(p => ctx.lineTo(p[0], p[1])); ctx.stroke(); }); ctx.lineCap = "butt"; }
    (c.bumpers || []).forEach(b => drawBumper(b, now));
    const sp = shot && shot.player;
    (view.balls || []).forEach((b, i) => {
      if (!b || i === sp) return;
      if (view.done && view.done[i]) return;                          // holed balls live on the scorecard chip, not on the course
      if (i === view.turn && !shot && aim && !o.reduced()) {        // breathing ring on the active ball
        const br = 3.1 + .5 * Math.sin(now / 420); ctx.strokeStyle = colors[i]; ctx.globalAlpha = .75; ctx.lineWidth = .45; ctx.beginPath(); ctx.arc(b[0], b[1], br, 0, 6.3); ctx.stroke();
        ctx.globalAlpha = .14; ctx.fillStyle = colors[i]; ctx.fill(); ctx.globalAlpha = 1;
      } else if (i === view.turn && !shot && o.reduced()) { ctx.strokeStyle = colors[i]; ctx.lineWidth = .45; ctx.beginPath(); ctx.arc(b[0], b[1], 3.3, 0, 6.3); ctx.stroke(); }
      drawBall(b[0], b[1], colors[i], {});
    });
    if (shot) drawBall(shot.x, shot.y, colors[shot.player], { scale: shot.scale, alpha: shot.alpha, dark: shot.dark, roll: shot.roll, dir: shot.dir, noShadow: shot.scale < .99 });
    drawFlag(c, now);
    if (aim && !shot && aim.ball) drawAim(now);
    drawFx(now);
  }

  /* ---------- the loop ---------- */
  function loop(now) {
    raf = 0; if (!mounted) return;
    if (shot && shot.step) shot.step(now);
    draw(now);
    const ambient = !o.reduced() && !document.hidden;
    if (mounted && (ambient || shot || fx.length)) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && mounted) raf = requestAnimationFrame(loop); }

  /* ---------- shot playback ---------- */
  function bounceIndices(path) {
    const out = []; for (let i = 1; i < path.length - 1; i++) {
      const ax = path[i][0] - path[i - 1][0], ay = path[i][1] - path[i - 1][1], bx = path[i + 1][0] - path[i][0], by = path[i + 1][1] - path[i][1], la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
      if (la < .05 || lb < .05) continue; if ((ax * bx + ay * by) / (la * lb) < .88) out.push(i);   // the direction turns more than ~28°: a bounce
    } return out;
  }
  function play(v) {
    const ls = v.lastShot, path = ls.path, c = v.course, p = ls.player, cup = c.cup;
    setView(v);
    return new Promise(resolve => {
      const n = path.length, bIdx = Array.isArray(ls.bounces) ? ls.bounces.map(h => Math.min(n - 1, h.i)) : bounceIndices(path), pps = ls.dt ? 1 / ls.dt : PTS_PER_SEC, retSpot = v.balls[p] || path[0], red = o.reduced();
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
      let t0 = null, bi = 0, lastBuzz = 0, stage = "roll", st0 = 0, prev = null, groove = null;
      s.step = now => {
        if (t0 == null) { t0 = now; prev = [s.x, s.y, now]; }
        if (stage === "roll") {
          const f = (now - t0) / 1000 * pps * SPEED, i = Math.min(n - 1, Math.floor(f)), j = Math.min(n - 1, i + 1), fr = f - i;
          let x = lerp(path[i][0], path[j][0], fr), y = lerp(path[i][1], path[j][1], fr);
          if (ls.result === "holed") { const w = clamp((f - (n - 7)) / 6, 0, 1); x = lerp(x, cup[0], w * w * .7); y = lerp(y, cup[1], w * w * .7); }
          const dt = Math.max(1, now - prev[2]) / 1000, d = Math.hypot(x - prev[0], y - prev[1]);
          if (d > .01) s.dir = Math.atan2(y - prev[1], x - prev[0]) + Math.PI / 2;
          s.roll += d; s.x = x; s.y = y; o.onRoll && o.onRoll(d / dt); prev = [x, y, now];
          while (bi < bIdx.length && bIdx[bi] <= f) {
            const q = path[bIdx[bi]], bump = (c.bumpers || []).find(b => Math.hypot(q[0] - b[0], q[1] - b[1]) < b[2] + 3.2);
            if (bump) flashes.set(bump[0] + "," + bump[1], now);
            if (now - lastBuzz > 80) { lastBuzz = now; o.onBounce && o.onBounce(bump ? "bumper" : "wall"); }
            bi++;
          }
          const inSand = (c.sand || []).some(r => inRect([x, y], r));
          if (inSand) { if (!groove) { groove = []; grooves.push(groove); } groove.push([x, y]); } else groove = null;
          if (f >= n - 1) {
            o.onRoll && o.onRoll(0); stage = ls.result; st0 = now;
            if (ls.result === "holed") { s.x = cup[0]; s.y = cup[1]; flagPop = now; fx.push({ kind: "ring", x: cup[0], y: cup[1], r: (c.cupRadius || 3.2) * .86, t0: now, dur: 600 }); o.onDrop && o.onDrop(v, toClient(cup[0], cup[1])); }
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
  function addTag(x, y, text, color, bg, dur) { fx.push({ kind: "tag", x, y, text, color, bg, t0: performance.now(), dur: dur || 1300 }); kick(); }

  /* ---------- public ---------- */
  function setView(v) { if (v && grooveHole !== v.hole) { grooves = []; grooveHole = v.hole; } view = v; draw(); kick(); }
  function setAim(a) { aim = a; draw(); kick(); }
  function mount(slot) { if (cv.parentNode !== slot) slot.appendChild(cv); mounted = true; fitBacking(); draw(); kick(); }
  function unmount() { mounted = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (cv.parentNode) cv.parentNode.removeChild(cv); }
  document.addEventListener("visibilitychange", () => kick());
  window.addEventListener("resize", () => fitBacking());
  return { canvas: cv, fit, mount, unmount, setView, setAim, play, toCourse, toClient, redraw: () => { draw(); kick(); }, addTag, get playing() { return !!shot; } };
}

root.PuttLook = { createCourse, burst, tween, countUp, ease, ASPECT, MAX_PULL: 30 };
})(window);
