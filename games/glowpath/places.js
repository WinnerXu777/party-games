/* Glowpath: the four places the path runs through (cave, crystal hall, underground river, temple), the side paths, and the runner with the cape.
   Pure drawing on the page's canvas `g`; which place is where comes from the course (sim.js: zones, sides). Nothing here changes a run. */
"use strict";
const ZONE = {
  cave: { name: "The Cave", sky: [[5, 10, 20], [20, 48, 74]], ground: [[16, 38, 60], [29, 63, 92]], road: [39, 80, 111], line: "255,243,214", glow: "255,184,77", accent: "63,208,201", dark: .9 },
  crystal: { name: "Crystal Hall", sky: [[22, 8, 44], [70, 36, 120]], ground: [[38, 18, 72], [62, 34, 108]], road: [84, 62, 140], line: "226,214,255", glow: "200,140,255", accent: "190,130,255", dark: .72 },
  river: { name: "Underground River", sky: [[2, 18, 26], [10, 74, 84]], ground: [[6, 60, 78], [8, 96, 112]], road: [92, 84, 74], line: "210,255,240", glow: "90,230,200", accent: "110,255,190", dark: .78 },
  temple: { name: "Lost Temple", sky: [[26, 12, 8], [96, 50, 24]], ground: [[52, 30, 20], [84, 50, 30]], road: [128, 92, 58], line: "255,226,160", glow: "255,190,90", accent: "255,200,90", dark: .76 }
};
const EDGE = LANE_W_ => LANE_W_ * 1.5, SIDE_GAP = .45;
const mix3 = (a, b, k) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",") + ")";
const zoneIndex = (c, z) => { let i = 0; const l = c.zones || []; while (i < l.length - 1 && l[i + 1].z <= z) i++; return i; };
const zoneAt = (c, z) => (c.zones && c.zones.length ? c.zones[zoneIndex(c, z)].k : "cave");
/* lanes 0 to 2 are on the path; -1 and 3 are side paths, a little further out with rock between */
const laneX = l => { const o = l - 1, e = Math.max(0, Math.min(1, Math.abs(o) - 1)); return o * LANE_W + Math.sign(o) * e * SIDE_GAP; };
const camFor = l => { const o = l - 1, e = Math.max(0, Math.min(1, Math.abs(o) - 1)); return Math.sign(o) * (Math.min(1, Math.abs(o)) * LANE_W * .35 + e * 1.3); };
const sideNear = (z, side) => (course.sides || []).find(p => (p.lane < 0 ? -1 : 1) === side && z >= p.a - .5 && z <= p.b + .5);

/* everything behind the obstacles: ceiling, walls, floor. zc = how far along the camera is */
function drawPlace(zc, camX, t) {
  const zi = zoneIndex(course, run.z), zs = course.zones && course.zones.length ? course.zones : [{ z: 0, k: "cave" }], A = ZONE[zs[zi].k], nx = zs[zi + 1], B = nx ? ZONE[nx.k] : A, k = nx ? Math.max(0, Math.min(1, (run.z + 16 - nx.z) / 16)) : 0;
  const sky = g.createLinearGradient(0, 0, 0, HY + 20); sky.addColorStop(0, mix3(A.sky[0], B.sky[0], k)); sky.addColorStop(1, mix3(A.sky[1], B.sky[1], k)); g.fillStyle = sky; g.fillRect(-10, -10, W + 20, HY + 40);
  ceiling(zs[zi].k, 1 - k, t); if (k > 0) ceiling(nx.k, k, t);
  const Z = k > .5 ? B : A, glow = g.createRadialGradient(W / 2, HY, 4, W / 2, HY, W * .55); glow.addColorStop(0, "rgba(" + Z.glow + ",.30)"); glow.addColorStop(1, "rgba(" + Z.glow + ",0)"); g.fillStyle = glow; g.fillRect(0, 0, W, HY + 40);
  const gr = g.createLinearGradient(0, HY, 0, H); gr.addColorStop(0, mix3(A.ground[0], B.ground[0], k)); gr.addColorStop(1, mix3(A.ground[1], B.ground[1], k)); g.fillStyle = gr; g.fillRect(-10, HY, W + 20, H - HY + 10);
  const quad = (x0, x1, d0, d1) => { g.beginPath(); g.moveTo(sx(x0 - camX, d0), sy(0, d0)); g.lineTo(sx(x1 - camX, d0), sy(0, d0)); g.lineTo(sx(x1 - camX, d1), sy(0, d1)); g.lineTo(sx(x0 - camX, d1), sy(0, d1)); g.closePath(); }, edge = EDGE(LANE_W);
  /* water beside the path */
  zs.forEach((z, i) => { if (z.k !== "river") return; const a = Math.max(1.2, z.z - zc), b = Math.min(120, (zs[i + 1] ? zs[i + 1].z : 9999) - zc); if (b <= a) return;
    for (let j = 0; j < 26; j++) { const zz = Math.floor(zc / 2.4) * 2.4 + j * 2.4, d = zz - zc; if (d < Math.max(1.4, a) || d > b) continue; for (const side of [-1, 1]) { const x = side * (edge + .5 + hash(Math.round(zz * 5) + side) * 3 + Math.sin(t * 1.3 + zz) * .15), w = .5 + hash(Math.round(zz * 7) - side) * .8; g.strokeStyle = "rgba(150,255,235," + (.28 + .2 * Math.sin(t * 2.4 + zz * 2)).toFixed(3) + ")"; g.lineWidth = Math.max(1, .035 * FOCAL / d); g.beginPath(); g.moveTo(sx(x - w - camX, d), sy(-.12, d)); g.quadraticCurveTo(sx(x - camX, d), sy(-.05 + .05 * Math.sin(t * 3 + zz), d), sx(x + w - camX, d), sy(-.12, d)); g.stroke(); } } });
  /* the path itself, one stretch per place, and the side paths */
  zs.forEach((z, i) => { const a = Math.max(1.2, z.z - zc), b = Math.min(120, (zs[i + 1] ? zs[i + 1].z : 9999) - zc); if (b <= a) return; const c = ZONE[z.k].road;
    if (z.k === "river") { quad(-edge - .12, edge + .12, a, b); g.fillStyle = "#1b1613"; g.fill(); }
    quad(-edge, edge, a, b); const f = g.createLinearGradient(0, sy(0, b), 0, H); f.addColorStop(0, mix3(c, [0, 0, 0], .35)); f.addColorStop(1, mix3(c, [255, 255, 255], .06)); g.fillStyle = f; g.fill(); });
  for (const p of course.sides || []) {
    const a = Math.max(1.2, p.a - zc), b = p.b - zc; if (b < 1.4 || p.a - zc > 80) continue; const sd = p.lane < 0 ? -1 : 1, x0 = sd * edge, x1 = sd * (2.5 * LANE_W + SIDE_GAP), c = ZONE[zoneAt(course, p.a)];
    quad(x0, x1, a, b); g.fillStyle = mix3(c.road, [255, 170, 60], .16); g.fill(); quad(x1 - sd * .07, x1, a, b); g.fillStyle = "rgba(" + c.glow + ",.55)"; g.fill();
    const m0 = Math.max(1.2, p.a - zc), m1 = p.a + Sim.SIDE_IN - zc; if (m1 > 1.4) for (let j = 0; j < 3; j++) { const d = p.a + 1.2 + j * 2 - zc; if (d < 1.6) continue; const xm = sd * (edge + .1), w = .34; g.strokeStyle = "rgba(255,214,122," + (reduced ? .9 : .55 + .45 * Math.sin(t * 7 - j * 1.4)).toFixed(3) + ")"; g.lineWidth = Math.max(1.5, .07 * FOCAL / d); g.lineJoin = "round"; g.beginPath(); g.moveTo(sx(xm - sd * w - camX, d - .45), sy(.02, d - .45)); g.lineTo(sx(xm + sd * w - camX, d), sy(.02, d)); g.lineTo(sx(xm - sd * w - camX, d + .45), sy(.02, d + .45)); g.stroke(); }
  }
  /* floor: flagstone lines that slide with the run */
  for (let q = Math.floor(zc / 1.5) + 50; q > Math.floor(zc / 1.5); q--) {
    const zz = q * 1.5, d = zz - zc; if (d < 1.3) continue; const kd = zoneAt(course, zz), L = ZONE[kd].line; g.lineWidth = Math.max(.6, .03 * FOCAL / d);
    if (kd === "crystal") { if (q % 2) { g.strokeStyle = "rgba(" + L + ",.16)"; g.beginPath(); g.moveTo(sx(-edge - camX, d), sy(0, d)); g.lineTo(sx((hash(q) - .5) * edge - camX, d + 1.4), sy(0, d + 1.4)); g.lineTo(sx(edge - camX, d + .4), sy(0, d + .4)); g.stroke(); } if (q % 3 === 0) { const x = sx((hash(q * 3) - .5) * 2 * edge - camX, d), r = Math.max(1, .05 * FOCAL / d); g.fillStyle = "rgba(255,255,255," + (.25 + .35 * Math.abs(Math.sin(t * 2 + q))).toFixed(3) + ")"; g.fillRect(x - r, sy(0, d) - r * .3, r * 2, r * .6); } continue; }
    g.strokeStyle = kd === "river" ? "rgba(20,12,8,.6)" : "rgba(4,8,14,.38)"; g.beginPath(); g.moveTo(sx(-edge - camX, d), sy(0, d)); g.lineTo(sx(edge - camX, d), sy(0, d)); g.stroke();
    if (kd === "temple") { if (q % 4 === 0) { quad(-LANE_W * .5, LANE_W * .5, d, d + 1.5); g.fillStyle = "rgba(255,200,90,.16)"; g.fill(); } for (const lx of [-1.5, -.5, .5, 1.5]) { g.beginPath(); g.moveTo(sx(lx * LANE_W - camX, d), sy(0, d)); g.lineTo(sx(lx * LANE_W - camX, d + 1.5), sy(0, d + 1.5)); g.stroke(); } }
    else if (kd === "river") { if (q % 2) for (const lx of [-.8, .1, .9]) { g.beginPath(); g.moveTo(sx(lx * edge - camX, d), sy(0, d)); g.lineTo(sx(lx * edge - camX, d + 1.5), sy(0, d + 1.5)); g.stroke(); } }
    else if (q % 2) for (const lx of [-1, 0, 1]) { const x = lx * LANE_W + (hash(q * 3 + lx) - .5) * .5; g.beginPath(); g.moveTo(sx(x - camX, d), sy(0, d)); g.lineTo(sx(x - camX, d + 1.5), sy(0, d + 1.5)); g.stroke(); }
  }
  for (const lx of [-.5, .5]) for (let q = Math.floor(zc / 4); q < Math.floor(zc / 4) + 28; q++) { const d0 = q * 4 - zc + .5; if (d0 < 1.2) continue; g.strokeStyle = "rgba(" + ZONE[zoneAt(course, q * 4)].line + ",.26)"; g.lineWidth = Math.max(1, .05 * FOCAL / d0); g.beginPath(); g.moveTo(sx(lx * LANE_W - camX, d0), sy(0, d0)); g.lineTo(sx(lx * LANE_W - camX, d0 + 1.6), sy(0, d0 + 1.6)); g.stroke(); }
  /* the walls, far to near, and an arch wherever a new place begins */
  for (let q = Math.floor(zc / 3) + 40; q >= Math.floor(zc / 3); q--) {
    const zz = q * 3, d = zz - zc + .01; if (d < 1.2) continue; const kd = zoneAt(course, zz);
    for (const z of zs) if (z.z > 0 && z.z >= zz && z.z < zz + 3 && z.z - zc > 1.3) archway(z, z.z - zc, camX, t);
    for (const side of [-1, 1]) { const sp = sideNear(zz, side); wall(kd, q, side, d, side * (sp ? 2.5 * LANE_W + SIDE_GAP + .3 : edge + .2), camX, t); if (sp && zz > sp.a + Sim.SIDE_IN - 1 && zz < sp.b - 2) { for (const o of [0, 1.5]) divider(kd, d + o, side * (edge + SIDE_GAP / 2), camX, q + o); } }
  }
}
function ceiling(kd, al, t) {
  g.save(); g.globalAlpha = al; const drift = (dispLane - 1) * 14;
  for (let i = 0; i < 9; i++) {
    const x = ((i * .13 + hash(i) * .1) * W * 1.25 - drift + W) % (W + 60) - 30, h = 20 + hash(i + 9) * 46;
    if (kd === "crystal") { const w = 8 + hash(i + 5) * 9, c = g.createLinearGradient(x, 0, x, h * 1.2); c.addColorStop(0, "#3a1d70"); c.addColorStop(1, i % 2 ? "#c98bff" : "#7fd8ff"); g.fillStyle = c; g.beginPath(); g.moveTo(x - w, -2); g.lineTo(x + w, -2); g.lineTo(x + w * .5, h); g.lineTo(x, h * 1.25); g.lineTo(x - w * .5, h); g.fill(); g.fillStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.moveTo(x - w * .5, -2); g.lineTo(x, -2); g.lineTo(x, h * 1.25); g.lineTo(x - w * .4, h); g.fill(); }
    else if (kd === "river") { g.strokeStyle = "#0d3a34"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, -2); const s = Math.sin(t * .8 + i) * 5; g.quadraticCurveTo(x + s, h * .7, x + s * 1.6, h * 1.4); g.stroke(); g.fillStyle = "rgba(150,255,200," + (.6 + .3 * Math.sin(t * 2 + i)).toFixed(2) + ")"; g.beginPath(); g.arc(x + s * 1.6, h * 1.4, 2.6, 0, 6.3); g.fill(); }
    else if (kd === "temple") { g.fillStyle = i % 2 ? "#2a140c" : "#341b10"; g.fillRect(x - 26, -2, 52, 12 + (i % 3) * 5); }
    else { g.fillStyle = "#0a1626"; g.beginPath(); g.moveTo(x - 18, -2); g.lineTo(x + 18, -2); g.lineTo(x + (hash(i + 3) - .5) * 8, h); g.fill(); }
  }
  g.restore();
}
const shine = (x, y, r, rgb, a) => { const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, "rgba(" + rgb + "," + a.toFixed(3) + ")"); c.addColorStop(1, "rgba(" + rgb + ",0)"); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); };
function wall(kd, k, side, d, x0, camX, t) {
  const hs = hash(k * 2 + (side > 0 ? 1 : 0)), u = FOCAL / d, x = sx(x0 + side * (hash(k + side) * .6 + (kd === "crystal" ? .5 : kd === "temple" ? .35 : .1)) - camX, d), y1 = sy(0, d), w = .7 * u; if (x < -w * 3 || x > W + w * 3) return;
  const lit = f => (d > PLAYER_D + 1 ? emit.push(f) : f());                                 // lights shine through the dark
  if (kd === "crystal") {
    const n = 3, tall = 1.1 + hs * 2.6;
    for (let i = 0; i < n; i++) { const cx = x + (i - 1) * w * .8 * side, h = tall * u * [.55, 1, .7][i], cw = w * [.32, .42, .3][i], lean = (i - 1) * w * .35 * side, col = [["#4b2a94", "#9d6bf0", "#d9b8ff"], ["#1f5a94", "#58b8f0", "#c8f1ff"], ["#8a2a86", "#e06be0", "#ffc4fb"]][(k + i + (side > 0 ? 1 : 0)) % 3];
      const pt = (a, b) => [cx + a * cw + lean * b, y1 - h * b]; const tri = (p, f) => { g.beginPath(); p.forEach((q, j) => (j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.fillStyle = f; g.fill(); };
      tri([pt(-1, 0), pt(-1, .78), pt(0, 1), pt(-.1, 0)], col[2]); tri([pt(-.1, 0), pt(0, 1), pt(1, .74), pt(1, 0)], col[1]); tri([pt(.5, 0), pt(.55, .86), pt(1, .74), pt(1, 0)], col[0]); }
    if (k % 2 === 0) lit(() => shine(x, y1 - tall * u * .5, w * 2.1, k % 4 ? "120,210,255" : "214,140,255", .34 + (reduced ? 0 : .12 * Math.sin(t * 1.7 + k))));
  } else if (kd === "river") {
    if (k % 7 === 0) { const ww = w * 1.5, top = sy(5, d); g.fillStyle = "rgba(120,235,235,.35)"; g.fillRect(x - ww / 2, top, ww, y1 - top); g.strokeStyle = "rgba(235,255,255,.6)"; g.lineWidth = Math.max(1, .05 * u); for (let i = 0; i < 5; i++) { const lx = x - ww / 2 + ww * (i + .5) / 5, o = ((t * 1.8 + hash(i + k)) % 1) * .5; g.beginPath(); g.moveTo(lx, top + (y1 - top) * o); g.lineTo(lx, top + (y1 - top) * (o + .4)); g.stroke(); } lit(() => shine(x, y1, ww, "190,255,250", .5)); return; }
    const h = (.5 + hs * 1.7) * u, cap = w * (.7 + hs * .5); g.fillStyle = "#5c7f74"; g.beginPath(); g.moveTo(x - w * .14, y1); g.quadraticCurveTo(x - w * .02 * side, y1 - h * .5, x - w * .1, y1 - h); g.lineTo(x + w * .1, y1 - h); g.quadraticCurveTo(x + w * .16, y1 - h * .5, x + w * .18, y1); g.fill();
    const cg = g.createLinearGradient(0, y1 - h - cap * .7, 0, y1 - h); cg.addColorStop(0, k % 2 ? "#7affc4" : "#6ad6ff"); cg.addColorStop(1, k % 2 ? "#127a66" : "#175a8a"); g.fillStyle = cg; g.beginPath(); g.ellipse(x, y1 - h, cap, cap * .75, 0, Math.PI, 0); g.fill(); g.fillStyle = "rgba(255,255,255,.65)"; for (const [a, b, r] of [[-.45, .3, .1], [.1, .5, .12], [.5, .22, .08]]) { g.beginPath(); g.arc(x + a * cap, y1 - h - b * cap, r * cap, 0, 6.3); g.fill(); }
    lit(() => shine(x, y1 - h, cap * 1.9, k % 2 ? "110,255,190" : "110,210,255", .36 + (reduced ? 0 : .1 * Math.sin(t * 2 + k))));
  } else if (kd === "temple") {
    if (k % 2 === 0) { const h = 4.4 * u, cw = w * .55, c = g.createLinearGradient(x - cw, 0, x + cw, 0); c.addColorStop(0, "#5b3a22"); c.addColorStop(.45, "#c08a50"); c.addColorStop(1, "#4a2d1a"); g.fillStyle = c; g.fillRect(x - cw, y1 - h, cw * 2, h); g.strokeStyle = "rgba(40,20,8,.45)"; g.lineWidth = Math.max(.6, .04 * u); for (const o of [-.5, 0, .5]) { g.beginPath(); g.moveTo(x + o * cw, y1 - h); g.lineTo(x + o * cw, y1); g.stroke(); }
      g.fillStyle = "#d8a860"; g.fillRect(x - cw * 1.35, y1 - .25 * u, cw * 2.7, .25 * u); g.fillStyle = "#8a5a30"; for (let i = 1; i < 4; i++) g.fillRect(x - cw * 1.08, y1 - h * i / 4, cw * 2.16, .12 * u);
      if (k % 4 === 0) { const by = y1 - 2.3 * u; g.fillStyle = side > 0 ? "#a83a2a" : "#2a6a7a"; g.beginPath(); g.moveTo(x - cw * .7, by); g.lineTo(x + cw * .7, by); g.lineTo(x + cw * .7, by + 1.3 * u); g.lineTo(x, by + 1.05 * u); g.lineTo(x - cw * .7, by + 1.3 * u); g.fill(); g.fillStyle = "#ffd27a"; g.beginPath(); g.arc(x, by + .5 * u, cw * .3, 0, 6.3); g.fill(); } }
    else { const h = .95 * u, fl = reduced ? 1 : 1 + .16 * Math.sin(t * 11 + k) + .08 * Math.sin(t * 23 + k * 2); g.fillStyle = "#6a4426"; g.beginPath(); g.moveTo(x - w * .12, y1); g.lineTo(x - w * .16, y1 - h); g.lineTo(x + w * .16, y1 - h); g.lineTo(x + w * .12, y1); g.fill(); g.fillStyle = "#c08a50"; g.beginPath(); g.moveTo(x - w * .42, y1 - h - .16 * u); g.lineTo(x + w * .42, y1 - h - .16 * u); g.lineTo(x + w * .2, y1 - h + .06 * u); g.lineTo(x - w * .2, y1 - h + .06 * u); g.fill();
      lit(() => { const fy = y1 - h - .14 * u; shine(x, fy - .2 * u, 1.3 * u * fl, "255,170,70", .5); for (const [q, c] of [[1, "#ff8a2a"], [.6, "#ffd27a"]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x - w * .3 * q, fy); g.quadraticCurveTo(x - w * .32 * q, fy - .35 * u * q, x, fy - .75 * u * q * fl); g.quadraticCurveTo(x + w * .32 * q, fy - .35 * u * q, x + w * .3 * q, fy); g.fill(); } }); }
  } else {
    const h = 1 + hs * 3.2, y2 = sy(h, d); g.fillStyle = k % 5 === 0 ? "#173247" : "#122a3e"; g.beginPath(); g.moveTo(x - w, y1); g.lineTo(x - w * .35, y2); g.lineTo(x + w * .35, y2); g.lineTo(x + w, y1); g.fill(); g.fillStyle = "rgba(90,130,165,.18)"; g.beginPath(); g.moveTo(x - side * w * .35, y2); g.lineTo(x - side * w, y1); g.lineTo(x - side * w * .6, y1); g.closePath(); g.fill();
    if (w > 6) { g.strokeStyle = "rgba(2,6,12,.55)"; g.lineWidth = Math.max(1, w * .04); g.beginPath(); g.moveTo(x - w * .2, y2 + (y1 - y2) * .2); g.lineTo(x + w * .05, y2 + (y1 - y2) * .45); g.lineTo(x - w * .1, y2 + (y1 - y2) * .7); g.stroke(); }
    if (k % 5 === 0) { const pulse = reduced ? .8 : .55 + .45 * Math.sin(t * 1.6 + k), cr = Math.max(1.5, w * .16), cy = y2 + w * .15; shine(x, cy, cr * 4, "63,208,201", .45 * pulse); g.fillStyle = "rgba(160,255,248," + (.6 + .4 * pulse).toFixed(3) + ")"; g.beginPath(); g.moveTo(x, cy - cr * 1.6); g.lineTo(x + cr * .7, cy); g.lineTo(x, cy + cr * .9); g.lineTo(x - cr * .7, cy); g.closePath(); g.fill(); }
  }
}
/* low rocks between the path and a side path */
function divider(kd, d, xw, camX, k) { if (d < 1.3) return; const u = FOCAL / d, x = sx(xw - camX, d), y = sy(0, d), w = .24 * u, h = (.35 + hash(Math.round(k * 9)) * .3) * u, c = { cave: ["#30506a", "#1a3247"], crystal: ["#9d6bf0", "#4b2a94"], river: ["#6d8f7a", "#2c4a40"], temple: ["#c08a50", "#5b3a22"] }[kd]; g.fillStyle = c[1]; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w * .6, y - h); g.lineTo(x + w * .5, y - h * .85); g.lineTo(x + w, y); g.fill(); g.fillStyle = c[0]; g.beginPath(); g.moveTo(x - w * .6, y - h); g.lineTo(x + w * .5, y - h * .85); g.lineTo(x + w * .1, y - h * .45); g.closePath(); g.fill(); }
function archway(z, d, camX, t) {
  const u = FOCAL / d, Z = ZONE[z.k], x0 = EDGE(LANE_W) + .15, l = sx(-x0 - camX, d), r = sx(x0 - camX, d), y = sy(0, d), top = sy(3.7, d), pw = .38 * u;
  g.fillStyle = "#0a0f18"; g.fillRect(l - pw, top, pw, y - top); g.fillRect(r, top, pw, y - top); g.beginPath(); g.moveTo(l - pw * 1.4, top); g.quadraticCurveTo((l + r) / 2, top - 1.3 * u, r + pw * 1.4, top); g.lineTo(r, top + .15 * u); g.quadraticCurveTo((l + r) / 2, top - .8 * u, l, top + .15 * u); g.closePath(); g.fill();
  emit.push(() => { g.strokeStyle = "rgba(" + Z.accent + ",.9)"; g.lineWidth = Math.max(1.5, .07 * u); g.beginPath(); g.moveTo(l, y); g.lineTo(l, top + .15 * u); g.quadraticCurveTo((l + r) / 2, top - .8 * u, r, top + .15 * u); g.lineTo(r, y); g.stroke(); shine((l + r) / 2, top - .5 * u, 1.1 * u, Z.accent, .55); });
}
/* a low beam: slide under it */
function drawBeam(it, zc, camX, t, wk, near, E) {
  const d = it.a - zc + .1; if (d < 1.4) return; const kd = zoneAt(course, it.a), u = FOCAL / d, xw = laneX(it.lane), x0 = sx(xw - LANE_W * .52 - camX, d), x1 = sx(xw + LANE_W * .52 - camX, d), y0 = sy(1.62, d), y1 = sy(.78, d), yg = sy(0, d), c = { cave: ["#6b4a2e", "#a87a4c"], crystal: ["#4b2a94", "#a57cf0"], river: ["#3f5a3a", "#7fa86a"], temple: ["#7a4a26", "#d8a860"] }[kd];
  g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(x0, yg - .04 * u, x1 - x0, .1 * u); g.fillStyle = c[0]; g.fillRect(x0, yg - 1.7 * u, .1 * u, 1.7 * u); g.fillRect(x1 - .1 * u, yg - 1.7 * u, .1 * u, 1.7 * u);
  const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, c[1]); gr.addColorStop(1, c[0]); g.fillStyle = gr; g.fillRect(x0 - .05 * u, y0, x1 - x0 + .1 * u, y1 - y0);
  if (kd === "river") { g.strokeStyle = "#5f8a4e"; g.lineWidth = Math.max(1, .03 * u); for (let i = 0; i < 6; i++) { const x = x0 + (x1 - x0) * (i + .5) / 6; g.beginPath(); g.moveTo(x, y1); g.lineTo(x + Math.sin(t * 2 + i) * .03 * u, y1 + (.1 + hash(i) * .12) * u); g.stroke(); } }
  E(() => { g.fillStyle = "rgba(255,214,122," + (.55 + .45 * near).toFixed(3) + ")"; for (const f of [.25, .5, .75]) { const x = x0 + (x1 - x0) * f, m = (y0 + y1) / 2, a = .15 * u; g.beginPath(); g.moveTo(x - a, m - a * .6); g.lineTo(x + a, m - a * .6); g.lineTo(x, m + a * .8); g.closePath(); g.fill(); }        // arrows pointing down: get low
    g.strokeStyle = "rgba(255,190,100," + (.45 + .5 * near).toFixed(3) + ")"; g.lineWidth = Math.max(1.2, .045 * u); g.strokeRect(x0 - .05 * u, y0, x1 - x0 + .1 * u, y1 - y0); if (wk) { g.fillStyle = "rgba(255,110,90," + (wk * .35).toFixed(3) + ")"; g.fillRect(x0 - .05 * u, y0, x1 - x0 + .1 * u, y1 - y0); } });
}
/* the runner from behind: legs that run, a tunic, the ears and back of the player's own animal, the lantern on its stick, and a cape in the player's colour that streams, lifts in a jump and drags in a slide */
const capeSim = { x: 0, lift: 0, t: 0 };
function drawHero(t, who) {
  const col = who.color;
  const d = PLAYER_D, x = sx(laneX(dispLane) - camFor(dispLane), d), yg = sy(0, d), s = FOCAL / d, air = run.y > 0, sliding = run.slide > 0 && !air, now = performance.now(), still = reduced;
  if (look.wasAir && !air) { look.landT = now; sfxL.land(); } look.wasAir = air;
  const lk = still ? 0 : Math.max(0, 1 - (now - look.landT) / 180), ph = run.z * 2.1, sw = still || air || sliding ? 0 : Math.sin(ph), bob = still || air || sliding ? 0 : Math.abs(Math.cos(ph)) * .07 * s, turnX = still ? 0 : Math.max(-1, Math.min(1, run.lane - dispLane));
  capeSim.x += (turnX - capeSim.x) * .16; capeSim.lift += ((air ? Math.max(-.35, Math.min(1, -run.vy * .11 + .25)) : sliding ? .2 : 0) - capeSim.lift) * .22;
  const blink = run.inv > 0 && !still && (run.f >> 2) % 2 === 0, slk = sliding ? Math.min(1, (Sim.SLIDE - run.slide) / 5, run.slide / 5) : 0;
  g.fillStyle = "rgba(0,0,0,.42)"; g.beginPath(); g.ellipse(x, yg, .42 * s * (1 - Math.min(.5, run.y * .3)) * (1 + slk * .4), .1 * s, 0, 0, 6.3); g.fill();
  g.save(); g.globalAlpha = blink ? .45 : 1; g.translate(x, yg - run.y * s - bob); g.rotate(turnX * .16); g.scale(1 + lk * .16 + slk * .12, (1 - lk * .18) * (1 - slk * .42));
  const ink = "#071320", lw = Math.max(1.5, .032 * s), leg = (side, k) => { const up = Math.max(0, k), hx = side * .11 * s, fx = side * (.12 + slk * .16) * s, fy = -up * .34 * s - (air ? (side > 0 ? .1 : .26) * s : 0); g.lineCap = "round"; g.lineJoin = "round"; for (const [c, w] of [[ink, .2], ["#24485a", .14]]) { g.strokeStyle = c; g.lineWidth = w * s; g.beginPath(); g.moveTo(hx, -.5 * s); g.lineTo(fx + side * up * .05 * s, -.24 * s + fy * .5); g.lineTo(fx, -.05 * s + fy); g.stroke(); } g.fillStyle = "#6b3f22"; g.strokeStyle = ink; g.lineWidth = lw * .8; g.beginPath(); g.ellipse(fx, -.02 * s + fy, .1 * s, up > .2 ? .11 * s : .065 * s, 0, 0, 6.3); g.fill(); g.stroke(); };
  leg(-1, sw); leg(1, -sw);
  g.fillStyle = "#2f7f8c"; g.strokeStyle = ink; g.lineWidth = lw; roundRect(-.24 * s, -1.02 * s, .48 * s, .6 * s, .14 * s); g.fill(); g.stroke();
  /* arms: the left one swings, the right one holds the stick */
  g.lineCap = "round"; for (const [c, w] of [[ink, .17], ["#3aa5b2", .11]]) { g.strokeStyle = c; g.lineWidth = w * s; g.beginPath(); g.moveTo(-.24 * s, -.9 * s); g.lineTo(-.36 * s, (-.66 + sw * .06) * s); g.lineTo((-.3 + (air ? -.16 : 0)) * s, (-.52 + sw * .14 - (air ? .3 : 0)) * s); g.stroke(); g.beginPath(); g.moveTo(.24 * s, -.9 * s); g.lineTo(.38 * s, -.72 * s); g.lineTo(.34 * s, -.88 * s); g.stroke(); }
  /* the cape: five strips of cloth, each a little behind the one before */
  const L = (.56 - capeSim.lift * .14) * s, wave = i => (still ? 0 : Math.sin(ph * 1.1 - i * .9) * .035 * s * (1 + i * .4)), yo = i => -1.0 * s + L * i / 4 * (1 - Math.max(0, capeSim.lift) * .55) - Math.max(0, capeSim.lift) * .12 * s * i, hw = i => (.2 + i * (.055 + Math.max(0, capeSim.lift) * .05)) * s, cx = i => -capeSim.x * i * i * .035 * s + wave(i);
  g.beginPath(); g.moveTo(cx(0) - hw(0), yo(0)); for (let i = 1; i < 5; i++) g.lineTo(cx(i) - hw(i), yo(i)); const n = 6; for (let j = 0; j <= n; j++) { const u = j / n, xx = cx(4) - hw(4) + 2 * hw(4) * u, flap = still ? 0 : Math.sin(ph * 1.3 + j * 1.5) * .045 * s; g.lineTo(xx, yo(4) + (j % 2 ? .07 : 0) * s + flap); } for (let i = 3; i >= 0; i--) g.lineTo(cx(i) + hw(i), yo(i)); g.closePath();
  const cg = g.createLinearGradient(-.4 * s, 0, .45 * s, 0); cg.addColorStop(0, KIT.shade(col, -.5)); cg.addColorStop(.55, KIT.shade(col, -.12)); cg.addColorStop(1, KIT.shade(col, .35)); g.fillStyle = cg; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.lineJoin = "round"; g.stroke();
  g.strokeStyle = "rgba(0,0,0,.22)"; g.lineWidth = lw * .9; for (const o of [-.45, .05, .5]) { g.beginPath(); g.moveTo(cx(0) + o * hw(0), yo(0) + .08 * s); g.quadraticCurveTo(cx(2) + o * hw(2) * 1.1, yo(2), cx(4) + o * hw(4) * 1.1, yo(4) - .02 * s); g.stroke(); }
  /* the head and a scarf */
  PGCrew.draw(g, who, capeSim.x * .03 * s, -1.3 * s, .33 * s, { behind: true, angle: turnX * .1 });
  g.strokeStyle = ink; g.lineWidth = lw;
  g.fillStyle = "#FFD27A"; g.fillRect(-.2 * s, -1.05 * s, .4 * s, .075 * s); g.strokeRect(-.2 * s, -1.05 * s, .4 * s, .075 * s);
  /* the lantern on its stick */
  const sway = still ? 0 : Math.sin(ph) * .07 + capeSim.x * .12, lx = (.56 + sway) * s, ly = (-1.0 + (still ? 0 : Math.abs(Math.cos(ph)) * .03)) * s; g.strokeStyle = ink; g.lineWidth = .075 * s; g.beginPath(); g.moveTo(.33 * s, -.7 * s); g.lineTo(.56 * s, -1.28 * s); g.stroke(); g.strokeStyle = "#8a5a30"; g.lineWidth = .045 * s; g.stroke(); g.strokeStyle = "#c9a56a"; g.lineWidth = .02 * s; g.beginPath(); g.moveTo(.56 * s, -1.28 * s); g.lineTo(lx, ly - .16 * s); g.stroke();
  const hk = (now - look.hitT) / 300, lit = hk >= 0 && hk < 1 && !still ? .35 + .65 * Math.abs(Math.sin(now / 30)) : 1; shine(lx, ly, .95 * s, "255,214,130", .85 * lit); g.fillStyle = lit < .7 ? "#B98A3A" : "#FFE29A"; roundRect(lx - .12 * s, ly - .17 * s, .24 * s, .34 * s, .07 * s); g.fill(); g.strokeStyle = "#5a3a10"; g.lineWidth = Math.max(1, .028 * s); g.stroke(); g.fillStyle = "#FF8A2A"; g.beginPath(); g.ellipse(lx, ly + .03 * s, .035 * s, .075 * s, 0, 0, 6.3); g.fill();
  g.restore();
  if (sliding && !still) for (let i = 0; i < 6; i++) { const k = (t * 5 + i / 6) % 1; g.fillStyle = "rgba(255,226,170," + (.7 * (1 - k)).toFixed(3) + ")"; g.beginPath(); g.arc(x + (hash(i * 7) - .5) * .9 * s, yg + k * .35 * s, (1 - k) * 3 + 1, 0, 6.3); g.fill(); }
}
/* another runner in the room, see-through: placed by the distance their phone has reported, moved on at their speed. They hop what is in their way,
   because a phone only reports how far it got and in which lane */
function drawRival(p, d, camX, t) {
  const s = FOCAL / d, x = sx(laneX(p.lane) - camX, d), yg = sy(0, d), who = PGCrew.at(p.seat), items = course.items, ln = Math.round(p.lane); let up = 0, low = false;
  for (let i = Math.max(0, run.ci - 12); i < items.length && items[i].a < p.z + 3; i++) { const it = items[i]; if (it.lane !== ln || it.b < p.z - 1.2 || it.a > p.z + 1.2) continue; if (it.k === "beam") low = true; else if (it.k !== "pillar") up = Math.max(up, Math.sin(Math.PI * Math.max(0, Math.min(1, (p.z - it.a + 1.2) / (it.b - it.a + 2.4))))); }
  g.save(); g.globalAlpha = Math.min(.62, (48 - d) / 14) * (d < PLAYER_D ? .7 : 1); g.fillStyle = "rgba(0,0,0,.5)"; g.beginPath(); g.ellipse(x, yg, .34 * s, .08 * s, 0, 0, 6.3); g.fill();
  if (low) { g.translate(x, yg); g.scale(1.1, .55); g.translate(-x, -yg); }
  PGCrew.figure(g, who, x, yg - up * .9 * s, 1.55 * s, { pose: up > .05 ? "jump" : reduced ? "stand" : "run", phase: p.z * .34, behind: true }); g.restore();
}
