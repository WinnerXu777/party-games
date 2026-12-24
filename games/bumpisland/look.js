/* ---- mechanism kit (sound, haptics, tweens, burst): copied per game, the look is the game's own ---- */
"use strict";
const KIT = (() => {
  const P = { sound: true, vibrate: true };
  let key = "kit";
  function load(k) { key = k; try { Object.assign(P, JSON.parse(localStorage.getItem(k + ".prefs") || "{}")); } catch (e) {} return P; }
  function save() { try { localStorage.setItem(key + ".prefs", JSON.stringify(P)); } catch (e) {} }
  const reducedMQ = matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => reducedMQ.matches || document.body.classList.contains("reduced-motion");
  const buzz = p => { try { if (P.vibrate !== false && navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
  let actx = null, nb = null;
  function audio() { if (!P.sound) return null; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) { actx = null; } return actx; }
  function tone(f, d, type, vol, delay, f2) {
    const a = audio(); if (!a) return;
    try { const t0 = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain(); o.type = type || "triangle"; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
      g.gain.setValueAtTime(vol || .08, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d); o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + d + .02); } catch (e) {}
  }
  function noise(d, vol, freq, delay, type, f2) {
    const a = audio(); if (!a) return;
    try { if (!nb) { nb = a.createBuffer(1, a.sampleRate, a.sampleRate); const c = nb.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
      const t0 = a.currentTime + (delay || 0), s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = nb; f.type = type || "lowpass"; f.frequency.setValueAtTime(freq || 900, t0); f.frequency.exponentialRampToValueAtTime(f2 || 80, t0 + d);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d); s.connect(f); f.connect(g); g.connect(a.destination); s.start(t0); s.stop(t0 + d + .05); } catch (e) {}
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = { out: t => 1 - Math.pow(1 - t, 3), inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, back: t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2) };
  function tween(ms, fn, done) { if (reduced()) { fn(1); done && done(); return; } const t0 = performance.now(); (function step(now) { const k = Math.min(1, Math.max(0, now - t0) / ms); fn(k); k < 1 ? requestAnimationFrame(step) : done && done(); })(t0); }
  function countUp(el, from, to, ms) { tween(ms || 650, k => { el.textContent = Math.round(from + (to - from) * ease.out(k)); }); }
  function seeded(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = c => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k); return "rgb(" + f(n >> 16) + "," + f(n >> 8 & 255) + "," + f(n & 255) + ")"; }
  /* R6: a fixed overlay burst. shape(ctx, p) draws one particle at the origin. */
  function burst(x, y, colors, opts) {
    if (reduced()) return; const o = Object.assign({ count: 110, shape: null, up: 1 }, opts);
    const cv = document.createElement("canvas"), dpr = Math.min(3, devicePixelRatio || 1); cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:90"; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.appendChild(cv);
    const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); const ps = [];
    for (let i = 0; i < o.count; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, sp = 3 + Math.random() * 8; ps.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * o.up, c: colors[i % colors.length], s: 3 + Math.random() * 4, r: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 1.3 + Math.random() * .5 }); }
    const t0 = performance.now();
    (function step(now) { const t = (now - t0) / 1000; c.clearRect(0, 0, innerWidth, innerHeight); let alive = false;
      ps.forEach(p => { if (t > p.life) return; alive = true; p.vy += .25; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; c.save(); c.globalAlpha = clamp((p.life - t) / .4, 0, 1); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.c;
        if (o.shape) o.shape(c, p); else c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); c.restore(); });
      alive && t < 2.4 ? requestAnimationFrame(step) : cv.remove(); })(t0);
  }
  /* R5: replay the entrance on a screen element */
  function enter(el) { if (!el) return; el.classList.remove("screen-enter"); void el.offsetWidth; el.classList.add("screen-enter"); }
  /* settings sheet (sound, vibration): markup here, the look comes from the game's CSS (.kit-sheet, .kit-card, .kit-row, .kit-tog) */
  function settings(btn, onChange) {
    const sh = document.createElement("div"); sh.className = "kit-sheet"; sh.hidden = true;
    sh.innerHTML = '<div class="kit-card" role="dialog" aria-modal="true" aria-label="Settings"><h2>Settings</h2>' +
      '<div class="kit-row"><span>Sound</span><button type="button" class="kit-tog" data-k="sound"></button></div>' +
      '<div class="kit-row"><span>Vibration</span><button type="button" class="kit-tog" data-k="vibrate"></button></div>' +
      '<button type="button" class="kit-close">Close</button></div>';
    document.body.appendChild(sh);
    const sync = () => sh.querySelectorAll(".kit-tog").forEach(b => { const on = P[b.dataset.k] !== false; b.textContent = on ? "On" : "Off"; b.setAttribute("aria-pressed", on); });
    btn.addEventListener("click", () => { sync(); sh.hidden = false; sh.querySelector(".kit-tog").focus(); });
    sh.addEventListener("click", e => {
      if (e.target === sh || e.target.closest(".kit-close")) { sh.hidden = true; btn.focus(); return; }
      const t = e.target.closest(".kit-tog"); if (!t) return; P[t.dataset.k] = P[t.dataset.k] === false; save(); sync();
      if (t.dataset.k === "sound" && P.sound) tone(660, .06, "triangle", .06); if (t.dataset.k === "vibrate") buzz(12); onChange && onChange();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !sh.hidden) { sh.hidden = true; btn.focus(); } });
  }
  const GEAR = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  document.addEventListener("pointerdown", () => audio(), { once: true });
  return { settings, GEAR, P, load, save, reduced, buzz, audio, tone, noise, clamp, ease, tween, countUp, seeded, shade, burst, enter };
})();

/* ---- Bump Island: the sea, the cracked floe, the blobs and the bump effects. Shares the page's globals (scene, ctx, W, H, S, CX, CY, px, py, COLORS, Sim, REACH). ---- */
const VIS = 1.25;                                  // blobs are drawn a little larger than their physics radius so faces and hats read at phone size
const sfx = {
  /* p: how hard, 0 to 1. A thump that gets lower and louder, and a spring that rings longer. */
  bonk: p => { KIT.tone(300 - 170 * p, .1 + .1 * p, "square", .025 + .05 * p, 0, 120 - 60 * p); KIT.tone(260, .14 + .2 * p, "sine", .04 + .07 * p, .02, 420 + 420 * p); if (p > .6) KIT.noise(.12, .16 * p, 1400, 0, "lowpass", 200); },
  ding: p => { KIT.tone(700 + 200 * p, .22 + .15 * p, "triangle", .05 + .05 * p, 0, 1250 + 300 * p); KIT.tone(1500, .1, "sine", .03, .01, 1900); },
  last: () => KIT.tone(500, .7, "sine", .06, 0, 90),
  splash: () => { KIT.noise(.55, .22, 2400, 0, "lowpass", 200); KIT.tone(520, .18, "sine", .05, .02, 180); },
  crack: () => { [0, .07, .15].forEach(d => KIT.noise(.08, .18, 5000, d, "highpass", 2500)); KIT.tone(90, .3, "sine", .08, 0, 50); },
  push: () => KIT.noise(.35, .08, 1800, 0, "bandpass", 500),
  lock: () => KIT.tone(700, .08, "triangle", .05, 0, 900),
  jingle: () => { [523, 659, 784, 659, 1046].forEach((f, i) => KIT.tone(f, .22, "triangle", .07, i * .11)); }
};
const RND = KIT.seeded(41);
const CRACKS = Array.from({ length: 22 }, () => { const a = RND() * 6.283, d = Math.sqrt(RND()) * 95, pts = [[Math.cos(a) * d, Math.sin(a) * d]]; let h = RND() * 6.283; for (let k = 0; k < 3 + (RND() * 3 | 0); k++) { h += (RND() - .5) * 1.3; const p = pts[pts.length - 1]; pts.push([p[0] + Math.cos(h) * (5 + RND() * 9), p[1] + Math.sin(h) * (5 + RND() * 9)]); } return pts; });
const CHUNKS = Array.from({ length: 8 }, (_, i) => ({ a: i / 8 * 6.283 + RND() * .5, d: 1.08 + RND() * .5, s: 3 + RND() * 4, ph: RND() * 6.283, sides: 5 + (RND() * 3 | 0) }));
const MELT_N = 9, MELT_J = Array.from({ length: MELT_N }, () => [RND() * .25 - .12, RND()]);

/* the island's shape: an oval in general, a circle when both numbers are 1 */
const shp = () => Sim.SHAPE[scene.map] || Sim.SHAPE.round;
const oval = (r, x, y, a0, a1, back) => ctx.ellipse(x, y, Math.max(0, r * shp()[0] * S), Math.max(0, r * shp()[1] * S), 0, a0 || 0, a1 == null ? 7 : a1, !!back);

function drawSea(now) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2E8BC0"); g.addColorStop(1, "#14507A"); ctx.fillStyle = g; ctx.fillRect(-14, -14, W + 28, H + 28);
  const t = KIT.reduced() ? 0 : now / 1000;
  ctx.lineWidth = 12; ctx.lineCap = "round";
  for (let band = 0; band < 2; band++) for (let y0 = -20 + band * 37; y0 < H + 30; y0 += 74) {
    ctx.strokeStyle = band ? "rgba(255,255,255,.05)" : "rgba(10,40,70,.10)"; ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 12) { const y = y0 + Math.sin(x / 46 + t * (band ? .9 : .6) + y0) * 6; x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.stroke();
  }
  // small ice chunks bobbing around the floe
  const rr = scene.camR || Sim.R0;
  CHUNKS.forEach(c => { const x = CX + Math.cos(c.a) * rr * c.d * S * shp()[0], y = CY + Math.sin(c.a) * rr * c.d * S * shp()[1] + Math.sin(t * 1.4 + c.ph) * 2.5, s = c.s * S;
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) return;
    ctx.fillStyle = "rgba(5,40,70,.25)"; poly(x + 2, y + 3, s, c.sides, c.ph); ctx.fillStyle = "#E9FAFF"; poly(x, y, s, c.sides, c.ph); ctx.fillStyle = "rgba(255,255,255,.8)"; poly(x - s * .2, y - s * .25, s * .45, c.sides, c.ph); });
}
function poly(x, y, r, n, ph) { ctx.beginPath(); for (let i = 0; i < n; i++) { const a = ph + i / n * 6.283, q = r * (.75 + .25 * Math.sin(i * 2.3 + ph)); i ? ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : ctx.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); ctx.fill(); }

function drawFloe(radius, nextR) {
  const Rp = radius * S, T = Math.max(4, 3.2 * S); if (Rp <= 0) return;
  const Ry = Rp * shp()[1], fill = (r, y, c) => { ctx.fillStyle = c; ctx.beginPath(); oval(r, CX, y); ctx.fill(); };
  fill(radius + 3 / S, CY + T + 6, "rgba(5,35,60,.35)");
  const side = ctx.createLinearGradient(0, CY, 0, CY + Ry + T); side.addColorStop(0, "#9AD6EA"); side.addColorStop(1, "#4FA3C7"); fill(radius, CY + T, side);
  const ice = ctx.createRadialGradient(CX - Rp * .25, CY - Ry * .35, Rp * .05, CX, CY, Math.max(Rp, Ry)); ice.addColorStop(0, "#FFFFFF"); ice.addColorStop(.7, "#E6F8FD"); ice.addColorStop(1, "#C3E9F5"); fill(radius, CY, ice);
  ctx.save(); ctx.beginPath(); oval(radius, CX, CY); ctx.clip();
  if (nextR != null && nextR < radius) {
    ctx.fillStyle = "rgba(46,139,192,.13)"; ctx.beginPath(); oval(radius, CX, CY); oval(nextR, CX, CY, 0, 7, true); ctx.fill("evenodd");
    ctx.strokeStyle = "rgba(30,100,150,.45)"; ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]); ctx.beginPath(); oval(nextR, CX, CY); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const cx = p => px(p[0] * shp()[0]), cy = p => py(p[1] * shp()[1]);
  CRACKS.forEach(c => { ctx.strokeStyle = "rgba(120,190,220,.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); c.forEach((p, i) => i ? ctx.lineTo(cx(p), cy(p)) : ctx.moveTo(cx(p), cy(p))); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = .8; ctx.beginPath(); c.forEach((p, i) => i ? ctx.lineTo(cx(p) + .8, cy(p) + .8) : ctx.moveTo(cx(p) + .8, cy(p) + .8)); ctx.stroke(); });
  scene.trails.forEach(drawTrail);
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 3; ctx.beginPath(); oval(radius - 1.5 / S, CX, CY, Math.PI * .9, Math.PI * 1.9); ctx.stroke();
  ctx.strokeStyle = "rgba(40,120,170,.35)"; ctx.lineWidth = 1.5; ctx.beginPath(); oval(radius, CX, CY); ctx.stroke();
}
/* the scrape a sliding blob leaves in the ice: a wide pale groove with a bright edge. tr.upto: how much of the path has been slid so far */
function drawTrail(tr) {
  const line = (d, w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); let n = 0; for (const q of tr.pts) { if (q.s > tr.upto) break; n++ ? ctx.lineTo(px(q.x) + d, py(q.y) + d) : ctx.moveTo(px(q.x) + d, py(q.y) + d); } ctx.stroke(); };
  line(0, Sim.BLOB_R * S * .95, "rgba(110,185,218," + (.3 * tr.fade).toFixed(3) + ")"); line(-Sim.BLOB_R * S * .4, 1.4, "rgba(255,255,255," + (.9 * tr.fade).toFixed(3) + ")"); line(Sim.BLOB_R * S * .4, 1.2, "rgba(60,140,185," + (.35 * tr.fade).toFixed(3) + ")");
}
/* pinball ice: a round ice post with a coral band that jumps and glows when it is hit */
function drawPost(p, now) {
  const hit = scene.postHits[p[0] + "," + p[1]], u = hit ? KIT.clamp((now - hit) / 380, 0, 1) : 1, pop = u < 1 && !KIT.reduced() ? Math.sin(u * Math.PI * 3) * (1 - u) : 0;
  const sink = p.sink || 0, r = p[2] * S * (1 + .22 * pop) * (1 - .4 * sink), x = px(p[0]), y = py(p[1]) + sink * 10, h = r * .85 * (1 - sink);
  ctx.save(); ctx.globalAlpha = 1 - sink;
  ctx.fillStyle = "rgba(18,56,91,.25)"; ctx.beginPath(); ctx.ellipse(x + 2, y + r * .35, r * 1.12, r * .8, 0, 0, 7); ctx.fill();
  if (u < 1) { ctx.fillStyle = "rgba(255,179,0," + (.55 * (1 - u)).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(x, y - h * .5, r * (1.25 + u * .9), 0, 7); ctx.fill(); }
  ctx.strokeStyle = "#12385B"; ctx.lineWidth = Math.max(1.5, r * .13);
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, "#BFE8F6"); g.addColorStop(.45, "#8CCDE6"); g.addColorStop(1, "#4FA3C7");
  const side = (y0, y1, c, line) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - r, y0); ctx.lineTo(x - r, y1); ctx.ellipse(x, y1, r, r * .8, 0, Math.PI, 0, true); ctx.lineTo(x + r, y0); ctx.ellipse(x, y0, r, r * .8, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); if (line) ctx.stroke(); };
  side(y - h, y, g, true); side(y - h * .72, y - h * .3, u < 1 ? "#FFB300" : "#FF7A59");
  ctx.fillStyle = u < 1 ? "#FFF3D0" : "#F4FDFF"; ctx.beginPath(); ctx.ellipse(x, y - h, r, r * .8, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(46,139,192,.45)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y - h, r * .55, r * .42, 0, 0, 7); ctx.stroke();
  ctx.restore();
}
/* the outer ring breaks into chunks that drift out and sink */
function drawMelt(m, now) {
  const k = KIT.clamp((now - m.t) / m.ms, 0, 1); if (k >= 1) return;
  for (let i = 0; i < MELT_N; i++) {
    const a0 = i / MELT_N * 6.283 + MELT_J[i][0], a1 = (i + 1) / MELT_N * 6.283 + MELT_J[(i + 1) % MELT_N][0] - .03, am = (a0 + a1) / 2, d = KIT.ease.out(k) * (8 + MELT_J[i][1] * 8) * S;
    ctx.save(); ctx.globalAlpha = 1 - k * k; ctx.translate(CX + Math.cos(am) * d * shp()[0], CY + Math.sin(am) * d * shp()[1] + k * 6);
    const sc = 1 - k * .25; ctx.scale(sc, sc);
    ctx.fillStyle = "#7FC3DD"; ctx.beginPath(); oval(m.from, 0, 4, a0, a1); oval(m.to, 0, 4, a1, a0, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#DDF5FC"; ctx.beginPath(); oval(m.from, 0, 0, a0, a1); oval(m.to, 0, 0, a1, a0, true); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

function drawBlob(b) {
  const r = Sim.BLOB_R * S * VIS * (b.scale == null ? 1 : b.scale); if (r < 1) return;
  const x = px(b.x), y = py(b.y), c = COLORS[b.seat % 8];
  ctx.save(); ctx.globalAlpha = b.alpha == null ? 1 : b.alpha;
  if (!b.wet) { ctx.fillStyle = "rgba(18,56,91,.22)"; ctx.beginPath(); ctx.ellipse(x + r * .08, y + r * .72, r * .9, r * .32, 0, 0, 7); ctx.fill(); }
  ctx.translate(x, y);
  const press = (q, along, across) => { const a = Math.atan2(q.ay, q.ax); ctx.rotate(a); ctx.scale(1 + along * q.k, 1 + across * q.k); ctx.rotate(-a); };
  if (b.st && b.st.k > .02) press(b.st, .3, -.17);      // stretched along the slide
  if (b.sq && b.sq.k) press(b.sq, -.45, .28);           // squashed against whatever it hit; below zero it springs out again
  if (b.rot) ctx.rotate(b.rot);
  if (b.me) { ctx.strokeStyle = b.on ? "#FF7A59" : "#12385B"; ctx.lineWidth = b.on ? 4 : 2.5; ctx.setLineDash(b.on ? [] : [5, 4]); ctx.beginPath(); ctx.arc(0, 0, r + 6, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  // body: a soft pastel blob with a dark outline
  const g = ctx.createRadialGradient(-r * .35, -r * .45, r * .1, 0, 0, r * 1.1); g.addColorStop(0, "#FFFFFF"); g.addColorStop(.55, KIT.shade(c, .62)); g.addColorStop(1, KIT.shade(c, .3));
  ctx.fillStyle = g; ctx.strokeStyle = "#12385B"; ctx.lineWidth = Math.max(1.5, r * .1);
  ctx.beginPath(); ctx.moveTo(0, -r); ctx.bezierCurveTo(r * .78, -r, r * 1.05, -r * .25, r * 1.02, r * .3); ctx.bezierCurveTo(r * .98, r * .92, -r * .98, r * .92, -r * 1.02, r * .3); ctx.bezierCurveTo(-r * 1.05, -r * .25, -r * .78, -r, 0, -r); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.ellipse(-r * .45, -r * .45, r * .2, r * .11, -.7, 0, 7); ctx.fill();
  // scarf
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-r * .98, r * .22); ctx.quadraticCurveTo(0, r * .5, r * .98, r * .22); ctx.lineTo(r * .96, r * .46); ctx.quadraticCurveTo(0, r * .74, -r * .96, r * .46); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(r * .45, r * .5); ctx.lineTo(r * .72, r * .95); ctx.lineTo(r * .42, r * .98); ctx.lineTo(r * .25, r * .55); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = Math.max(1, r * .07); ctx.beginPath(); ctx.moveTo(-r * .5, r * .44); ctx.lineTo(-r * .5, r * .6); ctx.moveTo(-r * .2, r * .5); ctx.lineTo(-r * .2, r * .66); ctx.stroke();
  // bobble hat
  ctx.fillStyle = KIT.shade(c, -.12); ctx.beginPath(); ctx.ellipse(0, -r * .72, r * .58, r * .42, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(-r * .6, -r * .76, r * 1.2, r * .16);
  if (scene.each > 1) {                                // teams: the bobble carries the character's number
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "#12385B"; ctx.lineWidth = Math.max(1.2, r * .07); ctx.beginPath(); ctx.arc(0, -r * 1.14, r * .4, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#12385B"; ctx.font = "800 " + Math.max(9, r * .62).toFixed(1) + "px Rubik,system-ui,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(b.num, 0, -r * 1.12);
  } else { ctx.beginPath(); ctx.arc(0, -r * 1.18, r * .17, 0, 7); ctx.fill(); }
  // eyes look where the blob is pushed
  const lx = (b.look ? b.look[0] : 0) * r * .09, ly = (b.look ? b.look[1] : 0) * r * .09;
  if (b.wet) { ctx.strokeStyle = "#12385B"; ctx.lineWidth = Math.max(1.2, r * .08); ctx.beginPath(); [-1, 1].forEach(s => { ctx.moveTo(s * r * .32 - r * .1, -r * .2 - r * .1); ctx.lineTo(s * r * .32 + r * .1, -r * .2 + r * .1); ctx.moveTo(s * r * .32 + r * .1, -r * .2 - r * .1); ctx.lineTo(s * r * .32 - r * .1, -r * .2 + r * .1); }); ctx.stroke(); }
  else [-1, 1].forEach(s => { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(s * r * .3, -r * .18, r * .2, r * .24, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#12385B"; ctx.beginPath(); ctx.arc(s * r * .3 + lx, -r * .16 + ly, r * .11, 0, 7); ctx.fill(); });
  ctx.fillStyle = "rgba(255,110,120,.35)"; ctx.beginPath(); ctx.ellipse(-r * .58, r * .05, r * .14, r * .08, 0, 0, 7); ctx.ellipse(r * .58, r * .05, r * .14, r * .08, 0, 0, 7); ctx.fill();
  ctx.restore();
  if ((b.alpha == null || b.alpha > .5) && !(scene.each > 1 && r < 15)) {      // name pill (a crowded team game on a short phone goes by colour: the row on top is the key)
    const nm = (scene.names[b.seat] || "").slice(0, 8); ctx.font = "700 12px Rubik,system-ui,sans-serif"; const w = ctx.measureText(nm).width + 12, ty = Math.max(12, y - r * (scene.each > 1 ? 1.62 : 1.45) - 12);
    ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - w / 2, ty - 9, w, 18, 9) : ctx.rect(x - w / 2, ty - 9, w, 18); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = "#12385B"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(nm, x, ty + .5);
  }
}

function fatArrow(x0, y0, x1, y1, color, notches) {
  const a = Math.atan2(y1 - y0, x1 - x0), h = 14, L = Math.hypot(x1 - x0, y1 - y0); if (L < 4) return;
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
  ctx.fillStyle = "rgba(10,40,70,.18)"; ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(L - h, -3); ctx.lineTo(L - h, -8); ctx.lineTo(L, 2); ctx.lineTo(L - h, 12); ctx.lineTo(L - h, 7); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = color; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(L - h, -4); ctx.lineTo(L - h, -10); ctx.lineTo(L, 0); ctx.lineTo(L - h, 10); ctx.lineTo(L - h, 4); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  if (notches) notches.forEach(n => { const nx = x0 + Math.cos(a) * n.d, ny = y0 + Math.sin(a) * n.d; ctx.fillStyle = n.on ? "#FF7A59" : "#fff"; ctx.strokeStyle = "#12385B"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(nx, ny, n.on ? 6 : 4.5, 0, 7); ctx.fill(); ctx.stroke(); });
}
function drawPreview(pv) {
  const me = scene.blobs.find(b => b.id === pv.id); if (!me) return; const x = px(me.x), y = py(me.y), r0 = Sim.BLOB_R * VIS * S + 8;
  if (!pv.on) { if (pv.dir != null) { const h = Sim.HEADINGS[pv.dir], L = Math.max(pv.strength * REACH * S, r0 + 18); ctx.save(); ctx.globalAlpha = .75; fatArrow(x + h[0] * r0, y + h[1] * r0, x + h[0] * L, y + h[1] * L, COLORS[me.seat % 8]); ctx.restore(); } return; }
  for (let k = 0; k < 16; k++) { const h = Sim.HEADINGS[k]; ctx.fillStyle = k === pv.dir ? "#FF7A59" : "rgba(18,56,91,.35)"; ctx.beginPath(); ctx.arc(x + h[0] * r0, y + h[1] * r0, k === pv.dir ? 4.5 : 2.4, 0, 7); ctx.fill(); }
  if (pv.dir == null) return;                          // a team character that stands still so far
  const h = Sim.HEADINGS[pv.dir], L = pv.strength * REACH * S;
  ctx.strokeStyle = "rgba(255,122,89,.35)"; ctx.setLineDash([3, 6]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + h[0] * r0, y + h[1] * r0); ctx.lineTo(x + h[0] * 3 * REACH * S, y + h[1] * 3 * REACH * S); ctx.stroke(); ctx.setLineDash([]);
  fatArrow(x + h[0] * r0, y + h[1] * r0, x + h[0] * Math.max(L, r0 + 18), y + h[1] * Math.max(L, r0 + 18), "#FF7A59", [1, 2, 3].map(s => ({ d: s * REACH * S - r0, on: s === pv.strength })));
  const lab = ["", "Gentle", "Firm", "Big"][pv.strength], tx = x + h[0] * (3 * REACH * S + 16), ty = y + h[1] * (3 * REACH * S + 16);
  ctx.font = "800 13px Sniglet,Rubik,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(18,56,91,.8)"; ctx.strokeText(lab, KIT.clamp(tx, 26, W - 26), KIT.clamp(ty, 10, H - 10)); ctx.fillStyle = "#fff"; ctx.fillText(lab, KIT.clamp(tx, 26, W - 26), KIT.clamp(ty, 10, H - 10));
}

/* the camera: fits the island, zooms in as it melts, and leans in on scene.focus ({ x, y, zoom }) for the last knock-out */
const fitS = r => Math.min(W / 2 / (r * shp()[0]), (H / 2 - (shp()[1] > 1 ? 12 : 0)) / (r * shp()[1]));
function moveCamera(dt) {
  const red = KIT.reduced(), ease = (a, b, k) => a + (b - a) * (red ? 1 : Math.min(1, dt * k)), f = scene.focus && !red ? scene.focus : { x: 0, y: 0, zoom: 1 }, c = scene.cam;
  scene.camR = scene.camR ? ease(scene.camR, scene.camT, 2.5) : scene.camT;
  c.x = ease(c.x, f.x, 5); c.y = ease(c.y, f.y, 5); c.zoom = ease(c.zoom, f.zoom, 5);
  S = Math.max(.01, fitS(scene.camR)) * c.zoom; CX = W / 2 - c.x * S; CY = H / 2 - c.y * S;
}
function paintScene(now) {
  const dt = Math.min(.05, Math.max(0, (now - (scene.lastT || now)) / 1000)); scene.lastT = now; moveCamera(dt);
  const sk = scene.shake, su = sk && !KIT.reduced() ? (now - sk.t) / (160 + 160 * sk.p) : 1, sh = su >= 0 && su < 1 ? Math.cos(su * 22) * (1.5 + 7.5 * sk.p) * (1 - su) : 0;
  ctx.save(); if (sh) ctx.translate(sh * sk.ax, sh * sk.ay);
  drawSea(now);
  const melting = scene.meltFx && now - scene.meltFx.t < scene.meltFx.ms;
  if (scene.meltFx) drawMelt(scene.meltFx, now);
  drawFloe(melting ? scene.meltFx.to : scene.radius, scene.nextR);
  // splashes: ripples and droplets
  scene.splash = scene.splash.filter(s => now - s.t < 1100);
  scene.splash.forEach(s => { const k = (now - s.t) / 1100, x = px(s.x), y = py(s.y);
    for (let i = 0; i < 3; i++) { const q = k * 1.4 - i * .2; if (q <= 0 || q >= 1) continue; ctx.strokeStyle = "rgba(255,255,255," + (.8 * (1 - q)).toFixed(2) + ")"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(x, y, (4 + q * 26) * S * .6, (4 + q * 26) * S * .3, 0, 0, 7); ctx.stroke(); }
    if (k < .5) s.drops.forEach(d => { const q = k / .5; ctx.fillStyle = "rgba(230,248,255," + (1 - q) + ")"; ctx.beginPath(); ctx.arc(x + d[0] * q * 30, y - d[1] * 40 * q + 60 * q * q, 2.4, 0, 7); ctx.fill(); }); });
  for (const a of scene.arrows) fatArrow(px(a.x), py(a.y), px(a.x + a.dx), py(a.y + a.dy), COLORS[a.seat % 8]);
  scene.previews.filter(p => !p.on).forEach(drawPreview); scene.previews.filter(p => p.on).forEach(drawPreview);
  // falling blobs: teeter, then drop and drift
  scene.falls = scene.falls.filter(f => now - f.t < 1000);
  scene.falls.forEach(f => { const t = now - f.t, who = { id: f.id, seat: f.seat, num: f.num };
    if (t < 0) drawBlob(Object.assign(who, { x: f.x, y: f.y }));
    else if (t < 150) drawBlob(Object.assign(who, { x: f.x, y: f.y, rot: Math.sin(t / 22) * .3, look: [f.ox, f.oy] }));
    else { if (!f.splashed) { f.splashed = true; scene.splash.push({ x: f.x + f.ox * 4, y: f.y + f.oy * 4, t: now, drops: Array.from({ length: 9 }, () => [Math.random() * 2 - 1, .5 + Math.random()]) }); sfx.splash(); KIT.buzz([50, 40, 50]); }
      const k = (t - 150) / 850; drawBlob(Object.assign(who, { x: f.x + f.ox * (4 + k * 10), y: f.y + f.oy * (4 + k * 10), scale: 1 - k * .5, alpha: 1 - k, wet: true })); } });
  // blobs and posts together, the ones further down in front
  const sinkK = melting ? (now - scene.meltFx.t) / scene.meltFx.ms : 1;
  scene.blobs.map(b => ({ y: b.y, draw: () => drawBlob(b) }))
    .concat(scene.posts.map(p => ({ y: p[1], draw: () => drawPost(p, now) })), sinkK < 1 ? scene.sunk.map(p => ({ y: p[1], draw: () => drawPost(Object.assign(p.slice(), { sink: sinkK }), now) })) : [])
    .sort((a, b) => a.y - b.y).forEach(o => o.draw());
  // star bursts on contact, as big as the hit
  scene.stars = scene.stars.filter(s => now - s.t < 360);
  scene.stars.forEach(s => { const k = KIT.clamp((now - s.t) / 360, 0, 1), x = px(s.x), y = py(s.y), r1 = (4 + 5 * s.p + k * (8 + 20 * s.p)) * (S / 2);
    ctx.save(); ctx.globalAlpha = 1 - k; ctx.fillStyle = "#fff"; ctx.strokeStyle = s.p > .55 ? "#FF7A59" : "#FFB300"; ctx.lineWidth = 2 + 1.5 * s.p; ctx.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + s.rot, q = i % 2 ? r1 * .45 : r1; i ? ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : ctx.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
  ctx.restore();
}

/* inline SVG blob for the gate and the podium */
function blobSvg(color, size, wet) {
  const pale = KIT.shade(color, .62), hat = KIT.shade(color, -.12);
  return `<svg width="${size}" height="${size}" viewBox="-30 -36 60 66" aria-hidden="true"><ellipse cx="1" cy="22" rx="22" ry="6" fill="rgba(18,56,91,.22)"/>
  <path d="M0 -24 C19 -24 25 -6 24.5 7 C23.5 22 -23.5 22 -24.5 7 C-25 -6 -19 -24 0 -24Z" fill="${pale}" stroke="#12385B" stroke-width="2.4"/>
  <ellipse cx="-11" cy="-11" rx="5" ry="2.6" fill="#fff" opacity=".8" transform="rotate(-40 -11 -11)"/>
  <path d="M-23.5 5 Q0 12 23.5 5 L23 11 Q0 18 -23 11Z" fill="${color}"/><path d="M11 12 L17 23 L10 23.5 L6 13Z" fill="${color}"/>
  <path d="M-14 -17 A14 10 0 0 1 14 -17Z" fill="${hat}"/><rect x="-14.5" y="-19" width="29" height="4" rx="2" fill="#fff" opacity=".9"/><circle cx="0" cy="-28" r="4" fill="#fff"/>
  ${wet ? '<path d="M-10 -7 l5 5 m0 -5 l-5 5 M5 -7 l5 5 m0 -5 l-5 5" stroke="#12385B" stroke-width="2" stroke-linecap="round"/>' : '<ellipse cx="-7" cy="-4" rx="4.8" ry="5.8" fill="#fff"/><ellipse cx="7" cy="-4" rx="4.8" ry="5.8" fill="#fff"/><circle cx="-7" cy="-3.5" r="2.6" fill="#12385B"/><circle cx="7" cy="-3.5" r="2.6" fill="#12385B"/>'}
  <ellipse cx="-14" cy="1" rx="3.4" ry="2" fill="rgba(255,110,120,.4)"/><ellipse cx="14" cy="1" rx="3.4" ry="2" fill="rgba(255,110,120,.4)"/></svg>`;
}
