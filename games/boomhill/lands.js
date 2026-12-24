/* Boomhill: the five landscapes (sky, far layers, soil colours), the bridge and the floating islands, the lake, the supply crates and the special shells.
   Classic script, loaded after look.js; it shares the page's globals. What the ground does is sim.js; this file only draws it. */
"use strict";
const LANDS = {
  hills: { name: "Dusk hills", sky: ["#2E1A48", "#6A3F8A", "#D06F82", "#FFB47A"], far: ["#8A6AA6", "#5F3F80", "#45306A"], soil: ["#7A4E68", "#5A3554", "#2E1A36"], grass: ["#3E8D72", "#7BDCB5", "#C8F5E2"], tuft: "#8FE6C3", stars: 1, moon: "#F5D9C4" },
  peaks: { name: "Twin peaks", sky: ["#1C2C5E", "#3E63A8", "#8FB8DE", "#F6D9D0"], far: ["#8DA9D3", "#5F7DB4", "#3D5790"], soil: ["#8590AE", "#59658C", "#2A3154"], grass: ["#A9C2E6", "#F4F9FF", "#FFFFFF"], tuft: "#DCE9FB", stars: .5, moon: "#FFF4E0" },
  canyon: { name: "Canyon bridge", sky: ["#5B2A4E", "#C2503F", "#F39A52", "#FFE09A"], far: ["#C9714E", "#9A4A42", "#6E3240"], soil: ["#D9824A", "#A84F38", "#4F2230"], grass: ["#8E5A2C", "#E8B45A", "#FFE1A0"], tuft: "#B9A24A", stars: .2, sun: "#FFF1B8" },
  islands: { name: "Floating islands", sky: ["#1E6FA8", "#4FB0D8", "#A9E3E6", "#FDF0CC"], far: ["#8CCBDD", "#69AFCB", "#4C8EB2"], soil: ["#9A7BA0", "#6A5484", "#362C54"], grass: ["#4C9A4E", "#96DB6A", "#DDF9B4"], tuft: "#A9E77E", stars: 0, sun: "#FFFBE0" },
  lake: { name: "The lake", sky: ["#0F2A3F", "#1F6070", "#6FB59A", "#F9D98C"], far: ["#4E8F8A", "#2F6C70", "#1E4C58"], soil: ["#6B6A4E", "#474A3E", "#20272C"], grass: ["#2F7A4B", "#6CCB73", "#C2F2B0"], tuft: "#7FDB86", stars: .6, moon: "#FDF3D0" }
};
const landLook = () => LANDS[scene.kind] || LANDS.hills;
function paintFar(b, kind, L) {
  const lx = u => u * W, ly = y => BY - y * S, R = seeded(kind.length * 7 + 3);
  const layer = (pts, col, edge) => { b.save(); b.shadowColor = "rgba(10,8,30,.3)"; b.shadowBlur = 10; b.fillStyle = col; b.beginPath(); b.moveTo(0, H); pts.forEach(p => b.lineTo(p[0], p[1])); b.lineTo(W, H); b.closePath(); b.fill(); b.restore(); b.strokeStyle = edge || "rgba(255,230,220,.22)"; b.lineWidth = 1.5; b.beginPath(); pts.forEach((p, i) => i ? b.lineTo(p[0], p[1]) : b.moveTo(p[0], p[1])); b.stroke(); };
  [[80, 15, 1.3, 2.9, .4], [62, 13, 1.9, 3.7, 2.1], [44, 11, 2.6, 5.3, 4]].forEach(([base, amp, f1, f2, ph], li) => {
    const pts = [];
    if (kind === "peaks") { let x = -20; while (x < W + 40) { const w = W * (.16 + R() * .16), h = base + 6 + R() * 22; pts.push([x, ly(base - 22)], [x + w * .5, ly(h)]); x += w; } pts.push([W + 40, ly(base - 20)]); layer(pts, L.far[li]); b.fillStyle = "rgba(244,249,255," + (.75 - li * .2) + ")"; for (let i = 1; i < pts.length - 1; i += 2) { const [px, py] = pts[i], q = 9 * S; b.beginPath(); b.moveTo(px, py); b.lineTo(px + q * .55, py + q * .8); b.lineTo(px + q * .2, py + q * .6); b.lineTo(px, py + q * .95); b.lineTo(px - q * .25, py + q * .6); b.lineTo(px - q * .55, py + q * .8); b.fill(); } return; }
    if (kind === "canyon") { let x = -20; while (x < W + 40) { const w = W * (.1 + R() * .14), h = base - 6 + R() * 26, q = w * .12; pts.push([x, ly(base - 18)], [x + q, ly(h)], [x + w * .72, ly(h)], [x + w * .72 + q, ly(base - 18)]); x += w; } layer(pts, L.far[li]); b.strokeStyle = "rgba(255,210,150,.16)"; b.lineWidth = 2; for (let y = 10; y < 100; y += 7) { b.beginPath(); b.moveTo(0, ly(y + li * 2)); b.lineTo(W, ly(y + li * 2)); if (!li) b.stroke(); } return; }
    if (kind === "islands") { for (let i = 0; i < 4 - li; i++) { const x = W * ((i + .5) / (4 - li) + (R() - .5) * .2), y = ly(base + 6 + R() * 30), w = (34 + li * 16) * S * .8, d = w * .5; b.fillStyle = L.far[li]; b.beginPath(); b.moveTo(x - w / 2, y); b.lineTo(x + w / 2, y); b.quadraticCurveTo(x + w * .3, y + d * .5, x + w * .05, y + d); b.quadraticCurveTo(x - w * .3, y + d * .5, x - w / 2, y); b.fill(); b.fillStyle = "rgba(190,240,170,.55)"; b.fillRect(x - w / 2, y - 2, w, 4); b.fillStyle = L.far[li]; for (let k = 0; k < 3; k++) { const tx = x - w * .3 + k * w * .25; b.beginPath(); b.moveTo(tx - 4, y); b.lineTo(tx, y - 12); b.lineTo(tx + 4, y); b.fill(); } }
      for (let i = 0; i < 5; i++) { const x = R() * W, y = H * (.1 + R() * .5), r = 8 + R() * 10; b.fillStyle = "rgba(255,255,255,.34)"; b.beginPath(); b.arc(x, y, r, 0, 7); b.arc(x + r * 1.1, y + 2, r * .8, 0, 7); b.arc(x - r * 1.1, y + 3, r * .7, 0, 7); b.fill(); } return; }
    for (let i = 0; i <= 64; i++) { const u = i / 64; pts.push([lx(u), ly(base - 6 + amp * (Math.sin(u * f1 * 6.28 + ph) * .6 + Math.sin(u * f2 * 6.28 + ph * 2) * .4))]); } layer(pts, L.far[li]);
    if (li > 0) { b.fillStyle = "rgba(20,16,40,.35)"; for (let i = 0; i < 16; i++) { const p = pts[(R() * 64) | 0], h = 9 + R() * 8; b.beginPath(); b.moveTo(p[0] - 3.5, p[1] + 2); b.lineTo(p[0], p[1] - h); b.lineTo(p[0] + 3.5, p[1] + 2); b.fill(); } }
  });
}
/* bridge and islands: one piece for every unbroken run of slab columns */
function drawSlabs(now) {
  const hi = scene.hi, lo = scene.lo, L = landLook(); if (!hi || !hi.length) return;
  const piece = (a, b, dy, al) => {
    ctx.save(); ctx.globalAlpha = al; ctx.translate(0, dy);
    if (scene.kind === "canyon") {
      for (let x = a; x <= b; x++) { const y = sy(hi[x]); ctx.fillStyle = x % 3 ? "#9A6238" : "#7C4A2A"; ctx.fillRect(sx(x), y, S + .6, (hi[x] - lo[x]) * S * .55); ctx.fillStyle = "#D79A5C"; ctx.fillRect(sx(x), y, S + .6, Math.max(1.5, .8 * S)); if (x % 6 === 0) { ctx.strokeStyle = "#5E3620"; ctx.lineWidth = Math.max(1, .7 * S); ctx.beginPath(); ctx.moveTo(sx(x), y + 2.4 * S); ctx.lineTo(sx(Math.min(b, x + 3)), sy(lo[x])); ctx.lineTo(sx(Math.min(b, x + 6)), y + 2.4 * S); ctx.stroke(); } }
      ctx.strokeStyle = "rgba(94,54,32,.9)"; ctx.lineWidth = Math.max(1, .6 * S); ctx.beginPath(); for (let x = a; x <= b; x += 1) { const y = sy(hi[x] + 3.4 - Math.abs(((x - a) % 8) - 4) * -.22); x === a ? ctx.moveTo(sx(x), y) : ctx.lineTo(sx(x), y); if ((x - a) % 8 === 0) { ctx.moveTo(sx(x), sy(hi[x])); ctx.lineTo(sx(x), y); } } ctx.stroke(); ctx.fillStyle = "rgba(40,16,24,.28)"; for (let x = a; x <= b; x++) ctx.fillRect(sx(x), sy(lo[x] + 2.4), S + .6, .8 * S);
    } else {
      const path = () => { ctx.beginPath(); ctx.moveTo(sx(a), sy(hi[a])); for (let x = a; x <= b; x++) ctx.lineTo(sx(x + .5), sy(hi[x])); ctx.lineTo(sx(b + 1), sy(hi[b])); for (let x = b; x >= a; x--) ctx.lineTo(sx(x + .5), sy(lo[x] - ((x * 7) % 3) * .5)); ctx.closePath(); };
      const g = ctx.createLinearGradient(0, sy(hi[a] + 2), 0, sy(hi[a] - 16)); g.addColorStop(0, L.soil[0]); g.addColorStop(1, L.soil[2]); ctx.fillStyle = g; path(); ctx.fill(); ctx.save(); path(); ctx.clip(); if (dirtPat) { ctx.fillStyle = dirtPat; ctx.fillRect(sx(a), 0, (b - a + 1) * S, H); } ctx.restore();
      ctx.lineJoin = ctx.lineCap = "round"; for (const [c, w, o] of [[L.grass[0], 2.4, 1], [L.grass[1], 1.6, 0], [L.grass[2], .5, -.5]]) { ctx.strokeStyle = c; ctx.lineWidth = Math.max(1, w * S); ctx.beginPath(); for (let x = a; x <= b; x++) x === a ? ctx.moveTo(sx(x + .5), sy(hi[x]) + o * S) : ctx.lineTo(sx(x + .5), sy(hi[x]) + o * S); ctx.stroke(); }
      ctx.lineCap = "butt"; ctx.fillStyle = "rgba(255,255,255,.25)"; for (let i = 0; i < 3; i++) { const k = reduced ? i / 3 : (now / 2600 + i / 3) % 1; ctx.globalAlpha = al * (1 - k); ctx.fillRect(sx(a + (b - a) * (.3 + .2 * i)), sy(lo[Math.floor((a + b) / 2)] - k * 9), 1.5, 1.5 + S); }      // crumbs falling from the underside
    }
    ctx.restore();
  };
  for (let x = 0; x < Sim.W; x++) { if (!(hi[x] > lo[x])) continue; let b = x; while (b + 1 < Sim.W && hi[b + 1] > lo[b + 1]) b++; piece(x, b, 0, 1); x = b; }
  if (scene.fall) { const k = (now - scene.fall.t) / 700; if (k >= 1 || reduced) scene.fall = null; else if (k > 0) { const h0 = scene.hi, l0 = scene.lo; scene.fall.runs.forEach(([a, b, h, l]) => { scene.hi = hi.slice(); scene.lo = lo.slice(); for (let x = a; x <= b; x++) { hi[x] = h[x - a]; lo[x] = l[x - a]; } piece(a, b, k * k * 60 * S, 1 - k); for (let x = a; x <= b; x++) { hi[x] = scene.hi[x]; lo[x] = scene.lo[x]; } }); scene.hi = h0; scene.lo = l0; } }
}
function drawWater(now, back) {
  if (!scene.water) return; const wet = Sim.flood(scene.terrain.map(Math.round), scene.water, scene.lake), y = sy(scene.water), wave = x => reduced ? 0 : Math.sin(now / 420 + x * .4) * .5 + Math.sin(now / 700 + x * .17) * .5;
  for (let x = 0; x < Sim.W; x++) { if (!wet[x]) continue; let b = x; while (b + 1 < Sim.W && wet[b + 1]) b++; ctx.beginPath(); ctx.moveTo(sx(x), y); for (let q = x; q <= b + 1; q++) ctx.lineTo(sx(q), y + wave(q) * S * .5); for (let q = b; q >= x; q--) { ctx.lineTo(sx(q + 1), sy(scene.terrain[q])); ctx.lineTo(sx(q), sy(scene.terrain[q])); } ctx.closePath(); const g = ctx.createLinearGradient(0, y, 0, y + 24 * S); g.addColorStop(0, back ? "rgba(60,150,190,.55)" : "rgba(70,190,210,.42)"); g.addColorStop(1, "rgba(14,50,90,.75)"); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = "rgba(225,252,255,.85)"; ctx.lineWidth = 1.6; ctx.beginPath(); for (let q = x; q <= b + 1; q++) q === x ? ctx.moveTo(sx(q), y + wave(q) * S * .5) : ctx.lineTo(sx(q), y + wave(q) * S * .5); ctx.stroke(); ctx.fillStyle = "rgba(255,240,190,.28)"; for (let i = 0; i < (b - x) / 7; i++) ctx.fillRect(sx(x + 3 + i * 7) + wave(i * 5) * 3, y + (3 + (i % 3) * 3) * S, 4 * S, 1.2); x = b; }
}
function drawCrates(now) {
  scene.crates.forEach(c => { const age = c.t0 ? (now - c.t0) / 900 : 1, k = reduced ? 1 : clamp(age, 0, 1), y0 = c.y + (1 - k) * 60, sw = k < 1 ? Math.sin(now / 200) * 4 : 0, X = sx(c.x + .5) + sw, Y = sy(y0), q = 3.4 * S;
    if (k < 1) { ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1; ctx.beginPath(); for (const d of [-1, 0, 1]) { ctx.moveTo(X, Y - q * 2); ctx.lineTo(X + d * 5 * S, Y - q * 2 - 8 * S); } ctx.stroke(); for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? "#FFE9D6" : "#FF6F91"; ctx.beginPath(); ctx.moveTo(X, Y - q * 2 - 13 * S); ctx.arc(X, Y - q * 2 - 7.6 * S, 5.8 * S, Math.PI + i * Math.PI / 4, Math.PI + (i + 1) * Math.PI / 4); ctx.closePath(); ctx.fill(); } }
    else { const gl = ctx.createRadialGradient(X, Y - q, 1, X, Y - q, q * 3); gl.addColorStop(0, "rgba(255,220,130," + (reduced ? .4 : .3 + .15 * Math.sin(now / 300)) + ")"); gl.addColorStop(1, "rgba(255,220,130,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(X, Y - q, q * 3, 0, 7); ctx.fill(); }
    ctx.fillStyle = "#B9772F"; ctx.strokeStyle = "#4A2A12"; ctx.lineWidth = Math.max(1, .4 * S); rr(X - q, Y - q * 2, q * 2, q * 2, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#E3A654"; ctx.fillRect(X - q + 1, Y - q * 2 + 1, q * 2 - 2, q * .4); ctx.fillStyle = "#FFE9D6"; ctx.fillRect(X - q * .2, Y - q * 1.62, q * .4, q * 1.2); ctx.fillRect(X - q * .6, Y - q * 1.22, q * 1.2, q * .4); });
}
/* the shapes of the weapons, shared by the shells in flight and the weapon buttons (24 units wide, centred on 0,0) */
const SHOT_ART = {
  shell: '<circle r="6.5" fill="#FFF6E0" stroke="#3B2140" stroke-width="2"/><circle cx="-2" cy="-2" r="1.8" fill="#fff"/>',
  boulder: '<path d="M-9 1-6-7 2-9 9-3 7 6 0 9-7 7Z" fill="#9C8AA0" stroke="#3B2140" stroke-width="2" stroke-linejoin="round"/><path d="M-4-3 1-5M-2 3 4 1" stroke="#6E5D74" stroke-width="1.8" stroke-linecap="round"/>',
  split: '<g fill="#FFC857" stroke="#3B2140" stroke-width="1.8"><circle cx="-5" cy="3" r="4.4"/><circle cx="5" cy="3" r="4.4"/><circle cy="-5" r="4.4"/></g>',
  digger: '<path d="M-8-6H1L10 0 1 6H-8Z" fill="#7BDCB5" stroke="#3B2140" stroke-width="2" stroke-linejoin="round"/><path d="M-4-6v12M1-6 4 4" stroke="#3B2140" stroke-width="1.6"/>',
  bounce: '<circle r="7.5" fill="#FF8FAB" stroke="#3B2140" stroke-width="2"/><path d="M-7-2C-2 1 2 1 7-2M0-7V7" stroke="#fff" stroke-width="2" fill="none"/>',
  dirt: '<path d="M-10 6C-8-1-4-7 0-7S8-1 10 6Z" fill="#B07A4A" stroke="#3B2140" stroke-width="2" stroke-linejoin="round"/><path d="M-4 2h.01M1-2h.01M4 3h.01" stroke="#5E3A22" stroke-width="2.6" stroke-linecap="round"/>',
  magnet: '<path d="M-8-8V1a8 8 0 0 0 16 0V-8H3V1a3 3 0 0 1-6 0V-8Z" fill="#FF6B5E" stroke="#3B2140" stroke-width="2" stroke-linejoin="round"/><path d="M-7-6h3M4-6h3" stroke="#fff" stroke-width="3.4"/>'
};
const WHINT = { shell: "Shell: never runs out.", boulder: "Boulder: a big hole, more damage.", split: "Splitter: opens into three at the top.", digger: "Digger: drills into the hill first.", bounce: "Bouncer: skips off the ground twice.", dirt: "Dirt bomb: builds a hill, hurts nobody.", magnet: "Magnet: pulls every tank five steps toward it." };
const WNAME = { shell: "Shell", boulder: "Boulder", split: "Splitter", digger: "Digger", bounce: "Bouncer", dirt: "Dirt", magnet: "Magnet", repair: "Repair kit" };
const weaponSvg = (w, s) => `<svg width="${s}" height="${s}" viewBox="-12 -12 24 24" aria-hidden="true">${SHOT_ART[w]}</svg>`;
const shotImg = {}; for (const w in SHOT_ART) { shotImg[w] = new Image(); shotImg[w].src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-12 -12 24 24">${SHOT_ART[w]}</svg>`); }
function drawShells(now) {
  for (const s of scene.shells) {
    const c = hue(s.seat), tr = s.trail; for (let i = 1; i < tr.length; i++) { const k = i / tr.length; ctx.strokeStyle = c; ctx.globalAlpha = k * .7; ctx.lineWidth = (s.w === "boulder" ? 3.2 : 2.2) * k + .5; ctx.beginPath(); ctx.moveTo(sx(tr[i - 1][0]), sy(tr[i - 1][1])); ctx.lineTo(sx(tr[i][0]), sy(tr[i][1])); ctx.stroke(); }
    ctx.globalAlpha = 1; const X = sx(s.x), Y = sy(s.y), r = (s.w === "boulder" ? 4.2 : s.kid ? 2.4 : 3.3) * S, a = tr.length > 1 ? Math.atan2(-(tr[tr.length - 1][1] - tr[tr.length - 2][1]), tr[tr.length - 1][0] - tr[tr.length - 2][0]) : 0;
    const g = ctx.createRadialGradient(X, Y, 0, X, Y, r * 2.6); g.addColorStop(0, "rgba(255,240,200,.85)"); g.addColorStop(1, "rgba(255,111,145,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y, r * 2.6, 0, 7); ctx.fill();
    ctx.save(); ctx.translate(X, Y); ctx.rotate(s.w === "digger" ? a + (s.drill && !reduced ? Math.sin(now / 12) * .15 : 0) : reduced ? 0 : now / 160); const im = shotImg[s.kid ? "shell" : s.w]; if (im && im.complete) ctx.drawImage(im, -r * 1.2, -r * 1.2, r * 2.4, r * 2.4); ctx.restore();
    if (s.drill && !reduced) for (let i = 0; i < 2; i++) scene.parts.push({ x: s.x, y: s.y, vx: (Math.random() - .5) * 1.4, vy: .4 + Math.random(), life: .5, c: landLook().soil[0], s: .8 });
  }
}
/* the distance a tank can still drive, under the tank while you aim */
function drawFuel(t) {
  const X = sx(t.x + .5), Y = sy(t.y) + 3.4 * S, w = 26 * S * .8, used = Math.abs(sel.drive); ctx.fillStyle = "rgba(20,8,30,.7)"; rr(X - w / 2 - 2, Y - 2, w + 4, 8, 4); ctx.fill(); for (let i = 0; i < Sim.DRIVE; i++) { ctx.fillStyle = i < Sim.DRIVE - used ? "#6FD3FF" : "rgba(255,255,255,.16)"; ctx.fillRect(X - w / 2 + i * w / Sim.DRIVE + .5, Y, w / Sim.DRIVE - 1, 4); }
}
