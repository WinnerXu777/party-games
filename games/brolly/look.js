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

/* ---- Brolly Dash: stormy rooftops, readable hazards, the runner and the hit/catch effects. Shares the page's globals (g, W, H, CW, SY, LEDGE, px, py, run, Sim, hash). ---- */
const sfxL = {
  coin: () => { KIT.tone(988, .08, "sine", .06); KIT.tone(1480, .14, "sine", .05, .06); },
  tink: () => { KIT.tone(2200, .09, "triangle", .05); KIT.tone(3300, .06, "sine", .03, .02); },
  hit: () => { KIT.noise(.35, .2, 1600, 0, "lowpass", 200); KIT.tone(160, .25, "sawtooth", .06, 0, 60); },
  open: () => { KIT.noise(.12, .08, 3000, 0, "bandpass", 1200); KIT.tone(440, .12, "triangle", .05, 0, 720); },
  ready: () => KIT.tone(880, .1, "triangle", .05, 0, 1180),
  go: () => KIT.tone(660, .3, "square", .04),
  tick: () => KIT.tone(440, .08, "square", .035),
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .26, "triangle", .07, i * .12)); }
};
const look = { parts: [], squashT: -1e9, openT: -1e9, wasOpen: false, lastU: 3.5, moveT: -1e9, vig: -1e9, back: null, key: "" };
function buildBack() {
  const dpr = Math.min(3, devicePixelRatio || 1), key = W + "x" + H + "@" + dpr + ":" + LEDGE; if (key === look.key) return look.back; look.key = key;
  const cvb = document.createElement("canvas"); cvb.width = Math.round(W * dpr); cvb.height = Math.round(H * dpr); const b = cvb.getContext("2d"); b.setTransform(dpr, 0, 0, dpr, 0, 0);
  const R = KIT.seeded(5), ly = H - LEDGE + 8;
  const sky = b.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#33506E"); sky.addColorStop(.55, "#5F7F9D"); sky.addColorStop(1, "#86A6BF"); b.fillStyle = sky; b.fillRect(0, 0, W, H);
  // far rooftops: pale, desaturated
  b.fillStyle = "#6E8AA4"; let x = -10; while (x < W) { const w = 30 + R() * 40, h = 40 + R() * 80; b.fillRect(x, ly - h, w + 1, h + 30); if (R() < .5) { b.beginPath(); b.moveTo(x - 3, ly - h); b.lineTo(x + w / 2, ly - h - 14 - R() * 10); b.lineTo(x + w + 3, ly - h); b.fill(); } else b.fillRect(x + w * .6, ly - h - 14, 6, 14); x += w; }
  // middle rooftops with warm windows
  x = -20; while (x < W) { const w = 46 + R() * 50, h = 30 + R() * 60;
    b.fillStyle = "#3A5673"; b.fillRect(x, ly - h, w, h + 30); b.fillStyle = "#2C4560"; b.beginPath(); b.moveTo(x - 4, ly - h); b.lineTo(x + w / 2, ly - h - 18); b.lineTo(x + w + 4, ly - h); b.fill();
    for (let wy = ly - h + 10; wy < ly - 6; wy += 16) for (let wx = x + 7; wx < x + w - 10; wx += 14) { const lit = R() < .35; b.fillStyle = lit ? "#FFD58A" : "#2A3F57"; b.fillRect(wx, wy, 7, 9); if (lit) { b.fillStyle = "rgba(255,213,138,.18)"; b.fillRect(wx - 3, wy - 3, 13, 15); } }
    x += w + 6 + R() * 14; }
  // near: the ledge with a gutter and roof tiles
  b.fillStyle = "#7A8C9C"; b.fillRect(0, ly + 12, W, 9); b.fillStyle = "#AFC0CE"; b.fillRect(0, ly + 12, W, 2.5); b.fillStyle = "rgba(0,0,0,.25)"; b.fillRect(0, ly + 21, W, 2);
  for (let gx = 30; gx < W; gx += 120) { b.fillStyle = "#6A7C8C"; b.fillRect(gx, ly + 10, 4, 14); }
  b.fillStyle = "#A9452F"; b.fillRect(0, ly + 23, W, H - ly);
  for (let row = 0; ly + 23 + row * 13 < H; row++) { const y = ly + 23 + row * 13; for (let tx = (row % 2) * -11; tx < W; tx += 22) {
    const tg = b.createLinearGradient(0, y, 0, y + 13); tg.addColorStop(0, row % 2 ? "#D9684A" : "#E07454"); tg.addColorStop(1, "#A9452F"); b.fillStyle = tg;
    b.beginPath(); b.moveTo(tx, y); b.lineTo(tx + 22, y); b.lineTo(tx + 22, y + 8); b.quadraticCurveTo(tx + 11, y + 15, tx, y + 8); b.closePath(); b.fill(); b.strokeStyle = "rgba(60,20,10,.35)"; b.lineWidth = 1; b.stroke(); } }
  // chimney on the right
  const cx = W * .86, ch = Math.min(70, LEDGE * .9); b.fillStyle = "#8E3B28"; b.fillRect(cx, ly + 23 - ch, 30, ch); b.fillStyle = "#6E2C1D"; b.fillRect(cx - 3, ly + 23 - ch - 6, 36, 8);
  b.strokeStyle = "rgba(255,200,170,.25)"; b.lineWidth = 1; for (let yy = ly + 23 - ch + 8; yy < ly + 23; yy += 8) { b.beginPath(); b.moveTo(cx, yy); b.lineTo(cx + 30, yy); b.stroke(); }
  look.back = cvb; return cvb;
}
const PUDDLES = [[.18, 34], [.52, 46], [.74, 28]];
function drawRain(t, heavy) {
  if (KIT.reduced()) return;
  const layer = (n, sp, len, col, w, seed) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let i = 0; i < n; i++) { const x = (hash(i * 7 + seed) * (W + 60) - 30 + t * sp * .25) % (W + 60) - 30, y = ((hash(i * 5 + seed + 1) * H + t * sp) % (H + 40)) - 20; g.moveTo(x, y); g.lineTo(x - len * .25, y + len); } g.stroke(); };
  layer(40, 180, 9, "rgba(210,230,245,.22)", 1, 11);
  layer(heavy ? 34 : 22, 520, 18, "rgba(230,244,255,.45)", 1.6, 3);
}
function drawPuddles(t) {
  const ly = H - LEDGE + 8;
  PUDDLES.forEach(([fx, w], i) => { const x = fx * W, y = ly + 30 + i * 4; g.fillStyle = "rgba(70,110,150,.55)"; g.beginPath(); g.ellipse(x, y, w, 4.5, 0, 0, 7); g.fill(); g.fillStyle = "rgba(200,225,245,.35)"; g.beginPath(); g.ellipse(x - w * .3, y - 1, w * .35, 1.4, 0, 0, 7); g.fill();
    if (!KIT.reduced()) for (let k = 0; k < 2; k++) { const q = ((t * .9 + hash(i * 3 + k)) % 1), rx = x + (hash(i * 9 + k + Math.floor(t * .9 + hash(i * 3 + k))) - .5) * w; g.strokeStyle = "rgba(230,244,255," + (.6 * (1 - q)).toFixed(2) + ")"; g.lineWidth = 1; g.beginPath(); g.ellipse(rx, y, 2 + q * 9, (2 + q * 9) * .3, 0, 0, 7); g.stroke(); } });
}
function drawHail(x, y, r, seed) {
  g.fillStyle = "rgba(10,25,45,.35)"; poly6(x + 2, y + 3, r, seed); g.fill();
  const gr = g.createLinearGradient(x - r, y - r, x + r, y + r); gr.addColorStop(0, "#FFFFFF"); gr.addColorStop(1, "#A9D8F2"); g.fillStyle = gr; poly6(x, y, r, seed); g.fill(); g.strokeStyle = "#1D3557"; g.lineWidth = 2; g.stroke();
  g.fillStyle = "rgba(255,255,255,.95)"; g.beginPath(); g.ellipse(x - r * .3, y - r * .35, r * .32, r * .18, -.6, 0, 7); g.fill();
  g.strokeStyle = "rgba(220,240,255,.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 1, y - r * 1.3); g.lineTo(x + 3, y - r * 3.4); g.stroke();
}
function poly6(x, y, r, seed) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + seed, q = r * (.8 + .28 * hash(i + seed * 13 | 0)); i ? g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); }
function drawPot(x, y, w, h, rot) {
  g.save(); g.translate(x + 3, y + 4); g.rotate(rot); g.fillStyle = "rgba(10,25,45,.35)"; g.beginPath(); g.moveTo(-w, -h * .6); g.lineTo(w, -h * .6); g.lineTo(w * .7, h * .7); g.lineTo(-w * .7, h * .7); g.closePath(); g.fill(); g.restore();
  g.save(); g.translate(x, y); g.rotate(rot);
  g.strokeStyle = "#2E6B3A"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, -h * .6); g.quadraticCurveTo(w * .1, -h * 1.1, -w * .1, -h * 1.45); g.stroke();
  g.fillStyle = "#4FA35E"; g.strokeStyle = "#1F4A28"; g.lineWidth = 1.5; [[-.45, -1.05, -.7], [.42, -1.15, .7], [-.05, -1.5, 0]].forEach(([lx, ly2, a]) => { g.beginPath(); g.ellipse(lx * w, ly2 * h, w * .26, h * .14, a, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = "#F06A8A"; g.beginPath(); g.arc(-w * .1, -h * 1.5, w * .12, 0, 7); g.fill();
  const pg = g.createLinearGradient(-w, 0, w, 0); pg.addColorStop(0, "#B9502F"); pg.addColorStop(.4, "#E07A4C"); pg.addColorStop(1, "#A6452A");
  g.fillStyle = pg; g.strokeStyle = "#3B1E12"; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-w * .95, -h * .5); g.lineTo(w * .95, -h * .5); g.lineTo(w * .7, h * .7); g.lineTo(-w * .7, h * .7); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#E98A5E"; g.beginPath(); g.rect(-w * 1.05, -h * .74, w * 2.1, h * .28); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(-w * .7, -h * .66, w * .9, h * .08);
  g.restore();
}
function drawCoin(x, y, rr, sq) {
  g.fillStyle = "rgba(10,25,45,.35)"; g.beginPath(); g.ellipse(x + 2, y + 3, rr * sq, rr, 0, 0, 7); g.fill();
  const cg = g.createRadialGradient(x - rr * .3, y - rr * .4, 1, x, y, rr); cg.addColorStop(0, "#FFF1B0"); cg.addColorStop(.6, "#F2C14E"); cg.addColorStop(1, "#D49B1E");
  g.fillStyle = cg; g.strokeStyle = "#6B4300"; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, y, rr * sq, rr, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = "rgba(107,67,0,.55)"; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y, rr * sq * .68, rr * .68, 0, 0, 7); g.stroke();
  if (sq > .5) { g.fillStyle = "#8A5A00"; g.font = "600 " + Math.round(rr * .95) + "px Fredoka,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("$", x, y + 1); }
  g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, rr * .8, -2.6, -1.9); g.stroke();
}
function drawObjL(o, t) {
  const r = Sim.KINDS[o.k].r, x = px(o.x), y = py(o.y), s = CW, red = KIT.reduced();
  if (o.k === 1) drawHail(x, y, Math.max(8, r * s * 1.4), (o.x * 7) % 6);
  else if (o.k === 2) drawPot(x, y, r * s * .9, r * s * 1.05, red ? 0 : (hash(Math.floor(o.x * 100)) - .5) * .4 + o.y * .25);
  else drawCoin(x, y, Math.max(10, r * s * 1.15), red ? 1 : Math.abs(Math.cos(t * 5 + o.x * 3)) * .6 + .4);
}
function drawRunner(now) {
  const x = px(run.u), y = py(Sim.UY), s = CW, open = run.sh > 0, blink = run.inv > 0 && (run.f >> 2) % 2 === 0 && !KIT.reduced();
  if (open && !look.wasOpen) { look.openT = now; sfxL.open(); } look.wasOpen = open;
  if (Math.abs(run.u - look.lastU) > .001) look.moveT = now; look.lastU = run.u;
  const moving = now - look.moveT < 150 && !KIT.reduced(), fr = moving ? Math.floor(now / 90) % 3 : 0, bob = [0, -2.5, -1][fr];
  const sqk = KIT.reduced() ? 0 : Math.max(0, 1 - (now - look.squashT) / 260);
  g.save(); g.globalAlpha = blink ? .5 : 1;
  g.fillStyle = "rgba(10,25,45,.35)"; g.beginPath(); g.ellipse(x, y + 31, s * .5, 5, 0, 0, 7); g.fill();
  g.translate(x, y + 30); g.scale(1 + sqk * .25, 1 - sqk * .3); g.translate(0, -30 + bob);
  // boots and legs
  const step = moving ? [[-3, 0], [3, -2], [-1, -1]][fr] : [0, 0];
  g.fillStyle = "#1D3557"; g.beginPath(); g.ellipse(-5 + step[0] * .5, 28 + step[1] * .5, 5, 3.4, 0, 0, 7); g.ellipse(5 - step[0] * .5, 28 - step[1] * .5 + (moving ? -1 : 0), 5, 3.4, 0, 0, 7); g.fill();
  // raincoat
  const cg = g.createLinearGradient(-12, 0, 12, 0); cg.addColorStop(0, "#F7B680"); cg.addColorStop(1, "#D9853F"); g.fillStyle = cg; g.strokeStyle = "#1D3557"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(-9, 5); g.lineTo(9, 5); g.lineTo(13, 26); g.lineTo(-13, 26); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(29,53,87,.5)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, 7); g.lineTo(0, 25); g.stroke(); g.fillStyle = "#1D3557"; [11, 17, 22].forEach(by => { g.beginPath(); g.arc(2.5, by, 1, 0, 7); g.fill(); });
  // face in a hood
  g.fillStyle = "#E8944F"; g.beginPath(); g.arc(0, 1, 10, 0, 7); g.fill(); g.strokeStyle = "#1D3557"; g.lineWidth = 2; g.stroke();
  g.fillStyle = "#FFE2C8"; g.beginPath(); g.arc(0, 2.5, 7, 0, 7); g.fill();
  g.fillStyle = "#1D3557"; g.beginPath(); g.arc(-2.6, 2, 1.2, 0, 7); g.arc(2.6, 2, 1.2, 0, 7); g.fill();
  g.strokeStyle = "#1D3557"; g.lineWidth = 1.2; g.beginPath(); sqk > .2 ? g.arc(0, 6.5, 1.8, 0, 7) : g.arc(0, 4.5, 2.2, .3, 2.84); g.stroke();
  // umbrella: opens from small to wide in 120 ms
  const ok = KIT.reduced() ? (open ? 1 : 0) : open ? KIT.ease.back(Math.min(1, (now - look.openT) / 120)) : 0;
  const Rr = (Sim.HW * 1.05 + (Sim.CATCH_HW * .95 - Sim.HW * 1.05) * ok) * s, top = -12 - 10 * ok;
  if (open) { g.fillStyle = "rgba(255,255,255,.2)"; g.beginPath(); g.arc(0, -4, Rr * 1.15, Math.PI, 0); g.fill(); }
  g.strokeStyle = "#1D3557"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -6); g.lineTo(0, 8); g.arc(-3, 8, 3, 0, Math.PI); g.stroke();
  const panels = 4; for (let i = 0; i < panels; i++) { const a = -Rr + i * 2 * Rr / panels, b2 = a + 2 * Rr / panels;
    g.fillStyle = i % 2 ? "#E76F51" : "#1D3557"; g.beginPath(); g.moveTo(a, -6); g.quadraticCurveTo((a + b2) / 2, -2, b2, -6);
    g.lineTo(0, top - 18); g.closePath(); g.fill(); }
  g.strokeStyle = "#0F1F35"; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-Rr, -6); g.quadraticCurveTo(-Rr * .9, top - 14, 0, top - 18); g.quadraticCurveTo(Rr * .9, top - 14, Rr, -6); g.stroke();
  g.fillStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.moveTo(-Rr * .7, -10); g.quadraticCurveTo(-Rr * .6, top - 10, -Rr * .1, top - 16); g.quadraticCurveTo(-Rr * .5, top - 8, -Rr * .55, -9); g.fill();
  g.fillStyle = "#1D3557"; g.beginPath(); g.arc(0, top - 20, 2.5, 0, 7); g.fill();
  g.restore();
}
function drawParts(now) {
  look.parts = look.parts.filter(p => now - p.t < p.life);
  look.parts.forEach(p => { const k = (now - p.t) / p.life, tt = (now - p.t) / 1000; const x = p.x + p.vx * tt, y = p.y + p.vy * tt + 400 * tt * tt;
    g.globalAlpha = 1 - k; g.fillStyle = p.c; if (p.star) { g.save(); g.translate(x, y); g.rotate(tt * 6); g.fillRect(-p.s, -.8, p.s * 2, 1.6); g.fillRect(-.8, -p.s, 1.6, p.s * 2); g.restore(); } else { g.beginPath(); g.arc(x, y, p.s * (1 - k * .5), 0, 7); g.fill(); } g.globalAlpha = 1; });
}
function drawScene() {
  const now = performance.now();
  const t = now / 1000;
  g.save();
  const sh = !KIT.reduced() && now - look.vig < 250 ? (1 - (now - look.vig) / 250) : 0;
  if (sh) g.translate(Math.sin(t * 90) * 5 * sh, Math.cos(t * 70) * 4 * sh);
  g.drawImage(buildBack(), 0, 0, W, H);
  // storm clouds along the top, where everything comes from
  for (let i = 0; i < 7; i++) { const x = i * W / 6 - 10 + (KIT.reduced() ? 0 : Math.sin(t * .3 + i) * 6), w = 90 + hash(i + 1) * 40;
    g.fillStyle = "#24384F"; roundRect(x - w / 2 + 20, -20, w, 48, 22); g.fill(); g.fillStyle = "#2D4661"; roundRect(x - w / 2 + 34, -28, w * .6, 42, 20); g.fill(); g.fillStyle = "rgba(160,190,215,.25)"; roundRect(x - w / 2 + 40, -26, w * .4, 10, 5); g.fill(); }
  drawRain(t, run && run.objs.length > 4);
  drawPuddles(t);
  for (const o of run.objs) drawObjL(o, t);
  drawRunner(now);
  drawParts(now);
  pops = pops.filter(p => (p.t += 1) < 50);
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  for (const p of pops) { const a = Math.min(1, (50 - p.t) / 16), k = Math.min(1, p.t / 8), sc = KIT.reduced() ? 1 : KIT.ease.back(k); g.save(); g.globalAlpha = a; g.translate(px(p.x), py(Sim.UY) - 56 - p.t * .8); g.scale(sc, sc);
    g.font = "600 " + (p.small ? 22 : 28) + "px Fredoka, sans-serif"; g.lineWidth = 5; g.strokeStyle = "rgba(15,31,53,.85)"; g.strokeText(p.txt, 0, 0); g.fillStyle = p.small ? "#FFD25A" : "#FF8A70"; g.fillText(p.txt, 0, 0); g.restore(); }
  g.restore();
  const vk = (now - look.vig) / 450; if (vk < 1) { const rg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.max(W, H) * .75); rg.addColorStop(0, "rgba(194,55,42,0)"); rg.addColorStop(1, "rgba(194,55,42," + (.55 * (1 - vk)).toFixed(3) + ")"); g.fillStyle = rg; g.fillRect(0, 0, W, H); }
}
/* events from the run loop */
function onCoin(u) {
  KIT.buzz(6); sfxL.coin();
  if (KIT.reduced()) { popCounter(); return; }
  const r = cv.getBoundingClientRect(), to = $("#hCoinIco").getBoundingClientRect(), el = document.createElement("div");
  el.className = "flycoin"; el.innerHTML = COIN_SVG; document.body.appendChild(el);
  const x0 = r.left + px(u) - 12, y0 = r.top + py(Sim.UY) - 30, x1 = to.left + to.width / 2 - 12, y1 = to.top + to.height / 2 - 12;
  const an = el.animate([{ transform: `translate(${x0}px,${y0}px) scale(1)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 40}px) scale(1.2)`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(.7)` }], { duration: 520, easing: "cubic-bezier(.4,0,.6,1)" });
  an.onfinish = () => { el.remove(); popCounter(); };
}
function popCounter() { const c = $("#hCoinBox"); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
function onHit(u) {
  look.squashT = performance.now(); look.vig = performance.now(); KIT.buzz([40, 30, 40]); sfxL.hit();
  if (KIT.reduced()) return; const x = px(u), y = py(Sim.UY) - 10, now = performance.now();
  for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, sp = 120 + Math.random() * 180; look.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: now, life: 600, s: 2 + Math.random() * 2.5, c: "rgba(200,230,250,.95)" }); }
}
function onBlock(u) {
  sfxL.tink(); if (KIT.reduced()) return; const x = px(u), y = py(Sim.UY) - 30, now = performance.now();
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.8, sp = 80 + Math.random() * 140; look.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, t: now, life: 500, s: 3 + Math.random() * 2, c: "#FFFFFF", star: true }); }
}
const COIN_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#F2C14E" stroke="#6B4300" stroke-width="2.2"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="rgba(107,67,0,.5)" stroke-width="1.4"/><path d="M7.5 7.5a6 6 0 0 1 4-2" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';
const BROLLY_SVG = (on, size) => `<svg width="${size || 22}" height="${size || 22}" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12 Q3 3 12 3 Q21 3 22 12 Q19.5 10.5 17 12 Q14.5 10.5 12 12 Q9.5 10.5 7 12 Q4.5 10.5 2 12Z" fill="${on ? "#E76F51" : "#9FB0C0"}" stroke="${on ? "#1D3557" : "#7A8C9C"}" stroke-width="1.6"/><path d="M12 12v7a2 2 0 0 1-4 0" fill="none" stroke="${on ? "#1D3557" : "#7A8C9C"}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
function runnerSvg(size) {
  return `<svg width="${size}" height="${size}" viewBox="-40 -48 80 90" aria-hidden="true"><ellipse cx="0" cy="38" rx="22" ry="4" fill="rgba(10,25,45,.3)"/>
  <path d="M0 -4 V14 a3 3 0 0 1 -6 0" fill="none" stroke="#1D3557" stroke-width="3"/>
  <path d="M-34 -6 Q-32 -40 0 -42 Q32 -40 34 -6 Q25 -10 17 -6 Q8.5 -10 0 -6 Q-8.5 -10 -17 -6 Q-25 -10 -34 -6Z" fill="#E76F51" stroke="#0F1F35" stroke-width="2.4"/>
  <path d="M-17 -6 Q-12 -36 0 -42 Q-6 -30 -8.5 -8Z M17 -6 Q12 -36 0 -42 Q6 -30 8.5 -8Z" fill="#1D3557"/>
  <path d="M-9 10 H9 L13 32 H-13Z" fill="#F4A261" stroke="#1D3557" stroke-width="2"/><circle cx="0" cy="6" r="10" fill="#E8944F" stroke="#1D3557" stroke-width="2"/><circle cx="0" cy="7.5" r="7" fill="#FFE2C8"/>
  <circle cx="-2.6" cy="7" r="1.3" fill="#1D3557"/><circle cx="2.6" cy="7" r="1.3" fill="#1D3557"/><path d="M-2 10 Q0 12 2 10" stroke="#1D3557" stroke-width="1.3" fill="none"/>
  <ellipse cx="-5" cy="34" rx="5" ry="3.4" fill="#1D3557"/><ellipse cx="5" cy="34" rx="5" ry="3.4" fill="#1D3557"/></svg>`;
}
