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

/* ---- Bullseye Breeze: the sounds, the arrows and name flags, and the painting order. The meadow, the targets and the bow are in range.js.
   Shares the page's globals (scene, cam, sel, ctx, W, H, S, px, py, COLORS). ---- */
const sfx = {
  creak: () => { KIT.noise(.5, .05, 500, 0, "bandpass", 1400); [0, .12, .22, .3].forEach((d, i) => KIT.tone(150 + i * 26, .05, "sawtooth", .018, d)); },
  breathIn: v => KIT.noise(.9, .022 * v, 700, 0, "bandpass", 1700), breathOut: v => KIT.noise(.9, .026 * v, 1300, 0, "bandpass", 420),
  still: () => KIT.tone(988, .09, "sine", .028),
  heart: () => { KIT.tone(62, .11, "sine", .16, 0, 44); KIT.tone(56, .12, "sine", .11, .17, 40); },
  twang: () => { KIT.tone(196, .35, "sawtooth", .05, 0, 150); KIT.tone(392, .12, "triangle", .05); KIT.noise(.18, .08, 2600, .02, "bandpass", 700); },
  whoosh: d => KIT.noise(d || .6, .11, 3200, 0, "bandpass", 500),
  thunk: d => { KIT.tone(150, .12, "sine", .18, d, 70); KIT.noise(.06, .12, 1500, d); },
  pop: d => { KIT.noise(.07, .2, 2400, d, "highpass", 900); KIT.tone(620, .08, "square", .04, d, 180); },
  crunch: d => { KIT.noise(.12, .16, 2100, d, "bandpass", 700); KIT.tone(300, .06, "triangle", .08, d, 160); },
  grass: d => KIT.noise(.12, .06, 1800, d, "bandpass", 500),
  ooh: () => { [392, 494, 587].forEach((f, i) => KIT.tone(f, .7, "sine", .04, .05 + i * .02)); KIT.tone(784, .4, "triangle", .05, .1); },
  gust: w => KIT.noise(2.4, .006 + .005 * w, 260 + 60 * w, 0, "bandpass", 180 + 30 * w),
  bird: () => { const f = 2100 + Math.random() * 700; [0, .11, .2].forEach((d, i) => KIT.tone(f + i * 160, .07, "sine", .012, d, f - 200)); },
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .26, "triangle", .07, i * .12)); }
};

function daisy(b, x, y, r) {
  b.fillStyle = "#FFFFFF"; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; b.beginPath(); b.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .7, r * .38, a, 0, 7); b.fill(); }
  b.fillStyle = "#F6C431"; b.beginPath(); b.arc(x, y, r * .55, 0, 7); b.fill();
}

/* arrows stuck in the target; flags placed so labels do not overlap */
function drawArrow(x, y, c, q, sc, alpha) {
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.translate(x, y); ctx.rotate(-.55 + (q || 0)); ctx.scale((sc || 1) * 1.3, (sc || 1) * 1.3);
  ctx.strokeStyle = "rgba(40,25,10,.28)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(3, 3); ctx.lineTo(24, 5); ctx.stroke();       // shadow on the target
  ctx.strokeStyle = "#6B4A2A"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, 0); ctx.stroke();
  ctx.strokeStyle = "rgba(255,230,190,.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(2, -.6); ctx.lineTo(18, -.6); ctx.stroke();
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(24, -6); ctx.lineTo(27, -5); ctx.lineTo(21, 0); ctx.lineTo(27, 5); ctx.lineTo(24, 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = .8; ctx.stroke();
  ctx.fillStyle = "#3B2A1A"; ctx.beginPath(); ctx.arc(0, 0, 2, 0, 7); ctx.fill();
  ctx.restore();
}
const FLAG_POS = [[0, -26], [26, -14], [-26, -14], [28, 10], [-28, 10], [0, 26], [20, -34], [-20, -34]];
function placeFlags(items) {
  ctx.font = "800 12px Mulish,sans-serif"; const placed = [];
  return items.map(it => {
    const w = ctx.measureText(it.text).width + 14, h = 20; let best = null;
    for (const o of FLAG_POS) { const r = { x: it.x + o[0] - w / 2, y: it.y + o[1] - h / 2, w, h }; if (r.x < 2 || r.x + w > W - 2) continue; if (!placed.some(p => r.x < p.x + p.w && p.x < r.x + r.w && r.y < p.y + p.h && p.y < r.y + r.h)) { best = r; break; } }
    if (!best) best = { x: KIT.clamp(it.x - w / 2, 2, W - w - 2), y: it.y - 26 - placed.length * 4, w, h };
    placed.push(best); return Object.assign({}, it, { r: best });
  });
}
function drawFlags(list) {
  placeFlags(list).forEach(f => {
    ctx.save(); ctx.globalAlpha = f.alpha == null ? 1 : f.alpha;
    ctx.strokeStyle = "rgba(59,42,26,.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.r.x + f.r.w / 2, f.r.y + f.r.h / 2); ctx.stroke();
    ctx.fillStyle = f.c; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(f.r.x, f.r.y, f.r.w, f.r.h, 10) : ctx.rect(f.r.x, f.r.y, f.r.w, f.r.h); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "800 12px Mulish,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(f.text, f.r.x + f.r.w / 2, f.r.y + f.r.h / 2 + .5);
    ctx.restore();
  });
}

/* the whole picture, back to front */
function paintScene(now) {
  drawMeadow(now); const r = scene.round, T = targetNow();
  if (r) { drawWindFlag(now, r); drawTarget(now, r, T); }
  // gold ring flash for a bullseye
  scene.flashes = scene.flashes.filter(f => now - f.t < 700);
  scene.flashes.forEach(f => { const k = (now - f.t) / 700; ctx.strokeStyle = "rgba(255,201,60," + (1 - k) + ")"; ctx.lineWidth = 6 * (1 - k) + 1; ctx.beginPath(); ctx.arc(px(T.x + f.x), py(T.y + f.y), (4 + k * 18) * S, 0, 7); ctx.stroke(); });
  // where everyone aimed, and how far the wind carried the arrow
  const aimFlags = [];
  for (const a of scene.aims) {
    const x = px(T.x + a.x), y = py(T.y + a.y); ctx.strokeStyle = COLORS[a.seat % 8]; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(x, y, 7, 0, 7);
    if (a.line) { ctx.moveTo(x, y); ctx.lineTo(px(T.x + a.lx), py(T.y + a.ly)); } ctx.stroke(); ctx.setLineDash([]);
    if (a.label) aimFlags.push({ x, y, text: a.label, c: COLORS[a.seat % 8] });
  }
  drawFlags(aimFlags);
  // arrows in the air or stuck
  const flags = [];
  for (const m of scene.marks) {
    const q = m.qt != null && !KIT.reduced() ? Math.sin((now - m.qt) / 22) * .07 * Math.max(0, 1 - (now - m.qt) / 300) : 0, x = m.sx != null ? m.sx : px(T.x + m.x), y = m.sy != null ? m.sy : py(T.y + m.y);
    drawArrow(x, y, COLORS[m.seat % 8], q, m.sc || 1, 1);
    if (m.label && !(m.lt && now < m.lt)) flags.push({ x, y, text: m.label, c: COLORS[m.seat % 8] });
  }
  drawFlags(flags);
  // score pops
  scene.pops = scene.pops.filter(p => now - p.t < 900);
  scene.pops.forEach(p => { const k = (now - p.t) / 900, sc = KIT.reduced() ? 1 : k < .25 ? KIT.ease.back(k / .25) : 1; ctx.save(); ctx.globalAlpha = k > .7 ? (1 - k) / .3 : 1; ctx.translate(KIT.clamp(px(T.x + p.x), 24, W - 24), py(T.y + p.y) - 30 - (KIT.reduced() ? 0 : k * 22)); ctx.scale(sc, sc);
    ctx.font = "20px 'Titan One',sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 4; ctx.strokeStyle = "#fff"; ctx.strokeText(p.text, 0, 0); ctx.fillStyle = p.gold ? "#D48A00" : "#2F9E5A"; ctx.fillText(p.text, 0, 0); ctx.restore(); });
  drawGrassFront(now); drawLoose(now); drawBow(now);
}

/* inline SVG: a player's best arrow in what it hit, for the podium and the gate */
function targetSvg(size, shot, color) {
  const kind = shot ? shot.kind : "ring", arrow = (x, y) => shot ? `<g transform="translate(${x} ${y}) rotate(-32)"><line x1="0" y1="0" x2="24" y2="0" stroke="#6B4A2A" stroke-width="3" stroke-linecap="round"/><path d="M16 0 L25 -6 L28 -5 L22 0 L28 5 L25 6 Z" fill="${color}"/></g>` : "";
  const svg = inner => `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  if (kind === "apple") return svg(`<path d="M50 34 C38 22 14 28 16 54 C18 80 38 92 50 86 C62 92 82 80 84 54 C86 28 62 22 50 34Z" fill="#E2483A" stroke="rgba(90,20,10,.4)" stroke-width="2"/><path d="M50 34 C50 24 54 16 60 12" stroke="#6B4A2A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 22 C64 12 78 14 82 20 C74 28 62 28 56 22Z" fill="#5FAE4A"/><ellipse cx="34" cy="48" rx="7" ry="11" fill="rgba(255,255,255,.4)"/>` + arrow(50 + KIT.clamp(shot.lx * 4, -34, 34), 58 + KIT.clamp(shot.ly * 4, -24, 24)));
  if (kind === "balloons") return svg(`<path d="M50 84 q6 8 0 16" stroke="#7A5230" stroke-width="2" fill="none"/><ellipse cx="50" cy="44" rx="34" ry="40" fill="#F25BA6" stroke="rgba(90,10,50,.3)" stroke-width="2"/><path d="M45 88 L55 88 L50 82Z" fill="#D13F88"/><ellipse cx="38" cy="28" rx="8" ry="12" fill="rgba(255,255,255,.5)"/>` + arrow(50, 46));
  const c = ["#F7F1DE", "#E8573E", "#F7F1DE", "#2F9E5A", "#F7F1DE", "#FFC93C"], k = shot ? 500 / 46 / (shot.size || 10) : 0;
  return svg(`<circle cx="52" cy="53" r="48" fill="rgba(20,40,15,.25)"/><circle cx="50" cy="50" r="49" fill="#C9A15A"/>${[44, 32, 22, 14, 8, 4].map((x, i) => `<circle cx="50" cy="50" r="${x * 50 / 46}" fill="${c[i]}" stroke="rgba(60,40,20,.35)"/>`).join("")}` + (shot ? arrow(50 + shot.lx * k, 50 + shot.ly * k) : ""));
}
