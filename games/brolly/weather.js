/* Brolly Dash: the world behind the game. The roofs scroll past in three layers, and the weather goes from drizzle to storm (with gusts) to a rainbow.
   Which weather it is and when a gust blows come from sim.js (weatherAt, windAt, warnAt); this file only draws them. Uses the page's globals. */
"use strict";
const SKY = [[[86, 124, 152], [138, 170, 190], [190, 208, 214]], [[24, 34, 58], [52, 70, 98], [96, 112, 134]], [[86, 170, 220], [168, 214, 236], [255, 226, 178]]];      // top, middle, bottom for drizzle, storm, rainbow
const world = { layers: null, key: "", bolt: -1e9, boltN: -1, boltSeed: 0, gustSnd: 0 };
const mixc = (a, b, k) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",") + ")";
/* paint one long strip per layer once; they repeat for ever */
function layersOf() {
  const dpr = Math.min(2, devicePixelRatio || 1), key = W + "x" + H + "@" + dpr + ":" + LEDGE + ":" + Math.round(CW); if (key === world.key) return world.layers; world.key = key;
  const R = KIT.seeded(5), ly = H - LEDGE + FOOT - 12, make = (w, h, y, paint) => { const c = document.createElement("canvas"); c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); const b = c.getContext("2d"); b.setTransform(dpr, 0, 0, dpr, 0, 0); b.translate(0, -y); paint(b, w); return { c, w, h, y }; };
  const far = make(720, 260, ly - 230, (b, w) => { let x = 0; while (x < w) { const q = Math.min(w - x, 34 + R() * 44), h = 60 + R() * 110; b.fillStyle = "#7F9BB3"; b.fillRect(x, ly - h, q + 1, h + 40); const k = R(); if (k < .4) { b.beginPath(); b.moveTo(x, ly - h); b.lineTo(x + q / 2, ly - h - 18 - R() * 14); b.lineTo(x + q, ly - h); b.fill(); } else if (k < .55) { b.beginPath(); b.arc(x + q / 2, ly - h, q * .36, Math.PI, 0); b.fill(); b.fillRect(x + q / 2 - 1, ly - h - q * .36 - 14, 2, 14); } else b.fillRect(x + q * .6, ly - h - 12, 6, 12); x += q; } });
  const mid = make(980, 230, ly - 200, (b, w) => { let x = 6; const cols = ["#4C6A88", "#5B6086", "#4B7484", "#6A5F7E"]; let i = 0; while (x < w - 50) { const q = Math.min(w - x - 4, 62 + R() * 60), h = 50 + R() * 84; b.fillStyle = cols[i++ % 4]; b.fillRect(x, ly - h, q, h + 34); b.fillStyle = "#2F4763"; b.beginPath(); b.moveTo(x - 5, ly - h); b.lineTo(x + q * .25, ly - h - 24); b.lineTo(x + q * .75, ly - h - 24); b.lineTo(x + q + 5, ly - h); b.fill();
    for (let wy = ly - h + 12; wy < ly - 8; wy += 20) for (let wx = x + 9; wx < x + q - 12; wx += 18) { const lit = R() < .5; b.fillStyle = lit ? "#FFD58A" : "#2C4159"; b.fillRect(wx, wy, 9, 12); if (lit) { b.fillStyle = "rgba(255,213,138,.2)"; b.fillRect(wx - 3, wy - 3, 15, 18); b.fillStyle = "rgba(90,60,20,.5)"; b.fillRect(wx + 4, wy, 1, 12); } }
    if (R() < .6) { const cx = x + q * .7; b.fillStyle = "#5A3A34"; b.fillRect(cx, ly - h - 34, 11, 22); b.fillStyle = "#3f2925"; b.fillRect(cx - 2, ly - h - 37, 15, 4); } x += q + 6 + R() * 16; } });
  /* the roof you run on: four kinds of house, each with its own tiles; one roof of the course (sim.js: course.roofs) is a piece of one of these, cut to its width.
     What stands on it (chimney, dormer, washing line, water tank) is a picture of its own, so that a roof with an attic window can do without. */
  const HOUSES = [["#E07454", "#A9452F"], ["#6E8FB0", "#3F5F82"], ["#7FAE84", "#4A7A58"], ["#D9A24E", "#A5702A"]], hw = 330, wide = Math.ceil(CW * 6), deep = LEDGE + Math.ceil(1.6 * SY) + 20;
  const roofs = HOUSES.map(([c1, c2]) => make(wide, deep, ly, b => {
    b.fillStyle = "#7A8C9C"; b.fillRect(0, ly + 12, wide, 9); b.fillStyle = "#C2D0DB"; b.fillRect(0, ly + 12, wide, 2.5); b.fillStyle = "rgba(0,0,0,.25)"; b.fillRect(0, ly + 21, wide, 2); for (let gx = 30; gx < wide; gx += 110) { b.fillStyle = "#6A7C8C"; b.fillRect(gx, ly + 10, 4, 14); }
    b.fillStyle = c2; b.fillRect(0, ly + 23, wide, deep); for (let row = 0; row * 16 < deep; row++) { const y = ly + 23 + row * 16; for (let tx = (row % 2) * -14; tx < wide; tx += 28) { const tg = b.createLinearGradient(0, y, 0, y + 16); tg.addColorStop(0, c1); tg.addColorStop(1, c2); b.fillStyle = tg; b.beginPath(); b.moveTo(tx, y); b.lineTo(tx + 28, y); b.lineTo(tx + 28, y + 10); b.quadraticCurveTo(tx + 14, y + 19, tx, y + 10); b.closePath(); b.fill(); b.strokeStyle = "rgba(20,20,30,.28)"; b.lineWidth = 1; b.stroke(); } }
  }));
  const tops = HOUSES.map((_, q) => make(hw, 120, ly - 106, b => { const x0 = 0, y = ly + 12;
      if (q === 0) { const cx = x0 + 120; b.fillStyle = "#8E3B28"; b.fillRect(cx, y - 62, 36, 62); b.strokeStyle = "rgba(255,200,170,.3)"; b.lineWidth = 1; for (let yy = y - 54; yy < y; yy += 8) { b.beginPath(); b.moveTo(cx, yy); b.lineTo(cx + 36, yy); b.stroke(); } b.fillStyle = "#6E2C1D"; b.fillRect(cx - 4, y - 69, 44, 9); for (const px2 of [6, 21]) { b.fillStyle = "#C97A52"; b.fillRect(cx + px2, y - 81, 10, 13); } }
      if (q === 1) { const cx = x0 + 180; b.fillStyle = "#E8EEF3"; b.beginPath(); b.moveTo(cx - 36, y); b.lineTo(cx - 36, y - 38); b.lineTo(cx, y - 66); b.lineTo(cx + 36, y - 38); b.lineTo(cx + 36, y); b.fill(); b.fillStyle = "#3F5F82"; b.beginPath(); b.moveTo(cx - 46, y - 34); b.lineTo(cx, y - 74); b.lineTo(cx + 46, y - 34); b.lineTo(cx + 38, y - 30); b.lineTo(cx, y - 62); b.lineTo(cx - 38, y - 30); b.fill(); b.fillStyle = "#FFD58A"; b.fillRect(cx - 15, y - 34, 30, 28); b.strokeStyle = "#3F5F82"; b.lineWidth = 3; b.strokeRect(cx - 15, y - 34, 30, 28); b.beginPath(); b.moveTo(cx, y - 34); b.lineTo(cx, y - 6); b.moveTo(cx - 15, y - 20); b.lineTo(cx + 15, y - 20); b.stroke(); b.fillStyle = "#24384F"; b.beginPath(); b.ellipse(cx - 5, y - 10, 5, 6, 0, 0, 7); b.arc(cx - 5, y - 18, 4, 0, 7); b.fill(); b.beginPath(); b.moveTo(cx - 9, y - 20); b.lineTo(cx - 8, y - 26); b.lineTo(cx - 5, y - 21); b.lineTo(cx - 2, y - 26); b.lineTo(cx - 1, y - 20); b.fill(); }
      if (q === 2) { b.strokeStyle = "#D7E0E8"; b.lineWidth = 1.5; b.fillStyle = "#6A5038"; b.fillRect(x0 + 60, y - 70, 5, 70); b.fillRect(x0 + 260, y - 70, 5, 70); b.beginPath(); b.moveTo(x0 + 62, y - 66); b.quadraticCurveTo(x0 + 162, y - 52, x0 + 262, y - 66); b.stroke(); [["#E76F51", 88], ["#F2C14E", 124], ["#F4F7FA", 160], ["#7FC4B8", 200]].forEach(([c, dx], i) => { const cy = y - 58 + (i === 1 || i === 2 ? 3 : 0); b.fillStyle = c; if (i % 2) b.fillRect(x0 + dx, cy, 22, 30); else { b.beginPath(); b.moveTo(x0 + dx, cy); b.lineTo(x0 + dx + 28, cy); b.lineTo(x0 + dx + 34, cy + 10); b.lineTo(x0 + dx + 26, cy + 12); b.lineTo(x0 + dx + 26, cy + 32); b.lineTo(x0 + dx + 3, cy + 32); b.lineTo(x0 + dx + 3, cy + 12); b.lineTo(x0 + dx - 6, cy + 10); b.fill(); } }); }
      if (q === 3) { const cx = x0 + 190; b.strokeStyle = "#5A4630"; b.lineWidth = 5; for (const dx of [-24, 24]) { b.beginPath(); b.moveTo(cx + dx, y); b.lineTo(cx + dx * .8, y - 34); b.stroke(); } b.fillStyle = "#9A6B3E"; b.fillRect(cx - 30, y - 78, 60, 46); b.strokeStyle = "rgba(50,30,10,.5)"; b.lineWidth = 1.5; for (let i = 1; i < 5; i++) { b.beginPath(); b.moveTo(cx - 30 + i * 12, y - 78); b.lineTo(cx - 30 + i * 12, y - 32); b.stroke(); } b.fillStyle = "#4A5D70"; for (const yy of [-70, -44]) b.fillRect(cx - 32, y + yy, 64, 4); b.beginPath(); b.moveTo(cx - 36, y - 78); b.lineTo(cx, y - 98); b.lineTo(cx + 36, y - 78); b.fill(); }
  }));
  return (world.layers = { far, mid, roofs, tops });
}
function scrollLayer(l, off, al) { let x = -(((off % l.w) + l.w) % l.w); g.globalAlpha = al == null ? 1 : al; for (; x < W; x += l.w) g.drawImage(l.c, x, l.y, l.w, l.h); g.globalAlpha = 1; }
/* how much of each weather there is right now: the change from one to the next takes about a second and a half */
function weatherMix() {
  const f = run ? run.f : 0, len = run ? run.len || run.max : 1, w = Sim.weatherAt(f, len), since = Math.min(f, f - [0, len * .28, len * .78][w]), k = w ? Math.min(1, since / 90) : 1;
  return { w, k, storm: w === 1 ? k : w === 2 ? 1 - k : 0, bow: w === 2 ? k : 0 };
}
function skyOf(m) { const a = SKY[Math.max(0, m.w - 1)], b = SKY[m.w], gr = g.createLinearGradient(0, 0, 0, H - LEDGE + 20); [0, .55, 1].forEach((p, i) => gr.addColorStop(p, mixc(a[i], b[i], m.w ? m.k : 1))); g.fillStyle = gr; g.fillRect(-8, -8, W + 16, H + 16); }
function rainbow(k, t) {
  if (k <= 0) return; g.save(); g.globalAlpha = k; const sun = g.createRadialGradient(W * .84, H * .2, 4, W * .84, H * .2, W * .6); sun.addColorStop(0, "rgba(255,250,214,.95)"); sun.addColorStop(.18, "rgba(255,236,160,.5)"); sun.addColorStop(1, "rgba(255,236,160,0)"); g.fillStyle = sun; g.fillRect(0, 0, W, H);
  if (!KIT.reduced()) { g.translate(W * .84, H * .2); g.rotate(t * .05); g.fillStyle = "rgba(255,244,190,.16)"; for (let i = 0; i < 9; i++) { g.rotate(6.283 / 9); g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 1.2, -26); g.lineTo(W * 1.2, 26); g.fill(); } g.setTransform(g.getTransform()); }
  g.restore(); g.save(); g.lineWidth = 9; const cx = W * .42, cy = H * .78, r0 = Math.min(W * .62, H * .5), sweep = KIT.reduced() ? 1 : KIT.ease.out(k); ["#F2665A", "#F7A04B", "#F9DC5C", "#7CCB7A", "#5AAFE8", "#8E7BE0"].forEach((c, i) => { g.globalAlpha = .62 * k; g.strokeStyle = c; g.beginPath(); g.arc(cx, cy, r0 - i * 8.5, Math.PI, Math.PI * (1 + sweep)); g.stroke(); }); g.restore();
}
function clouds(m, t) {
  const still = KIT.reduced(), up = m.bow * 46;
  for (let i = 0; i < 8; i++) { const w = 104 + hash(i + 1) * 46, span = W + 180, x = ((i * span / 8 - (still ? 0 : t * (9 + m.storm * 26)) - hash(i) * 20) % span + span) % span - 90, dark = m.storm, y = -up;
    const c1 = mixc(m.bow ? [205, 222, 236] : [104, 130, 156], [30, 42, 66], dark), c2 = mixc(m.bow ? [246, 250, 253] : [138, 162, 184], [48, 62, 92], dark);
    g.fillStyle = c1; g.beginPath(); g.ellipse(x, y + 10, w * .5, 26, 0, 0, 7); g.ellipse(x - w * .28, y + 2, w * .3, 24, 0, 0, 7); g.ellipse(x + w * .3, y + 4, w * .3, 22, 0, 0, 7); g.fill(); g.fillStyle = c2; g.beginPath(); g.ellipse(x - 4, y + 1, w * .4, 18, 0, 0, 7); g.ellipse(x + w * .22, y - 3, w * .22, 15, 0, 0, 7); g.fill(); }
}
function lightning(m, now) {
  if (KIT.reduced() || m.storm < .8) return; const n = Math.floor(run.f / 260); if (n !== world.boltN) { world.boltN = n; world.bolt = now; world.boltSeed = n * 13 + 1; if (run.f > 60) sfxL.thunder(); }
  const k = (now - world.bolt) / 420; if (k >= 1) return; const a = k < .12 ? 1 : k < .2 ? .25 : k < .3 ? .8 : (1 - k) * .5;
  g.fillStyle = "rgba(214,226,255," + (a * .28).toFixed(3) + ")"; g.fillRect(0, 0, W, H); g.strokeStyle = "rgba(240,246,255," + a.toFixed(3) + ")"; g.lineWidth = 3; g.lineJoin = "round"; let x = W * (.15 + hash(world.boltSeed) * .7), y = 18; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 7; i++) { x += (hash(world.boltSeed + i * 3) - .5) * 46; y += H * .065; g.lineTo(x, y); } g.stroke();
}
function rain(m, wind, t) {
  if (KIT.reduced() || m.bow > .85) return; const al = (1 - m.bow) * (m.storm > .3 ? 1 : .62), n1 = 34 + Math.round(m.storm * 44), n2 = 14 + Math.round(m.storm * 34), sl = -.3 + wind * 1.05;
  const layer = (n, sp, len, a, w, seed) => { g.strokeStyle = "rgba(226,240,252," + (a * al).toFixed(3) + ")"; g.lineWidth = w; g.beginPath(); for (let i = 0; i < n; i++) { const y = ((hash(i * 5 + seed + 1) * H + t * sp) % (H + 40)) - 20, x0 = hash(i * 7 + seed) * (W + 160) - 80, x = ((x0 + y * sl) % (W + 60) + W + 60) % (W + 60) - 30; g.moveTo(x, y); g.lineTo(x + len * sl, y + len); } g.stroke(); };
  layer(n1, 260, 10, .26, 1, 11); layer(n2, 640, 20, .5, 1.6, 3);
}
/* a gust: a second of warning (a badge and an arrow on the side it comes from), then streaks of wind and leaves across the screen */
function gusts(now, t) {
  const len = run.len || run.max, w = Sim.windAt(course, run.f, len), q = Sim.warnAt(course, run.f, len);
  if (q && world.gustSnd !== 1) { world.gustSnd = 1; sfxL.gust(); KIT.buzz([10, 40, 10]); } if (!q && !w) world.gustSnd = 0;
  if (w && !KIT.reduced()) { const d = Math.sign(w), a = Math.abs(w) / Sim.PUSH; g.strokeStyle = "rgba(240,248,255," + (.55 * a).toFixed(3) + ")"; g.lineCap = "round"; for (let i = 0; i < 9; i++) { const y = H * (.12 + .075 * i) + Math.sin(t * 2 + i) * 6, sp = 700 + hash(i) * 500, x = (((hash(i * 3) * W + t * sp) % (W + 260)) - 130), xx = d > 0 ? x : W - x, L = 70 + hash(i + 7) * 70; g.lineWidth = 2 + hash(i) * 1.5; g.beginPath(); g.moveTo(xx, y); g.quadraticCurveTo(xx + d * L * .5, y - 8, xx + d * L, y + 2); if (i % 3 === 0) g.arc(xx + d * L, y - 6, 8, Math.PI / 2, d > 0 ? -Math.PI : 0, d > 0); g.stroke(); }
    for (let i = 0; i < 7; i++) { const x = (hash(i * 11) * W + t * (420 + hash(i) * 260)) % (W + 40) - 20, xx = d > 0 ? x : W - x, y = H * (.2 + hash(i * 5) * .55) + Math.sin(t * 6 + i) * 14; g.save(); g.translate(xx, y); g.rotate(t * 8 + i); g.fillStyle = ["#E8944F", "#C9B04A", "#7FA65A"][i % 3]; g.globalAlpha = a; g.beginPath(); g.ellipse(0, 0, 6, 3, 0, 0, 7); g.fill(); g.restore(); } }
  if (q || w) { const d = q ? q.dir : Math.sign(w), txt = q ? "GUST COMING" : "HOLD ON!", pulse = KIT.reduced() || !q ? 1 : 1 + .07 * Math.sin(now / 60); g.save(); g.translate(W / 2, H * .2); g.scale(pulse, pulse); g.font = "600 20px Fredoka, sans-serif"; const tw = g.measureText(txt).width + 86; g.fillStyle = q ? "#FFD25A" : "rgba(29,53,87,.88)"; roundRect(-tw / 2, -20, tw, 40, 20); g.fill(); g.fillStyle = q ? "#1D3557" : "#F4F9FD"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 1); g.strokeStyle = g.fillStyle; g.lineWidth = 3.4; g.lineCap = g.lineJoin = "round"; for (const s of [-1, 1]) for (const o of [0, 8]) { const ax = s * (tw / 2 - 24) + o - 4; g.beginPath(); g.moveTo(ax - d * 3, -7); g.lineTo(ax + d * 4, 0); g.lineTo(ax - d * 3, 7); g.stroke(); } g.restore(); }
}
/* a kitten under a red balloon */
function drawKitten(x, y, r, t) {
  const sw = KIT.reduced() ? 0 : Math.sin(t * 2.4) * .12; g.save(); g.translate(x, y); g.rotate(sw); const gl = g.createRadialGradient(0, -r * .6, 0, 0, -r * .6, r * 3); gl.addColorStop(0, "rgba(255,240,170,.55)"); gl.addColorStop(1, "rgba(255,240,170,0)"); g.fillStyle = gl; g.beginPath(); g.arc(0, -r * .6, r * 3, 0, 7); g.fill();
  g.strokeStyle = "#F4F9FD"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -r * .5); g.quadraticCurveTo(r * .2, -r * 1.1, 0, -r * 1.6); g.stroke(); const bg = g.createRadialGradient(-r * .35, -r * 2.8, 2, 0, -r * 2.4, r * 1.15); bg.addColorStop(0, "#FFB3A6"); bg.addColorStop(.5, "#E7503F"); bg.addColorStop(1, "#A82E22"); g.fillStyle = bg; g.strokeStyle = "#3B1E12"; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -r * 2.45, r * .92, r * 1.05, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-4, -r * 1.36); g.lineTo(4, -r * 1.36); g.lineTo(0, -r * 1.52); g.fill();
  g.fillStyle = "#F2B25A"; g.lineWidth = 2; g.beginPath(); g.ellipse(0, r * .55, r * .5, r * .62, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "#F2B25A"; g.lineWidth = 5; g.lineCap = "round"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * r * .35, r * .3); g.lineTo(s * r * .14, -r * .5); g.stroke(); } g.beginPath(); g.moveTo(r * .3, r); g.quadraticCurveTo(r * .95, r * 1.1 + sw * 30, r * .85, r * .55); g.stroke();
  g.fillStyle = "#F2B25A"; g.strokeStyle = "#3B1E12"; g.lineWidth = 2; g.beginPath(); g.moveTo(-r * .62, -r * .2); g.lineTo(-r * .55, -r * .82); g.lineTo(-r * .12, -r * .52); g.lineTo(r * .12, -r * .52); g.lineTo(r * .55, -r * .82); g.lineTo(r * .62, -r * .2); g.quadraticCurveTo(r * .6, r * .32, 0, r * .34); g.quadraticCurveTo(-r * .6, r * .32, -r * .62, -r * .2); g.fill(); g.stroke(); g.fillStyle = "#3B1E12"; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * .26, -r * .14, r * .1, 0, 7); g.fill(); } g.fillStyle = "#E7705F"; g.beginPath(); g.arc(0, r * .04, r * .07, 0, 7); g.fill(); g.lineWidth = 1.2; g.beginPath(); g.arc(-r * .09, r * .1, r * .09, 0, 3.1); g.arc(r * .09, r * .1, r * .09, 0, 3.1); g.stroke(); g.restore();
}
/* the roofs of the course, each at its own height. They roll by exactly as sim.js says, because the runner stands on them. */
const roofY = x => H - LEDGE + FOOT - Sim.roofAt(course, x + run.f * Sim.ROLL, run.ri) * SY;                 // where the top of the roof is (pixels) under column x
function drawRoofs(L, m, t) {
  const at = run.f * Sim.ROLL + camX, end = at + W / CW, list = course.roofs || [{ a: -9, b: 1e9, h: 0 }];
  const each = fn => { for (let i = Math.max(0, (run.ri || 0) - 1); i < list.length && list[i].a < end + 2; i++) { const s = list[i], n = Math.max(1, Math.ceil((s.b - s.a) / 6)), w = (s.b - s.a) / n; if (s.b > at - 5) for (let k = 0; k < Math.min(n, 3); k++) fn(s, s.a + k * w, w, (i * 7 + k * 3) % 4, k === n - 1, k === 0); } };
  const up = s => -s.h * SY;
  each((s, a, w, q) => { if ((course.loot || []).some(l => l.x > a && l.x < a + w)) return; const o = L.tops[q]; if (w * CW < o.w * .8) return; g.drawImage(o.c, (a - at) * CW + (w * CW - o.w) / 2, o.y + up(s), o.w, o.h); });
  (course.loot || []).forEach((l, i) => { if (l.x > at - 1.5 && l.x < end + 1.5) attic((l.x - at) * CW, roofY(l.x - run.f * Sim.ROLL), l, i, t); });
  each((s, a, w, q, last, first) => {
    const x = (a - at) * CW, pw = w * CW, r = L.roofs[q], y = r.y + up(s) + 12, sw = Math.min(r.c.width, r.c.width * pw / r.w); g.drawImage(r.c, 0, 0, sw, r.c.height, x, y - 12, pw + .5, r.h);
    if (m.storm > 0) { g.fillStyle = "rgba(20,30,56," + (.26 * m.storm).toFixed(3) + ")"; g.fillRect(x, y, pw + .5, H - y + 8); }
    g.fillStyle = "#33475E"; if (first) g.fillRect(x, y, 6, H); if (last) g.fillRect(x + pw - 6, y, 6, H); g.fillStyle = "rgba(255,255,255,.25)"; if (first) g.fillRect(x, y, 2, H);
  });
}
/* an attic window with a neighbour's cat in it: dark and shut, then light behind the shutters, then open with a basket of coins held out until it is emptied or the time is up */
function attic(x, y, l, i, t) {
  const S = CW / 74, i0 = run.li || 0, mine = i < i0 || (i === i0 && !!run.got), f = run.f, soon = f > l.a - 70 && f < l.a, open = f >= l.a && f < l.b && !mine, k = open ? Math.min(1, (f - l.a) / 8, (l.b - f) / 8) : 0, still = KIT.reduced();
  g.save(); g.translate(x, y + 2); g.scale(S, S); g.lineJoin = "round";
  if (open || soon) { const gl = g.createRadialGradient(0, -62, 4, 0, -62, 92); gl.addColorStop(0, "rgba(255,214,120," + (open ? .75 : still ? .3 : .22 + .14 * Math.sin(t * 16)).toFixed(3) + ")"); gl.addColorStop(1, "rgba(255,214,120,0)"); g.fillStyle = gl; g.fillRect(-95, -155, 190, 156); }
  g.fillStyle = "#E8EEF3"; g.strokeStyle = "#22364E"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-42, 0); g.lineTo(-42, -86); g.lineTo(0, -118); g.lineTo(42, -86); g.lineTo(42, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#8E3B28"; g.beginPath(); g.moveTo(-54, -80); g.lineTo(0, -128); g.lineTo(54, -80); g.lineTo(46, -73); g.lineTo(0, -112); g.lineTo(-46, -73); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = open ? "#FFDf94" : soon ? "#C99A4C" : "#2C4159"; g.fillRect(-24, -90 + 6, 48, 50); g.strokeRect(-24, -84, 48, 50);
  if (open) { const bob = still ? 0 : Math.sin(t * 7) * 1.5; g.fillStyle = "#3B2A4A"; g.beginPath(); g.moveTo(-13, -34); g.quadraticCurveTo(-16, -52, -10, -56); g.lineTo(-12, -72 + bob); g.lineTo(-4, -66 + bob); g.lineTo(4, -66 + bob); g.lineTo(12, -72 + bob); g.lineTo(10, -56); g.quadraticCurveTo(16, -52, 13, -34); g.fill(); g.fillStyle = "#FFE27A"; for (const s of [-4.5, 4.5]) { g.beginPath(); g.arc(s, -60 + bob, 2.1, 0, 7); g.fill(); } }
  for (const s of [-1, 1]) { g.save(); g.translate(s * 24, 0); const w = open ? 24 * (1 - 1.75 * k) : 24; g.fillStyle = "#3F7A6B"; g.beginPath(); g.rect(Math.min(0, -s * w), -84, Math.abs(w), 50); g.fill(); g.stroke(); g.strokeStyle = "rgba(10,30,30,.5)"; g.lineWidth = 1.5; for (let q = -76; q < -38; q += 8) { g.beginPath(); g.moveTo(0, q); g.lineTo(-s * w, q); g.stroke(); } g.restore(); }
  g.fillStyle = "#C2D0DB"; g.fillRect(-31, -34, 62, 6); g.strokeRect(-31, -34, 62, 6);
  if (open) { g.fillStyle = "#A8743A"; g.beginPath(); g.moveTo(-21, -34); g.lineTo(21, -34); g.lineTo(15, -14); g.lineTo(-15, -14); g.closePath(); g.fill(); g.stroke(); for (const [cx, cy] of [[-10, -39], [10, -39], [0, -44]]) drawCoin(cx, cy, 10, 1); g.strokeStyle = "#1D7A4F"; }
  g.restore();
}
function drawWeather(now) {
  const t = now / 1000, still = KIT.reduced(), m = weatherMix(), L = layersOf(), go = (still ? 0 : run.f * Sim.ROLL * CW) + camX * CW;
  const wind = Sim.windAt(course, run.f, run.len || run.max); skyOf(m); rainbow(m.bow, t); lightning(m, now); scrollLayer(L.far, go * .16, .8); if (m.storm > 0) { g.fillStyle = "rgba(24,34,60," + (.35 * m.storm).toFixed(3) + ")"; g.fillRect(-8, 0, W + 16, H); }
  scrollLayer(L.mid, go * .42); if (m.storm > 0) { g.fillStyle = "rgba(20,30,56," + (.3 * m.storm).toFixed(3) + ")"; g.fillRect(-8, 0, W + 16, H); } if (m.bow > 0) { g.fillStyle = "rgba(255,226,170," + (.12 * m.bow).toFixed(3) + ")"; g.fillRect(-8, 0, W + 16, H); }
  clouds(m, t); drawRoofs(L, m, t);
  if (!still && m.bow < .9) { g.strokeStyle = "rgba(230,244,255,.6)"; g.lineWidth = 1.2; for (let i = 0; i < 12 + m.storm * 14; i++) { const q = (t * 2.6 + hash(i * 3)) % 1, s = Math.floor(t * 2.6 + hash(i * 3)), x = hash(i * 9 + s * 31) * W, y = roofY(x / CW + camX) + hash(i + s * 7) * (LEDGE - FOOT); g.globalAlpha = 1 - q; g.beginPath(); g.ellipse(x, y, 1 + q * 7, (1 + q * 7) * .3, 0, 0, 7); g.stroke(); } g.globalAlpha = 1; }          // drops landing on the tiles
  rain(m, wind, t);
}
