/* Bullseye Breeze: the rush round. Fifteen seconds, no wind and no breathing: tap where a duck or a balloon will be and the arrow is there a moment later.
   What is hit comes from sim.js (Sim.rush), so the phone shows exactly what the engine will count. Shares the page's globals (scene, cam, sel, ctx, W, H, S, px, py, hue, Sim, KIT, sfx). */
const rush = { on: false, done: false, arrows: [], fly: [], hits: 0, pts: 0, last: -99, want: null, t0: 0, turn: 0, shown: "" };
const isRush = r => !!r && r.kind === "rush";
const pace = () => rate() * SPEED;                                     // ?speed=4 shortens the rush too, for tests
const LEAD = 21;                                                       // ticks between Start and the first tick: time to look up from the button
function rushReset() { Object.assign(rush, { on: false, done: false, arrows: [], fly: [], hits: 0, pts: 0, last: -99, want: null, shown: "" }); scene.gone = {}; scene.tally = null; }
function rushStart() { if (rush.on || rush.done) return; rushReset(); rush.on = true; rush.t0 = performance.now() + LEAD / pace(); sfx.creak(); KIT.buzz(10); updateSel(); cv.focus({ preventScroll: true }); }
const rushTick = () => frozen ? frozen.at : (performance.now() - rush.t0) * pace();
function rushShoot(x, y) {
  if (!rush.on) return; const at = Math.floor(rushTick()); if (at >= Sim.RUSH || rush.arrows.length >= Sim.RUSH_MAX) return;
  if (at < 0 || at < rush.last + Sim.RELOAD) { rush.want = [x, y]; return; }                                      // a quick second tap waits until the next arrow is on the string
  rush.want = null; rush.last = at; rush.arrows.push([at, Sim.tenth(clampAim(x)), Sim.tenth(clampAim(y))]); rush.fly.push({ i: rush.arrows.length - 1, land: at + Sim.RUSH_FLIGHT }); rush.turn = Math.atan2(px(x) - W / 2, H - py(y)); sfx.twang(); KIT.buzz(6);
}
function tickRush() {
  if (!rush.on) { if (!rush.done) scene.clock = 0; return; }
  const at = scene.clock = Math.max(0, rushTick()), left = Math.max(0, Math.ceil((Sim.RUSH - at) / (rate() * 1000))); cam.x = cam.y = 0; cam.z = 1;
  if (rush.want && at >= Math.max(0, rush.last + Sim.RELOAD)) rushShoot(rush.want[0], rush.want[1]);
  while (rush.fly.length && at >= rush.fly[0].land) {
    const f = rush.fly.shift(), a = rush.arrows[f.i], got = Sim.rush(scene.round, rush.arrows).hits.find(h => h[0] === f.i), now = performance.now();
    if (got) { const o = scene.round.things[got[1]], p = Sim.thingAt(o, got[2]); scene.gone[got[1]] = { t: now, x: p.x, y: p.y, k: o.k, seat: sel.seat }; rush.hits++; rush.pts += got[3]; scene.pops.push({ x: p.x, y: p.y, t: now, text: "+" + got[3], gold: got[3] > 1 }); (o.k === "balloon" ? sfx.pop : sfx.duck)(0); if (got[3] > 1) sfx.ooh(); KIT.buzz(got[3] > 1 ? [15, 30, 40] : 12); }
    else { scene.miss = (scene.miss || []).filter(m => now - m.t < 500).concat({ t: now, x: a[1], y: a[2] }); sfx.grass(0); }
  }
  $("#arms").style.transform = "scaleX(" + Math.max(0, 1 - at / Sim.RUSH).toFixed(3) + ")";
  const txt = rush.hits + (rush.hits === 1 ? " hit" : " hits") + "<small>" + (at <= 0 ? "Go!" : left + (left === 1 ? " second left" : " seconds left")) + "</small>"; if (txt !== rush.shown) { rush.shown = txt; setStatus(txt); if (left <= 3 && left > 0 && at > 0) KIT.tone(520, .06, "square", .03); }
  if (at >= Sim.RUSH + Sim.RUSH_FLIGHT) {
    rush.on = false; rush.done = true; sel.active = false; sel.sent = true; setStatus("Time! " + rush.hits + (rush.hits === 1 ? " hit" : " hits")); PGMusic.sfx.finish ? PGMusic.sfx.finish() : KIT.tone(330, .4, "triangle", .06);
    const a = { type: "plan", arrows: rush.arrows }; if (theRoom) doAct(a); else setTimeout(() => doAct(a), (reduced || KIT.reduced() ? 300 : 1100) / SPEED);
  }
}

/* ---- the picture ---- */
function drawDuck(x, y, r, d, gold, tilt) {                              // r in pixels
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0); ctx.scale(d * r / 10, r / 10); ctx.lineJoin = "round"; ctx.strokeStyle = "#3B2A1A"; ctx.lineWidth = 1.1;
  const g = ctx.createLinearGradient(0, -10, 0, 9); g.addColorStop(0, gold ? "#FFF3B0" : "#FFE27A"); g.addColorStop(1, gold ? "#E0A21A" : "#F2B632"); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-10, -2); ctx.quadraticCurveTo(-7, 0, -3, -1); ctx.quadraticCurveTo(-1, -3, 1, -4); ctx.arc(4, -6, 4.2, 2.6, 7.1); ctx.quadraticCurveTo(9, 1, 6, 5); ctx.quadraticCurveTo(0, 9, -6, 6); ctx.quadraticCurveTo(-10, 3, -10, -2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#E8573E"; ctx.beginPath(); ctx.moveTo(7.6, -7); ctx.lineTo(12, -5.4); ctx.lineTo(7.8, -4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#3B2A1A"; ctx.beginPath(); ctx.arc(5.4, -7, .9, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(120,70,10,.6)"; ctx.beginPath(); ctx.arc(-1, 1.4, 3.4, .3, 2.7); ctx.stroke();
  if (gold) { ctx.fillStyle = "#FFC93C"; ctx.strokeStyle = "#3B2A1A"; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(1.6, -9.6); ctx.lineTo(1, -13); ctx.lineTo(3, -11.4); ctx.lineTo(4.4, -14); ctx.lineTo(5.6, -11.4); ctx.lineTo(7.6, -13); ctx.lineTo(7, -9.4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
const RUSH_COLORS = ["#2F7DDB", "#F25BA6", "#E8573E", "#8E5BD0"];
function drawLoon(x, y, r, c, string) {
  if (string) { ctx.strokeStyle = "rgba(60,40,20,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y + r); ctx.quadraticCurveTo(x + r * .5, y + r * 1.8, x - r * .1, y + r * 2.6); ctx.stroke(); }
  const g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, KIT.shade(c, .55)); g.addColorStop(.5, c); g.addColorStop(1, KIT.shade(c, -.22)); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r * .92, r, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x, y + r * .95); ctx.lineTo(x - r * .16, y + r * 1.18); ctx.lineTo(x + r * .16, y + r * 1.18); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * .38, y - r * .42, r * .15, r * .27, .6, 0, 7); ctx.fill();
}
function drawRush(now, r) {
  const z = S * cam.z, rail = Sim.THINGS.duck.y + 11, wire = Sim.THINGS.gold.y + 9, at = scene.clock;
  // the high wire on two poles, the rail with its striped front
  [-1, 1].forEach(d => line(d * 58, BASE, d * 58, wire - 4, 1.6, "#8E6238")); ctx.strokeStyle = "rgba(70,45,20,.75)"; ctx.lineWidth = .7 * z; ctx.beginPath(); ctx.moveTo(px(-80), py(wire - 3)); ctx.quadraticCurveTo(px(0), py(wire + 3), px(80), py(wire - 3)); ctx.stroke();
  const tally = !!scene.tally, th = r.things || [];
  if (!tally) th.forEach((o, i) => { if (o.k !== "balloon" || scene.gone[i]) return; const p = Sim.thingAt(o, at); if (p && p.y < 52) drawLoon(px(p.x), py(p.y), 9 * z, RUSH_COLORS[i % 4], true); });
  if (!tally) th.forEach((o, i) => { if (o.k === "balloon" || scene.gone[i]) return; const p = Sim.thingAt(o, at); if (!p) return; const gold = o.k === "gold", bob = KIT.reduced() ? 0 : Math.sin(at * .35 + i) * .8; if (gold) { const gl = ctx.createRadialGradient(px(p.x), py(p.y), 2, px(p.x), py(p.y), 17 * z); gl.addColorStop(0, "rgba(255,236,150,.85)"); gl.addColorStop(1, "rgba(255,236,150,0)"); ctx.fillStyle = gl; ctx.fillRect(px(p.x - 17), py(p.y - 17), 34 * z, 34 * z); } drawDuck(px(p.x), py(p.y + bob), 10 * z, o.d, gold, 0); });
  for (let i = -8; i < 8; i++) { ctx.fillStyle = i % 2 ? "#FFF6E0" : "#E8573E"; ctx.fillRect(px(i * 10), py(rail - 3), 10 * z + 1, 13 * z); } ctx.fillStyle = "#8E6238"; ctx.fillRect(px(-80), py(rail - 4.4), 160 * z, 2.2 * z); ctx.fillStyle = "rgba(40,25,10,.2)"; ctx.fillRect(px(-80), py(rail + 8), 160 * z, 2 * z);
  // what was just hit: a duck tips over behind the rail, a balloon leaves scraps
  for (const i in scene.gone) { const q = scene.gone[i], k = (now - q.t) / 420; if (k > 1 || tally || KIT.reduced()) continue; const x = px(q.x), y = py(q.y);
    if (q.k === "balloon") { ctx.fillStyle = RUSH_COLORS[i % 4]; ctx.globalAlpha = 1 - k; for (let j = 0; j < 9; j++) { const a = j * .698 + i, d = (6 + k * 16) * z; ctx.save(); ctx.translate(x + Math.cos(a) * d, y + Math.sin(a) * d + k * k * 14 * z); ctx.rotate(a + k * 5); ctx.fillRect(-1.8 * z, -.9 * z, 3.6 * z, 1.8 * z); ctx.restore(); } ctx.globalAlpha = 1; }
    else { ctx.globalAlpha = 1 - k * k; drawDuck(x, y + k * k * 16 * z, 10 * z, 1, q.k === "gold", k * 2.2); ctx.globalAlpha = 1; } }
  (scene.miss || []).forEach(m => { const k = (now - m.t) / 450; if (k > 1) return; ctx.strokeStyle = "rgba(255,255,255," + (.8 * (1 - k)).toFixed(2) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px(m.x), py(m.y), (2 + k * 5) * z, 0, 7); ctx.stroke(); });
  // the arrows on their way, and the bow at the bottom that turns to where you shoot
  if (rush.on || (sel.active && !rush.done)) {
    for (const f of rush.fly) { const a = rush.arrows[f.i], k = Math.min(1, Math.max(0, 1 - (f.land - at) / Sim.RUSH_FLIGHT)), x0 = W / 2, y0 = H - 30; drawArrow(x0 + (px(a[1]) - x0) * k, y0 + (py(a[2]) - y0) * k, hue(sel.seat), 0, 1.9 - 1.1 * k, 1); }
    const ready = at >= rush.last + Sim.RELOAD, u = Math.min(S, 3.2); ctx.save(); ctx.translate(W / 2, H + 6 * u); ctx.rotate(rush.turn * .8); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.6; const pull = ready ? 9 * u : -9 * u; ctx.beginPath(); ctx.moveTo(-30 * u, -8 * u); ctx.lineTo(0, pull - 8 * u); ctx.lineTo(30 * u, -8 * u); ctx.stroke();
    for (const [w, c] of [[5, "#5C3A1E"], [3.4, "#A8683A"]]) { ctx.strokeStyle = c; ctx.lineWidth = w * u; ctx.beginPath(); ctx.moveTo(-31 * u, -7 * u); ctx.quadraticCurveTo(0, -36 * u, 31 * u, -7 * u); ctx.stroke(); }
    if (ready) { ctx.strokeStyle = "#6B4A2A"; ctx.lineWidth = 1.8 * u; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -32 * u); ctx.stroke(); ctx.fillStyle = "#C9CED2"; ctx.beginPath(); ctx.moveTo(-3 * u, -31 * u); ctx.lineTo(0, -39 * u); ctx.lineTo(3 * u, -31 * u); ctx.fill(); }
    ctx.fillStyle = hue(sel.seat); ctx.strokeStyle = "rgba(59,42,26,.5)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, -21 * u, 5.4 * u, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  if (tally) drawTally(now);
}

/* ---- the reveal: everybody's catch piles up above their own animal, one thing at a time ---- */
const PILE = 115;                                                        // ms between two things
function drawTally(now) {
  const q = scene.tally, n = q.shots.length, cw = Math.min(110, (W - 12) / n), x0 = W / 2 - cw * n / 2, foot = H - Math.max(26, H * .09), h = Math.min(86, cw * 1.25, H * .24), t = q.t == null ? 1e9 : now - q.t, most = Math.max(...q.shots.map(s => s.pts));
  q.shots.forEach((s, i) => {
    const x = x0 + cw * (i + .5), up = Math.min(s.hits.length, Math.floor(t / (PILE / SPEED))), per = Math.max(2, Math.min(3, Math.floor(cw / 20))), step = Math.min(20, cw / per - 1), rows = Math.ceil(Math.max(12, ...q.shots.map(p => p.hits.length)) / per), rise = Math.min(step, (foot - h - 44) / rows), all = up >= s.hits.length; let sum = 0;
    ctx.fillStyle = "rgba(30,60,20,.26)"; ctx.beginPath(); ctx.ellipse(x, foot, cw * .32, 5, 0, 0, 7); ctx.fill();
    PGCrew.figure(ctx, PGCrew.at(s.seat), x, foot, h, { mood: q.over && s.pts === most && most ? "cheer" : q.over && !s.pts ? "sulk" : "calm", pose: "stand" });
    for (let k = 0; k < up; k++) { const o = q.things[s.hits[k][1]], bx = x + (k % per - (per - 1) / 2) * step, by = foot - h - 14 - Math.floor(k / per) * rise, a = Math.min(1, (t - k * PILE / SPEED) / 140), r = step * .48 * (KIT.reduced() ? 1 : KIT.ease.back(a)); sum += s.hits[k][3]; if (o.k === "balloon") drawLoon(bx, by, r, RUSH_COLORS[s.hits[k][1] % 4]); else drawDuck(bx, by, r, 1, o.k === "gold", 0); }
    const y = foot - h - 22 - Math.ceil(up / per) * rise; ctx.font = (all && s.pts === most ? 26 : 20) + "px 'Titan One',sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 4; ctx.strokeStyle = "#fff"; ctx.strokeText("+" + sum, x, y); ctx.fillStyle = all && s.pts === most && most ? "#D48A00" : "#2F7A48"; ctx.fillText("+" + sum, x, y);
  });
}
function playTally(last, names, done) {
  animating = true; PGMusic.scene({ reveal: "shots" + last.round }); const token = ++animToken, red = reduced || KIT.reduced(), most = Math.max(...last.shots.map(s => s.hits.length)), t0 = performance.now(), T = (red ? 300 : 500 + most * PILE) / SPEED, P = (red ? 900 : 1500) / SPEED; let heard = 0, over = false;
  Object.assign(scene, { round: roundOf(last), no: last.round, names, cross: null, marks: [], aims: [], pops: [], popped: [], loose: null, clock: 0, gone: {}, tally: { t: red ? null : t0 + 300 / SPEED, shots: last.shots, things: last.things, over: false } }); cam.x = cam.y = 0; cam.z = 1; setStatus("What did everyone catch?");
  (function tick(now) {
    if (token !== animToken) return; const t = skipped ? 1e9 : now - t0, k = Math.min(most, Math.floor((now - t0 - 300 / SPEED) / (PILE / SPEED)));
    if (!red && !over && k > heard) { heard = k; KIT.tone(420 + k * 36, .07, "triangle", .05); }
    if (!over && t >= T) { over = true; scene.tally.over = true; if (skipped) scene.tally.t = null; if (most) { sfx.ooh(); KIT.buzz([20, 40, 60]); } }
    if (t >= T + P) { animating = false; done(); return; } requestAnimationFrame(tick);
  })(t0);
}
