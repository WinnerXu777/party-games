/* Boomhill: the look. Sky, parallax hills, textured terrain, tanks, aim preview, shot effects, sound and haptics.
   Classic script: it shares the page's global scope (scene, sel, Sim, hue, ctx, W, H, S, OX, BY, S0, OX0, BY0, cam, reduced, prefs are defined in index.html). */
"use strict";

/* ---------- R4 haptics, R11 sound ---------- */
const buzz = p => PGMusic.buzz(p);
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
  boom: big => PGMusic.sfx.blast(big ? 1 : .5),
  whistle(ms) { if (ms >= 200) whistleNode = PGMusic.sfx.whistle(ms / 1000); },
  stopWhistle() { try { whistleNode && whistleNode.stop(); } catch (e) {} whistleNode = null; },
  fanfare: () => PGMusic.sfx.win(),
  engine: () => { noise(.35, .1, 240); tone(70, .32, "sawtooth", .05, 0, 96); },
  bounce: () => PGMusic.sfx.boing(.4),
  pop: () => { noise(.12, .12, 2600); tone(880, .12, "square", .04, 0, 1320); },
  dirt: () => { noise(.45, .2, 420); tone(140, .3, "sine", .1, 0, 60); },
  magnet: () => { tone(80, .55, "sawtooth", .05, 0, 260); tone(160, .55, "sine", .07, 0, 520); },
  drill: () => { noise(.5, .16, 700); tone(130, .5, "sawtooth", .06, 0, 210); },
  crate: () => [523, 659, 880].forEach((f, i) => tone(f, .16, "triangle", .08, i * .07)),
  splash: () => PGMusic.sfx.splash(.7),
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
  const L = landLook(), key = W + "x" + H + "@" + dpr + scene.kind; if (key === backKey) return; backKey = key;
  back = document.createElement("canvas"); back.width = Math.round(W * dpr); back.height = Math.round(H * dpr);
  const b = back.getContext("2d"), seen = [S, OX, BY]; b.setTransform(dpr, 0, 0, dpr, 0, 0); S = S0; OX = OX0; BY = BY0;      // the backdrop is painted once, for the whole hill
  const g = b.createLinearGradient(0, 0, 0, H); [0, .42, .78, 1].forEach((p, i) => g.addColorStop(p, L.sky[i]));
  b.fillStyle = g; b.fillRect(0, 0, W, H);
  // moon with a soft glow
  const mx = OX + Sim.W * S * .8, my = Math.max(26, BY - 102 * S), mr = Math.max(9, 7 * S) * (L.sun ? 1.3 : 1);
  const gl = b.createRadialGradient(mx, my, mr * .6, mx, my, mr * 5); gl.addColorStop(0, "rgba(255,233,214,.35)"); gl.addColorStop(1, "rgba(255,233,214,0)");
  b.fillStyle = gl; b.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10);
  const mg = b.createRadialGradient(mx - mr * .3, my - mr * .3, mr * .1, mx, my, mr); mg.addColorStop(0, "#FFF8EC"); mg.addColorStop(1, L.sun || L.moon);
  b.fillStyle = mg; b.beginPath(); b.arc(mx, my, mr, 0, 7); b.fill();
  if (!L.sun) b.fillStyle = "rgba(200,160,170,.35)"; else b.fillStyle = "rgba(255,255,255,0)"; [[.3, -.2, .22], [-.35, .25, .16], [.1, .4, .12]].forEach(c => { b.beginPath(); b.arc(mx + c[0] * mr, my + c[1] * mr, c[2] * mr, 0, 7); b.fill(); });
  paintFar(b, scene.kind, L);
  // dirt texture (R7 on canvas)
  const n = document.createElement("canvas"); n.width = n.height = 96; const x = n.getContext("2d"), R = seeded(3);
  for (let i = 0; i < 900; i++) { x.fillStyle = R() < .6 ? "rgba(20,5,25," + (.08 + R() * .14) + ")" : "rgba(255,220,200," + (.04 + R() * .08) + ")"; x.fillRect((R() * 96) | 0, (R() * 96) | 0, 1 + (R() < .2 ? 1 : 0), 1); }
  dirtPat = ctx.createPattern(n, "repeat"); [S, OX, BY] = seen;
}

/* ---------- camera: the whole hill, or closer to what matters ----------
   cx, cy: what it looks at (field units), z: how close (1 is the whole hill). frame() says where to look; stepCam() glides there. */
const FULL = { cx: 80, cy: 50, z: 1 };
const cam = { cx: 80, cy: 50, z: 1, to: FULL, t: 0 };
function frame(pts, pad, most) {                              // closest view that shows every point, `pad` units around them
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; pts.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, z: clamp(Math.min(W / S0 / (x1 - x0 + 2 * pad), H / S0 / (y1 - y0 + 2 * pad)), 1, most) };
}
function look(to, now) { cam.to = to || FULL; if (now || reduced) { cam.cx = cam.to.cx; cam.cy = cam.to.cy; cam.z = cam.to.z; } }
function stepCam(now) {
  const dt = Math.min(.1, Math.max(0, now - cam.t) / 1000), k = 1 - Math.exp(-dt * 5.5 * SPEED); cam.t = now;
  cam.cx += (cam.to.cx - cam.cx) * k; cam.cy += (cam.to.cy - cam.cy) * k; cam.z += (cam.to.z - cam.z) * k; if (Math.abs(cam.z - cam.to.z) < .002) cam.z = cam.to.z;
  S = S0 * cam.z; const w = Sim.W * S; OX = w <= W ? (W - w) / 2 : clamp(W / 2 - cam.cx * S, W - w, 0);
  BY = BY0 + clamp((cam.z - 1) / .15, 0, 1) * Math.max(0, H * .56 + cam.cy * S - BY0);
}

/* ---------- terrain ---------- */
function terrainPath(T) {
  ctx.beginPath(); ctx.moveTo(-12, H + 10); ctx.lineTo(-12, sy(T[0]));
  for (let x = 0; x < Sim.W; x++) { ctx.lineTo(sx(x), sy(T[x])); ctx.lineTo(sx(x + 1), sy(T[x])); }
  ctx.lineTo(W + 12, sy(T[Sim.W - 1])); ctx.lineTo(W + 12, H + 10); ctx.closePath();
}
function drawTerrain(T, now) {
  if (!T.length) return; const L = landLook();
  ctx.save(); terrainPath(T); ctx.clip();
  const g = ctx.createLinearGradient(0, sy(85), 0, BY); g.addColorStop(0, L.soil[0]); g.addColorStop(.5, L.soil[1]); g.addColorStop(1, L.soil[2]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(25,8,30,.32)"; ctx.lineWidth = Math.max(1, S * .7);           // strata
  for (let y = 8; y < 80; y += 9) { ctx.beginPath(); for (let x = 0; x <= Sim.W; x += 4) { const yy = sy(y + Math.sin(x * .09 + y) * 1.6); x ? ctx.lineTo(sx(x), yy) : ctx.moveTo(sx(x), yy); } ctx.stroke(); }
  if (dirtPat) { ctx.fillStyle = dirtPat; ctx.fillRect(0, 0, W, H); }
  scene.craters.forEach(c => { ctx.strokeStyle = "rgba(20,5,20,.55)"; ctx.lineWidth = 2.2 * S; ctx.beginPath(); ctx.arc(sx(c.x), sy(c.y), (c.r + .6) * S, 0, 7); ctx.stroke(); ctx.strokeStyle = "rgba(255,140,90,.18)"; ctx.lineWidth = S; ctx.beginPath(); ctx.arc(sx(c.x), sy(c.y), (c.r + 1.8) * S, 0, 7); ctx.stroke(); });
  ctx.restore();
  // grass lip: a lighter mint band along the top with tufts
  ctx.lineJoin = "round";
  ctx.strokeStyle = L.grass[0]; ctx.lineWidth = Math.max(3, 2.4 * S); topLine(T, 1.1); ctx.stroke();
  ctx.strokeStyle = L.grass[1]; ctx.lineWidth = Math.max(2, 1.6 * S); topLine(T, 0); ctx.stroke();
  ctx.strokeStyle = L.grass[2]; ctx.lineWidth = 1; topLine(T, -.5); ctx.stroke();
  if (scene.kind === "peaks") { ctx.fillStyle = "rgba(244,249,255,.9)"; for (let x = 1; x < Sim.W - 1; x++) if (T[x] > 48) { const d = Math.min(9, (T[x] - 48) * .3 + ((x * 5) % 4)); ctx.fillRect(sx(x), sy(T[x]), S + .6, d * S); } }
  ctx.fillStyle = L.tuft;
  for (let x = 2; x < Sim.W - 1; x += 5) { const y = sy(T[x]); if (T[x] < 2) continue; const h = (1.2 + ((x * 7) % 5) * .25) * S; ctx.beginPath(); ctx.moveTo(sx(x) - .9 * S, y); ctx.lineTo(sx(x) - .2 * S, y - h); ctx.lineTo(sx(x) + .2 * S, y); ctx.lineTo(sx(x) + .9 * S, y - h * .7); ctx.lineTo(sx(x) + 1.3 * S, y); ctx.fill(); }
}
function topLine(T, off) { ctx.beginPath(); for (let x = 0; x <= Sim.W; x++) { const y = sy(T[Math.min(x, Sim.W - 1)]) + off * S; if (!x) ctx.moveTo(-12, y); ctx.lineTo(sx(x), y); if (x === Sim.W) ctx.lineTo(W + 12, y); } }

/* ---------- tanks ---------- */
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function drawTank(t, now) {
  const who = PGCrew.at(t.seat), c = who.color, g = t.y == null ? (scene.terrain[t.x] == null ? 30 : scene.terrain[t.x]) : t.y;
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
  // the driver looks out of the hatch: cheers its own shot, sweats when the tank is nearly done for, sees stars right after a hit
  const hpNow = scene.hpShown[t.seat] == null ? t.hp : scene.hpShown[t.seat], hurt = scene.hurt && now - (scene.hurt[t.seat] || -1e9) < 900;
  PGCrew.draw(ctx, who, X - a[0] * .7 * S, Y - 8.3 * S, 3.5 * S, { mood: hurt ? "dizzy" : rk > 0 ? "cheer" : hpNow <= Sim.HP * .3 ? "sweat" : "calm" });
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
  ctx.fillStyle = hpShown > Sim.HP * .5 ? "#7BDCB5" : hpShown > Sim.HP * .25 ? "#FFC857" : "#FF6F6F"; rr(bx, by, Math.max(0, bw * hpShown / Sim.HP), 4, 2); ctx.fill();
  if (!(t.me && sel.active)) {                                 // while you aim, the power ring takes the place of your own name
    const name = (scene.names[t.seat] || "").slice(0, 9);
    ctx.font = "700 11px Barlow,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const tw = ctx.measureText(name).width + 10, py = by + 12.5;
    ctx.fillStyle = t.me ? "#FFE9D6" : "rgba(30,14,44,.78)"; rr(X - tw / 2, py - 7, tw, 14, 7); ctx.fill();
    ctx.fillStyle = t.me ? "#2b0f20" : c; ctx.fillText(name, X, py + .5);
  }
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
  const a = angleOf(angle), T = scene.terrain, pts = []; let x = t.x, y = t.y + Sim.MUZZLE, vx = a[0] * power * Sim.SPEED, vy = a[1] * power * Sim.SPEED;
  for (let step = 1; step <= Sim.MAX_STEPS; step++) {
    vx += wind * Sim.WIND_K; vy -= Sim.G; x += vx; y += vy; pts.push([x, y]);
    if (x < 0 || x >= Sim.W || y < -20) break; const c = Math.floor(x); if (y <= T[c] || (scene.hi[c] > scene.lo[c] && y <= scene.hi[c] && y >= scene.lo[c])) break;
  }
  return pts;
}
function drawAim(now) {
  const t = scene.tanks.find(q => q.seat === sel.seat); if (!t || !t.alive) return; drawFuel(t);
  const was = scene.traces[sel.seat]; if (was) {                 // your own previous shot, so you can correct it
    ctx.fillStyle = "rgba(255,233,214,.42)"; for (let i = 2; i < was.length; i += 3) { ctx.beginPath(); ctx.arc(sx(was[i][0]), sy(was[i][1]), 1.5, 0, 7); ctx.fill(); }
    const e = was[was.length - 1], ex = clamp(sx(e[0]), 30, W - 30), ey = clamp(sy(e[1]), 60, H - 12); ctx.strokeStyle = "rgba(255,233,214,.7)"; ctx.lineWidth = 2; ctx.beginPath(); for (const d of [-1, 1]) { ctx.moveTo(ex - 5, ey - 5 * d); ctx.lineTo(ex + 5, ey + 5 * d); } ctx.stroke();
    ctx.font = "700 11px Barlow,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "rgba(255,233,214,.8)"; ctx.fillText("last shot", ex, ey - 13);
  }
  const pts = predict(t, sel.angle, sel.power, scene.wind), n = Math.max(6, Math.floor(pts.length * .35));
  for (let i = 3; i < Math.min(n, pts.length); i += 3) { const p = pts[i], k = 1 - i / n; ctx.fillStyle = "rgba(255,233,214," + (.25 + .7 * k).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(sx(p[0]), sy(p[1]), (.5 + .5 * k) * S + 1, 0, 7); ctx.fill(); }
  const X = sx(t.x + .5), Y = sy(t.y + 4.4), r = 10 * S + 6, f = (sel.power - 10) / 90;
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
/* a dirt bomb: a soft thud and a cloud of soil; a magnet: rings that close in on it */
function addDirt(x, y, r) { const now = performance.now(), c = landLook().soil; if (reduced) return; for (let i = 0; i < 30; i++) scene.parts.push({ x: x + (Math.random() - .5) * r * 1.6, y: y + Math.random() * 4, vx: (Math.random() - .5) * 1.1, vy: .5 + Math.random() * 1.3, life: 1, c: c[i % 2], s: 1 + Math.random() * 1.4 }); for (let i = 0; i < 4; i++) scene.fx.push({ kind: "smoke", x: x + (Math.random() - .5) * r, y: y + 3, r: r * .5, t: now + i * 50, d: 1100 }); }
function addMagnet(x, y) { const now = performance.now(); for (let i = 0; i < (reduced ? 1 : 4); i++) scene.fx.push({ kind: "pull", x, y, r: 26, t: now + i * 130, d: 460 }); }
/* whoever is out flies a small balloon over the hill */
function balloonX(b, now) { if (b.x != null) return b.x; const p = ((reduced ? 0 : now / 260) + b.seat * 47) % 280; return 10 + (p < 140 ? p : 280 - p); }
function drawBalloons(now) {
  scene.balloons.forEach(b => {
    const x = balloonX(b, now), X = sx(x), who = PGCrew.at(b.seat), k = 1 + (cam.z - 1) * .3, Y = Math.max(74 + (b.x == null ? (b.seat % 3) * 8 : 0), 30 * k) + (reduced ? 0 : Math.sin(now / 700 + b.seat) * 2.5), R = 17 * k; ctx.save();
    if (b.x != null) { const c = clamp(Math.round(x), 0, Sim.W - 1), g = Math.max(scene.terrain[c], scene.hi[c] || 0); ctx.strokeStyle = "rgba(255,233,214,.75)"; ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(X, Y + 44 * k); ctx.lineTo(X, sy(g)); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = who.color; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(X, sy(g), 5 * S, 1.8 * S, 0, 0, 7); ctx.stroke(); }
    ctx.strokeStyle = "rgba(60,30,50,.8)"; ctx.lineWidth = 1; ctx.beginPath(); for (const d of [-.7, .7]) { ctx.moveTo(X + d * R, Y + R * .6); ctx.lineTo(X + d * R * .5, Y + R * 1.6); } ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X - R * .42, Y + R * 1.12); ctx.bezierCurveTo(X - R * 1.7, Y - R * .2, X - R, Y - R * 1.1, X, Y - R * 1.1); ctx.bezierCurveTo(X + R, Y - R * 1.1, X + R * 1.7, Y - R * .2, X + R * .42, Y + R * 1.12); ctx.closePath(); ctx.fillStyle = who.color; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(X - R * .28, Y - R * 1.2, R * .56, R * 2.5); ctx.fillStyle = "rgba(20,5,30,.16)"; ctx.fillRect(X + R * .5, Y - R * 1.2, R, R * 2.5); ctx.restore(); ctx.strokeStyle = "rgba(30,14,44,.7)"; ctx.lineWidth = 1.5; ctx.stroke();
    PGCrew.draw(ctx, who, X, Y + R * 1.55, R * .5, { mood: "calm" }); ctx.fillStyle = "#A8703A"; rr(X - R * .55, Y + R * 1.75, R * 1.1, R * .62, 3); ctx.fill(); ctx.stroke(); ctx.restore();
  });
}
function drawFx(now) {
  scene.fx = scene.fx.filter(f => now - f.t < f.d);
  scene.fx.forEach(f => {
    const k = clamp((now - f.t) / f.d, 0, 1); if (now < f.t) return;
    if (f.kind === "flash") { const g = ctx.createRadialGradient(sx(f.x), sy(f.y), 0, sx(f.x), sy(f.y), f.r * S * (1 + k)); g.addColorStop(0, "rgba(255,255,230," + (1 - k) + ")"); g.addColorStop(.5, "rgba(255,190,90," + (.9 * (1 - k)) + ")"); g.addColorStop(1, "rgba(255,111,145,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx(f.x), sy(f.y), f.r * S * (1 + k), 0, 7); ctx.fill(); }
    else if (f.kind === "ring") { ctx.strokeStyle = "rgba(255,233,214," + (1 - k) * .9 + ")"; ctx.lineWidth = (1 - k) * 3 + .5; ctx.beginPath(); ctx.arc(sx(f.x), sy(f.y), f.r * S * (.8 + 1.4 * k), 0, 7); ctx.stroke(); }
    else if (f.kind === "pull") { ctx.strokeStyle = "rgba(255,111,111," + (.2 + .7 * k) + ")"; ctx.lineWidth = 1 + 2 * k; ctx.beginPath(); ctx.arc(sx(f.x), sy(f.y), Math.max(.1, f.r * S * (1 - k)), 0, 7); ctx.stroke(); }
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
    ctx.font = "22px Bungee,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 5; ctx.strokeStyle = "#2a1236"; if (f.small) ctx.font = "15px Bungee,sans-serif"; ctx.strokeText(f.text, 0, 0); ctx.fillStyle = f.c || "#FFC857"; ctx.fillText(f.text, 0, 0); ctx.restore();
  });
}
/* ---------- the frame ---------- */
function paintScene(now) {
  const dpr = Math.min(3, window.devicePixelRatio || 1); stepCam(now); buildBack(dpr);
  const bz = 1 + (cam.z - 1) * .3; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(back, -(bz - 1) * back.width * cam.cx / Sim.W, -(bz - 1) * back.height * .6, back.width * bz, back.height * bz); ctx.restore();      // the far hills move less than the near ones
  const starK = landLook().stars; if (starK) for (const s of STARS) { const a = reduced ? .6 : .35 + .45 * (.5 + .5 * Math.sin(now / 1000 * s[4] + s[3])); ctx.fillStyle = "rgba(255,240,225," + (a * starK).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(s[0] * W, s[1] * H * .8, s[2], 0, 7); ctx.fill(); }
  const sh = scene.shake > 0 && !reduced ? Math.sin(now / 18) * scene.shake : 0, shy = scene.shake > 0 && !reduced ? Math.cos(now / 23) * scene.shake * .6 : 0;
  ctx.save(); ctx.translate(sh, shy);
  drawTerrain(scene.terrain, now); drawSlabs(now); drawWater(now, true); drawCrates(now);
  for (const m of scene.marks) { ctx.strokeStyle = hue(m.seat); ctx.lineWidth = 2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(sx(m.x), sy(m.y), 4 * S, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  for (const t of scene.tanks) { const tgt = t.hp; if (scene.hpShown[t.seat] == null || reduced) scene.hpShown[t.seat] = tgt; else scene.hpShown[t.seat] += (tgt - scene.hpShown[t.seat]) * .12; drawTank(t, now); }
  if (sel.active) drawAim(now);
  drawWater(now, false); drawShells(now); drawFx(now);
  ctx.restore();
  drawBalloons(now); drawFloats(now); drawWind(now);
}

/* ---------- inline SVG tank for the gate and podium ---------- */
function tankSvg(who, size, wreck) {                        // with its driver in the hatch
  const c = who.color, z = size * .5;
  const body = wreck ? "#3D3140" : c;
  return `<span class="tank" style="width:${size}px;height:${Math.round(size * .92)}px">${PGCrew.svg(who, { size: Math.round(z), mood: wreck ? "dizzy" : "cheer" })}<svg width="${size}" height="${Math.round(size * .62)}" viewBox="0 0 100 62" aria-hidden="true">
    <ellipse cx="52" cy="58" rx="44" ry="4" fill="rgba(20,5,25,.35)"/>
    <line x1="50" y1="28" x2="${wreck ? 84 : 88}" y2="${wreck ? 22 : 8}" stroke="#241A2C" stroke-width="7" stroke-linecap="round"/>
    <rect x="8" y="42" width="84" height="15" rx="7.5" fill="#2B2230"/>
    ${[18, 34, 50, 66, 82].map(x => `<circle cx="${x}" cy="49.5" r="4" fill="#6B5E74"/>`).join("")}
    <path d="M12 43 L88 43 L80 28 L20 28 Z" fill="${body}" stroke="rgba(25,10,30,.6)" stroke-width="2"/>
    <rect x="22" y="30" width="56" height="3.5" fill="rgba(255,255,255,.35)"/>
    <path d="M34 29 A16 16 0 0 1 66 29 Z" fill="${body}" stroke="rgba(25,10,30,.6)" stroke-width="2"/>
    <circle cx="44" cy="22" r="3" fill="rgba(255,255,255,.45)"/>
  </svg></span>`;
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
