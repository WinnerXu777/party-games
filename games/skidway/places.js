/* Skidway: the four places a loop can be in, and everything drawn on the ground: the road with its changing width, the shortcut, the pads, ramps and snow,
   and the scenery beside it. Pure drawing: nothing here changes a run (that is sim.js). Units are the track's own; index.html sets the camera up first. */
"use strict";
const PLACES = {
  harbour: { label: "Harbour", bg: ["#10294F", "#050D22"], neon: "55,230,255", neon2: "255,159,67", ice: ["#A9DDF2", "#C4EAFB", "#D8F2FF"], glint: "150,215,255" },
  forest: { label: "Forest", bg: ["#0F3038", "#04120F"], neon: "124,242,156", neon2: "255,228,94", ice: ["#BFE9DC", "#D5F5EC", "#E6FBF6"], glint: "200,255,225" },
  city: { label: "City", bg: ["#2A1C52", "#0B0720"], neon: "255,228,94", neon2: "179,139,255", ice: ["#C7C3F2", "#D9D7FA", "#E9E8FF"], glint: "214,200,255" },
  glacier: { label: "Glacier", bg: ["#15507A", "#071B38"], neon: "160,240,255", neon2: "255,255,255", ice: ["#9FE3F7", "#C5F2FF", "#E4FBFF"], glint: "220,250,255" }
};
const placeOf = c => PLACES[c.place] || PLACES.harbour;
const groundCache = new WeakMap();
/* made once per track */
function groundOf(c) {
  let d = groundCache.get(c); if (d) return d;
  const rnd = KIT.seeded(c.seed ^ 0x2B1CE), P = c.pts, n = P.length, at = s => { const q = SkidSim.pointAt(c, s); q.nx = -q.ty; q.ny = q.tx; return q; };
  const roads = P.concat(c.cut ? c.cut.pts : []), gapTo = (x, y) => { let m = 1e9; for (const q of roads) { const dx = q[0] - x, dy = q[1] - y; m = Math.min(m, dx * dx + dy * dy); } return Math.sqrt(m); };
  /* the road as a shape `m` units wider than the real one: one four-sided piece per stretch, so a crossing simply joins up */
  const strip = (pts, w, closed, m) => {
    const path = new Path2D(), k = pts.length, nrm = pts.map((p, i) => { const a = pts[closed ? (i + k - 1) % k : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % k : Math.min(k - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
    for (let i = 0; i < (closed ? k : k - 1); i++) { const j = (i + 1) % k, a = pts[i], b = pts[j], u = w(i) + m, v = w(j) + m;
      path.moveTo(a[0] + nrm[i][0] * u, a[1] + nrm[i][1] * u); path.lineTo(b[0] + nrm[j][0] * v, b[1] + nrm[j][1] * v); path.lineTo(b[0] - nrm[j][0] * v, b[1] - nrm[j][1] * v); path.lineTo(a[0] - nrm[i][0] * u, a[1] - nrm[i][1] * u); path.closePath(); }
    return path;
  };
  const road = [3.5, 1.3, .5, 0, -.6, -1.3].map(m => strip(P, i => c.w[i], true, m)), cut = c.cut ? [1, .35, -.3].map(m => strip(c.cut.pts, () => c.cut.w, false, m)) : null;
  const posts = [], drifts = [], scratches = [], props = [], signs = [];
  for (let s = 0, k = 0; s < c.total; s += 8, k++) for (const side of [-1, 1]) { const q = at(s), o = q.w + 1.4, x = q.x + q.nx * o * side, y = q.y + q.ny * o * side; if (gapTo(x, y) > q.w + .2 && !(c.cut && nearCut(x, y))) posts.push({ x, y, nx: q.nx * side, ny: q.ny * side, k: k + (side > 0 ? 1 : 0) }); }
  function nearCut(x, y) { return c.cut.pts.some(p => Math.hypot(p[0] - x, p[1] - y) < c.cut.w + 1.6); }
  for (let s = 0; s < c.total; s += 6) { const q = at(s + rnd() * 4), side = rnd() < .5 ? -1 : 1, r = 1.4 + rnd() * 3, o = q.w + 3 + r + rnd() * 6, x = q.x + q.nx * o * side, y = q.y + q.ny * o * side; if (gapTo(x, y) > q.w + r + 1) drifts.push({ x, y, r, a: rnd() * 6.28, e: .5 + rnd() * .4 }); }
  for (let i = 0; i < 170; i++) { const q = at(rnd() * c.total), o = (rnd() - .5) * 2 * q.w * .85, len = 1.5 + rnd() * 5, tw = (rnd() - .5) * .5, dx = q.tx * Math.cos(tw) - q.ty * Math.sin(tw), dy = q.tx * Math.sin(tw) + q.ty * Math.cos(tw), x = q.x + q.nx * o, y = q.y + q.ny * o; scratches.push({ x, y, x2: x + dx * len, y2: y + dy * len, a: .15 + rnd() * .25 }); }
  /* scenery: no two pieces touch, none reaches the road */
  const KINDS = { harbour: [["container", 4.6, 5], ["boat", 6.5, 2], ["crane", 6, 1], ["crate", 1.7, 3]], forest: [["fir", 3.6, 8], ["fir", 2.4, 6], ["cabin", 5, 1], ["log", 2.6, 1]], city: [["block", 7.5, 4], ["block", 5, 4], ["lamp", 1.6, 3], ["kiosk", 2.6, 1]], glacier: [["berg", 5, 4], ["berg", 3, 4], ["crevasse", 6, 3], ["penguins", 2, 1]] }[c.place] || [];
  const total = KINDS.reduce((a, k) => a + k[2], 0);
  for (let s = 0, tries = 0; tries < 520 && props.length < 170; tries++) {
    s = rnd() * c.total; const q = at(s), side = rnd() < .5 ? -1 : 1; let u = rnd() * total, kd = KINDS[0]; for (const k of KINDS) { u -= k[2]; if (u <= 0) { kd = k; break; } }
    const r = kd[1] * (.85 + rnd() * .3), o = q.w + r + 3.5 + rnd() * rnd() * 34, x = q.x + q.nx * o * side, y = q.y + q.ny * o * side;
    if (gapTo(x, y) < 10 + r + 2.4 || props.some(p => Math.hypot(p.x - x, p.y - y) < p.r + r + .8)) continue;
    props.push({ k: kd[0], x, y, r, a: kd[0] === "container" || kd[0] === "block" ? Math.round(rnd() * 4) * Math.PI / 2 + .12 : rnd() * 6.28, h: rnd(), v: Array.from({ length: 9 }, () => rnd()) });
  }
  /* arrow boards on the outside of the tight bends, and one at the mouth of the shortcut */
  for (let s = 10; s < c.total; s += 15) { const a = at(s - 9), b = at(s + 9), turn = a.tx * b.ty - a.ty * b.tx; if (Math.abs(turn) < .5) continue; const q = at(s), side = turn > 0 ? -1 : 1, o = q.w + 3; const x = q.x + q.nx * o * side, y = q.y + q.ny * o * side; if (gapTo(x, y) > q.w + 1.5 && !(c.cut && nearCut(x, y))) signs.push({ x, y, a: Math.atan2(q.ty, q.tx), dir: turn > 0 ? 1 : -1 }); }
  /* the snow patches, as strips between two offsets from the middle of the road */
  const band = e => { const path = new Path2D(), L = [], R = []; for (let s = e.a; s <= e.b + .01; s += 3) { const q = at(Math.min(s, e.b)), ends = Math.min(1, Math.min(s - e.a, e.b - s) / 7 + .15), h = e.h * ends + (rnd() - .5) * .8; L.push([q.x + q.nx * (e.o - h), q.y + q.ny * (e.o - h)]); R.push([q.x + q.nx * (e.o + h), q.y + q.ny * (e.o + h)]); }
    L.concat(R.reverse()).forEach((p, i) => (i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1]))); path.closePath(); return path; };
  const feats = c.feats.map(e => { const q = at((e.a + e.b) / 2), f = { k: e.k, x: q.x + q.nx * e.o, y: q.y + q.ny * e.o, a: Math.atan2(q.ty, q.tx), h: e.h, l: e.b - e.a }; if (e.k === "snow") { f.path = band(e); f.dots = Array.from({ length: 34 }, () => { const s = e.a + 3 + rnd() * (e.b - e.a - 6), p = at(s), o = e.o + (rnd() - .5) * 1.7 * e.h; return [p.x + p.nx * o, p.y + p.ny * o, .15 + rnd() * .35]; }); } return f; });
  d = { road, cut, posts, drifts, scratches, props, signs, feats, at }; groundCache.set(c, d); return d;
}
/* a soft heap of snow, painted once and stamped wherever one lies */
const mounds = {};
function moundOf(rgb) { if (mounds[rgb]) return mounds[rgb]; const cv = document.createElement("canvas"); cv.width = cv.height = 64; const q = cv.getContext("2d"), gr = q.createRadialGradient(26, 26, 0, 32, 32, 31); gr.addColorStop(0, "rgba(240,248,255,.85)"); gr.addColorStop(.5, "rgba(" + rgb + ",.38)"); gr.addColorStop(1, "rgba(" + rgb + ",0)"); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); return (mounds[rgb] = cv); }
function poly(g, pts) { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); }
const BOX = ["#C8493B", "#2F7FB8", "#D9A130", "#3C8F68", "#7A5BB5"];
/* one piece of scenery, seen from above with its lit side to the top left and a long shadow to the bottom right */
function drawProp(g, p, t) {
  g.save(); g.translate(p.x, p.y); const r = p.r, v = p.v;
  if (p.k === "fir") {
    g.fillStyle = "rgba(0,0,0,.35)"; g.beginPath(); g.ellipse(r * .35, r * .45, r * .95, r * .8, .6, 0, 6.3); g.fill(); g.rotate(p.a);
    for (let q = 0; q < 3; q++) { const R = r * (1 - q * .3), pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + q * .3, k = i % 2 ? R : R * .72; pts.push([Math.cos(a) * k, Math.sin(a) * k]); } poly(g, pts); g.fillStyle = ["#123F38", "#1C5A4C", "#2F7A66"][q]; g.fill(); }
    g.fillStyle = "rgba(235,250,255,.85)"; for (let i = 0; i < 5; i++) { const a = i * 1.257 + v[i]; g.beginPath(); g.ellipse(Math.cos(a) * r * .5, Math.sin(a) * r * .5, r * .2, r * .1, a, 0, 6.3); g.fill(); } g.beginPath(); g.arc(0, 0, r * .16, 0, 6.3); g.fill();
  } else if (p.k === "container") {
    g.rotate(p.a); const L = r * .95, B = r * .42, two = v[1] > .45;
    g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(-L + 1, -B + 1.2, L * 2, B * 2 * (two ? 2 : 1) + .3);
    for (let j = 0; j < (two ? 2 : 1); j++) { const y = -B + j * B * 2.1, col = BOX[Math.floor(v[2 + j] * 5)]; g.fillStyle = col; g.fillRect(-L, y, L * 2, B * 2); g.strokeStyle = "rgba(0,0,0,.28)"; g.lineWidth = .16; for (let x = -L + .7; x < L; x += .8) { g.beginPath(); g.moveTo(x, y + .2); g.lineTo(x, y + B * 2 - .2); g.stroke(); } g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(-L, y, L * 2, .28); g.fillStyle = "rgba(240,250,255,.7)"; g.beginPath(); g.ellipse(-L * .4 + v[4] * L, y + B * .8, L * .35, B * .4, 0, 0, 6.3); g.fill(); }
  } else if (p.k === "crate") {
    g.rotate(p.a); g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(-r * .6, -r * .6, r * 1.6, r * 1.6); g.fillStyle = "#A8743F"; g.fillRect(-r * .7, -r * .7, r * 1.4, r * 1.4); g.strokeStyle = "#6A4522"; g.lineWidth = .2; g.strokeRect(-r * .7, -r * .7, r * 1.4, r * 1.4); g.beginPath(); g.moveTo(-r * .7, -r * .7); g.lineTo(r * .7, r * .7); g.stroke();
  } else if (p.k === "boat") {
    g.rotate(p.a); const sway = Math.sin(t * .8 + v[0] * 6) * .06; g.fillStyle = "rgba(4,16,40,.75)"; g.beginPath(); g.ellipse(0, 0, r * 1.02, r * .62, 0, 0, 6.3); g.fill(); g.strokeStyle = "rgba(140,220,255,.35)"; g.lineWidth = .2; g.beginPath(); g.ellipse(0, 0, r * .94, r * .55, 0, 0, 6.3); g.stroke(); g.rotate(sway);
    const hull = k => { g.beginPath(); g.moveTo(r * .82 * k, 0); g.quadraticCurveTo(r * .4 * k, -r * .36 * k, -r * .7 * k, -r * .28 * k); g.lineTo(-r * .7 * k, r * .28 * k); g.quadraticCurveTo(r * .4 * k, r * .36 * k, r * .82 * k, 0); g.closePath(); }; hull(1); g.fillStyle = v[1] > .5 ? "#C8493B" : "#2E6FA8"; g.fill(); hull(.82); g.fillStyle = "#D9B98A"; g.fill(); g.fillStyle = "#EAF4FF"; g.fillRect(-r * .42, -r * .16, r * .5, r * .32); g.fillStyle = "#FFD97A"; g.fillRect(-r * .02, -r * .11, r * .06, r * .22);
  } else if (p.k === "crane") {
    g.rotate(p.a); g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(-r * .5 + .8, 1); g.lineTo(r + .8, 1); g.stroke(); g.fillStyle = "#7A5520"; g.fillRect(-r * .7, -1.6, 3.2, 3.2); g.strokeStyle = "#FF9F43"; g.lineWidth = .28; for (const y of [-.6, .6]) { g.beginPath(); g.moveTo(-r * .6, y); g.lineTo(r, y * .5); g.stroke(); } for (let i = 0; i < 7; i++) { const x = -r * .5 + i * r * .2; g.beginPath(); g.moveTo(x, -.55); g.lineTo(x + r * .1, .5); g.lineTo(x + r * .2, -.45); g.stroke(); } const on = Math.sin(t * 3 + v[0] * 6) > 0; g.fillStyle = on ? "#FF5C5C" : "#6b2323"; g.beginPath(); g.arc(r, 0, .4, 0, 6.3); g.fill(); if (on) { g.fillStyle = "rgba(255,92,92,.25)"; g.beginPath(); g.arc(r, 0, 1.6, 0, 6.3); g.fill(); }
  } else if (p.k === "block") {
    g.rotate(p.a); const B = r * .68, D = r * (.6 + v[0] * .1), H = 1.2 + v[1] * 1.6, base = ["#3A2E6E", "#2B3A78", "#4B2C66", "#263061"][Math.floor(v[2] * 4)];
    g.fillStyle = "rgba(0,0,0,.4)"; poly(g, [[-B, -D], [B, -D], [B + H * 1.6, -D + H * 1.6], [B + H * 1.6, D + H * 1.6], [-B + H * 1.6, D + H * 1.6], [-B, D]]); g.fill();
    g.fillStyle = "#120C2C"; poly(g, [[B, -D], [B + H, -D + H], [B + H, D + H], [B, D]]); g.fill(); poly(g, [[-B, D], [B, D], [B + H, D + H], [-B + H, D + H]]); g.fill();
    for (let i = 0; i < 5; i++) { const u = (i + .5) / 5, lit = v[(i + 3) % 9]; g.fillStyle = lit > .3 ? "#FFD97A" : "#3b2f66"; const x = -B + u * 2 * B + H * .5, y = D + H * .5; g.fillRect(x - .35, y - .28, .7, .56); const y2 = -D + u * 2 * D + H * .5; g.fillStyle = v[(i + 5) % 9] > .35 ? "#8FE8FF" : "#3b2f66"; g.fillRect(B + H * .5 - .28, y2 - .35, .56, .7); }
    g.fillStyle = base; g.fillRect(-B, -D, B * 2, D * 2); g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = .22; g.strokeRect(-B + .3, -D + .3, B * 2 - .6, D * 2 - .6); g.fillStyle = "rgba(235,240,255,.5)"; g.fillRect(-B + .5, -D + .5, B * (1 + v[4] * .7), D * .5); g.fillStyle = "#1A1440"; g.fillRect(B * .1, D * .1, B * .55, D * .5); g.fillStyle = "#8E86C9"; g.beginPath(); g.arc(-B * .45, D * .4, Math.min(.9, B * .25), 0, 6.3); g.fill();
  } else if (p.k === "lamp" || p.k === "kiosk") {
    const gl = g.createRadialGradient(0, 0, 0, 0, 0, r * 3.4); gl.addColorStop(0, "rgba(255,214,120,.5)"); gl.addColorStop(1, "rgba(255,214,120,0)"); g.fillStyle = gl; g.beginPath(); g.arc(0, 0, r * 3.4, 0, 6.3); g.fill();
    if (p.k === "lamp") { g.fillStyle = "#FFF3C4"; g.beginPath(); g.arc(0, 0, .55, 0, 6.3); g.fill(); } else { g.rotate(p.a); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#FFF" : "#FF4FA3"; g.fillRect(-r + i * r / 3, -r * .7, r / 3, r * 1.4); } g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = .2; g.strokeRect(-r, -r * .7, r * 2, r * 1.4); }
  } else if (p.k === "cabin") {
    const gl = g.createRadialGradient(0, 0, 0, 0, 0, r * 1.8); gl.addColorStop(0, "rgba(255,190,90,.4)"); gl.addColorStop(1, "rgba(255,190,90,0)"); g.fillStyle = gl; g.beginPath(); g.arc(0, 0, r * 1.8, 0, 6.3); g.fill(); g.rotate(p.a); g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(-r * .6, -r * .4, r * 1.5, r * 1.1); g.fillStyle = "#DCEBF5"; g.fillRect(-r * .75, -r * .55, r * 1.5, r * .55); g.fillStyle = "#A9C3D6"; g.fillRect(-r * .75, 0, r * 1.5, r * .55); g.strokeStyle = "#6A4522"; g.lineWidth = .25; g.beginPath(); g.moveTo(-r * .75, 0); g.lineTo(r * .75, 0); g.stroke(); g.fillStyle = "#7A3B2A"; g.fillRect(r * .3, -r * .35, r * .2, r * .2);
    for (let i = 0; i < 3; i++) { const k = (t * .25 + i / 3) % 1; g.fillStyle = "rgba(220,230,240," + (.3 * (1 - k)).toFixed(3) + ")"; g.beginPath(); g.arc(r * .4 + k * r * 1.2, -r * .25 - k * r * .8, r * (.1 + k * .25), 0, 6.3); g.fill(); }
  } else if (p.k === "log") { g.rotate(p.a); for (let i = -1; i < 2; i++) { g.fillStyle = "#7A5230"; g.fillRect(-r, i * r * .42 - r * .19, r * 2, r * .38); g.fillStyle = "#D9B98A"; g.beginPath(); g.ellipse(r, i * r * .42, r * .1, r * .19, 0, 0, 6.3); g.fill(); }
  } else if (p.k === "berg") {
    g.fillStyle = "rgba(0,20,50,.4)"; g.beginPath(); g.ellipse(r * .3, r * .4, r, r * .8, .6, 0, 6.3); g.fill(); const pts = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + p.a, k = r * (.72 + v[i] * .3); pts.push([Math.cos(a) * k, Math.sin(a) * k]); } const top = [-r * .15, -r * .18];
    for (let i = 0; i < 7; i++) { const a = pts[i], b = pts[(i + 1) % 7], l = (-(a[0] + b[0]) - (a[1] + b[1])) / (r * 2.6); poly(g, [a, b, top]); g.fillStyle = l > .35 ? "#F2FDFF" : l > -.1 ? "#BFEBFA" : l > -.45 ? "#7CC7E6" : "#4C9AC6"; g.fill(); }
  } else if (p.k === "crevasse") {
    g.rotate(p.a); const top = [], bot = []; for (let i = 0; i <= 8; i++) { const x = -r + i / 8 * 2 * r, k = Math.sin(i / 8 * 3.1416) * r * .2; top.push([x, (v[i] - .5) * r * .3 - k]); bot.unshift([x, (v[i] - .5) * r * .3 + k * .7]); } poly(g, top.concat(bot)); g.fillStyle = "#0A4C86"; g.fill(); g.strokeStyle = "rgba(190,245,255,.8)"; g.lineWidth = .3; g.stroke(); g.strokeStyle = "rgba(80,200,255,.5)"; g.lineWidth = .2; g.beginPath(); top.forEach((q, i) => g[i ? "lineTo" : "moveTo"](q[0], q[1] + r * .08)); g.stroke();
  } else if (p.k === "penguins") { for (let i = 0; i < 4; i++) { const a = p.a + i * 1.6, x = Math.cos(a) * r * .8, y = Math.sin(a) * r * .8 + Math.abs(Math.sin(t * 3 + i)) * -.25; g.fillStyle = "#10182F"; g.beginPath(); g.ellipse(x, y, .5, .7, 0, 0, 6.3); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x, y + .15, .3, .45, 0, 0, 6.3); g.fill(); g.fillStyle = "#FF9F43"; g.fillRect(x - .12, y - .55, .24, .2); } }
  g.restore();
}
/* everything under the cars. o = { near(point, reach), flipped, still (reduced motion), t } */
function drawGround(g, c, o) {
  const D = groundOf(c), pl = placeOf(c), t = o.still ? 0 : o.t, NEON = o.flipped ? "255,79,163" : pl.neon, NEON2 = o.flipped ? "255,140,200" : pl.neon2, ICE = o.flipped ? ["#E8C8E6", "#E2DDF5", "#EDE6FA"] : pl.ice;
  const mound = moundOf(pl.glint); g.save(); g.globalAlpha = .55; for (const d of D.drifts) { if (!o.near(d, d.r * 1.6)) continue; g.save(); g.translate(d.x, d.y); g.rotate(d.a); g.scale(d.r * 1.6, d.r * 1.6 * d.e); g.drawImage(mound, -1, -1, 2, 2); g.restore(); } g.restore();
  if (D.cut) { g.fillStyle = "rgba(255,228,94,.55)"; g.fill(D.cut[0]); g.fillStyle = "#6E7FA8"; g.fill(D.cut[1]); g.fillStyle = "#B7CBE6"; g.fill(D.cut[2]); }
  ["rgba(" + NEON + ",.10)", "rgba(" + NEON + ",.35)", "rgb(" + NEON + ")", ICE[0], ICE[1], ICE[2]].forEach((f, i) => { g.fillStyle = f; g.fill(D.road[i]); });
  if (c.cut) {                                                                       // arrows down the middle of the shortcut, and its mouths open through the edge lights
    const q = c.cut; for (const [i, j] of [[0, 3], [q.pts.length - 4, q.pts.length - 1]]) { g.strokeStyle = ICE[2]; g.lineWidth = q.w * 1.8; g.lineCap = "butt"; g.beginPath(); g.moveTo(q.pts[i][0], q.pts[i][1]); for (let k = i + 1; k <= j; k++) g.lineTo(q.pts[k][0], q.pts[k][1]); g.stroke(); }
    for (let i = 1; i < q.pts.length - 1; i++) { const a = q.pts[i], b = q.pts[i + 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]); g.save(); g.translate(a[0], a[1]); g.rotate(an); g.strokeStyle = "rgba(214,140,20,.95)"; g.lineWidth = .7; g.beginPath(); g.moveTo(-.9, -1.5); g.lineTo(.7, 0); g.lineTo(-.9, 1.5); g.stroke(); g.restore(); }
  }
  g.lineCap = "round"; for (const s of D.scratches) { if (!o.near(s, 3)) continue; g.strokeStyle = "rgba(90,140,190," + s.a + ")"; g.lineWidth = .14; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x2, s.y2); g.stroke(); }
  g.beginPath(); c.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.setLineDash([6, 8]); g.strokeStyle = "rgba(55,120,160,.4)"; g.lineWidth = .7; g.stroke(); g.setLineDash([]);
  for (const e of D.feats) {
    if (!o.near(e, e.k === "snow" ? 30 : 10)) continue;
    if (e.k === "snow") { g.fillStyle = "rgba(120,160,200,.35)"; g.save(); g.translate(.35, .45); g.fill(e.path); g.restore(); g.fillStyle = "#FFFFFF"; g.fill(e.path); g.fillStyle = "rgba(130,165,205,.55)"; for (const q of e.dots) { g.beginPath(); g.arc(q[0], q[1], q[2], 0, 6.3); g.fill(); } continue; }
    g.save(); g.translate(e.x, e.y); g.rotate(e.a); const l = e.l / 2, h = e.h;
    if (e.k === "boost") {
      g.fillStyle = "rgba(255,159,67,.28)"; g.fillRect(-l - 1, -h - .8, e.l + 2, h * 2 + 1.6); g.fillStyle = "#2A1740"; g.fillRect(-l, -h, e.l, h * 2); const k = (t * 1.6) % 1;
      for (let i = 0; i < 3; i++) { const x = -l + e.l * (i + .25 + (o.still ? 0 : k * .5)) / 3; g.strokeStyle = i === Math.floor(t * 5) % 3 ? "#FFF3A6" : "#FF9F43"; g.lineWidth = 1; g.lineJoin = "miter"; g.beginPath(); g.moveTo(x - .8, -h * .72); g.lineTo(x + 1.1, 0); g.lineTo(x - .8, h * .72); g.stroke(); } g.lineJoin = "round";
    } else {                                                                        // a ramp: darker at the foot, bright at the lip, with a shadow behind it
      g.fillStyle = "rgba(10,20,60,.35)"; g.fillRect(l, -h, 3.4, h * 2); const gr = g.createLinearGradient(-l, 0, l, 0); gr.addColorStop(0, "#8FB4D8"); gr.addColorStop(1, "#FFFFFF"); g.fillStyle = gr; g.fillRect(-l, -h, e.l, h * 2);
      g.fillStyle = "#FF4FA3"; for (let y = -h; y < h - .1; y += 3) g.fillRect(l - .9, y, .9, Math.min(1.5, h - y)); g.strokeStyle = "rgba(255,79,163,.9)"; g.lineWidth = .6; for (const y of [-h * .5, 0, h * .5]) { g.beginPath(); g.moveTo(-1.4, y - 1); g.lineTo(-.1, y); g.lineTo(-1.4, y + 1); g.stroke(); }
    }
    g.restore();
  }
  { const p = c.pts, a = p[0], b = p[1], l = c.len[0], tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l, nx = -ty * c.w[0], ny = tx * c.w[0];     // start line, chequered
    for (let r = 0; r < 2; r++) for (let q = 0; q < 9; q++) { if ((q + r) % 2) continue; const u = -1 + q * 2 / 9, cx = a[0] + nx * u + tx * r * 1.1, cy = a[1] + ny * u + ty * r * 1.1; g.fillStyle = "#0E1233"; poly(g, [[cx, cy], [cx + nx * 2 / 9, cy + ny * 2 / 9], [cx + nx * 2 / 9 + tx * 1.1, cy + ny * 2 / 9 + ty * 1.1], [cx + tx * 1.1, cy + ty * 1.1]]); g.fill(); } }
  for (const p of D.props) if (o.near(p, p.r * 2)) drawProp(g, p, t);
  for (const p of D.posts) { if (!o.near(p, 2)) continue; const n = p.k % 2 ? NEON2 : NEON, pulse = o.still ? 1 : .8 + .2 * Math.sin(t * 4 + p.k);
    g.fillStyle = "rgba(" + n + ",.16)"; g.beginPath(); g.ellipse(p.x - p.nx * 2.4, p.y - p.ny * 2.4, .45, 1.8, Math.atan2(p.ny, p.nx) + Math.PI / 2, 0, 6.3); g.fill();
    g.fillStyle = "rgba(" + n + "," + (.28 * pulse).toFixed(3) + ")"; g.beginPath(); g.arc(p.x, p.y, 1.5, 0, 6.3); g.fill(); g.fillStyle = "rgb(" + n + ")"; g.beginPath(); g.arc(p.x, p.y, .5, 0, 6.3); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(p.x, p.y, .22, 0, 6.3); g.fill(); }
  for (const q of D.signs) { if (!o.near(q, 3)) continue; g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(-1.9, -.7, 4.2, 1.9); g.fillStyle = "#FF4FA3"; g.fillRect(-2.1, -1, 4.2, 1.9); g.strokeStyle = "#fff"; g.lineWidth = .4; for (const x of [-1.1, .3]) { g.beginPath(); g.moveTo(x, -.55); g.lineTo(x + .75, 0); g.lineTo(x, .55); g.stroke(); } g.restore(); }
}
/* a small picture of the loop for the pass-the-phone screen */
function trackSvg(c, w, h) {
  const xs = c.pts.map(p => p[0]), ys = c.pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), sc = Math.min((w - 20) / (Math.max(...xs) - x0), (h - 20) / (Math.max(...ys) - y0)), pl = placeOf(c);
  const f = p => (10 + (p[0] - x0) * sc).toFixed(1) + " " + (10 + (p[1] - y0) * sc).toFixed(1), d = "M" + c.pts.map(f).join("L") + "Z", a = SkidSim.pointAt(c, 0);
  const cut = c.cut ? `<path d="M${c.cut.pts.map(f).join("L")}" fill="none" stroke="#FFE45E" stroke-width="2.5" stroke-dasharray="3 3"/>` : "";
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${cut}<path d="${d}" fill="none" stroke="rgba(${pl.neon},.45)" stroke-width="11" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${pl.ice[2]}" stroke-width="5.5" stroke-linejoin="round"/><circle cx="${f([a.x, a.y]).split(" ")[0]}" cy="${f([a.x, a.y]).split(" ")[1]}" r="5" fill="#FF4FA3" stroke="#0E1233" stroke-width="1.5"/></svg>`;
}
