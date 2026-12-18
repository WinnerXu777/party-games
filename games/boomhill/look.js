/* Boomhill: the look. Sky, parallax hills, textured terrain, tanks, aim preview, shot effects, sound and haptics.
   Classic script: it shares the page's global scope (scene, sel, Sim, COLORS, ctx, W, H, S, OX, BY, reduced, prefs are defined in index.html). */
"use strict";

/* ---------- R4 haptics, R11 sound ---------- */
const buzz = p => { try { if (prefs.vibrate !== false && navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
let actx = null;
function audio() { if (!prefs.sound) return null; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) { actx = null; } return actx; }
function tone(f, d, type, vol, delay, f2) {
  const a = audio(); if (!a) return;
  try {
    const t0 = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || "triangle"; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(vol || .08, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d);
    o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + d + .02);
  } catch (e) {}
}
let noiseBuf = null;
function noise(d, vol, freq, delay) {
  const a = audio(); if (!a) return;
  try {
    if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate); const c = noiseBuf.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
    const t0 = a.currentTime + (delay || 0), s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = noiseBuf; f.type = "lowpass"; f.frequency.setValueAtTime(freq || 900, t0); f.frequency.exponentialRampToValueAtTime(80, t0 + d);
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d);
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(t0); s.stop(t0 + d + .05);
  } catch (e) {}
}
let whistleNode = null;
const sfx = {
  thump: () => { tone(110, .22, "sine", .22, 0, 45); noise(.18, .18, 1400); },
  boom: big => { noise(big ? 1.1 : .8, big ? .42 : .32, 1200); tone(70, .5, "sine", .3, 0, 30); },
  whistle(ms) {
    const a = audio(); if (!a || ms < 200) return;
    try { const t0 = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.setValueAtTime(1500, t0); o.frequency.exponentialRampToValueAtTime(480, t0 + ms / 1000);
      g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.035, t0 + .15); g.gain.setValueAtTime(.035, t0 + ms / 1000 - .05); g.gain.exponentialRampToValueAtTime(.0001, t0 + ms / 1000);
      o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + ms / 1000 + .05); whistleNode = o; } catch (e) {}
  },
  stopWhistle() { try { whistleNode && whistleNode.stop(); } catch (e) {} whistleNode = null; },
  fanfare: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, .28, "square", .05, i * .13)); tone(1046, .6, "triangle", .07, .55); },
  tick: () => tone(660, .04, "square", .03)
};

/* ---------- small helpers ---------- */
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const easeBack = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
function shade(hex, k) {                                        // k < 0 darker, k > 0 lighter
  const n = parseInt(hex.slice(1), 16), f = c => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  return "rgb(" + f(n >> 16) + "," + f(n >> 8 & 255) + "," + f(n & 255) + ")";
}
function seeded(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const angleOf = a => Sim.ANGLES[a] || Sim.ANGLES[45];         // guard: a bad or missing angle falls back to 45°

/* ---------- static backdrop cache (sky, moon, stars positions, three hill layers) ---------- */
let back = null, backKey = "", dirtPat = null;
const STARS = (() => { const R = seeded(11), out = []; for (let i = 0; i < 46; i++) out.push([R(), R() * .5, .5 + R() * 1.3, R() * 6.3, .6 + R() * 1.6]); return out; })();
function buildBack(dpr) {
  const key = W + "x" + H + "@" + dpr; if (key === backKey) return; backKey = key;
  back = document.createElement("canvas"); back.width = Math.round(W * dpr); back.height = Math.round(H * dpr);
  const b = back.getContext("2d"); b.setTransform(dpr, 0, 0, dpr, 0, 0);
  const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2E1A48"); g.addColorStop(.42, "#6A3F8A"); g.addColorStop(.78, "#D06F82"); g.addColorStop(1, "#FFB47A");
  b.fillStyle = g; b.fillRect(0, 0, W, H);
  // moon with a soft glow
  const mx = OX + Sim.W * S * .8, my = Math.max(26, BY - 102 * S), mr = Math.max(9, 7 * S);
  const gl = b.createRadialGradient(mx, my, mr * .6, mx, my, mr * 5); gl.addColorStop(0, "rgba(255,233,214,.35)"); gl.addColorStop(1, "rgba(255,233,214,0)");
  b.fillStyle = gl; b.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10);
  const mg = b.createRadialGradient(mx - mr * .3, my - mr * .3, mr * .1, mx, my, mr); mg.addColorStop(0, "#FFF8EC"); mg.addColorStop(1, "#F5D9C4");
  b.fillStyle = mg; b.beginPath(); b.arc(mx, my, mr, 0, 7); b.fill();
  b.fillStyle = "rgba(200,160,170,.35)"; [[.3, -.2, .22], [-.35, .25, .16], [.1, .4, .12]].forEach(c => { b.beginPath(); b.arc(mx + c[0] * mr, my + c[1] * mr, c[2] * mr, 0, 7); b.fill(); });
  // three paper hill layers: far ones paler and less saturated, each with a lit top edge
  const layers = [
    { base: 74, amp: 16, f: [1.3, 2.9], ph: 0.4, col: "#8A6AA6", edge: "rgba(255,220,230,.25)" },
    { base: 58, amp: 14, f: [1.9, 3.7], ph: 2.1, col: "#5F3F80", edge: "rgba(255,200,220,.22)" },
    { base: 42, amp: 12, f: [2.6, 5.3], ph: 4.0, col: "#45306A", edge: "rgba(255,190,210,.2)" }
  ];
  layers.forEach((L, li) => {
    const pts = []; for (let i = 0; i <= 64; i++) { const u = i / 64, y = L.base + L.amp * (Math.sin(u * L.f[0] * 6.28 + L.ph) * .6 + Math.sin(u * L.f[1] * 6.28 + L.ph * 2) * .4); pts.push([u * W, BY - y * S]); }
    b.save(); b.shadowColor = "rgba(20,8,35,.35)"; b.shadowBlur = 10; b.shadowOffsetY = 4;
    b.fillStyle = L.col; b.beginPath(); b.moveTo(0, H); pts.forEach(p => b.lineTo(p[0], p[1])); b.lineTo(W, H); b.closePath(); b.fill(); b.restore();
    b.strokeStyle = L.edge; b.lineWidth = 1.5; b.beginPath(); pts.forEach((p, i) => i ? b.lineTo(p[0], p[1]) : b.moveTo(p[0], p[1])); b.stroke();
    if (li === 1) { b.fillStyle = "rgba(40,20,60,.35)"; const R = seeded(5); for (let i = 0; i < 14; i++) { const p = pts[(R() * 64) | 0]; b.beginPath(); b.moveTo(p[0] - 3, p[1] + 2); b.lineTo(p[0], p[1] - 9 - R() * 6); b.lineTo(p[0] + 3, p[1] + 2); b.fill(); } }   // little paper pines
  });
  // dirt texture (R7 on canvas)
  const n = document.createElement("canvas"); n.width = n.height = 96; const x = n.getContext("2d"), R = seeded(3);
  for (let i = 0; i < 900; i++) { x.fillStyle = R() < .6 ? "rgba(20,5,25," + (.08 + R() * .14) + ")" : "rgba(255,220,200," + (.04 + R() * .08) + ")"; x.fillRect((R() * 96) | 0, (R() * 96) | 0, 1 + (R() < .2 ? 1 : 0), 1); }
  dirtPat = ctx.createPattern(n, "repeat");
}

/* ---------- terrain ---------- */
function terrainPath(T) {
  ctx.beginPath(); ctx.moveTo(sx(0), BY + 10);
  for (let x = 0; x < Sim.W; x++) { ctx.lineTo(sx(x), sy(T[x])); ctx.lineTo(sx(x + 1), sy(T[x])); }
  ctx.lineTo(sx(Sim.W), BY + 10); ctx.closePath();
}
function drawTerrain(T, now) {
  if (!T.length) return;
  ctx.save(); terrainPath(T); ctx.clip();
  const g = ctx.createLinearGradient(0, sy(85), 0, BY); g.addColorStop(0, "#7A4E68"); g.addColorStop(.5, "#5A3554"); g.addColorStop(1, "#2E1A36");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(25,8,30,.32)"; ctx.lineWidth = Math.max(1, S * .7);           // strata
  for (let y = 8; y < 80; y += 9) { ctx.beginPath(); for (let x = 0; x <= Sim.W; x += 4) { const yy = sy(y + Math.sin(x * .09 + y) * 1.6); x ? ctx.lineTo(sx(x), yy) : ctx.moveTo(sx(x), yy); } ctx.stroke(); }
  if (dirtPat) { ctx.fillStyle = dirtPat; ctx.fillRect(0, 0, W, H); }
  scene.craters.forEach(c => { ctx.strokeStyle = "rgba(20,5,20,.55)"; ctx.lineWidth = 2.2 * S; ctx.beginPath(); ctx.arc(sx(c.x), sy(c.y), (c.r + .6) * S, 0, 7); ctx.stroke(); ctx.strokeStyle = "rgba(255,140,90,.18)"; ctx.lineWidth = S; ctx.beginPath(); ctx.arc(sx(c.x), sy(c.y), (c.r + 1.8) * S, 0, 7); ctx.stroke(); });
  ctx.restore();
  // grass lip: a lighter mint band along the top with tufts
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#3E8D72"; ctx.lineWidth = Math.max(3, 2.4 * S); topLine(T, 1.1); ctx.stroke();
  ctx.strokeStyle = "#7BDCB5"; ctx.lineWidth = Math.max(2, 1.6 * S); topLine(T, 0); ctx.stroke();
  ctx.strokeStyle = "#C8F5E2"; ctx.lineWidth = 1; topLine(T, -.5); ctx.stroke();
  ctx.fillStyle = "#8FE6C3";
  for (let x = 2; x < Sim.W - 1; x += 5) { const y = sy(T[x]); if (T[x] < 2) continue; const h = (1.2 + ((x * 7) % 5) * .25) * S; ctx.beginPath(); ctx.moveTo(sx(x) - .9 * S, y); ctx.lineTo(sx(x) - .2 * S, y - h); ctx.lineTo(sx(x) + .2 * S, y); ctx.lineTo(sx(x) + .9 * S, y - h * .7); ctx.lineTo(sx(x) + 1.3 * S, y); ctx.fill(); }
}
function topLine(T, off) { ctx.beginPath(); for (let x = 0; x <= Sim.W; x++) { const y = sy(T[Math.min(x, Sim.W - 1)]) + off * S; x ? ctx.lineTo(sx(x), y) : ctx.moveTo(sx(x), y); } }

/* ---------- tanks ---------- */
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function drawTank(t, now) {
  const c = COLORS[t.seat % 8], g = scene.terrain[t.x] == null ? 30 : scene.terrain[t.x];
  const rc = scene.recoil[t.seat], rk = rc && !reduced ? clamp(1 - (now - rc.t) / 260, 0, 1) : 0, x = t.x + .5 - (rc ? rc.dir * rk : 0);
  const X = sx(x), Y = sy(g);
  ctx.save();
  ctx.fillStyle = "rgba(20,5,25,.35)"; ctx.beginPath(); ctx.ellipse(X + .8 * S, Y + .4 * S, 6.2 * S, 1.4 * S, 0, 0, 7); ctx.fill();
  if (!t.alive) {                                              // smoking wreck
    ctx.translate(X, Y); ctx.rotate(.12);
    ctx.fillStyle = "#2B2230"; rr(-5.2 * S, -2.4 * S, 10.4 * S, 2.4 * S, 1.1 * S); ctx.fill();
    ctx.fillStyle = "#3D3140"; ctx.beginPath(); ctx.moveTo(-4.2 * S, -2.3 * S); ctx.lineTo(3.6 * S, -2.3 * S); ctx.lineTo(2.6 * S, -4.2 * S); ctx.lineTo(-3 * S, -4.2 * S); ctx.fill();
    ctx.fillStyle = shade(c, -.55); ctx.fillRect(-3.4 * S, -3.8 * S, 1.8 * S, 1.2 * S);
    ctx.strokeStyle = "#2B2230"; ctx.lineWidth = 1.2 * S; ctx.beginPath(); ctx.moveTo(1 * S, -4 * S); ctx.lineTo(4.5 * S, -4.8 * S); ctx.stroke();
    ctx.setTransform(ctx.getTransform().a, 0, 0, ctx.getTransform().d, 0, 0); ctx.restore(); ctx.save();
    for (let i = 0; i < 4; i++) { const k = reduced ? i / 4 : ((now / 2600 + i / 4 + t.seat * .13) % 1); ctx.fillStyle = "rgba(70,55,80," + (.45 * (1 - k)).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(X + (k * 4 + scene.wind * k * 2) * S, Y - (3 + k * 14) * S, (1.4 + k * 3) * S, 0, 7); ctx.fill(); }
    ctx.restore(); return;
  }
  const ang = scene.barrel[t.seat] == null ? (t.x < Sim.W / 2 ? 45 : 135) : scene.barrel[t.seat], a = angleOf(ang);
  // barrel and muzzle
  const bx0 = X, by0 = Y - 4.4 * S, bl = 7.2 * S, ex = bx0 + a[0] * bl, ey = by0 - a[1] * bl;
  ctx.lineCap = "round"; ctx.strokeStyle = "#241A2C"; ctx.lineWidth = 2 * S; ctx.beginPath(); ctx.moveTo(bx0, by0); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = "#5C5066"; ctx.lineWidth = .9 * S; ctx.beginPath(); ctx.moveTo(bx0, by0 - .3 * S); ctx.lineTo(ex, ey - .3 * S); ctx.stroke();
  ctx.fillStyle = "#241A2C"; ctx.beginPath(); ctx.arc(ex, ey, 1.25 * S, 0, 7); ctx.fill();
  // treads with wheels
  ctx.fillStyle = "#2B2230"; rr(X - 5.6 * S, Y - 2.4 * S, 11.2 * S, 2.6 * S, 1.3 * S); ctx.fill();
  ctx.fillStyle = "#6B5E74"; for (let i = -3; i <= 3; i += 2) { ctx.beginPath(); ctx.arc(X + i * 1.45 * S, Y - 1.1 * S, .7 * S, 0, 7); ctx.fill(); }
  // body: player colour, highlight band on top, darker underside
  const bg = ctx.createLinearGradient(0, Y - 4.6 * S, 0, Y - 2 * S); bg.addColorStop(0, shade(c, .35)); bg.addColorStop(.45, c); bg.addColorStop(1, shade(c, -.35));
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(X - 5 * S, Y - 2.2 * S); ctx.lineTo(X + 5 * S, Y - 2.2 * S); ctx.lineTo(X + 4 * S, Y - 4.6 * S); ctx.lineTo(X - 4 * S, Y - 4.6 * S); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(25,10,30,.6)"; ctx.lineWidth = Math.max(1, .35 * S); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(X - 3.7 * S, Y - 4.4 * S, 7.4 * S, .55 * S);
  // turret dome
  const dg = ctx.createRadialGradient(X - .9 * S, Y - 5.6 * S, .2 * S, X, Y - 4.4 * S, 2.8 * S); dg.addColorStop(0, shade(c, .5)); dg.addColorStop(1, shade(c, -.2));
  ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(X, Y - 4.4 * S, 2.6 * S, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  // muzzle flash
  if (rk > .45) { const fk = (rk - .45) / .55; ctx.fillStyle = "rgba(255,230,150," + fk + ")"; ctx.beginPath(); ctx.arc(ex + a[0] * 1.6 * S, ey - a[1] * 1.6 * S, (1.6 + 2.4 * fk) * S, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,255,240," + fk + ")"; ctx.beginPath(); ctx.arc(ex + a[0] * 1.2 * S, ey - a[1] * 1.2 * S, (.8 + 1.2 * fk) * S, 0, 7); ctx.fill(); }
  // HP bar and name pill (above the tank)
  const hpShown = scene.hpShown[t.seat] == null ? t.hp : scene.hpShown[t.seat];
  const bw = Math.max(34, 15 * S), bx = X - bw / 2, by = Y - 12.5 * S - 22;
  ctx.fillStyle = "rgba(20,8,30,.7)"; rr(bx - 1, by - 1, bw + 2, 6, 3); ctx.fill();
  ctx.fillStyle = hpShown > 50 ? "#7BDCB5" : hpShown > 25 ? "#FFC857" : "#FF6F6F"; rr(bx, by, Math.max(0, bw * hpShown / 100), 4, 2); ctx.fill();
  const name = (scene.names[t.seat] || "").slice(0, 9);
  ctx.font = "700 11px Barlow,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const tw = ctx.measureText(name).width + 10, py = by + 12.5;
  ctx.fillStyle = t.me ? "#FFE9D6" : "rgba(30,14,44,.78)"; rr(X - tw / 2, py - 7, tw, 14, 7); ctx.fill();
  ctx.fillStyle = t.me ? "#2b0f20" : c; ctx.fillText(name, X, py + .5);
  if (t.me && sel.active) { ctx.fillStyle = "#FFE9D6"; const ay = by - 6 + (reduced ? 0 : Math.sin(now / 260) * 2); ctx.beginPath(); ctx.moveTo(X - 5, ay - 7); ctx.lineTo(X + 5, ay - 7); ctx.lineTo(X, ay); ctx.fill(); }
  ctx.restore();
}

/* ---------- wind sock at the top centre ---------- */
function drawWind(now) {
  const w = scene.wind, cx = W / 2, top = 10, poleH = 34;
  ctx.save();
  ctx.fillStyle = "rgba(20,8,30,.55)"; rr(cx - 58, top - 4, 116, poleH + 10, 12); ctx.fill();
  ctx.strokeStyle = "#FFE9D6"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 34, top + 2); ctx.lineTo(cx - 34, top + poleH); ctx.stroke();
  const dir = w === 0 ? 0 : w > 0 ? 1 : -1, len = 8 + Math.abs(w) * 7, droop = (5 - Math.abs(w)) * 2.4;
  const fl = reduced ? 0 : Math.sin(now / (190 - Math.abs(w) * 22)) * (1 + Math.abs(w) * .4);
  const ox = cx - 34, oy = top + 5, segs = 4;
  for (let i = 0; i < segs; i++) {
    const u0 = i / segs, u1 = (i + 1) / segs, wob = k => fl * k;
    const p = u => [ox + (dir === 0 ? 0 : dir) * len * u + (dir === 0 ? 2 * u : 0), oy + droop * u * u + (dir === 0 ? len * u : 0) + wob(u)];
    const a = p(u0), b = p(u1), h0 = 5 - 2 * u0, h1 = 5 - 2 * u1;
    ctx.fillStyle = i % 2 ? "#FFE9D6" : "#FF6F91";
    ctx.beginPath(); ctx.moveTo(a[0], a[1] - h0 / 2); ctx.lineTo(b[0], b[1] - h1 / 2); ctx.lineTo(b[0], b[1] + h1 / 2); ctx.lineTo(a[0], a[1] + h0 / 2); ctx.fill();
  }
  ctx.font = "16px Bungee,sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = "#FFE9D6";
  ctx.fillText(w === 0 ? "CALM" : String(Math.abs(w)), cx + 6, top + 12);
  ctx.font = "700 10px Barlow,sans-serif"; ctx.fillStyle = "rgba(255,233,214,.7)"; ctx.fillText(w === 0 ? "no wind" : w > 0 ? "wind right" : "wind left", cx + 6, top + 28);
  ctx.restore();
}

/* ---------- aim preview: the first ~35% of the predicted flight, plus a power ring ---------- */
function predict(t, angle, power, wind) {
  const a = angleOf(angle), T = scene.terrain, pts = []; let x = t.x, y = T[t.x] + Sim.MUZZLE, vx = a[0] * power * Sim.SPEED, vy = a[1] * power * Sim.SPEED;
  for (let step = 1; step <= Sim.MAX_STEPS; step++) {
    vx += wind * Sim.WIND_K; vy -= Sim.G; x += vx; y += vy; pts.push([x, y]);
    if (x < 0 || x >= Sim.W || y < -20) break; if (y <= T[Math.floor(x)]) break;
  }
  return pts;
}
function drawAim(now) {
  const t = scene.tanks.find(q => q.seat === sel.seat); if (!t || !t.alive) return;
  const pts = predict(t, sel.angle, sel.power, scene.wind), n = Math.max(6, Math.floor(pts.length * .35));
  for (let i = 3; i < n; i += 3) { const p = pts[i], k = 1 - i / n; ctx.fillStyle = "rgba(255,233,214," + (.25 + .7 * k).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(sx(p[0]), sy(p[1]), (.5 + .5 * k) * S + 1, 0, 7); ctx.fill(); }
  const X = sx(t.x + .5), Y = sy(scene.terrain[t.x] + 4.4), r = 10 * S + 6, f = (sel.power - 10) / 90;
  ctx.lineWidth = 4; ctx.strokeStyle = "rgba(20,8,30,.5)"; ctx.beginPath(); ctx.arc(X, Y, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = f < .5 ? "#7BDCB5" : f < .8 ? "#FFC857" : "#FF6F91"; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(X, Y, r, -Math.PI / 2, -Math.PI / 2 + f * 6.283); ctx.stroke(); ctx.lineCap = "butt";
  if (drag && drag.moved) {                                     // the slingshot band
    ctx.strokeStyle = "rgba(255,233,214,.55)"; ctx.setLineDash([4, 5]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(drag.sx, drag.sy); ctx.lineTo(drag.cx, drag.cy); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "rgba(255,233,214,.8)"; ctx.beginPath(); ctx.arc(drag.sx, drag.sy, 4, 0, 7); ctx.fill();
  }
  if (!store.get("hinted", false) && !drag) {
    ctx.font = "700 14px Barlow,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; const txt = "Drag on the sky to aim", tw = ctx.measureText(txt).width + 24;
    ctx.fillStyle = "rgba(20,8,30,.75)"; rr(W / 2 - tw / 2, 58, tw, 28, 14); ctx.fill(); ctx.fillStyle = "#FFE9D6"; ctx.fillText(txt, W / 2, 72.5);
  }
}

/* ---------- effects: booms, debris, smoke, floating numbers ---------- */
function addBoom(x, y, r) {
  const now = performance.now(); scene.fx.push({ kind: "flash", x, y, r, t: now, d: 260 }, { kind: "ring", x, y, r, t: now, d: 520 });
  if (reduced) return;
  for (let i = 0; i < 26; i++) { const a = Math.PI * (.1 + .8 * Math.random()), sp = .5 + Math.random() * 1.4; scene.parts.push({ x, y, vx: Math.cos(a) * sp * (Math.random() < .5 ? -1 : 1), vy: Math.sin(a) * sp * 1.4, life: 1, c: Math.random() < .3 ? "#7BDCB5" : Math.random() < .5 ? "#6E4560" : "#3E2440", s: .6 + Math.random() * .9 }); }
  for (let i = 0; i < 4; i++) scene.fx.push({ kind: "smoke", x: x + (Math.random() - .5) * r, y: y + Math.random() * 3, r: r * (.4 + Math.random() * .3), t: now + i * 60, d: 1700 });
}
function drawFx(now) {
  scene.fx = scene.fx.filter(f => now - f.t < f.d);
  scene.fx.forEach(f => {
    const k = clamp((now - f.t) / f.d, 0, 1); if (now < f.t) return;
    if (f.kind === "flash") { const g = ctx.createRadialGradient(sx(f.x), sy(f.y), 0, sx(f.x), sy(f.y), f.r * S * (1 + k)); g.addColorStop(0, "rgba(255,255,230," + (1 - k) + ")"); g.addColorStop(.5, "rgba(255,190,90," + (.9 * (1 - k)) + ")"); g.addColorStop(1, "rgba(255,111,145,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx(f.x), sy(f.y), f.r * S * (1 + k), 0, 7); ctx.fill(); }
    else if (f.kind === "ring") { ctx.strokeStyle = "rgba(255,233,214," + (1 - k) * .9 + ")"; ctx.lineWidth = (1 - k) * 3 + .5; ctx.beginPath(); ctx.arc(sx(f.x), sy(f.y), f.r * S * (.8 + 1.4 * k), 0, 7); ctx.stroke(); }
    else if (f.kind === "smoke") { const dx = scene.wind * 6 * k; ctx.fillStyle = "rgba(90,70,105," + (.5 * (1 - k)).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(sx(f.x + dx), sy(f.y + k * 10), f.r * S * (.6 + k), 0, 7); ctx.fill(); }
  });
  scene.parts = scene.parts.filter(p => (p.life -= .016) > 0);
  scene.parts.forEach(p => { p.vy -= .06; p.x += p.vx; p.y += p.vy; ctx.globalAlpha = clamp(p.life * 1.5, 0, 1); ctx.fillStyle = p.c; ctx.fillRect(sx(p.x), sy(p.y), p.s * S, p.s * S); });
  ctx.globalAlpha = 1;
}
function drawFloats(now) {
  scene.floats = scene.floats.filter(f => now - f.t < 1300);
  scene.floats.forEach(f => {
    const k = (now - f.t) / 1300, sc = reduced ? 1 : k < .2 ? easeBack(k / .2) : 1, y = sy(f.y) - (reduced ? 0 : k * 26);
    ctx.save(); ctx.globalAlpha = k > .7 ? (1 - k) / .3 : 1; ctx.translate(sx(f.x), y); ctx.scale(sc, sc);
    ctx.font = "22px Bungee,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 5; ctx.strokeStyle = "#2a1236"; ctx.strokeText(f.text, 0, 0); ctx.fillStyle = "#FFC857"; ctx.fillText(f.text, 0, 0); ctx.restore();
  });
}
function drawShells() {
  for (const s of scene.shells) {
    const c = COLORS[s.seat % 8], tr = s.trail;
    for (let i = 1; i < tr.length; i++) { const k = i / tr.length; ctx.strokeStyle = c; ctx.globalAlpha = k * .7; ctx.lineWidth = (s.big ? 3.2 : 2.2) * k + .5; ctx.beginPath(); ctx.moveTo(sx(tr[i - 1][0]), sy(tr[i - 1][1])); ctx.lineTo(sx(tr[i][0]), sy(tr[i][1])); ctx.stroke(); }
    ctx.globalAlpha = 1; const X = sx(s.x), Y = sy(s.y), r = (s.big ? 3.2 : 2.2) * S;
    const g = ctx.createRadialGradient(X, Y, 0, X, Y, r * 3); g.addColorStop(0, "rgba(255,240,200,.9)"); g.addColorStop(1, "rgba(255,111,145,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y, r * 3, 0, 7); ctx.fill();
    ctx.fillStyle = s.big ? "#8C7A8E" : "#FFF6E0"; ctx.beginPath(); ctx.arc(X, Y, r, 0, 7); ctx.fill();
  }
}

/* ---------- the frame ---------- */
function paintScene(now) {
  const dpr = Math.min(3, window.devicePixelRatio || 1); buildBack(dpr);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(back, 0, 0); ctx.restore();
  for (const s of STARS) { const a = reduced ? .6 : .35 + .45 * (.5 + .5 * Math.sin(now / 1000 * s[4] + s[3])); ctx.fillStyle = "rgba(255,240,225," + a.toFixed(2) + ")"; ctx.beginPath(); ctx.arc(s[0] * W, s[1] * H * .8, s[2], 0, 7); ctx.fill(); }
  const sh = scene.shake > 0 && !reduced ? Math.sin(now / 18) * scene.shake : 0, shy = scene.shake > 0 && !reduced ? Math.cos(now / 23) * scene.shake * .6 : 0;
  ctx.save(); ctx.translate(sh, shy);
  drawTerrain(scene.terrain, now);
  for (const m of scene.marks) { ctx.strokeStyle = COLORS[m.seat % 8]; ctx.lineWidth = 2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(sx(m.x), sy(m.y), 4 * S, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  for (const t of scene.tanks) { const tgt = t.hp; if (scene.hpShown[t.seat] == null || reduced) scene.hpShown[t.seat] = tgt; else scene.hpShown[t.seat] += (tgt - scene.hpShown[t.seat]) * .12; drawTank(t, now); }
  if (sel.active) drawAim(now);
  drawShells(); drawFx(now);
  ctx.restore();
  drawFloats(now); drawWind(now);
}

/* ---------- inline SVG tank for the gate and podium ---------- */
function tankSvg(c, size, wreck) {
  const body = wreck ? "#3D3140" : c;
  return `<svg width="${size}" height="${Math.round(size * .62)}" viewBox="0 0 100 62" aria-hidden="true">
    <ellipse cx="52" cy="58" rx="44" ry="4" fill="rgba(20,5,25,.35)"/>
    <line x1="50" y1="28" x2="${wreck ? 84 : 88}" y2="${wreck ? 22 : 8}" stroke="#241A2C" stroke-width="7" stroke-linecap="round"/>
    <rect x="8" y="42" width="84" height="15" rx="7.5" fill="#2B2230"/>
    ${[18, 34, 50, 66, 82].map(x => `<circle cx="${x}" cy="49.5" r="4" fill="#6B5E74"/>`).join("")}
    <path d="M12 43 L88 43 L80 28 L20 28 Z" fill="${body}" stroke="rgba(25,10,30,.6)" stroke-width="2"/>
    <rect x="22" y="30" width="56" height="3.5" fill="rgba(255,255,255,.35)"/>
    <path d="M34 29 A16 16 0 0 1 66 29 Z" fill="${body}" stroke="rgba(25,10,30,.6)" stroke-width="2"/>
    <circle cx="44" cy="22" r="3" fill="rgba(255,255,255,.45)"/>
  </svg>`;
}

/* ---------- R6 burst for the results ---------- */
function burst(x, y) {
  if (reduced) return;
  const cv2 = document.createElement("canvas"), dpr = Math.min(3, devicePixelRatio || 1); cv2.className = "fx"; cv2.width = innerWidth * dpr; cv2.height = innerHeight * dpr; document.body.appendChild(cv2);
  const c = cv2.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); const ps = [], cols = ["#FF6F91", "#7BDCB5", "#FFC857", "#FFE9D6", "#C58BFF"];
  for (let i = 0; i < 120; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, sp = 3 + Math.random() * 8; ps.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: cols[i % 5], s: 3 + Math.random() * 4, r: Math.random() * 6, life: 1.4 + Math.random() * .4 }); }
  const t0 = performance.now();
  (function step(now) { const t = (now - t0) / 1000; c.clearRect(0, 0, innerWidth, innerHeight); let alive = false;
    ps.forEach(p => { if (t > p.life) return; alive = true; p.vy += .25; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += .2; c.save(); c.globalAlpha = clamp((p.life - t) / .4, 0, 1); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.c; c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); c.restore(); });
    alive ? requestAnimationFrame(step) : cv2.remove(); })(t0);
}
