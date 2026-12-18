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

/* ---- Bullseye Breeze: the lawn, the straw target, arrows and the reveal. Shares the page's globals (scene, sel, ctx, W, H, S, CX, CY, px, py, COLORS). ---- */
const sfx = {
  twang: () => { KIT.tone(196, .35, "sawtooth", .05, 0, 150); KIT.tone(392, .12, "triangle", .05); },
  whoosh: () => KIT.noise(.45, .12, 3000, 0, "bandpass", 600),
  thunk: d => { KIT.tone(150, .12, "sine", .18, d, 70); KIT.noise(.06, .12, 1500, d); },
  ooh: () => { [392, 494, 587].forEach((f, i) => KIT.tone(f, .7, "sine", .04, .05 + i * .02)); KIT.tone(784, .4, "triangle", .05, .1); },
  tick: () => KIT.tone(880, .03, "square", .025),
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => KIT.tone(f, .26, "triangle", .07, i * .12)); }
};
const RING_R = [44, 32, 22, 14, 8, 4], RING_PTS = [1, 2, 4, 6, 8, 10];
let backCv = null, backKey = "";
function buildBack() {
  const dpr = Math.min(3, devicePixelRatio || 1), key = W + "x" + H + "@" + dpr + ":" + S; if (key === backKey) return; backKey = key;
  backCv = document.createElement("canvas"); backCv.width = Math.round(W * dpr); backCv.height = Math.round(H * dpr);
  const b = backCv.getContext("2d"); b.setTransform(dpr, 0, 0, dpr, 0, 0); const R = KIT.seeded(9);
  // lawn: soft mowing stripes and grass noise
  const lg = b.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, "#BFE39A"); lg.addColorStop(1, "#86C25E"); b.fillStyle = lg; b.fillRect(0, 0, W, H);
  for (let x = -W; x < W * 2; x += 46) { b.fillStyle = "rgba(255,255,255,.07)"; b.beginPath(); b.moveTo(x, 0); b.lineTo(x + 23, 0); b.lineTo(x + 23 + H * .35, H); b.lineTo(x + H * .35, H); b.fill(); }
  for (let i = 0; i < W * H / 90; i++) { b.fillStyle = R() < .5 ? "rgba(40,90,30,.14)" : "rgba(255,255,220,.12)"; b.fillRect(R() * W, R() * H, 1, 2); }
  // hedge at the top
  b.fillStyle = "#2F6B34"; b.fillRect(0, 0, W, 30);
  for (let x = -8; x < W + 10; x += 13) { const r = 11 + R() * 5; b.fillStyle = "rgba(15,50,20,.35)"; b.beginPath(); b.arc(x + 2, 30 + 3, r, 0, 7); b.fill(); b.fillStyle = "#3C8A3E"; b.beginPath(); b.arc(x, 28, r, 0, 7); b.fill(); b.fillStyle = "rgba(170,225,120,.45)"; b.beginPath(); b.arc(x - 3, 24, r * .45, 0, 7); b.fill(); }
  // daisies
  for (let i = 0; i < 16; i++) { const x = R() * W, y = 50 + R() * (H - 60); if (Math.hypot(x - CX, y - CY) < 50 * S) continue; daisy(b, x, y, 2.4 + R() * 1.2); }
  // easel legs (behind the target) and its shadow on the grass
  b.fillStyle = "rgba(30,60,20,.25)"; b.beginPath(); b.ellipse(CX + 14, CY + 50 * S, 48 * S, 7 * S, 0, 0, 7); b.fill();
  const leg = (x0, y0, x1, y1, w, c) => { b.strokeStyle = c; b.lineWidth = w; b.lineCap = "round"; b.beginPath(); b.moveTo(x0, y0); b.lineTo(x1, y1); b.stroke(); };
  leg(CX, CY - 20 * S, CX + 6 * S, CY + 56 * S, 7, "#7A5230");
  leg(CX - 26 * S, CY + 10 * S, CX - 40 * S, CY + 54 * S, 9, "#8E6238"); leg(CX + 26 * S, CY + 10 * S, CX + 40 * S, CY + 54 * S, 9, "#8E6238");
  leg(CX - 26 * S, CY + 10 * S, CX - 40 * S, CY + 54 * S, 2.5, "rgba(255,220,170,.35)");
  // target: shadow, straw boss, bevelled rings, numbers
  b.fillStyle = "rgba(20,40,15,.3)"; b.beginPath(); b.arc(CX + 6, CY + 8, 46 * S, 0, 7); b.fill();
  const sg = b.createRadialGradient(CX - 14 * S, CY - 16 * S, 4, CX, CY, 47 * S); sg.addColorStop(0, "#EBCF86"); sg.addColorStop(1, "#B98E45"); b.fillStyle = sg; b.beginPath(); b.arc(CX, CY, 47 * S, 0, 7); b.fill();
  b.strokeStyle = "rgba(110,75,25,.35)"; b.lineWidth = 1; for (let r = 45; r < 47.5; r += .8) { b.beginPath(); b.arc(CX, CY, r * S, 0, 7); b.stroke(); }
  const cols = ["#F7F1DE", "#E8573E", "#F7F1DE", "#2F9E5A", "#F7F1DE", "#FFC93C"];
  RING_R.forEach((r, i) => {
    const g = b.createRadialGradient(CX - r * .4 * S, CY - r * .45 * S, 1, CX, CY, r * S); g.addColorStop(0, KIT.shade(cols[i], .18)); g.addColorStop(1, KIT.shade(cols[i], -.08));
    b.fillStyle = g; b.beginPath(); b.arc(CX, CY, r * S, 0, 7); b.fill();
    b.strokeStyle = "rgba(255,255,255,.55)"; b.lineWidth = 1.4; b.beginPath(); b.arc(CX, CY, r * S - 1, Math.PI * .95, Math.PI * 1.65); b.stroke();
    b.strokeStyle = "rgba(60,40,20,.35)"; b.lineWidth = 1.2; b.beginPath(); b.arc(CX, CY, r * S, 0, 7); b.stroke();
  });
  // woven texture over the face
  b.save(); b.beginPath(); b.arc(CX, CY, 44 * S, 0, 7); b.clip();
  b.strokeStyle = "rgba(90,60,20,.07)"; b.lineWidth = 1; for (let r = 1; r < 44; r += 1.1) { b.beginPath(); b.arc(CX, CY, r * S, 0, 7); b.stroke(); }
  for (let i = 0; i < 1400; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * 44 * S; b.fillStyle = R() < .5 ? "rgba(80,50,15,.1)" : "rgba(255,255,255,.12)"; b.fillRect(CX + Math.cos(a) * d, CY + Math.sin(a) * d, 1.4, 1); }
  b.restore();
  b.font = "700 " + Math.max(10, Math.round(3.4 * S)) + "px Mulish,sans-serif"; b.textAlign = "center"; b.textBaseline = "middle";
  [[38, 1], [27, 2], [18, 4], [11, 6], [6, 8]].forEach(([r, n], i) => { b.fillStyle = i === 1 || i === 3 ? "rgba(255,255,255,.85)" : "rgba(59,42,26,.6)"; b.fillText(String(n), CX + r * S, CY); b.fillText(String(n), CX - r * S, CY); });
}
function daisy(b, x, y, r) {
  b.fillStyle = "#FFFFFF"; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; b.beginPath(); b.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .7, r * .38, a, 0, 7); b.fill(); }
  b.fillStyle = "#F6C431"; b.beginPath(); b.arc(x, y, r * .55, 0, 7); b.fill();
}

/* wind pennant at the top-left: direction from wx, tilt from wy, faster flutter in stronger wind */
function drawPennant(now) {
  const w = scene.wind; if (!w) return; const x0 = 46, top = 10, poleH = 46, s = Math.hypot(w.wx, w.wy);
  ctx.save();
  ctx.fillStyle = "rgba(255,250,235,.92)"; ctx.strokeStyle = "rgba(59,42,26,.25)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(8, 6, 172, 54, 14) : ctx.rect(8, 6, 172, 54); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#7A5230"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, top + 2); ctx.lineTo(x0, top + poleH); ctx.stroke();
  const dir = w.wx === 0 && w.wy === 0 ? [0, 1] : [w.wx / (s || 1), w.wy / (s || 1)], len = 10 + Math.min(6, s) * 4, fl = KIT.reduced() ? 0 : Math.sin(now / (220 - Math.min(6, s) * 25));
  const ox = x0 + 1, oy = top + 6, nx = -dir[1], ny = dir[0];
  ctx.fillStyle = "#E8573E"; ctx.beginPath(); ctx.moveTo(ox, oy - 5);
  ctx.quadraticCurveTo(ox + dir[0] * len * .5 + nx * fl * 3, oy + dir[1] * len * .5 + ny * fl * 3 - 2, ox + dir[0] * len, oy + dir[1] * len + fl * 2);
  ctx.quadraticCurveTo(ox + dir[0] * len * .5 - nx * fl * 3, oy + dir[1] * len * .5 - ny * fl * 3 + 2, ox, oy + 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#3B2A1A"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.font = "15px 'Titan One',sans-serif"; ctx.fillText(s === 0 ? "Calm" : "Wind", 88, 22);
  ctx.font = "700 12px Mulish,sans-serif"; ctx.fillText((w.wx ? Math.abs(w.wx) + (w.wx > 0 ? " right" : " left") : "") + (w.wx && w.wy ? " · " : "") + (w.wy ? Math.abs(w.wy) + (w.wy > 0 ? " down" : " up") : "") + (s ? "" : "no push"), 88, 38);
  ctx.fillStyle = "rgba(59,42,26,.7)"; ctx.fillText("Range " + w.range + " m", 88, 52);
  ctx.restore();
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

function paintScene(now) {
  buildBack();
  const sh = scene.shake && now - scene.shake.t < 160 && !KIT.reduced() ? Math.sin((now - scene.shake.t) / 12) * 2 : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(backCv, sh * (devicePixelRatio > 1 ? Math.min(3, devicePixelRatio) : 1), 0); ctx.restore();
  // gold ring flash for a bullseye
  scene.flashes = scene.flashes.filter(f => now - f.t < 700);
  scene.flashes.forEach(f => { const k = (now - f.t) / 700; ctx.strokeStyle = "rgba(255,201,60," + (1 - k) + ")"; ctx.lineWidth = 6 * (1 - k) + 1; ctx.beginPath(); ctx.arc(CX, CY, (4 + k * 18) * S, 0, 7); ctx.stroke(); });
  // past arrows (this player's history) faint
  for (const p of scene.past) { ctx.strokeStyle = "rgba(59,42,26,.3)"; ctx.setLineDash([3, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px(p.x), py(p.y)); ctx.lineTo(px(p.lx), py(p.ly)); ctx.stroke(); ctx.setLineDash([]); drawArrow(px(p.lx), py(p.ly), COLORS[p.seat % 8], 0, .75, .55); }
  // aim markers during the reveal
  const aimFlags = [];
  for (const a of scene.aims) {
    ctx.strokeStyle = COLORS[a.seat % 8]; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(px(a.x), py(a.y), 7, 0, 7);
    if (a.line) { ctx.moveTo(px(a.x), py(a.y)); ctx.lineTo(px(a.lx), py(a.ly)); } ctx.stroke(); ctx.setLineDash([]);
    if (a.label) aimFlags.push({ x: px(a.x), y: py(a.y), text: a.label, c: COLORS[a.seat % 8] });
  }
  drawFlags(aimFlags);
  // arrows in flight or stuck
  const flags = [];
  for (const m of scene.marks) {
    const q = m.qt != null && !KIT.reduced() ? Math.sin((now - m.qt) / 22) * .07 * Math.max(0, 1 - (now - m.qt) / 300) : 0;
    drawArrow(m.sx != null ? m.sx : px(m.x), m.sy != null ? m.sy : py(m.y), COLORS[m.seat % 8], q, m.sc || 1, 1);
    if (m.label && !(m.lt && now < m.lt)) flags.push({ x: px(m.x), y: py(m.y), text: m.label, c: COLORS[m.seat % 8] });
  }
  drawFlags(flags);
  // score pops
  scene.pops = scene.pops.filter(p => now - p.t < 900);
  scene.pops.forEach(p => { const k = (now - p.t) / 900, sc = KIT.reduced() ? 1 : k < .25 ? KIT.ease.back(k / .25) : 1; ctx.save(); ctx.globalAlpha = k > .7 ? (1 - k) / .3 : 1; ctx.translate(p.x, p.y - (KIT.reduced() ? 0 : k * 22)); ctx.scale(sc, sc);
    ctx.font = "20px 'Titan One',sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 4; ctx.strokeStyle = "#fff"; ctx.strokeText(p.text, 0, 0); ctx.fillStyle = p.gold ? "#D48A00" : "#2F9E5A"; ctx.fillText(p.text, 0, 0); ctx.restore(); });
  // the crosshair: sway ellipse, trail, cross
  const c = scene.cross;
  if (c) {
    const A = (SHAKE[sel.style] || 3) * 1.25 * S;
    if (!KIT.reduced() && !NOSHAKE) { ctx.fillStyle = "rgba(59,42,26,.08)"; ctx.strokeStyle = "rgba(59,42,26,.35)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(px(sel.bx), py(sel.by), A, A, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); }
    scene.trail.push([c.x, c.y]); if (scene.trail.length > 26) scene.trail.shift();
    for (let i = 1; i < scene.trail.length; i++) { ctx.strokeStyle = "rgba(59,42,26," + (i / scene.trail.length * .4).toFixed(3) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px(scene.trail[i - 1][0]), py(scene.trail[i - 1][1])); ctx.lineTo(px(scene.trail[i][0]), py(scene.trail[i][1])); ctx.stroke(); }
    const x = KIT.clamp(px(c.x), 14, W - 14), y = KIT.clamp(py(c.y), 14, H - 14), col = COLORS[c.seat % 8];
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.moveTo(x - 21, y); ctx.lineTo(x - 6, y); ctx.moveTo(x + 6, y); ctx.lineTo(x + 21, y); ctx.moveTo(x, y - 21); ctx.lineTo(x, y - 6); ctx.moveTo(x, y + 6); ctx.lineTo(x, y + 21); ctx.stroke();
    ctx.strokeStyle = "#3B2A1A"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
  } else scene.trail = [];
  drawPennant(now);
}

/* inline SVG: a small target with a player's best arrow, for the podium and the gate */
function targetSvg(size, hit, color) {
  const r = [44, 32, 22, 14, 8, 4], c = ["#F7F1DE", "#E8573E", "#F7F1DE", "#2F9E5A", "#F7F1DE", "#FFC93C"];
  const arrow = hit ? `<g transform="translate(${50 + hit[0] * 50 / 46} ${50 + hit[1] * 50 / 46}) rotate(-32)"><line x1="0" y1="0" x2="24" y2="0" stroke="#6B4A2A" stroke-width="3" stroke-linecap="round"/><path d="M16 0 L25 -6 L28 -5 L22 0 L28 5 L25 6 Z" fill="${color}"/></g>` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="52" cy="53" r="48" fill="rgba(20,40,15,.25)"/><circle cx="50" cy="50" r="49" fill="#C9A15A"/>${r.map((x, i) => `<circle cx="50" cy="50" r="${x * 50 / 46}" fill="${c[i]}" stroke="rgba(60,40,20,.35)"/>`).join("")}${arrow}</svg>`;
}
