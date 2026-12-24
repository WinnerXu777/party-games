/* ---- mechanism kit (sound, haptics, tweens, burst): copied per game, the look is the game's own ---- */
"use strict";
const KIT = (() => {
  const P = { sound: true, music: true, vibrate: true };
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
      '<div class="kit-row"><span>Music</span><button type="button" class="kit-tog" data-k="music"></button></div>' +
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

/* ---- Pennant Dash: sound, sparkles, the field decorations, medals and the runner art for the gate ---- */
const sfxL = {
  beat: () => { KIT.tone(110, .16, "sine", .2, 0, 50); KIT.noise(.05, .08, 900, 0, "lowpass", 200); },
  hurdle: () => { KIT.tone(220, .1, "triangle", .12, 0, 110); KIT.tone(1600, .03, "square", .04); },
  perfect: () => KIT.tone(1320, .06, "sine", .03, 0, 1760),
  clip: () => { KIT.noise(.25, .18, 1400, 0, "lowpass", 100); KIT.tone(120, .26, "sawtooth", .06, 0, 60); },
  go: () => { KIT.tone(2200, .25, "square", .03); KIT.tone(2400, .25, "square", .03, .06); },
  tick: () => KIT.tone(440, .08, "square", .035),
  ribbon: () => { [523, 659, 784].forEach((f, i) => KIT.tone(f, .3, "triangle", .06, i * .09)); KIT.noise(.3, .08, 3000, 0, "highpass", 1500); },
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .26, "triangle", .07, i * .12)); }
};
const look = { sparks: [], leaves: [], endT: 0, lastHit: -1, chalk: null, chalkKey: "" };
function sparkle(x, y) {
  if (KIT.reduced()) return; const now = performance.now();
  for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 3, sp = 60 + Math.random() * 140; look.sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: now, life: 450 + Math.random() * 200, c: i % 3 ? "#F2C14E" : "#FFF8E1" }); }
}
function drawSparks(now) {
  look.sparks = look.sparks.filter(p => now - p.t < p.life);
  look.sparks.forEach(p => { const k = (now - p.t) / p.life, tt = (now - p.t) / 1000, x = p.x + p.vx * tt, y = p.y + p.vy * tt + 300 * tt * tt;
    g.save(); g.globalAlpha = 1 - k; g.fillStyle = p.c; g.translate(x, y); g.rotate(tt * 5); g.fillRect(-3, -.9, 6, 1.8); g.fillRect(-.9, -3, 1.8, 6); g.restore(); });
}
/* a few leaves drift down from the trees now and then */
function drawLeaves(now, W, HOR) {
  if (KIT.reduced()) return;
  if (look.leaves.length < 6 && Math.random() < .015) look.leaves.push({ x: Math.random() * W, y: HOR - 40, t: now, c: ["#D9672B", "#E39A2D", "#B3472E", "#C9A227"][Math.random() * 4 | 0], ph: Math.random() * 6, sp: 25 + Math.random() * 25 });
  look.leaves = look.leaves.filter(l => now - l.t < 9000 && l.y < (typeof H === "number" ? H : 800) + 20);
  look.leaves.forEach(l => { const tt = (now - l.t) / 1000; l.y = HOR - 40 + tt * l.sp; const x = l.x + Math.sin(tt * 2 + l.ph) * 18;
    g.save(); g.translate(x, l.y); g.rotate(Math.sin(tt * 3 + l.ph) * 1.2); g.fillStyle = l.c; g.beginPath(); g.ellipse(0, 0, 5, 2.6, 0, 0, 6.3); g.fill(); g.strokeStyle = "rgba(60,30,10,.5)"; g.lineWidth = .8; g.beginPath(); g.moveTo(-5, 0); g.lineTo(5, 0); g.stroke(); g.restore(); });
}
const MEDAL = (place, size) => { const c = ["#F2C14E", "#C9D1D9", "#D08A4A"][place - 1] || "#8FA88F", d = ["#A47A1C", "#7E8A94", "#8A5226"][place - 1] || "#4F6A4F";
  return `<svg width="${size}" height="${size * 1.35}" viewBox="0 0 40 54" aria-hidden="true"><path d="M8 0h9l5 18h-9z" fill="#E4572E"/><path d="M32 0h-9l-5 18h9z" fill="#4FA66A"/><circle cx="20" cy="34" r="16" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="20" cy="34" r="10.5" fill="none" stroke="${d}" stroke-width="1.5" opacity=".6"/><text x="20" y="40" text-anchor="middle" font-family="Alfa Slab One,serif" font-size="16" fill="${d}">${place}</text><path d="M11 27a11 11 0 0 1 7-5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/></svg>`; };
function runnerSvg(size, col) {
  return `<svg width="${size}" height="${size}" viewBox="-40 -50 80 90" aria-hidden="true"><ellipse cx="0" cy="36" rx="20" ry="5" fill="rgba(0,0,0,.3)"/>
  <path d="M-6 6 L-14 30 M6 6 L12 22 L20 26" stroke="#FFD9B0" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M-12 -22 L-24 -6 M12 -22 L22 -36" stroke="#FFD9B0" stroke-width="6" stroke-linecap="round" fill="none"/>
  <rect x="-14" y="-28" width="28" height="34" rx="8" fill="${col}" stroke="rgba(0,0,0,.45)" stroke-width="2"/><text x="0" y="-5" text-anchor="middle" font-family="Mulish,sans-serif" font-weight="800" font-size="13" fill="#222">1</text>
  <circle cx="0" cy="-38" r="10" fill="#3A1A08"/><rect x="-10" y="-41" width="20" height="4" fill="${col}"/></svg>`;
}
