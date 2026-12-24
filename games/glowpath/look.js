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

/* ---- Glowpath: sound, pickup and hit effects, the lantern art for the HUD, gate and podium ---- */
const sfxL = {
  jump: () => KIT.tone(330, .16, "triangle", .07, 0, 660),
  ember: () => { KIT.tone(880, .08, "sine", .06, 0, 1320); KIT.tone(1760, .1, "sine", .03, .05); },
  slide: () => KIT.noise(.32, .1, 1400, 0, "bandpass", 350),
  place: k => ({ side: [659, 880, 1175], crystal: [1319, 1568, 2093, 2637], river: [392, 523, 659], temple: [196, 294, 392], cave: [330, 440, 554] }[k] || [440, 554]).forEach((f, i) => KIT.tone(f, k === "crystal" ? .5 : .4, k === "temple" ? "triangle" : "sine", .045, i * .09)),
  oil: () => { KIT.tone(520, .26, "triangle", .07, 0, 1040); KIT.tone(780, .2, "sine", .04, .08); },
  crash: () => { KIT.noise(.4, .25, 1200, 0, "lowpass", 90); KIT.tone(110, .3, "sawtooth", .07, 0, 45); [0, .05, .11].forEach(d => KIT.noise(.06, .12, 4000, d, "highpass", 2000)); },
  land: () => KIT.noise(.08, .06, 600, 0, "lowpass", 120),
  go: () => KIT.tone(660, .3, "square", .04),
  tick: () => KIT.tone(440, .08, "square", .035),
  swell: () => { [392, 494, 587, 784].forEach((f, i) => KIT.tone(f, .9, "sine", .035, i * .08)); },
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .26, "triangle", .07, i * .12)); }
};
const look = { hitT: -1e9, landT: -1e9, wasAir: false, endT: 0, motes: null };
const LANTERN_SVG = (on, size) => `<svg width="${size || 18}" height="${size ? size * 1.3 : 23}" viewBox="0 0 20 26" aria-hidden="true">${on && !size ? '<circle cx="10" cy="15" r="9" fill="rgba(255,184,77,.35)"/>' : ""}<path d="M7 3h6M10 1v2" stroke="${on ? "#C99A5A" : "#4A5B6E"}" stroke-width="1.8" stroke-linecap="round"/><path d="M5 6h10l-1 2v11l1 2H5l1-2V8z" fill="${on ? "#FFD27A" : "#2A3B50"}" stroke="${on ? "#8A5A1A" : "#4A5B6E"}" stroke-width="1.6" stroke-linejoin="round"/>${on ? '<path d="M10 10c-2 2.5-1.5 5 0 6c1.5-1 2-3.5 0-6z" fill="#FF8A2A"/>' : ""}<path d="M4 21h12" stroke="${on ? "#8A5A1A" : "#4A5B6E"}" stroke-width="2" stroke-linecap="round"/></svg>`;
const EMBER_SVG = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="rgba(255,170,60,.35)"/><circle cx="10" cy="10" r="5" fill="#FFE9A8"/><circle cx="10" cy="10" r="2.6" fill="#fff"/></svg>';
function runnerSvg(size, lit) {
  return `<svg width="${size}" height="${size}" viewBox="-40 -50 80 90" aria-hidden="true">
  <defs><radialGradient id="lg${size}"><stop offset="0" stop-color="rgba(255,226,150,.9)"/><stop offset="1" stop-color="rgba(255,184,77,0)"/></radialGradient></defs>
  <circle cx="18" cy="-20" r="${lit === false ? 10 : 26}" fill="url(#lg${size})"/>
  <ellipse cx="0" cy="36" rx="18" ry="4" fill="rgba(0,0,0,.4)"/>
  <rect x="-9" y="22" width="6" height="12" rx="2" fill="#1f5f70"/><rect x="3" y="20" width="6" height="12" rx="2" fill="#1f5f70"/>
  <rect x="-12" y="-6" width="24" height="30" rx="8" fill="#2f8f9d" stroke="#0E1B2C" stroke-width="2"/>
  <circle cx="0" cy="-15" r="9" fill="#FFE2B0" stroke="#0E1B2C" stroke-width="2"/><path d="M-10 -17 A10 10 0 0 1 10 -17 L12 -15 H-12Z" fill="#7a3b1d"/>
  <circle cx="-3" cy="-13" r="1.3" fill="#0E1B2C"/><circle cx="3" cy="-13" r="1.3" fill="#0E1B2C"/>
  <path d="M10 2 L18 -12" stroke="#5b3a1c" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="13" y="-26" width="10" height="13" rx="3" fill="${lit === false ? "#2A3B50" : "#FFD27A"}" stroke="#8A5A1A" stroke-width="1.5"/></svg>`;
}
function flyToHud(sxp, syp, svg, target, box) {
  if (KIT.reduced()) { popBox(box); return; }
  const r = cv.getBoundingClientRect(), to = target.getBoundingClientRect(), x0 = r.left + sxp - 9, y0 = r.top + syp - 9, x1 = to.left + to.width / 2 - 9, y1 = to.top + to.height / 2 - 9;
  for (let k = 0; k < 3; k++) {                       // the ember plus two fading copies make a short trail
    const el = document.createElement("div"); el.className = "flyem"; el.innerHTML = svg; el.style.opacity = String(1 - k * .35); document.body.appendChild(el);
    const an = el.animate([{ transform: `translate(${x0}px,${y0}px) scale(${1 - k * .15})` }, { transform: `translate(${(x0 + x1) / 2 - 20}px,${Math.min(y0, y1) - 30}px) scale(1.1)`, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(.7)` }], { duration: 480, delay: k * 40, easing: "cubic-bezier(.4,0,.6,1)", fill: "backwards" });
    an.onfinish = () => { el.remove(); if (k === 0) popBox(box); };
  }
}
function popBox(box) { box.classList.remove("pop"); void box.offsetWidth; box.classList.add("pop"); }
