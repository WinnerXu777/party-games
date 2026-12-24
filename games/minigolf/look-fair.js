/* Putt Garden, second place: the Night Fair, and the moving parts of the newer holes (pipe, drawbridge, loop, ice, second cup). Drawing only, for look.js:
   nothing here decides where a ball goes. Everything is in course units on a canvas that look.js has already set up. */
(function (root) {
"use strict";
const TAU = 6.28319;
const disc = (x, px, py, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); };
const oval = (x, px, py, rx, ry, col, a) => { x.fillStyle = col; x.beginPath(); x.ellipse(px, py, rx, ry, a || 0, 0, TAU); x.fill(); };
const box = (x, px, py, w, h, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect ? x.roundRect(px, py, w, h, r) : x.rect(px, py, w, h); x.fill(); };
const glow = (x, px, py, r, rgb, a) => { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, "rgba(" + rgb + "," + a + ")"); g.addColorStop(1, "rgba(" + rgb + ",0)"); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); };
const BULBS = [["#FFE08A", "255,214,110"], ["#FF9DB4", "255,120,150"], ["#9DF0E0", "110,240,215"], ["#FFC08A", "255,160,90"]];

/* colours that look.js uses for each place */
const THEMES = {
  garden: { lawn: ["#7BD55E", "#66C04B", "#56AE3E"], stripe: "255,255,255", stripeA: .13, shade: "14,52,20", water: ["#1C6FAF", "#3A95D6", "#6FC0EC"], shore: ["#C9EAD0", "#9FD7EE"], slope: ["rgba(232,255,176,.5)", "rgba(20,84,40,.14)", "rgba(8,58,30,.56)"], arrow: "246,255,222" },
  fair: { lawn: ["#2F7F92", "#24687F", "#1B5069"], stripe: "170,240,255", stripeA: .1, shade: "5,10,34", water: ["#1C1450", "#34278C", "#5B49C4"], shore: ["#E9C6FF", "#A98BF0"], slope: ["rgba(150,235,240,.4)", "rgba(8,30,60,.18)", "rgba(6,14,48,.66)"], arrow: "255,224,130",
    rails: [{ top: "#E8524A", side: "#7E1F2B", hi: "rgba(255,214,170,.9)" }, { top: "#F2A93B", side: "#8A4A12", hi: "rgba(255,246,206,.9)" }, { top: "#B06BE0", side: "#512A7E", hi: "rgba(244,220,255,.9)" }] }
};

/* ---------- the fairground around the course ---------- */
function lantern(x, px, py, s, col) {
  glow(x, px, py, 9 * s, "255,170,80", .5); x.strokeStyle = "rgba(255,220,160,.5)"; x.lineWidth = .3; x.beginPath(); x.moveTo(px, py - 4.6 * s); x.lineTo(px, py + 4.4 * s); x.stroke();
  oval(x, px, py, 2.5 * s, 2.8 * s, col); oval(x, px, py, 1.5 * s, 2.7 * s, "rgba(255,226,140,.55)"); x.strokeStyle = "rgba(90,14,20,.4)"; x.lineWidth = .22; [-1.4, 0, 1.4].forEach(d => { x.beginPath(); x.ellipse(px, py + d * s, 2.4 * s * Math.sqrt(1 - d * d / 8), .5 * s, 0, 0, Math.PI); x.stroke(); });
  box(x, px - 1.1 * s, py - 3.2 * s, 2.2 * s, .8 * s, .2, "#6B3A12"); box(x, px - 1.1 * s, py + 2.4 * s, 2.2 * s, .8 * s, .2, "#6B3A12");
}
function tent(x, px, py, r, R) {        // a round striped canopy from above, lit from inside
  const n = 14, pal = [["#E8524A", "#FFF1DC"], ["#3F7BD9", "#FFF1DC"], ["#8E4FC9", "#FFE3A3"], ["#1FA08C", "#FFF1DC"]][(R() * 4) | 0], a0 = R();
  oval(x, px + r * .22, py + r * .34, r * 1.05, r, "rgba(4,4,24,.45)"); glow(x, px, py, r * 1.9, "255,190,110", .3);
  for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, b = a0 + (i + 1) / n * TAU, m = (a + b) / 2; x.fillStyle = pal[i % 2]; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); x.quadraticCurveTo(px + Math.cos(m) * r * 1.13, py + Math.sin(m) * r * 1.13, px + Math.cos(b) * r, py + Math.sin(b) * r); x.fill(); }
  const g = x.createRadialGradient(px - r * .3, py - r * .35, r * .1, px, py, r * 1.1); g.addColorStop(0, "rgba(255,240,200,.45)"); g.addColorStop(.6, "rgba(20,10,60,.05)"); g.addColorStop(1, "rgba(16,8,60,.45)"); disc(x, px, py, r * 1.06, g);
  disc(x, px, py, r * .13, "#FFD257"); disc(x, px - .2, py - .3, r * .05, "#FFF8DC");
}
function stall(x, px, py, a, R) {
  const col = ["#E8524A", "#F2A93B", "#1FA08C", "#8E4FC9"][(R() * 4) | 0]; x.save(); x.translate(px, py); x.rotate(a); glow(x, 0, 3, 12, "255,190,110", .4); box(x, -6 + .8, -4 + 1.4, 12, 8, .8, "rgba(4,4,24,.45)"); box(x, -6, -1, 12, 5.2, .5, "#7A4B22");
  for (let i = 0; i < 6; i++) disc(x, -4.6 + i * 1.85, 2.5, .75, ["#FF8DBA", "#FFD84D", "#9DF0E0", "#FF7A3D"][i % 4]); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#FFF1DC" : col; x.beginPath(); x.moveTo(-6 + i * 1.5, -4); x.lineTo(-4.5 + i * 1.5, -4); x.lineTo(-4.5 + i * 1.5, 0); x.arc(-5.25 + i * 1.5, 0, .75, 0, Math.PI); x.fill(); } x.restore();
}
function barrel(x, px, py) { oval(x, px + .6, py + .9, 2.2, 2, "rgba(4,4,24,.45)"); disc(x, px, py, 2, "#6E4320"); disc(x, px, py, 1.5, "#A06A35"); x.strokeStyle = "rgba(60,30,8,.6)"; x.lineWidth = .2; [-.7, 0, .7].forEach(d => { x.beginPath(); x.moveTo(px + d, py - 1.3); x.lineTo(px + d, py + 1.3); x.stroke(); }); }

/* world: the painted rectangle; free(r, near): a clear spot for something of radius r, or null; returns what the live layer needs */
function ground(x, R, world, noise, free, area) {
  const { x: X, y: Y, w: GW, h: GH } = world, g = x.createLinearGradient(X, Y, X + GW * .4, Y + GH); g.addColorStop(0, "#2B2152"); g.addColorStop(.5, "#231B47"); g.addColorStop(1, "#1A1438"); x.fillStyle = g; x.fillRect(X, Y, GW, GH);
  for (let y = Y, row = 0; y < Y + GH; y += 5.4, row++) for (let px = X - (row % 2) * 4 - R() * 2; px < X + GW;) { const w = 6 + R() * 4.5; box(x, px + .25, y + .25, w - .5, 4.9, .9, "rgba(" + (R() < .5 ? "150,130,225" : "90,80,170") + "," + (.07 + R() * .13) + ")"); px += w; }      // paving stones
  x.fillStyle = noise; x.globalAlpha = .35; x.fillRect(X, Y, GW, GH); x.globalAlpha = 1;
  const k = area, live = { wheel: null }; let p;
  if ((p = free(7, true))) stall(x, p[0], p[1], (R() - .5) * .4, R);
  for (let i = 0; i < 4 * k; i++) { const r = 8 + R() * 3; if ((p = free(r))) tent(x, p[0], p[1], r, R); }
  for (let i = 0; i < 3 * k; i++) if ((p = free(7))) stall(x, p[0], p[1], (R() - .5) * .5, R);
  for (let i = 0; i < 9 * k; i++) if ((p = free(3.6))) lantern(x, p[0], p[1], .8 + R() * .35, ["#F0503F", "#F27F2E", "#E83F6B"][(R() * 3) | 0]);
  for (let i = 0; i < 9 * k; i++) if ((p = free(2.4))) barrel(x, p[0], p[1]);
  for (let i = 0; i < 90 * k; i++) { x.save(); x.translate(X + R() * GW, Y + R() * GH); x.rotate(R() * 6); x.fillStyle = ["#FFD84D", "#FF8DBA", "#79DDB9", "#FF7A3D"][(R() * 4) | 0]; x.globalAlpha = .5; x.fillRect(0, 0, .9, .45); x.restore(); }   // confetti
  return live;
}
/* a wooden kerb just outside the rail with a string of bulbs on it. Returns the bulbs, so some of them can twinkle */
function lights(x, pts, skip) {
  let area = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }); const out = area > 0 ? 1 : -1, bulbs = [];
  x.lineJoin = "round"; const run = (w, col, dx, dy) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0] + dx, p[1] + dy) : x.moveTo(p[0] + dx, p[1] + dy)); x.closePath(); x.strokeStyle = col; x.lineWidth = w; x.stroke(); };
  run(12, "rgba(6,5,30,.4)", 1.4, 2.2); run(11, "#3A2333", .4, .9); run(10.4, "#6B4250", 0, 0); run(9.2, "#83545C", -.2, -.3); x.setLineDash([.35, 3.2]); run(10.2, "rgba(40,16,30,.5)", 0, 0); x.setLineDash([]);
  let left = 3, n = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], len = Math.hypot(ex, ey), nx = ey / len * out, ny = -ex / len * out; let d = left; for (; d < len; d += 6.4) { const px = a[0] + ex * d / len + nx * 3.5, py = a[1] + ey * d / len + ny * 3.5; if (!skip(px, py)) bulbs.push([px, py, n++ % 4]); } left = d - len; });
  x.strokeStyle = "rgba(20,8,20,.75)"; x.lineWidth = .3; bulbs.forEach((b, i) => { const c = bulbs[(i + 1) % bulbs.length]; if (Math.hypot(c[0] - b[0], c[1] - b[1]) > 11) return; x.beginPath(); x.moveTo(b[0], b[1]); x.quadraticCurveTo((b[0] + c[0]) / 2 + .5, (b[1] + c[1]) / 2 + .9, c[0], c[1]); x.stroke(); });
  bulbs.forEach(b => { glow(x, b[0], b[1], 4.6, BULBS[b[2]][1], .5); disc(x, b[0], b[1], .95, BULBS[b[2]][0]); disc(x, b[0] - .25, b[1] - .3, .35, "#FFFFFF"); });
  return bulbs;
}
function twinkle(x, bulbs, now) { bulbs.forEach((b, i) => { const k = Math.sin(now / 420 + i * 2.4); if (k > .35) glow(x, b[0], b[1], 5.5, BULBS[b[2]][1], (k - .35) * .8); }); }
function wheel(x, w, now) {             // the big wheel beyond the hole, slowly turning
  const [px, py, r] = w, a0 = now / 9000; x.save(); x.lineCap = "round"; glow(x, px, py, r * 1.15, "190,130,255", .28);
  x.strokeStyle = "rgba(214,190,255,.75)"; x.lineWidth = .7; [r, r * .72].forEach(q => { x.beginPath(); x.arc(px, py, q, 0, TAU); x.stroke(); }); x.lineWidth = .4; for (let i = 0; i < 12; i++) { const a = a0 + i / 12 * TAU; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); x.stroke(); }
  for (let i = 0; i < 12; i++) { const a = a0 + i / 12 * TAU, cx = px + Math.cos(a) * r, cy = py + Math.sin(a) * r, b = BULBS[i % 4]; glow(x, cx, cy, 5, b[1], .5); box(x, cx - 1.9, cy - 1.4, 3.8, 3.4, 1.2, b[0]); box(x, cx - 1.2, cy - .8, 2.4, 1.3, .4, "rgba(40,20,70,.7)"); }
  disc(x, px, py, 2.4, "#FFD257"); x.restore();
}
function fireworks(x, cup, now, sky) {     // over the last cup
  sky.forEach((s, i) => { const T = 2600, t = ((now + i * 870) % T) / T, turn = Math.floor((now + i * 870) / T) % 4; if (t > .75) return; const k = 1 - Math.pow(1 - t / .75, 3), b = BULBS[(i + turn) % 4]; for (let j = 0; j < 16; j++) { const a = j / 16 * TAU + i, d = s[2] * k * (j % 2 ? 1 : .66); x.globalAlpha = Math.max(0, 1 - t / .75); disc(x, s[0] + Math.cos(a) * d, s[1] + Math.sin(a) * d + t * 3, .5 + (1 - k) * .4, b[0]); } x.globalAlpha = 1; });
}

/* ---------- special places: drawn on the static layer ---------- */
function teapotUnder(x) {                // the handle and the lid's knob, outside the course
  x.lineCap = "round"; [["rgba(6,5,30,.4)", 9, 1.4, 2], ["#8FA6D8", 8, .3, .6], ["#F4F7FF", 6.6, 0, 0], ["#4C74C9", 1.4, 0, 0]].forEach(s => { x.strokeStyle = s[0]; x.lineWidth = s[1]; x.beginPath(); x.moveTo(90 + s[2], 86 + s[3]); x.bezierCurveTo(112 + s[2], 76 + s[3], 112 + s[2], 132 + s[3], 88 + s[2], 126 + s[3]); x.stroke(); }); x.lineCap = "butt";
  disc(x, 55.6, 6.8, 5.4, "rgba(6,5,30,.4)"); disc(x, 55, 5.6, 5.2, "#8FA6D8"); disc(x, 55, 5, 4.8, "#F4F7FF"); disc(x, 55, 5, 2.4, "#4C74C9"); disc(x, 53.8, 3.6, 1, "#FFFFFF");
}
function steam(x, now) { x.lineCap = "round"; [0, 1, 2].forEach(i => { const t = ((now / 3600 + i / 3) % 1); x.strokeStyle = "rgba(240,244,255," + .38 * Math.sin(t * Math.PI) + ")"; x.lineWidth = 1.6 + t * 1.4; x.beginPath(); const px = 9 + i * 3, py = 52 - t * 16; x.moveTo(px, py); x.bezierCurveTo(px - 3, py - 3, px + 3, py - 6, px + Math.sin(now / 900 + i) * 1.5, py - 9); x.stroke(); }); x.lineCap = "butt"; }
function courtyard(x, R) { x.fillStyle = "#5E6A8C"; x.fillRect(28, 28, 44, 70); for (let y = 28, r = 0; y < 98; y += 5, r++) for (let px = 28 - (r % 2) * 4; px < 72; px += 8) { const l = Math.max(28.2, px + .2), e = Math.min(71.8, px + 7.8); if (e > l) box(x, l, y + .2, e - l, 4.6, .6, ["#6F7CA2", "#6876A0", "#7785AC"][(R() * 3) | 0]); } }
function castle(x, walls, ss) {
  const seg = (w, c, lw, dx, dy) => { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.moveTo(w[0] + dx, w[1] + dy); x.lineTo(w[2] + dx, w[3] + dy); x.stroke(); };
  x.lineCap = "square"; x.save(); x.shadowColor = "rgba(4,4,24,.6)"; x.shadowBlur = 2 * ss; x.shadowOffsetX = ss; x.shadowOffsetY = 1.6 * ss; walls.forEach(w => seg(w, "#6D6788", 3.2, .4, .8)); x.restore();
  walls.forEach(w => seg(w, "#B9B4D2", 3, 0, 0)); x.lineCap = "butt"; x.setLineDash([1.5, 1.5]); walls.forEach(w => seg(w, "#E4E0F5", 3, 0, -.1)); x.setLineDash([]); walls.forEach(w => seg(w, "rgba(70,62,100,.55)", 1, 0, .1));
  [[28, 28], [72, 28], [28, 98], [72, 98]].forEach(([px, py]) => { disc(x, px + 1, py + 1.8, 5, "rgba(4,4,24,.5)"); disc(x, px, py, 4.6, "#8F89AE"); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; disc(x, px + Math.cos(a) * 3.9, py + Math.sin(a) * 3.9, .95, "#D9D4EE"); } for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#C93A46" : "#E8524A"; x.beginPath(); x.moveTo(px, py); x.arc(px, py, 3, i / 8 * TAU, (i + 1) / 8 * TAU); x.fill(); } disc(x, px, py, .8, "#FFD257"); });
}

/* ---------- parts of a hole ---------- */
function ice(x, path, b, R) {            // path(): traces the patch on x
  x.save(); path(); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 2; x.stroke(); const g = x.createLinearGradient(b[0], b[1], b[0] + b[2], b[1] + b[3]); g.addColorStop(0, "#F1FCFF"); g.addColorStop(.45, "#BFE9F7"); g.addColorStop(.55, "#DDF6FD"); g.addColorStop(1, "#9AD3EA"); x.fillStyle = g; x.fill(); x.clip();
  x.strokeStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < 9; i++) { const px = b[0] + R() * b[2], py = b[1] + R() * b[3], l = 5 + R() * 12; x.lineWidth = .4 + R() * 1.4; x.beginPath(); x.moveTo(px, py); x.lineTo(px + l * .7, py - l); x.stroke(); }
  x.strokeStyle = "rgba(70,140,180,.32)"; x.lineWidth = .22; for (let i = 0; i < 16; i++) { const px = b[0] + R() * b[2], py = b[1] + R() * b[3], r = 5 + R() * 14, a = R() * 6; x.beginPath(); x.arc(px, py, r, a, a + .9); x.stroke(); } x.restore();
}
const PIPE = ["#39C46A", "#1C7A3E", "#9CF2B4"];
function pipes(x, list) {
  list.forEach(p => {
    const d = p.dir * Math.PI / 180, [ix, iy] = p.in, [ox, oy] = p.out; x.setLineDash([1.6, 2.4]); x.lineWidth = 1.5; x.strokeStyle = "rgba(156,242,180,.3)"; x.beginPath(); x.moveTo(ix, iy); x.lineTo(ox, oy); x.stroke(); x.setLineDash([]);    // where it leads
    disc(x, ix + .7, iy + 1.1, p.r + 1.4, "rgba(4,10,24,.45)"); disc(x, ix, iy, p.r + 1.1, PIPE[1]); disc(x, ix - .15, iy - .25, p.r + .8, PIPE[0]); x.strokeStyle = PIPE[2]; x.lineWidth = .5; x.beginPath(); x.arc(ix, iy, p.r + .6, 3.5, 5.2); x.stroke();
    const g = x.createRadialGradient(ix, iy + .8, 0, ix, iy, p.r); g.addColorStop(0, "#010805"); g.addColorStop(1, "#0F3A20"); disc(x, ix, iy, p.r - .3, g);
    x.save(); x.translate(ox, oy); x.rotate(d); box(x, -6.4, -2.4, 6.6, 5.8, 1, "rgba(4,10,24,.4)"); box(x, -6.6, -2.6, 6, 5.2, .8, PIPE[0]); box(x, -6.6, .8, 6, 1.8, .8, PIPE[1]); box(x, -1.6, -3.3, 2.4, 6.6, .7, PIPE[1]); box(x, -1.6, -3.3, 1.7, 6.2, .7, PIPE[0]); box(x, -6, -2, 4, .7, .3, PIPE[2]);
    x.fillStyle = "rgba(156,242,180,.75)"; [4, 7.4].forEach(q => { x.beginPath(); x.moveTo(q, -1.5); x.lineTo(q + 2, 0); x.lineTo(q, 1.5); x.lineTo(q + .6, 0); x.fill(); }); x.restore();
  });
}
function deck(x, d, k, planks) {         // k: 1 lies flat over the water, 0 stands up at its far end
  const [px, py, w, h] = d.area, y1 = py, len = h * (.16 + .84 * k); if (k > .02) { x.fillStyle = "rgba(6,5,30," + .35 * k + ")"; x.fillRect(px + 1, y1 + 1.4, w, len); }
  x.save(); x.beginPath(); x.rect(px, y1, w, len); x.clip(); x.translate(0, y1); x.scale(1, len / h); planks(x, [px, 0, w, h], false); x.restore(); if (k < .98) { x.fillStyle = "rgba(20,8,20," + .4 * (1 - k) + ")"; x.fillRect(px, y1, w, len); box(x, px - .3, y1 + len - 1, w + .6, 1.6, .4, "#8A5A2C"); }
  x.strokeStyle = "#D8C9A0"; x.lineWidth = .5; [px + .4, px + w - .4].forEach(q => { x.beginPath(); x.moveTo(q, y1 - 2.5); x.lineTo(q, y1 + len); x.stroke(); });
  const ok = k > .5; [px - 2.4, px + w + 2.4].forEach(q => { disc(x, q + .4, py + h + 2.3, 1.9, "rgba(4,4,24,.45)"); disc(x, q, py + h + 1.6, 1.8, "#3A2333"); if (x.createRadialGradient) glow(x, q, py + h + 1.6, 5, ok ? "110,255,150" : "255,90,80", .5); disc(x, q, py + h + 1.6, 1.15, ok ? "#7CFFA0" : "#FF6A5E"); });       // lamps: green down, red up
}
/* the track in the loop's own frame (lane along x): in, once round a circle beside the lane, out at the far end */
function trackPts(l, d) {
  const R0 = Math.min(5.6, d * .36), cy = -l.half - 1.4, pts = [[0, 0], [d * .3, -.2]]; for (let i = 0; i <= 28; i++) { const w = Math.PI * .62 - i / 28 * (TAU + Math.PI * .24); pts.push([d / 2 + Math.cos(w) * R0 * 1.02, cy + Math.sin(w) * R0]); }
  return pts.concat([[d * .7, -.2], [d, 0]]);
}
/* where a ball on that track is, in course units, after the share t of its length */
function onTrack(l, t) {
  const ex = l.out[0] - l.in[0], ey = l.out[1] - l.in[1], d = Math.hypot(ex, ey), p = trackPts(l, d), len = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = t * len.reduce((a, b) => a + b, 0), i = 0;
  while (i < len.length - 1 && s > len[i]) s -= len[i++]; const f = Math.min(1, s / len[i]), u = p[i][0] + (p[i + 1][0] - p[i][0]) * f, v = p[i][1] + (p[i + 1][1] - p[i][1]) * f;
  return [l.in[0] + (u * ex - v * ey) / d, l.in[1] + (u * ey + v * ex) / d];
}
function loops(x, list) {                 // the ride curls over the rail on one side
  list.forEach(l => {
    const d = Math.hypot(l.out[0] - l.in[0], l.out[1] - l.in[1]), a = Math.atan2(l.out[1] - l.in[1], l.out[0] - l.in[0]); x.save(); x.translate(l.in[0], l.in[1]); x.rotate(a);
    box(x, 0, -l.half + .4, d, l.half * 2 - .8, .6, "#5A2A6E"); for (let q = 1; q < d; q += 2.4) box(x, q, -l.half + .4, .8, l.half * 2 - .8, .2, "rgba(255,255,255,.1)");                      // the closed lane under the loop
    const pts = trackPts(l, d);
    const curve = (a, b) => { const q = pts.slice(a, b); x.beginPath(); x.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length - 1; i++) x.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); x.lineTo(q[q.length - 1][0], q[q.length - 1][1]); x.stroke(); }; x.lineJoin = "round"; x.lineCap = "round";
    x.save(); x.translate(1.1, 1.8); x.strokeStyle = "rgba(4,4,24,.45)"; x.lineWidth = 3.8; curve(0, pts.length); x.restore();
    [[0, 18], [15, pts.length]].forEach(([a, b]) => { [["#7A1A30", 3.9], ["#FF5F6D", 3.2], ["#FFE9D6", 1.7]].forEach(s => { x.strokeStyle = s[0]; x.lineWidth = s[1]; curve(a, b); }); x.setLineDash([.45, 1.7]); x.lineCap = "butt"; x.strokeStyle = "rgba(120,20,50,.7)"; x.lineWidth = 2.6; curve(a, b); x.setLineDash([]); x.lineCap = "round"; }); x.lineCap = "butt";
    x.fillStyle = "#FFD84D"; [-9, -6, -3].forEach((q, i) => { x.globalAlpha = .45 + i * .25; x.beginPath(); x.moveTo(q - 1.2, -3.4); x.lineTo(q + 1.4, 0); x.lineTo(q - 1.2, 3.4); x.lineTo(q - 2.4, 3.4); x.lineTo(q + .2, 0); x.lineTo(q - 2.4, -3.4); x.fill(); }); x.globalAlpha = 1;       // speed marks: come in fast
    x.fillStyle = "#FFD257"; x.fillRect(d - .8, -l.half + .3, .9, l.half * 2 - .6); x.restore();
  });
}
function drum(x, px, py, r, k) {         // a fairground drum from above; k: just hit, 1 to 0
  oval(x, px + r * .14, py + r * .3, r * 1.04, r, "rgba(4,4,24,.45)"); disc(x, px, py + r * .12, r, "#7E1F2B"); disc(x, px, py, r, "#E8524A"); const n = Math.max(8, Math.round(r * 2.4));
  for (let i = 0; i < n; i++) { const a = i / n * TAU; disc(x, px + Math.cos(a) * r * .87, py + Math.sin(a) * r * .87, r * .085, "#FFD257"); }
  disc(x, px, py, r * .74, "#C9B48A"); const g = x.createRadialGradient(px - r * .2, py - r * .25, 0, px, py, r * .7); g.addColorStop(0, "#FFFDF3"); g.addColorStop(1, "#F3E3BF"); disc(x, px, py, r * .69, g); x.strokeStyle = "rgba(160,120,60,.45)"; x.lineWidth = r * .045; x.beginPath(); x.arc(px, py, r * .34, 0, TAU); x.stroke();
  if (k > 0) { x.strokeStyle = "rgba(255,226,140," + k + ")"; x.lineWidth = .7; [1.15, 1.5].forEach(q => { x.beginPath(); x.arc(px, py, r * (q + (1 - k) * .5), 0, TAU); x.stroke(); }); }
}
root.PuttFair = { drum, THEMES, BULBS, disc, oval, glow, ground, lights, twinkle, wheel, fireworks, teapotUnder, steam, courtyard, castle, ice, pipes, deck, loops, onTrack };
})(window);
