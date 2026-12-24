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

/* ---- Skidway: sound (one-shots, the engine hum and the tyre hiss), the car art for the gate and podium ---- */
const sfxL = {
  go: () => { KIT.tone(660, .3, "square", .04); KIT.tone(1320, .3, "sine", .03); },
  tick: () => KIT.tone(440, .08, "square", .035),
  warn: () => KIT.tone(880, .1, "square", .045),
  flip: () => { KIT.tone(300, .22, "sawtooth", .05, 0, 120); KIT.tone(150, .3, "square", .03, .05, 600); },
  unflip: () => KIT.tone(260, .18, "triangle", .05, 0, 520),
  lap: () => { KIT.tone(784, .16, "triangle", .07); KIT.tone(1175, .22, "triangle", .06, .1); },
  finalLap: () => [784, 988, 1175, 1568].forEach((f, i) => KIT.tone(f, .14, "square", .035, i * .07)),
  bump: () => { KIT.noise(.3, .2, 900, 0, "lowpass", 90); KIT.tone(140, .24, "sawtooth", .07, 0, 60); },
  offroad: () => KIT.noise(.25, .12, 500, 0, "lowpass", 120),
  jump: () => { KIT.tone(260, .32, "triangle", .07, 0, 780); KIT.noise(.2, .06, 1800, 0, "highpass", 600); },
  land: () => { KIT.noise(.22, .2, 700, 0, "lowpass", 90); KIT.tone(110, .16, "sine", .1, 0, 55); },
  boost: () => { KIT.tone(180, .4, "sawtooth", .06, 0, 900); KIT.noise(.35, .09, 900, 0, "bandpass", 3200); },
  cut: () => { KIT.tone(988, .1, "triangle", .06); KIT.tone(1319, .16, "triangle", .06, .08); },
  hb: () => KIT.noise(.18, .08, 3000, 0, "highpass", 1200),
  fin: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .24, "triangle", .07, i * .1)); },
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .26, "triangle", .07, i * .12)); KIT.tone(1318, .5, "sine", .04, .5); }
};
/* the engine hum follows the speed and a hiss follows the sideways slide; both live only while a race is on screen */
const motor = { a: null, o: null, og: null, n: null, ng: null, nf: null };
function motorStart() {
  motorStop(); const a = KIT.audio(); if (!a) return;
  try {
    const o = a.createOscillator(), lp = a.createBiquadFilter(), og = a.createGain(); o.type = "sawtooth"; o.frequency.value = 55; lp.type = "lowpass"; lp.frequency.value = 420; og.gain.value = .0001;
    o.connect(lp); lp.connect(og); og.connect(a.destination); o.start();
    const len = a.sampleRate, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const n = a.createBufferSource(), nf = a.createBiquadFilter(), ng = a.createGain(); n.buffer = buf; n.loop = true; nf.type = "bandpass"; nf.frequency.value = 2600; nf.Q.value = .8; ng.gain.value = .0001;
    n.connect(nf); nf.connect(ng); ng.connect(a.destination); n.start();
    Object.assign(motor, { a, o, og, n, ng, nf });
  } catch (e) {}
}
function motorSet(spd, slip, on) {
  if (!motor.o) return; const t = motor.a.currentTime;
  try { motor.o.frequency.setTargetAtTime(48 + spd * 150, t, .08); motor.og.gain.setTargetAtTime(on ? .018 + spd * .03 : .0001, t, .1);
    motor.ng.gain.setTargetAtTime(on ? Math.min(.09, Math.max(0, slip - .08) * .35) : .0001, t, .06); motor.nf.frequency.setTargetAtTime(1800 + slip * 3000, t, .1); } catch (e) {}
}
function motorStop() {
  if (!motor.o) return; const t = motor.a.currentTime;
  try { motor.og.gain.setTargetAtTime(.0001, t, .05); motor.ng.gain.setTargetAtTime(.0001, t, .05); motor.o.stop(t + .3); motor.n.stop(t + .3); } catch (e) {}
  motor.o = motor.n = null;
}
function carSvg(size, col, glow) {
  const c2 = KIT.shade(col, -.35);
  return `<svg width="${size * .6}" height="${size}" viewBox="-15 -26 30 50" aria-hidden="true">
  ${glow ? `<path d="M-9-22-20-60H20L9-22Z" fill="url(#cone${size})" opacity=".9"/><defs><linearGradient id="cone${size}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFF7B0" stop-opacity=".55"/><stop offset="1" stop-color="#FFF7B0" stop-opacity="0"/></linearGradient></defs>` : ""}
  <rect x="-12" y="-21" width="24" height="44" rx="7" fill="rgba(0,0,0,.4)" transform="translate(1.5 2)"/>
  <rect x="-13" y="-15" width="4" height="9" rx="1.5" fill="#05071a"/><rect x="9" y="-15" width="4" height="9" rx="1.5" fill="#05071a"/><rect x="-13" y="8" width="4" height="9" rx="1.5" fill="#05071a"/><rect x="9" y="8" width="4" height="9" rx="1.5" fill="#05071a"/>
  <path d="M-10-20Q0-25 10-20L11 18Q0 23-11 18Z" fill="${col}" stroke="#05071a" stroke-width="1.6"/>
  <path d="M-6-20Q0-23 6-20L5-12H-5Z" fill="${c2}" opacity=".6"/>
  <path d="M-7-9Q0-12 7-9L6 5Q0 7-6 5Z" fill="#0E1233" stroke="#05071a" stroke-width="1.2"/><path d="M-5-8Q0-10 3-8" stroke="rgba(160,220,255,.7)" stroke-width="1.4" fill="none"/>
  <rect x="-1.5" y="-20" width="3" height="40" fill="rgba(255,255,255,.35)"/>
  <rect x="-9" y="-22" width="5" height="2.6" rx="1" fill="#FFF7B0"/><rect x="4" y="-22" width="5" height="2.6" rx="1" fill="#FFF7B0"/>
  <rect x="-9" y="18.5" width="5" height="2.4" rx="1" fill="#FF3B6B"/><rect x="4" y="18.5" width="5" height="2.4" rx="1" fill="#FF3B6B"/></svg>`;
}
const FLAG_SVG = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v19" stroke="#EAF4FF" stroke-width="2" stroke-linecap="round"/><path d="M6 4h13v9H6z" fill="#EAF4FF"/><path d="M6 4h3.25v3H6zM12.5 4h3.25v3H12.5zM9.25 7h3.25v3H9.25zM15.75 7H19v3h-3.25zM6 10h3.25v3H6zM12.5 10h3.25v3H12.5z" fill="#0E1233"/></svg>`;
