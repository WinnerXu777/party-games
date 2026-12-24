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

/* ---- Ridge Leap: sound, the charge tone, landing prediction, HUD and gate/podium art ---- */
const sfxL = {
  jump: () => KIT.tone(300, .14, "triangle", .07, 0, 620),
  star: () => { KIT.tone(988, .08, "sine", .06, 0, 1480); KIT.tone(1976, .12, "sine", .025, .05); },
  boing: () => { KIT.tone(180, .32, "triangle", .1, 0, 720); KIT.tone(360, .22, "sine", .05, .05, 1100); },
  ring: () => { KIT.noise(.7, .12, 700, 0, "bandpass", 3200); [659, 880, 1175].forEach((f, i) => KIT.tone(f, .24, "sine", .045, i * .07)); },
  land: () => KIT.noise(.07, .07, 700, 0, "lowpass", 140),
  perfect: n => { const b = 660 * (1 + Math.min(4, n - 1) * .06); [1, 1.25, 1.5].forEach((m, i) => KIT.tone(b * m, .16, "triangle", .06, i * .06)); },
  edge: () => { KIT.tone(220, .12, "triangle", .06, 0, 180); KIT.tone(196, .12, "triangle", .05, .1, 160); },
  whoosh: () => { KIT.noise(.45, .18, 2400, 0, "bandpass", 300); KIT.tone(520, .4, "sine", .04, 0, 160); },
  flutter: () => [0, .08, .16].forEach(d => KIT.noise(.05, .05, 1800, d, "highpass", 900)),
  go: () => KIT.tone(660, .3, "square", .04),
  tick: () => KIT.tone(440, .08, "square", .035),
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .26, "triangle", .07, i * .12)); KIT.tone(1318, .5, "sine", .04, .5); }
};
/* the hold tone rises while the finger pushes the hop, and stops at release */
const charge = { o: null, g: null };
function chargeStart() {
  chargeStop(); const a = KIT.audio(); if (!a) return;
  try { const t = a.currentTime, o = a.createOscillator(), gn = a.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(330, t); o.frequency.linearRampToValueAtTime(760, t + .25);
    gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(.045, t + .03); gn.gain.setValueAtTime(.045, t + .25); gn.gain.exponentialRampToValueAtTime(.0001, t + .4);
    o.connect(gn); gn.connect(a.destination); o.start(t); o.stop(t + .42); charge.o = o; charge.g = gn; } catch (e) {}
}
function chargeStop() {
  if (!charge.o) return; const a = KIT.audio(); if (!a) { charge.o = null; return; }
  try { const t = a.currentTime; charge.g.gain.cancelScheduledValues(t); charge.g.gain.setValueAtTime(charge.g.gain.value || .03, t); charge.g.gain.exponentialRampToValueAtTime(.0001, t + .05); charge.o.stop(t + .06); } catch (e) {}
  charge.o = null;
}
/* Where does this hop come down if the finger lets go now (hold = false), or keeps pushing to the end (hold = true)?
   A copy of the run goes through the real simulation; nothing here changes the run. */
function predictLanding(r, c, hold, drop) {
  const t = JSON.parse(JSON.stringify(r)); t.max = 1e9; if (!hold) t.held = 0; if (drop) t.ride = 0;
  const pts = [], fe = t.feathers; let px = t.x, py = t.y;
  for (let k = 0; k < 160; k++) {
    px = t.x; py = t.y; LeapSim.tick(t, c);
    if (t.feathers < fe || t.end) return { x: px, y: py, ok: false, pts };
    if (k % 3 === 0) pts.push([t.x, t.y]);
    if (t.on >= 0 || t.last !== r.last) { const i = c.isl[t.last], f = (t.x - i.x) / i.w; return { x: t.x, y: LeapSim.topOf(t, c, t.last), ok: true, perfect: t.last !== r.last && f >= .25 && f <= .75, same: t.last === r.last, pts }; }
  }
  return null;
}
const look = { hopT: -1e9, landT: -1e9, landQ: 0, relT: -1e9, pred: null, full: null, fallT: -1e9, ghost: null, dust: [], rings: [], blinkAt: 0, bounceT: -1e9, bounceI: -1, wasStun: false, streak: 0 };
const STAR_SVG = (s = 18) => `<svg width="${s}" height="${s}" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-11 3.2-4.4 10.5-3.4 5.2 1.7 6.5 8.9 0 5.5-6.5 8.9-5.2 1.7-10.5-3.4-3.2-4.4Z" fill="#FFD166" stroke="#B8761C" stroke-width="1.6" stroke-linejoin="round"/><path d="M-2-6 0-9" stroke="#FFF3C4" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const FEATHER_SVG = on => `<svg width="16" height="26" viewBox="0 0 16 26" aria-hidden="true"><path d="M8 25C7 18 3 15 3 9 3 4 6 1 9 1c3 2 4 6 3 10-1 5-3 8-4 14Z" fill="${on ? "#FF8A5B" : "#5d4a7e"}" stroke="${on ? "#B8512B" : "#4a3a68"}" stroke-width="1.4"/><path d="M8 25C8 18 8.5 10 9 3" stroke="${on ? "#FFD7C2" : "#6f5c92"}" stroke-width="1.2" fill="none" stroke-linecap="round"/>${on ? '<path d="M8.6 9 12 7M8.4 13 11.5 11.5M8.2 17 4.5 15" stroke="#FFB08E" stroke-width="1" stroke-linecap="round"/>' : ""}</svg>`;
function hopperSvg(size, col) {
  col = col || "#FF8A5B";
  return `<svg width="${size}" height="${size}" viewBox="-40 -52 80 80" aria-hidden="true">
  <ellipse cx="0" cy="22" rx="20" ry="4" fill="rgba(40,20,60,.35)"/>
  <path d="M-16-8C-30-14-34-4-30 2-24 0-20-2-16-4Z" fill="#FFD166" stroke="#B8761C" stroke-width="1.5"/>
  <circle cx="0" cy="-2" r="20" fill="${col}" stroke="#7A3350" stroke-width="2"/>
  <ellipse cx="4" cy="4" rx="13" ry="11" fill="#FFE1CF" opacity=".75"/>
  <path d="M-6-4C-14 0-14 8-6 10-2 6-2 0-6-4Z" fill="${KIT.shade(col, -.15)}" stroke="#7A3350" stroke-width="1.5"/>
  <path d="M2-21-4-32 7-24 6-34 12-21Z" fill="#FFD166" stroke="#B8761C" stroke-width="1.4" stroke-linejoin="round"/>
  <circle cx="8" cy="-8" r="6" fill="#fff" stroke="#7A3350" stroke-width="1.3"/><circle cx="10" cy="-8" r="3" fill="#2a1a40"/><circle cx="11" cy="-9.4" r="1" fill="#fff"/>
  <path d="M18-6 30-3 18 1Z" fill="#FFD166" stroke="#B8761C" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M-6 17v4M6 17v4" stroke="#C2552D" stroke-width="3" stroke-linecap="round"/></svg>`;
}
function islandSvg(w, h, seed) {
  const rnd = KIT.seeded(seed), pts = []; const n = 7;
  for (let i = 0; i <= n; i++) { const u = i / n, d = Math.pow(Math.sin(Math.PI * u), .7) * (h - 14) * (.7 + .3 * rnd()); pts.push(`${(u * w).toFixed(1)},${(12 + d).toFixed(1)}`); }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="ig${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6378"/><stop offset="1" stop-color="#3F2856"/></linearGradient></defs>
  <polygon points="0,10 ${pts.join(" ")} ${w},10" fill="url(#ig${seed})"/><rect x="-1" y="3" width="${w + 2}" height="11" rx="5" fill="#7BD8C8"/><rect x="3" y="3" width="${w - 6}" height="4" rx="2" fill="#A8EBDD"/></svg>`;
}
function flyStar(sx, sy) {
  const box = $("#hStarBox"), target = $("#hStarIco");
  if (KIT.reduced()) { popBox(box); return; }
  const r = cv.getBoundingClientRect(), to = target.getBoundingClientRect(), x0 = r.left + sx - 9, y0 = r.top + sy - 9, x1 = to.left + to.width / 2 - 9, y1 = to.top + to.height / 2 - 9;
  const el = document.createElement("div"); el.className = "flystar"; el.innerHTML = STAR_SVG(18); document.body.appendChild(el);
  const an = el.animate([{ transform: `translate(${x0}px,${y0}px) scale(1.2) rotate(0deg)` }, { transform: `translate(${(x0 + x1) / 2 + 30}px,${Math.min(y0, y1) - 20}px) scale(1.3) rotate(180deg)`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(.8) rotate(360deg)` }], { duration: 520, easing: "cubic-bezier(.4,0,.2,1)" });
  an.onfinish = () => { el.remove(); popBox(box); };
}
function popBox(box) { if (!box) return; box.classList.remove("pop"); void box.offsetWidth; box.classList.add("pop"); }
