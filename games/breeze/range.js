/* Bullseye Breeze: the archery range as the archer sees it. The meadow under three skies, the wind flag and the grass (the only signs of the wind),
   the five targets, and the bow with its sight. Shares the page's globals (scene, cam, sel, ctx, W, H, S, px, py, hue, Sim). World units as in sim.js. */
const SKIES = [
  { sky: ["#8FD0F2", "#D9F1F6", "#FFF6DC"], sun: ["#FFF7D6", 62, -74], hill: ["#A9CFC0", "#7DB58E"], tree: ["#2F6B34", "#4C9A4A"], grass: ["#BFE08F", "#7DBB55"] },
  { sky: ["#6DB9EE", "#BFE6F7", "#EAF8F2"], sun: ["#FFFBE8", -58, -84], hill: ["#9CC6D0", "#6BAE92"], tree: ["#25633A", "#45944E"], grass: ["#C9E68B", "#72B64E"] },
  { sky: ["#F2A35E", "#FBD08C", "#FFEFC4"], sun: ["#FFE79A", 40, -40], hill: ["#C79AA0", "#94967A"], tree: ["#4B5A2C", "#7E8C3E"], grass: ["#DCD27C", "#94AC4A"] }];
const HORIZON = -4, BASE = 50, BG = { x: -135, y: -140, w: 270, h: 300 };
const targetNow = () => scene.round ? Sim.targetAt(scene.round, scene.clock) : { x: 0, y: 0 };
let bgCv = null, bgKey = "", faceCv = null;

function buildMeadow(look) {
  const k = Math.min(2, devicePixelRatio || 1) * S * 1.15, key = [W, H, S, k, look].join(); if (key === bgKey) return; bgKey = key;
  bgCv = document.createElement("canvas"); bgCv.width = Math.round(BG.w * k); bgCv.height = Math.round(BG.h * k);
  const b = bgCv.getContext("2d"), L = SKIES[look], R = KIT.seeded(9 + look); b.setTransform(k, 0, 0, k, -BG.x * k, -BG.y * k);
  const right = BG.x + BG.w, low = BG.y + BG.h;
  const sg = b.createLinearGradient(0, BG.y + 30, 0, HORIZON); L.sky.forEach((c, i) => sg.addColorStop(i / 2, c)); b.fillStyle = sg; b.fillRect(BG.x, BG.y, BG.w, -BG.y + HORIZON + 4);
  const sun = b.createRadialGradient(L.sun[1], L.sun[2], 3, L.sun[1], L.sun[2], 46); sun.addColorStop(0, L.sun[0]); sun.addColorStop(.2, L.sun[0]); sun.addColorStop(.24, "rgba(255,250,220,.4)"); sun.addColorStop(1, "rgba(255,250,220,0)"); b.fillStyle = sun; b.fillRect(BG.x, BG.y, BG.w, 200);
  [[-24, 17, .031, 0], [-15, 11, .052, 1]].forEach(([y0, a, f, i]) => { b.fillStyle = L.hill[i]; b.beginPath(); b.moveTo(BG.x, HORIZON + 4); for (let x = BG.x; x <= right; x += 3) b.lineTo(x, y0 + a * (Math.sin(x * f + i * 2 + look) * .6 + Math.sin(x * f * 2.3 + look) * .3)); b.lineTo(right, HORIZON + 4); b.fill(); });
  // a line of trees
  for (let x = BG.x; x < right; x += 4 + R() * 4) { const r = 4 + R() * 5, y = HORIZON - r * .7; b.fillStyle = L.tree[0]; b.beginPath(); b.arc(x, y, r, 0, 7); b.fill(); b.fillStyle = L.tree[1]; b.beginPath(); b.arc(x - r * .2, y - r * .25, r * .72, 0, 7); b.fill(); }
  // the lawn, mown in stripes that run away from the archer
  const gg = b.createLinearGradient(0, HORIZON, 0, 110); gg.addColorStop(0, L.grass[0]); gg.addColorStop(1, L.grass[1]); b.fillStyle = gg; b.fillRect(BG.x, HORIZON, BG.w, low - HORIZON);
  for (let i = -14; i < 14; i += 2) { b.fillStyle = "rgba(255,255,255,.1)"; b.beginPath(); b.moveTo(i * 9, HORIZON); b.lineTo((i + 1) * 9, HORIZON); b.lineTo((i + 1) * 46, low); b.lineTo(i * 46, low); b.fill(); }
  b.fillStyle = "rgba(30,70,20,.22)"; b.fillRect(BG.x, HORIZON, BG.w, 2);
  // a low fence and bunting on both sides
  [-1, 1].forEach(d => { let prev = null; for (let i = 0; i < 6; i++) { const u = i / 5, x = d * (46 + u * u * 92), y = HORIZON + 7 + u * u * 74, h = 9 + u * 22; b.fillStyle = "#FBF3DF"; b.fillRect(x - .5 - u, y - h, 1 + u * 2, h); b.fillStyle = "rgba(90,60,30,.25)"; b.fillRect(x + .2 + u * .4, y - h, .4 + u * .6, h);
    if (prev) for (let j = 1; j < 6; j++) { const v = j / 6, fx = prev[0] + (x - prev[0]) * v, fy = prev[1] + (y - h - prev[1]) * v + Math.sin(v * 3.14) * (2 + u * 3), z = 1.4 + u * 2; b.fillStyle = ["#E8573E", "#FFC93C", "#2F9E5A", "#2F7DDB", "#F7F1DE"][j - 1]; b.beginPath(); b.moveTo(fx - z, fy); b.lineTo(fx + z, fy); b.lineTo(fx, fy + z * 1.9); b.fill(); }
    prev = [x, y - h]; } });
  for (let i = 0; i < 1500; i++) { const u = R(), y = HORIZON + 3 + u * u * (low - HORIZON); b.fillStyle = R() < .5 ? "rgba(40,90,30,.16)" : "rgba(255,255,220,.2)"; b.fillRect(BG.x + R() * BG.w, y, .3 + u * .3, .6 + u * 1.6); }
  for (let i = 0; i < 46; i++) { const u = R(), y = HORIZON + 6 + u * u * 110; daisy(b, BG.x + R() * BG.w, y, .35 + u * 1.5); }
}
function drawMeadow(now) {
  buildMeadow(((scene.no || 1) - 1) % 3); const z = S * cam.z, wx = scene.round ? scene.round.wx : 0;
  ctx.fillStyle = SKIES[((scene.no || 1) - 1) % 3].grass[1]; ctx.fillRect(0, 0, W, H);
  const sh = scene.shake && now - scene.shake.t < 160 && !KIT.reduced() ? Math.sin((now - scene.shake.t) / 12) * 2 : 0;
  ctx.drawImage(bgCv, px(BG.x) + sh, py(BG.y), BG.w * z, BG.h * z);
  // clouds sail with the wind
  for (let i = 0; i < 4; i++) { const t = KIT.reduced() ? 0 : now / 1000, x = ((i * 71 + 20 + t * wx * .7) % 260 + 260) % 260 - 130, y = -92 + i * 17 % 40, r = 5 + i % 3 * 2; ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); [[0, 0, 1], [1.2, .2, .8], [-1.2, .3, .7], [.4, -.6, .8]].forEach(c => { ctx.moveTo(px(x + c[0] * r) + c[2] * r * z, py(y + c[1] * r)); ctx.arc(px(x + c[0] * r), py(y + c[1] * r), c[2] * r * z, 0, 7); }); ctx.fill(); }
}

/* the wind: a long flag on a pole. It hangs in still air and stands straight out in the strongest wind. */
function drawWindFlag(now, r) {
  const x = -26, top = -74, z = S * cam.z, w = Math.abs(r.wx), d = r.wx < 0 ? -1 : 1, still = KIT.reduced();
  ctx.lineCap = "round"; ctx.strokeStyle = "#8E6238"; ctx.lineWidth = 1.8 * z; ctx.beginPath(); ctx.moveTo(px(x), py(BASE - 6)); ctx.lineTo(px(x), py(top)); ctx.stroke(); ctx.strokeStyle = "rgba(255,225,180,.6)"; ctx.lineWidth = .5 * z; ctx.beginPath(); ctx.moveTo(px(x - .4), py(BASE - 8)); ctx.lineTo(px(x - .4), py(top)); ctx.stroke();
  ctx.fillStyle = "#FFC93C"; ctx.beginPath(); ctx.arc(px(x), py(top - 1), 2 * z, 0, 7); ctx.fill();
  // each part of the flag lifts towards the wind: 0 hangs, 6 is level
  const n = 10, len = 28 / n, up = [], dn = []; let cx = x + d * .8, cy = top + 7; const lift = Math.min(1, w / 6) * 1.5;
  for (let i = 0; i <= n; i++) {
    const u = i / n, fl = still ? 0 : Math.sin(now / (260 - w * 24) - i * .8) * (.05 + .03 * w) * u, a = (w ? 1.5 - lift * (.75 + .25 * u) : 1.5) + fl * 2.2, half = 5.6 * (1 - u * .55), nx = -Math.sin(a), ny = Math.cos(a);
    up.push([cx + d * nx * -half, cy - ny * half]); dn.push([cx + d * nx * half, cy + ny * half]); cx += d * Math.cos(a) * len; cy += Math.sin(a) * len;
  }
  for (let i = 0; i < n; i++) { ctx.fillStyle = i % 4 < 2 ? "#E8573E" : "#FFF6E0"; ctx.beginPath(); ctx.moveTo(px(up[i][0]), py(up[i][1])); ctx.lineTo(px(up[i + 1][0]), py(up[i + 1][1])); ctx.lineTo(px(dn[i + 1][0]), py(dn[i + 1][1])); ctx.lineTo(px(dn[i][0]), py(dn[i][1])); ctx.closePath(); ctx.fill(); ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = .8; ctx.stroke(); }
  ctx.strokeStyle = "rgba(90,30,15,.4)"; ctx.lineWidth = 1.2; ctx.beginPath(); up.concat(dn.slice().reverse()).forEach((p, i) => i ? ctx.lineTo(px(p[0]), py(p[1])) : ctx.moveTo(px(p[0]), py(p[1]))); ctx.closePath(); ctx.stroke();
}
/* tall grass at the archer's feet leans with the wind, and petals blow past */
function drawGrassFront(now) {
  const wx = scene.round ? scene.round.wx : 0, still = KIT.reduced(), R = KIT.seeded(4), n = Math.round(W / 5), g = SKIES[((scene.no || 1) - 1) % 3];
  for (let i = 0; i < n; i++) {
    const x = R() * (W + 20) - 10, h = 18 + R() * 34, sway = still ? 0 : Math.sin(now / (420 - Math.abs(wx) * 36) + x / 40) * (2 + Math.abs(wx) * .7), bend = wx * h * .12 + sway;
    ctx.strokeStyle = i % 3 ? g.tree[1] : g.tree[0]; ctx.lineWidth = 2 + R() * 1.6; ctx.beginPath(); ctx.moveTo(x, H + 4); ctx.quadraticCurveTo(x + bend * .2, H - h * .6, x + bend, H - h + Math.abs(bend) * .35); ctx.stroke();
  }
  if (still || !wx) return;
  for (let i = 0; i < 9; i++) { const sp = wx * (16 + i * 2.3), x = (((i * 97 + now / 1000 * sp) % (W + 40)) + W + 40) % (W + 40) - 20, y = H * (.3 + (i * .37 % .6)) + Math.sin(now / 500 + i * 2) * 9; ctx.save(); ctx.translate(x, y); ctx.rotate(now / 400 + i); ctx.fillStyle = i % 2 ? "rgba(255,255,255,.85)" : "rgba(255,182,206,.9)"; ctx.beginPath(); ctx.ellipse(0, 0, 4.4, 2.3, 0, 0, 7); ctx.fill(); ctx.restore(); }
}

/* ---- the targets ---- */
function buildFace() {
  const N = 720, c = N / 2, u = N / 96; faceCv = document.createElement("canvas"); faceCv.width = faceCv.height = N; const b = faceCv.getContext("2d"), R = KIT.seeded(3);
  const sg = b.createRadialGradient(c - 14 * u, c - 16 * u, 4, c, c, 47 * u); sg.addColorStop(0, "#EBCF86"); sg.addColorStop(1, "#B98E45"); b.fillStyle = sg; b.beginPath(); b.arc(c, c, 47 * u, 0, 7); b.fill();
  b.strokeStyle = "rgba(110,75,25,.4)"; b.lineWidth = 1.4; for (let r = 44.6; r < 47.2; r += .7) { b.beginPath(); b.arc(c, c, r * u, 0, 7); b.stroke(); }
  const cols = ["#F7F1DE", "#E8573E", "#F7F1DE", "#2F9E5A", "#F7F1DE", "#FFC93C"];
  [44, 32, 22, 14, 8, 4].forEach((r, i) => { const g = b.createRadialGradient(c - r * .4 * u, c - r * .45 * u, 1, c, c, r * u); g.addColorStop(0, KIT.shade(cols[i], .18)); g.addColorStop(1, KIT.shade(cols[i], -.08)); b.fillStyle = g; b.beginPath(); b.arc(c, c, r * u, 0, 7); b.fill(); b.strokeStyle = "rgba(60,40,20,.4)"; b.lineWidth = 2; b.stroke(); });
  b.save(); b.beginPath(); b.arc(c, c, 44 * u, 0, 7); b.clip(); for (let i = 0; i < 2600; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * 44 * u; b.fillStyle = R() < .5 ? "rgba(80,50,15,.12)" : "rgba(255,255,255,.14)"; b.fillRect(c + Math.cos(a) * d, c + Math.sin(a) * d, 3, 1.6); } b.restore();
  b.font = "700 " + Math.round(3.6 * u) + "px Mulish,sans-serif"; b.textAlign = "center"; b.textBaseline = "middle"; [[38, 1], [27, 2], [18, 4], [11, 6], [6, 8]].forEach(([r, n], i) => { b.fillStyle = i === 1 || i === 3 ? "rgba(255,255,255,.9)" : "rgba(59,42,26,.65)"; b.fillText(String(n), c + r * u, c); b.fillText(String(n), c - r * u, c); });
}
const line = (x0, y0, x1, y1, w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w * S * cam.z; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(px(x0), py(y0)); ctx.lineTo(px(x1), py(y1)); ctx.stroke(); };
const blob = (x, y, rx, ry, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(px(x), py(y), rx * S * cam.z, ry * S * cam.z, 0, 0, 7); ctx.fill(); };
function face(x, y, size, turn) { if (!faceCv) buildFace(); const q = 48 * size / 10 * S * cam.z; ctx.save(); ctx.translate(px(x), py(y)); if (turn) ctx.rotate(turn); ctx.drawImage(faceCv, -q, -q, q * 2, q * 2); ctx.restore(); }
function sign(x, y, text) {
  const z = S * cam.z; line(x, y, x, y + 13, 1.2, "#8E6238"); ctx.fillStyle = "#FFF6E0"; ctx.strokeStyle = "#8E6238"; ctx.lineWidth = .7 * z; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(px(x - 9), py(y - 5), 18 * z, 8.4 * z, 1.6 * z) : ctx.rect(px(x - 9), py(y - 5), 18 * z, 8.4 * z); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#3B2A1A"; ctx.font = "800 " + Math.max(10, 5 * z).toFixed(1) + "px Mulish,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, px(x), py(y - .7));
}
const BALLOON_COLORS = ["#2F7DDB", "#FFC93C", "#F25BA6"];
function drawBalloon(x, y, r, c, pts, now, i) {
  const z = S * cam.z; ctx.strokeStyle = "rgba(90,60,30,.6)"; ctx.lineWidth = Math.max(1, .4 * z); ctx.beginPath(); ctx.moveTo(px(x), py(y + r)); ctx.quadraticCurveTo(px(x + 3), py((y + r + BASE) / 2), px(x - 1), py(BASE - 10 + i * -9)); ctx.stroke();
  const g = ctx.createRadialGradient(px(x - r * .35), py(y - r * .4), r * .1 * z, px(x), py(y), r * z); g.addColorStop(0, KIT.shade(c, .55)); g.addColorStop(.5, c); g.addColorStop(1, KIT.shade(c, -.22)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px(x), py(y), r * z, 0, 7); ctx.fill();
  ctx.fillStyle = KIT.shade(c, -.25); ctx.beginPath(); ctx.moveTo(px(x), py(y + r - .4)); ctx.lineTo(px(x - 1.4), py(y + r + 2)); ctx.lineTo(px(x + 1.4), py(y + r + 2)); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(px(x - r * .4), py(y - r * .45), r * .16 * z, r * .28 * z, .6, 0, 7); ctx.fill();
  ctx.font = Math.max(11, r * .9 * z).toFixed(1) + "px 'Titan One',sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(59,42,26,.45)"; ctx.strokeText(String(pts), px(x), py(y + .6)); ctx.fillStyle = "#fff"; ctx.fillText(String(pts), px(x), py(y + .6));
}
function drawTarget(now, r, T) {
  if (isRush(r)) { drawRush(now, r); return; }
  const z = S * cam.z, k = r.size / 10, sh = "rgba(30,60,20,.26)";
  if (r.kind === "ring") {
    blob(3, BASE + 3, 44 * k, 4.4, sh); line(0, -16, 4, BASE + 5, 2.4, "#7A5230"); [-1, 1].forEach(d => line(d * 24 * k, 8, d * 36 * k, BASE + 2, 3, "#8E6238")); face(0, 0, r.size); sign(-46, 44, r.range + " m");
  } else if (r.kind === "swing") {
    [-1, 1].forEach(d => { line(d * 57, BASE + 4, d * 47, -56, 3, "#7A5230"); line(d * 37, BASE - 2, d * 47, -56, 2.4, "#8E6238"); }); line(-52, -56, 52, -56, 3.6, "#9A6A3A"); blob(T.x, BASE + 3, 30 * k, 3.4, sh);
    [-1, 1].forEach(d => line(d * 14, -56, T.x + d * 17 * k, T.y - 40 * k, .9, "#E9D9AE")); face(T.x, T.y, r.size, -T.x / 190); sign(-44, 60, r.range + " m");
  } else if (r.kind === "cart") {
    line(-75, BASE + 3, 75, BASE + 3, 1.2, "rgba(110,80,45,.7)"); line(-75, BASE + 7, 75, BASE + 7, 1.6, "rgba(110,80,45,.7)"); blob(T.x, BASE + 7, 34, 3.4, sh);
    line(T.x, -4, T.x, 40, 2.6, "#7A5230"); face(T.x, T.y, r.size); const y = 37; ctx.fillStyle = "#C8543B"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(px(T.x - 28), py(y), 56 * z, 9 * z, 2 * z) : ctx.rect(px(T.x - 28), py(y), 56 * z, 9 * z); ctx.fill(); ctx.fillStyle = "rgba(255,240,210,.8)"; ctx.fillRect(px(T.x - 26), py(y + 3.6), 52 * z, 1.2 * z);
    [-1, 1].forEach(d => { const wx = T.x + d * 18, wy = BASE + 1, a = T.x / 6.5; blob(wx, wy, 6.5, 6.5, "#5C3D22"); blob(wx, wy, 5, 5, "#E9C98A"); for (let i = 0; i < 3; i++) line(wx - Math.cos(a + i * 1.047) * 5, wy - Math.sin(a + i * 1.047) * 5, wx + Math.cos(a + i * 1.047) * 5, wy + Math.sin(a + i * 1.047) * 5, 1, "#7A5230"); blob(wx, wy, 1.5, 1.5, "#5C3D22"); });
    sign(-44, 64, r.range + " m");
  } else if (r.kind === "balloons") {
    const popped = scene.popped || []; Sim.balloons(r).map((b, i) => [b, i]).reverse().forEach(([b, i]) => {
      const fy = BASE - 10 + i * -9; blob(b.x + T.x - 1, fy + 1, 3.4 - i * .7, 1, sh);
      if (popped.includes(b.range)) { ctx.strokeStyle = "rgba(90,60,30,.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px(b.x - 1), py(fy)); ctx.quadraticCurveTo(px(b.x + 6), py(fy - 8), px(b.x + 9), py(fy + 1)); ctx.stroke(); return; }
      drawBalloon(b.x + T.x, b.y + T.y, b.r, BALLOON_COLORS[i], b.pts, now, i); sign(b.x - 1 + (b.x < 0 ? -1 : 1) * 13, fy + (i ? 4 : 12), b.range + " m");
    });
  } else {
    const [l, t, rr, bt] = Sim.APPLE.barrel, g = ctx.createLinearGradient(px(l), 0, px(rr), 0); [[0, "#7A4E28"], [.3, "#C08A4E"], [.65, "#A87038"], [1, "#6B4322"]].forEach(c => g.addColorStop(c[0], c[1]));
    blob(2, bt + 1, 22, 3.4, sh); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(px(l + 2.5), py(t)); ctx.quadraticCurveTo(px(l - 2.5), py((t + bt) / 2), px(l + 2.5), py(bt)); ctx.quadraticCurveTo(px(0), py(bt + 3.4), px(rr - 2.5), py(bt)); ctx.quadraticCurveTo(px(rr + 2.5), py((t + bt) / 2), px(rr - 2.5), py(t)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(60,35,15,.35)"; ctx.lineWidth = .6 * z; [-8, 0, 8].forEach(x => { ctx.beginPath(); ctx.moveTo(px(x), py(t + 1)); ctx.quadraticCurveTo(px(x * 1.2), py((t + bt) / 2), px(x), py(bt + 1)); ctx.stroke(); });
    [t + 7, bt - 7].forEach(y => { ctx.strokeStyle = "#5E6468"; ctx.lineWidth = 2.6 * z; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(px(l - .4), py(y)); ctx.quadraticCurveTo(px(0), py(y + 3), px(rr + .4), py(y)); ctx.stroke(); }); blob(0, t, rr - 2.6, 2.6, "#D6A266"); blob(0, t, rr - 4.4, 1.8, "#8E5C30");
    // the apple
    const a = Sim.APPLE.r, ag = ctx.createRadialGradient(px(-3), py(-3), .5 * z, px(0), py(0), a * 1.1 * z); ag.addColorStop(0, "#FF9A7E"); ag.addColorStop(.4, "#E2483A"); ag.addColorStop(1, "#A82A22"); ctx.fillStyle = ag; ctx.beginPath(); ctx.moveTo(px(0), py(-a * .72)); ctx.bezierCurveTo(px(-a * .7), py(-a * 1.35), px(-a * 1.3), py(-a * .5), px(-a * .95), py(a * .3)); ctx.bezierCurveTo(px(-a * .7), py(a * 1.05), px(-a * .2), py(a * 1.1), px(0), py(a * .92)); ctx.bezierCurveTo(px(a * .2), py(a * 1.1), px(a * .7), py(a * 1.05), px(a * .95), py(a * .3)); ctx.bezierCurveTo(px(a * 1.3), py(-a * .5), px(a * .7), py(-a * 1.35), px(0), py(-a * .72)); ctx.fill();
    line(0, -a * .7, 1.4, -a * 1.35, 1, "#6B4A2A"); ctx.fillStyle = "#5FAE4A"; ctx.beginPath(); ctx.ellipse(px(4.4), py(-a * 1.25), 3.4 * z, 1.5 * z, -.35, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(px(-3.6), py(-2.6), 1.1 * z, 2 * z, .5, 0, 7); ctx.fill();
    sign(-44, 38, r.range + " m");
  }
}

/* ---- the bow in the archer's hands. The sight ring is part of the bow, so the whole bow rises and falls with the breath. ---- */
function drawBow(now) {
  if ((!sel.active && !scene.loose) || isRush(scene.round)) return;
  const up = scene.bowUp = KIT.clamp((scene.bowUp || 0) + (sel.drawn || scene.loose ? .09 : -.09), 0, 1), e = KIT.reduced() ? (sel.drawn ? 1 : 0) : KIT.ease.out(up), u = Math.min(S, 3.4), c = scene.cross || { x: 0, y: 26 }, x = px(c.x), y = py(c.y) + (1 - e) * 74 * u, col = hue(sel.seat);
  ctx.save(); ctx.translate(x, y); if (e < 1) { ctx.translate(30 * u, 60 * u); ctx.rotate((1 - e) * .38); ctx.translate(-30 * u, -60 * u); }
  const X = 27 * u, bow = (w, st) => { ctx.strokeStyle = st; ctx.lineWidth = w * u; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X + 13 * u, -92 * u); ctx.bezierCurveTo(X + 9 * u, -70 * u, X - 5 * u, -46 * u, X, -16 * u); ctx.lineTo(X, 26 * u); ctx.bezierCurveTo(X - 5 * u, 56 * u, X + 9 * u, 80 * u, X + 13 * u, 102 * u); ctx.stroke(); };
  ctx.globalAlpha = .95; ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(X + 13 * u, -92 * u); ctx.lineTo(X + (e > .5 ? 25 : 14) * u, 34 * u); ctx.lineTo(X + 13 * u, 102 * u); ctx.stroke();
  bow(5.4, "#5C3A1E"); bow(3.8, "#A8683A"); bow(1.2, "rgba(255,215,160,.55)");
  // the grip, the glove in the player's colour, the arrow on the rest
  ctx.strokeStyle = "#3B2A1A"; ctx.lineWidth = 7 * u; ctx.beginPath(); ctx.moveTo(X, 10 * u); ctx.lineTo(X, 26 * u); ctx.stroke();
  if (!scene.loose) { ctx.strokeStyle = "#7A5230"; ctx.lineWidth = 1.6 * u; ctx.beginPath(); ctx.moveTo(X - 5 * u, 5 * u); ctx.lineTo(X + 16 * u, 40 * u); ctx.stroke(); ctx.fillStyle = "#C9CED2"; ctx.beginPath(); ctx.moveTo(X - 9 * u, -1.5 * u); ctx.lineTo(X - 3 * u, 4 * u); ctx.lineTo(X - 6.4 * u, 6.6 * u); ctx.fill(); }
  const hand = ctx.createLinearGradient(X - 8 * u, 0, X + 12 * u, 0); hand.addColorStop(0, KIT.shade(col, .25)); hand.addColorStop(1, KIT.shade(col, -.25)); ctx.fillStyle = hand; ctx.strokeStyle = "rgba(59,42,26,.45)"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(X + 5 * u, 12 * u); ctx.bezierCurveTo(X + 16 * u, 14 * u, X + 26 * u, 40 * u, X + 44 * u, 70 * u); ctx.lineTo(X + 150 * u, 260 * u); ctx.lineTo(X + 112 * u, 280 * u); ctx.lineTo(X + 24 * u, 80 * u); ctx.bezierCurveTo(X + 14 * u, 56 * u, X + 8 * u, 34 * u, X + 2 * u, 30 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(X - 1.6 * u, (13.4 + i * 4.4) * u, 5.4 * u, 2.5 * u, -.1, 0, 7); ctx.fill(); ctx.stroke(); }
  // the sight: a ring on a short arm, and round it the breath
  ctx.globalAlpha = e; ctx.strokeStyle = "#4A5054"; ctx.lineWidth = 1.7 * u; ctx.beginPath(); ctx.moveTo(X, 0); ctx.lineTo(8.6 * u, 0); ctx.stroke();
  const b = scene.breath || { part: "still", lift: 0 }, still = b.part === "still" && sel.drawn;
  if (still) { ctx.fillStyle = "rgba(255,214,90,.28)"; ctx.beginPath(); ctx.arc(0, 0, 13.4 * u, 0, 7); ctx.fill(); }
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.9 * u; ctx.beginPath(); ctx.arc(0, 0, 8.4 * u, 0, 7); ctx.stroke(); ctx.strokeStyle = "#3B2A1A"; ctx.lineWidth = 1.6 * u; ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.7 * u; ctx.beginPath(); ctx.arc(0, 0, 12.4 * u, 0, 7); ctx.stroke();
  ctx.strokeStyle = still ? "#FFB800" : "#2F7DDB"; ctx.lineWidth = (still ? 2.6 : 1.9) * u; ctx.beginPath(); ctx.arc(0, 0, 12.4 * u, -1.571, -1.571 + (still ? 6.283 : Math.max(.02, b.lift) * 6.283)); ctx.stroke();
  ctx.strokeStyle = "#3B2A1A"; ctx.lineWidth = 1.4; ctx.beginPath(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { ctx.moveTo(d[0] * 3 * u, d[1] * 3 * u); ctx.lineTo(d[0] * 7.6 * u, d[1] * 7.6 * u); }); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, 0, 1.9 * u, 0, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 1.3 * u, 0, 7); ctx.fill();
  ctx.restore();
  if (sel.drawn && sel.held > Sim.TIRED) { const k = (sel.held - Sim.TIRED) / Sim.TIRED * .4, v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .7); v.addColorStop(0, "rgba(80,20,10,0)"); v.addColorStop(1, "rgba(80,20,10," + k.toFixed(3) + ")"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
}
/* your own arrow leaves the bow and gets small. Where it lands stays a secret until everyone has let go. */
function drawLoose(now) {
  const l = scene.loose; if (!l) return; const k = (now - l.t) / l.ms; if (k >= 1) { scene.loose = null; return; }
  const e = KIT.ease.out(k), sx = px(l.x) + 20 * S * (1 - e), sy = py(l.y) + 40 * S * (1 - e) - Math.sin(k * 3.14) * 12; ctx.save(); ctx.globalAlpha = 1 - k * k; drawArrow(sx, sy, hue(l.seat), 0, 2.2 - 1.7 * e, 1 - k * k); ctx.restore();
}
