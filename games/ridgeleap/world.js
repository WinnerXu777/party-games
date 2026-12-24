/* Ridge Leap: the world. The sky goes from dawn to day to dusk to night as the bird gets farther (and round again after 600 m), the islands change
   colour with it, and this file draws the special things of sim.js: sinking islands, mushrooms and wind rings. Uses the page's globals. */
"use strict";
const SKYS = [[0, "#241A44", "#6E4583", "#E98276", "#FFC197", .35], [120, "#2F86CC", "#74BEE8", "#BDE6F3", "#FFF1D0", 0], [185, "#2F86CC", "#74BEE8", "#BDE6F3", "#FFF1D0", 0], [260, "#3B2A6B", "#A24C86", "#F2784F", "#FFC46B", .15], [350, "#0B1030", "#1B2250", "#39397A", "#6A5590", 1], [480, "#0B1030", "#1B2250", "#39397A", "#6A5590", 1], [600, "#241A44", "#6E4583", "#E98276", "#FFC197", .35]];
const LAND = [["#56BFAE", "#7BD8C8", "#A8EBDD", "#DDFBF3", "#3FA896"], ["#5FAE4A", "#86CF62", "#B9E88F", "#EDFBD0", "#4B9139"], ["#D1803A", "#EFA651", "#FBCB7C", "#FFF0C8", "#B0662A"], ["#4C74B8", "#6E9ADB", "#A3C6F2", "#E3F0FF", "#3C5F9E"]];      // grass lip, grass, light, perfect zone, blades: mint, meadow, autumn, moonlight
const landOf = x => LAND[Math.floor(Math.max(0, x) / 120) % 5 % 4];
const mixH = (a, b, k) => { const p = hex2(a), q = hex2(b); return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
function skyAt(x) { const d = ((x % 600) + 600) % 600; let i = 0; while (i < SKYS.length - 2 && SKYS[i + 1][0] <= d) i++; const a = SKYS[i], b = SKYS[i + 1], k = (d - a[0]) / (b[0] - a[0]); return { d, c: [1, 2, 3, 4].map(j => mixH(a[j], b[j], k)), night: a[5] + (b[5] - a[5]) * k }; }
let skyNow = null;
function drawSky(t) {
  const S = skyNow = skyAt(Math.max(0, camX)), d = S.d, sky = g.createLinearGradient(0, 0, 0, H); [0, .42, .74, 1].forEach((p, i) => sky.addColorStop(p, S.c[i])); g.fillStyle = sky; g.fillRect(-10, -10, W + 20, H + 20);
  if (S.night > .05) for (let i = 0; i < 60; i++) { const x = hash(i * 3 + 1) * W, y = hash(i * 5 + 2) * H * .56, tw = reduced ? .8 : .6 + .4 * Math.sin(t * (1 + hash(i) * 2) + i), z = 1 + hash(i * 7) * 1.5; g.fillStyle = "rgba(255,248,232," + (Math.min(1, S.night) * tw * (1 - y / (H * .62))).toFixed(3) + ")"; g.fillRect(x, y, z, z); }
  if (S.night > .6) { const a = (S.night - .6) * .8; for (let b = 0; b < 3; b++) { const gr = g.createLinearGradient(0, H * .06, 0, H * .46); gr.addColorStop(0, "rgba(120,255,214,0)"); gr.addColorStop(.6, ["rgba(110,240,200,", "rgba(150,170,255,", "rgba(220,140,255,"][b] + (a * .5).toFixed(3) + ")"); gr.addColorStop(1, "rgba(120,255,214,0)"); g.fillStyle = gr; g.beginPath(); for (let i = 0; i <= 12; i++) g.lineTo(i / 12 * W, H * (.12 + b * .05) + Math.sin(i * .7 + b * 2 + (reduced ? 0 : t * .3)) * H * .04); for (let i = 12; i >= 0; i--) g.lineTo(i / 12 * W, H * (.36 + b * .05) + Math.sin(i * .5 + b + (reduced ? 0 : t * .24)) * H * .05); g.fill(); } }      // northern lights
  const arc = (a, b) => (d - a) / (b - a), sunK = d > 540 ? arc(540, 600) * .08 : .08 + arc(0, 300) * .92, sr = Math.max(18, W * .075);
  if (d < 305 || d > 540) { const sx = W * (.86 - .66 * sunK), sy = H * (.86 - .72 * Math.sin(Math.PI * Math.min(1, .12 + sunK * .88))) , low = Math.abs(sunK - .5) * 2;
    const gl = g.createRadialGradient(sx, sy, sr * .5, sx, sy, W * .6); gl.addColorStop(0, "rgba(255,240,190,.8)"); gl.addColorStop(.25, low > .5 ? "rgba(255,190,120,.34)" : "rgba(255,248,214,.3)"); gl.addColorStop(1, "rgba(255,190,120,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    const disc = g.createRadialGradient(sx - sr * .3, sy - sr * .3, 2, sx, sy, sr); disc.addColorStop(0, "#FFFBE6"); disc.addColorStop(1, mix("#FFE48A", "#FFA25E", low)); g.fillStyle = disc; g.beginPath(); g.arc(sx, sy, sr, 0, 6.3); g.fill(); }
  if (d > 300 && d < 560) { const k = arc(300, 560), mx = W * (.84 - .6 * k), my = H * (.62 - .46 * Math.sin(Math.PI * Math.min(1, k * .9 + .1))); const gl = g.createRadialGradient(mx, my, sr * .5, mx, my, sr * 5); gl.addColorStop(0, "rgba(214,226,255,.5)"); gl.addColorStop(1, "rgba(214,226,255,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H); g.fillStyle = "#F4F1E4"; g.beginPath(); g.arc(mx, my, sr * .9, 0, 6.3); g.fill(); g.fillStyle = "rgba(170,170,200,.4)"; for (const [a, b, r] of [[-.3, -.2, .2], [.25, .15, .26], [-.1, .45, .14]]) { g.beginPath(); g.arc(mx + a * sr, my + b * sr, r * sr, 0, 6.3); g.fill(); } }
  const pan = par => reduced ? 0 : camX * PPM * par;
  for (let i = 0; i < 6; i++) {                                                 // far islands: some carry trees, some a tower or a windmill
    const span = W + 320, x = (((i * 197 + hash(i + 70) * 140) - pan(.06)) % span + span) % span - 160, y = H * (.44 + .1 * hash(i + 90)), w = 70 + hash(i + 33) * 80, q = 26 + hash(i + 8) * 30, kind = i % 3;
    g.fillStyle = mixH(S.c[1], S.c[0], .35); g.globalAlpha = .75; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.quadraticCurveTo(x + w * .8, y + q * .6, x + w * .45, y + q); g.quadraticCurveTo(x + w * .2, y + q * .5, x, y); g.fill();
    if (kind) for (let k = 0; k < 3; k++) { const tx = x + w * (.2 + .3 * k + .1 * hash(i * 9 + k)), th = 8 + hash(i * 4 + k) * 9; g.beginPath(); g.moveTo(tx - 4, y + 1); g.lineTo(tx, y - th); g.lineTo(tx + 4, y + 1); g.fill(); }
    if (kind !== 1) { const tx = x + w * .5; g.beginPath(); g.moveTo(tx - 6, y + 1); g.lineTo(tx - 4, y - 24); g.lineTo(tx, y - 31); g.lineTo(tx + 4, y - 24); g.lineTo(tx + 6, y + 1); g.fill(); if (!kind) { g.save(); g.translate(tx, y - 24); g.rotate(reduced ? .4 : t * .5 + i); g.fillRect(-14, -1.5, 28, 3); g.fillRect(-1.5, -14, 3, 28); g.restore(); } if (S.night > .4) { g.fillStyle = "#FFD98A"; g.fillRect(tx - 1.5, y - 18, 3, 4); } }
    g.globalAlpha = 1;
  }
  [[.03, 5, .07, .22, .55, .34], [.1, 4, .2, .42, .85, .46], [.2, 3, .52, .7, 1.15, .58]].forEach(([par, n, y0, y1, sc, al], L) => { for (let i = 0; i < n; i++) { const span = W + 260, drift = reduced ? 0 : t * (4 + L * 3), x = (((i * (W + 260) / n + hash(i + L * 20) * 90) - pan(par) - drift) % span + span) % span - 130, y = H * (y0 + (y1 - y0) * hash(i * 7 + L)); cloud(x, y, sc * (.8 + .4 * hash(i + L * 9)), al * (1 - S.night * .45)); } });
  if (!reduced && d > 90 && d < 230) for (let i = 0; i < 4; i++) { const span = W + 80, x = W + 40 - (hash(i) * span + t * 16 + i * 14) % span, y = H * (.16 + .05 * i) + Math.sin(t + i) * 5, f = Math.sin(t * 7 + i * 2) * 3; g.strokeStyle = "rgba(40,60,90,.6)"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x - 7, y - f); g.quadraticCurveTo(x - 3, y - 3, x, y); g.quadraticCurveTo(x + 3, y - 3, x + 7, y - f); g.stroke(); }      // birds by day
  if (!reduced && S.night > .7) for (let i = 0; i < 12; i++) { const x = (((hash(i * 3) * (W + 40) - camX * PPM * .5) % (W + 40)) + W + 40) % (W + 40) - 20, y = H * (.45 + hash(i * 5) * .4) + Math.sin(t * 1.3 + i) * 12, a = .4 + .6 * Math.abs(Math.sin(t * 1.7 + i * 1.3)); g.fillStyle = "rgba(255,240,150," + (a * .3).toFixed(3) + ")"; g.beginPath(); g.arc(x, y, 6, 0, 6.3); g.fill(); g.fillStyle = "rgba(255,248,190," + a.toFixed(3) + ")"; g.beginPath(); g.arc(x, y, 1.8, 0, 6.3); g.fill(); }      // fireflies
}
function cloud(x, y, s, a) {
  const S = skyNow, P = [[0, 0, 1], [.75, -.4, .85], [1.5, -.05, .95], [-.75, .1, .7], [2.2, .2, .6]], r = 13 * s, rgba = (h, al) => "rgba(" + hex2(h).join(",") + "," + al.toFixed(3) + ")";
  g.fillStyle = rgba(mixH(S.c[1], "#8890B8", .3), a * .55); g.beginPath(); for (const [dx, dy, k] of P) { g.moveTo(x + dx * r + k * r, y + dy * r + 4); g.arc(x + dx * r, y + dy * r + 4, k * r, 0, 6.3); } g.fill();
  g.fillStyle = rgba(mixH(S.c[3], "#FFFFFF", S.night > .5 ? .1 : .65), a); g.beginPath(); for (const [dx, dy, k] of P) { g.moveTo(x + dx * r + k * r, y + dy * r); g.arc(x + dx * r, y + dy * r, k * r, 0, 6.3); } g.fill();
}
/* how far down an island is drawn: the one under the bird follows the run, those behind it have gone all the way */
const topNow = i => LeapSim.topOf(run, course, i);
/* something that grows on an island, standing behind the bird: blossom, palm, maple or a crystal lamp, by the stretch of sky */
function drawDecor(it, i, t) {
  if (it.w < 5 || it.k) return; const y = wy(topNow(i)) - 4, sty = LAND.indexOf(landOf(it.x)), sw = reduced ? 0 : Math.sin(t * 1.2 + i) * 2;
  for (const [f, sc] of [[.1, 1], [.9, .75]]) { if (hash(i * 7 + f * 100) < .3) continue; const x = wx(it.x + it.w * f), h = PPM * 1.9 * sc * (.85 + .3 * hash(i * 3 + f * 10)); g.lineCap = "round"; g.strokeStyle = sty === 3 ? "#4A4478" : "#6B4238"; g.lineWidth = Math.max(3, h * .09);
    if (sty === 1) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + h * .05, y - h * .6, x + h * .2 + sw, y - h); g.stroke(); g.strokeStyle = "#4F9E45"; g.lineWidth = h * .075; for (let q = 0; q < 6; q++) { const a = -Math.PI + q * Math.PI / 5; g.beginPath(); g.moveTo(x + h * .2 + sw, y - h); g.quadraticCurveTo(x + h * .2 + sw + Math.cos(a) * h * .3, y - h + Math.sin(a) * h * .26, x + h * .2 + sw + Math.cos(a) * h * .5, y - h + Math.sin(a) * h * .16 + h * .16); g.stroke(); } continue; }
    if (sty === 3) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h * .5); g.stroke(); const gl = g.createRadialGradient(x, y - h * .72, 2, x, y - h * .72, h * .8); gl.addColorStop(0, "rgba(160,240,255,.55)"); gl.addColorStop(1, "rgba(160,240,255,0)"); g.fillStyle = gl; g.beginPath(); g.arc(x, y - h * .72, h * .8, 0, 6.3); g.fill(); g.fillStyle = "#BDF4FF"; g.strokeStyle = "#5AA9D6"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y - h * 1.02); g.lineTo(x + h * .16, y - h * .76); g.lineTo(x, y - h * .46); g.lineTo(x - h * .16, y - h * .76); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(x, y - h * 1.02); g.lineTo(x - h * .16, y - h * .76); g.lineTo(x - h * .03, y - h * .76); g.fill(); continue; }
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + h * .06, y - h * .4, x + sw * .5, y - h * .62); g.moveTo(x, y - h * .36); g.lineTo(x + h * .2, y - h * .58); g.stroke(); const c = sty === 0 ? ["#E889AE", "#F7AFC9", "#FFD6E3"] : ["#C2432E", "#E8693A", "#F79A4C"]; [[0, .72, .34], [.24, .64, .24], [-.24, .62, .24], [.08, .92, .24]].forEach(([dx, dy, r], q) => { g.fillStyle = c[Math.min(1, q % 2)]; g.beginPath(); g.arc(x + dx * h + sw * .6, y - dy * h, r * h, 0, 6.3); g.fill(); }); g.fillStyle = c[2]; for (let q = 0; q < 7; q++) { g.beginPath(); g.arc(x + (hash(i * 5 + q) - .5) * h * .8 + sw * .6, y - h * (.55 + hash(i * 9 + q) * .45), h * .045, 0, 6.3); g.fill(); }
    if (!reduced) for (let q = 0; q < 2; q++) { const k = (t * .35 + hash(i + q * 3)) % 1; g.globalAlpha = 1 - k; g.beginPath(); g.ellipse(x + (hash(q + i) - .3) * h + k * 16, y - h * .6 * (1 - k), 2.6, 1.5, k * 9, 0, 6.3); g.fill(); g.globalAlpha = 1; }
  }
}
/* an island that sinks: a slab of cracked stone on a balloon of cloud, shaking once you are on it */
function sinkMarks(it, i, x0, x1, y, t) {
  const on = i === run.last && run.on === i, sh = on && !reduced ? Math.sin(t * 60) * 1.4 : 0; g.save(); g.translate(sh, 0); g.strokeStyle = "rgba(60,30,60,.55)"; g.lineWidth = 2; g.lineCap = "round"; g.lineJoin = "round";
  for (let q = 0; q < Math.max(2, Math.round((x1 - x0) / 60)); q++) { const x = x0 + (x1 - x0) * (.14 + q * .3); if (x > x1 - 8) break; g.beginPath(); g.moveTo(x, y - 4); g.lineTo(x + 5, y + 4); g.lineTo(x - 2, y + 10); g.lineTo(x + 5, y + 19); g.stroke(); }
  for (const f of [.13, .87]) { const x = x0 + (x1 - x0) * f, b = reduced ? 0 : Math.abs(Math.sin(t * 3 + i)) * 4; g.fillStyle = "#FF8A5B"; g.strokeStyle = "#7A3350"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 8, y - 22 + b); g.lineTo(x + 8, y - 22 + b); g.lineTo(x, y - 12 + b); g.closePath(); g.fill(); g.stroke(); }
  if (on && !reduced) for (let q = 0; q < 5; q++) { const k = (t * 1.6 + q * .2) % 1; g.globalAlpha = 1 - k; g.fillStyle = "#8E5A72"; g.fillRect(x0 + (x1 - x0) * hash(i * 3 + q), y + 26 + k * 60, 5, 5); } g.globalAlpha = 1; g.restore();
}
function drawShroom(it, i, t) {
  const x = wx(it.x + it.w / 2), y = wy(it.top), w = it.w * PPM, hit = look.bounceI === i ? Math.max(0, 1 - (performance.now() - look.bounceT) / 420) : 0, sq = reduced ? 0 : Math.sin(hit * 14) * hit * .3, night = skyNow.night;
  g.save(); g.translate(x, y); if (night > .4) { const gl = g.createRadialGradient(0, 0, 4, 0, 0, w); gl.addColorStop(0, "rgba(255,150,210,.4)"); gl.addColorStop(1, "rgba(255,150,210,0)"); g.fillStyle = gl; g.beginPath(); g.arc(0, 0, w, 0, 6.3); g.fill(); }
  const len = PPM * 3; g.fillStyle = "#5A3A5C"; g.beginPath(); g.moveTo(-w * .42, len); g.lineTo(-w * .22, len + PPM * .9); g.lineTo(w * .02, len + PPM * 1.5); g.lineTo(w * .26, len + PPM * .7); g.lineTo(w * .42, len); g.fill(); g.fillStyle = landOf(it.x)[1]; roundRect(-w * .45, len - 6, w * .9, 11, 5); g.fill(); g.fillStyle = "#F3DFC8"; g.strokeStyle = "#8A5A4A"; g.lineWidth = 2; g.beginPath(); g.moveTo(-w * .13, 8); g.quadraticCurveTo(-w * .08, len * .5, -w * .2, len); g.lineTo(w * .2, len); g.quadraticCurveTo(w * .08, len * .5, w * .13, 8); g.fill(); g.stroke(); g.fillStyle = "rgba(140,90,80,.25)"; g.beginPath(); g.moveTo(w * .02, 10); g.quadraticCurveTo(w * .03, len * .5, w * .06, len); g.lineTo(w * .2, len); g.quadraticCurveTo(w * .08, len * .5, w * .13, 8); g.fill();
  g.scale(1 + sq, 1 - sq); g.fillStyle = "#F7C9D6"; g.beginPath(); g.ellipse(0, 9, w * .47, 9, 0, 0, 6.3); g.fill(); g.strokeStyle = "rgba(170,80,110,.5)"; g.lineWidth = 1.2; for (let q = -5; q <= 5; q++) { g.beginPath(); g.moveTo(q * w * .03, 6); g.lineTo(q * w * .078, 14); g.stroke(); }
  const cap = g.createLinearGradient(0, -8, 0, 14); cap.addColorStop(0, "#FF7E9D"); cap.addColorStop(1, "#C93A68"); g.fillStyle = cap; g.strokeStyle = "#7A1F45"; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2, 7); g.quadraticCurveTo(-w * .47, -6, -w * .2, -6); g.lineTo(w * .2, -6); g.quadraticCurveTo(w * .47, -6, w / 2, 7); g.quadraticCurveTo(0, 13, -w / 2, 7); g.fill(); g.stroke(); g.fillStyle = "#FFE9F0"; for (const [dx, dy, r] of [[-.33, 1, .055], [-.12, -1, .07], [.14, 3, .05], [.33, 0, .06]]) { g.beginPath(); g.ellipse(dx * w, dy, r * w, r * w * .55, 0, 0, 6.3); g.fill(); }
  g.scale(1 / (1 + sq), 1 / (1 - sq)); g.strokeStyle = "rgba(255,240,215,.9)"; g.lineWidth = 3; g.lineCap = g.lineJoin = "round"; for (let q = 0; q < 2; q++) { const k = reduced ? q * .4 : (t * 1.2 + q * .5) % 1; g.globalAlpha = 1 - k; g.beginPath(); g.moveTo(-9, -18 - k * 22); g.lineTo(0, -26 - k * 22); g.lineTo(9, -18 - k * 22); g.stroke(); } g.globalAlpha = 1; g.restore();
}
/* a wind ring in two halves (the bird flies between them) and the stream of air that starts there */
function drawRing(w, t, front) {
  const x = wx(w.x), y = wy(w.y), ry = PPM * 1.15, rx = ry * .38; g.lineCap = "round";
  if (!front) { const x1 = wx(w.x + 15), yl = wy(w.lane + .5); for (let q = 0; q < 3; q++) { const o = (q - 1) * 9; g.strokeStyle = "rgba(225,250,255,.42)"; g.lineWidth = 2.4; g.setLineDash([26, 20]); g.lineDashOffset = reduced ? 0 : -(t * 190 + q * 15); g.beginPath(); g.moveTo(x, y + o); g.bezierCurveTo(x + PPM * 1.4, y + o, x + PPM * 1.5, yl + o, x + PPM * 3.4, yl + o); g.lineTo(x1, yl + o); g.stroke(); } g.setLineDash([]); }
  for (const [c, lw] of [["rgba(110,220,245,.35)", 13], ["#7FE3F5", 6], ["#EFFFFF", 2]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.ellipse(x, y, rx, ry, 0, front ? -Math.PI / 2 : Math.PI / 2, front ? Math.PI / 2 : Math.PI * 1.5); g.stroke(); }
  if (front && !reduced) { g.strokeStyle = "#EFFFFF"; g.lineWidth = 2.4; for (let q = 0; q < 3; q++) { const a = t * 4 + q * 2.09; g.beginPath(); g.ellipse(x, y, rx * 1.3, ry * 1.15, 0, a, a + .7); g.stroke(); } }
}
/* while the bird rides: trails behind it, and how much wind is left as a ring */
function drawRide(t) {
  if (!(run.ride > 0) || run.on >= 0) return; const x = W * SHOW_X, y = wy(run.y + .5), k = run.ride / LeapSim.RIDE, on = LeapSim.gliding(run), R = PPM * 1.15;
  if (on && !reduced) { g.strokeStyle = "rgba(235,252,255,.7)"; g.lineWidth = 2.4; g.lineCap = "round"; for (let q = 0; q < 5; q++) { const L = 30 + hash(q + Math.floor(t * 14)) * 60, yy = y + (q - 2) * 9; g.beginPath(); g.moveTo(x - 18, yy); g.lineTo(x - 18 - L, yy + Math.sin(t * 9 + q) * 3); g.stroke(); } }
  g.strokeStyle = "rgba(20,40,70,.35)"; g.lineWidth = 7; g.beginPath(); g.arc(x, y, R, 0, 6.3); g.stroke(); g.strokeStyle = k < .3 ? "#FF7A8A" : "#7FE3F5"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + k * 6.283); g.stroke();
  g.font = "800 15px 'Baloo 2', sans-serif"; g.textAlign = "center"; g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = "rgba(30,20,60,.85)"; const s = on ? "Let go to drop" : "Hold to ride!"; g.strokeText(s, x + 8, y - R - 9); g.fillStyle = "#EFFFFF"; g.fillText(s, x + 8, y - R - 9);
}
/* the spring in the middle of an island: gold coils between the flags and arrows of light going up. Land between the flags and it throws you to the clouds */
function springMarks(i, zl, zr, y, t) {
  const w = zr - zl, up = PPM * 3.6, hit = look.springI === i ? Math.max(0, 1 - (performance.now() - look.springT) / 500) : 0, beam = g.createLinearGradient(0, y - up, 0, y); beam.addColorStop(0, "rgba(255,240,170,0)"); beam.addColorStop(1, "rgba(255,226,120," + (.42 + hit * .4).toFixed(2) + ")");
  g.fillStyle = beam; g.beginPath(); g.moveTo(zl, y - 5); g.lineTo(zl - w * .06, y - up); g.lineTo(zr + w * .06, y - up); g.lineTo(zr, y - 5); g.closePath(); g.fill();
  for (let q = 0; q < 3; q++) { const k = reduced ? (q + .5) / 3 : (t * .55 + q / 3) % 1, ay = y - 14 - k * (up - 24), cx = (zl + zr) / 2, a = Math.sin(Math.PI * k); g.strokeStyle = "rgba(255,255,235," + (.9 * a).toFixed(2) + ")"; g.lineWidth = 4; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(cx - 12, ay + 7); g.lineTo(cx, ay - 4); g.lineTo(cx + 12, ay + 7); g.stroke(); }
  const h = 7 + hit * 9; g.strokeStyle = "#B8761C"; g.lineWidth = 2.4; for (let q = 0; q < 4; q++) { const cx = zl + w * (.14 + q * .24); g.beginPath(); for (let z = 0; z <= 4; z++) g.lineTo(cx + (z % 2 ? 5 : -5), y - 3 - h * z / 4); g.stroke(); }
  g.fillStyle = "#FFD166"; g.strokeStyle = "#8A5A12"; g.lineWidth = 1.8; roundRect(zl, y - 8 - h, w, 6, 3); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.7)"; g.fillRect(zl + 4, y - 7 - h, w - 8, 1.6);
}
/* a cloud you can stand on: puffs along a flat top, its perfect middle in gold */
function drawStep(h, t) {
  const x0 = wx(h.x), x1 = wx(h.x + h.w), y = wy(h.top), w = x1 - x0, n = Math.max(4, Math.round(w / 22)), night = skyNow.night > .5, sway = reduced ? 0 : Math.sin(t * 1.4 + h.x) * 1.5;
  const puffs = (dy, k, c) => { g.fillStyle = c; g.beginPath(); for (let q = 0; q <= n; q++) { const px = x0 + 6 + (w - 12) * q / n, r = (11 + 8 * hash(Math.round(h.x * 10) + q)) * k * (q && q < n ? 1 : .75); g.moveTo(px + r, y + 9 + dy); g.arc(px, y + 9 + dy, r, 0, 6.3); } g.fill(); };
  g.save(); g.beginPath(); g.rect(x0 - 30, y - 3, w + 60, 80); g.clip(); puffs(9 + sway, 1.05, night ? "rgba(96,104,168,.75)" : "rgba(196,160,206,.6)"); puffs(2 + sway * .5, 1, night ? "#C9D2F5" : "#FFFFFF"); g.restore();
  g.fillStyle = night ? "#E8ECFF" : "#FFFFFF"; roundRect(x0 - 2, y - 4, w + 4, 9, 4.5); g.fill(); g.fillStyle = "#FFDF7E"; roundRect(x0 + w * .25, y - 4, w * .5, 5, 2.5); g.fill(); g.strokeStyle = "rgba(120,90,150,.35)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, y + 5); g.lineTo(x1, y + 5); g.stroke();
}
/* the others in the room, see-through, on the same islands. A phone reports a place about once a second, so between reports they run on at the same speed,
   standing on whatever is under them and hopping over what is not */
function drawRivals(left, right) {
  look.others = 0; if (!strip.live) return;
  for (const r of riv.runners) {
    if (r.seat === strip.me || r.out || r.dnf || r.done) continue; const p = riv.at(r.seat, run.f); if (!p || p.x < left || p.x > right) continue; look.others++;
    const row = r.up ? course.hi : course.isl; let k = 0; while (k < row.length - 1 && row[k + 1].x <= p.x) k++; const a = row[k], b = row[k + 1]; let y = a.top, air = false;
    if (p.x > a.x + a.w && b) { const u = (p.x - a.x - a.w) / (b.x - a.x - a.w); y = u >= 0 && u <= 1 ? a.top + (b.top - a.top) * u + Math.sin(Math.PI * u) * 1.1 : a.top; air = true; }
    g.globalAlpha = .5; hopper(wx(p.x), wy(y), PPM * 1.25, { who: PGCrew.at(r.seat), wing: air ? -.55 : 0, pose: air ? "jump" : reduced ? "stand" : "run", phase: p.x * .3 % 1 }); g.globalAlpha = 1;
  }
}
