/* Page test for One Too Many: one real phone page and one to three friends played from here go through a whole night. Pictures of every part land in $TMPDIR.
     PORT=8787 node server/server.js &   BASE=http://localhost:8787 NODE_PATH=$(npm root -g) node tools/toomany-ui.js [players] [width] [height] [--lose] [--gong] [--soft] [--zh] [--quick]
   --quick goes straight to the performance: no wrong seats and no pictures before it.
   The page is slow without a graphics chip, so the walking is done by setting its position. */
"use strict";
const { chromium } = require("playwright"), assert = require("assert"), fs = require("fs"), path = require("path"), E = require("../games/toomany/engine.js");
const B = process.env.BASE || "http://localhost:8787", DIR = process.env.TMPDIR || "/tmp", [n = 3, W = 390, H = 664] = process.argv.slice(2).filter(a => !a.startsWith("--")).map(Number), flag = f => process.argv.includes("--" + f), N = n, P = E.PLACE;
const sleep = ms => new Promise(r => setTimeout(r, ms)), t0 = Date.now(), log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1) + "s", ...a);
const post = (p, b) => fetch(B + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(async r => { const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || r.status); return d; });

/* a friend without a page: follows the room, walks, and posts its place like a phone does */
function friend(code, token, x, y) {
  const f = { x, y, a: 0, r: 0, v: null, seat: null, to: null, act: a => post(`/api/rooms/${code}/act`, { token, action: a }) }; let last = "";
  (async () => { const res = await fetch(`${B}/api/rooms/${code}/stream?token=${token}`), dec = new TextDecoder(); let buf = ""; for await (const c of res.body) { buf += dec.decode(c, { stream: true }); let i; while ((i = buf.indexOf("\n\n")) >= 0) { const m = buf.slice(0, i); buf = buf.slice(i + 2); if (/^event: state/m.test(m)) { const s = JSON.parse(m.split("\n").filter(l => l.startsWith("data:")).map(l => l.slice(5)).join("")); f.snap = s; f.v = s.view; } } } })().catch(() => {});
  f.timer = setInterval(() => { if (f.to) { const dx = f.to.x - f.x, dy = f.to.y - f.y, d = Math.hypot(dx, dy); if (d < 0.5) { f.x = f.to.x; f.y = f.to.y; f.to = null; } else { f.x += dx / d * 0.5; f.y += dy / d * 0.5; f.a = Math.atan2(dx, dy); } } const k = [f.x, f.y, f.a, f.r].map(q => +q.toFixed(2)), s = k.join(); if (s !== last || Date.now() % 2000 < 260) { last = s; post(`/api/rooms/${code}/where`, { token, x: k[0], y: k[1], a: k[2], r: k[3] }).catch(() => {}); } }, 250);
  f.go = async (x, y) => { f.to = { x, y }; while (f.to) await sleep(100); await sleep(350); }; return f;
}
function rightSeats(views) {                                                       // read all the slips together, as friends would
  const all = views.flatMap(v => v.clues), tags = views[0].tags, out = []; for (let p = 0; p < N; p++) P.tables.forEach((_, table) => E.SIDES.forEach(side => { if (all.filter(c => c.about === p).every(c => c.kind === "side" ? c.side === side : c.kind === "tag" ? tags[table] === c.flower : table - tags.indexOf(c.flower) === c.step)) out[p] = { table, side }; })); return out;
}
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), errs = [], names = ["Ann", "Bo", "Cy", "Dee"].slice(0, N);
  const host = await post("/api/rooms", { name: names[0] }), code = host.code, tok = [host.token]; for (const x of names.slice(1)) tok.push((await post(`/api/rooms/${code}/join`, { name: x })).token);
  await post(`/api/rooms/${code}/select`, { token: tok[0], gameId: "toomany" }); await post(`/api/rooms/${code}/start`, { token: tok[0], options: { scares: flag("soft") ? "soft" : "full" } });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: true }), p = await ctx.newPage(); p.on("pageerror", e => { errs.push(e.message); log("PAGE ERROR", e.message.slice(0, 300)); }); p.on("console", m => { if (m.type() === "error" && !/fonts\.g|ERR_/.test(m.text())) { errs.push(m.text()); log("CONSOLE", m.text().slice(0, 500)); } });
  await p.route("**/toomany/panos/v1/*.webp", r => { const id = /even_(\w+)\.webp/.exec(r.request().url())[1], f = path.join(__dirname, "../games/toomany/panos/v1/even_" + id + ".webp"); return r.fulfill({ path: fs.existsSync(f) ? f : path.join(__dirname, "../experiments/manor-stage-3d/panos/v2/pano_" + id + ".webp"), contentType: "image/webp" }); });
  await p.addInitScript(([t, zh]) => { localStorage.setItem("party-games.room.v1", JSON.stringify(t)); if (zh) localStorage.setItem("party-games.lang", "zh"); }, [{ server: B, code, token: tok[0] }, flag("zh")]);
  let k = 0, late = false; const tag = `toomany-${N}-${W}`, shot = async what => { if (flag("quick") && !late) return; const f = `${DIR}/${tag}-${String(k++).padStart(2, "0")}-${what}.jpg`; await p.screenshot({ path: f, type: "jpeg", quality: 80 }); log("picture", what); };
  const on = (f, a, ms = 60000) => p.waitForFunction(f, a === undefined ? null : a, { timeout: ms, polling: 100 }), phase = x => on(q => __toomany.phase === q, x), put = async (x, y, a, pitch = 0) => { await p.evaluate(([x, y, a, q]) => { const m = __toomany.H.me, c = __toomany.H.view; m.x = x; m.y = y; m.glide = null; c.yaw = a; c.pitch = q; }, [x, y, a, pitch]); await sleep(500); await on(() => { const H = __toomany.H; return H.ranked().slice(0, 3).every(r => { const a = H.assets.get(r.n.id); return a && a.ready; }); }, undefined, 30000).catch(() => log('the pictures here are slow')); await sleep(600); }, V = () => p.evaluate(() => __toomany.v);
  const F = []; for (let i = 1; i < N; i++) { F[i] = friend(code, tok[i], [0, 0.9, -0.9, 0.3][i], [0, -14.6, -15.3, -15.6][i]); F[i].seat = i; }
  const fr = F.filter(Boolean), every = f => Promise.all(fr.map(f)), views = async () => [await V(), ...fr.map(f => f.v)];
  await p.goto(B + "/games/toomany/?room=" + code); await on(() => window.__toomany && __toomany.H._ready, undefined, 90000); if (flag("quick")) await p.evaluate(() => { __toomany.H.quality.auto = false; __toomany.H.quality.layers = 1; }); await sleep(1500); await shot("book");
  const covered = await p.evaluate(() => { const r = document.querySelector("#sign").getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && e.id !== "sign" ? e.id || e.className : ""; }); assert.equal(covered, "", "the Sign button is covered by " + covered);
  await p.click("#sign"); await every(f => f.act({ type: "sign" })); await phase("gate"); await sleep(2500); await shot("gate");
  await every(f => f.go(f.x, -12.4)); await put(-0.9, -13.4, 0.35); fr.forEach(f => { f.a = 3; f.r = 1; }); await sleep(1500); await shot("friends-raise"); await p.evaluate(() => __toomany.setRaise(true));
  await on(() => __toomany.v.phase === "seats", undefined, 20000); await sleep(1300); await shot("door-extra-lamp"); await phase("seats"); await put(0.4, -13.6, 0); await sleep(1500); await shot("door-open"); await p.evaluate(() => __toomany.setRaise(false));
  /* the seats: first one wrong on purpose */
  const right = rightSeats(await views()); assert.equal(right.filter(Boolean).length, N, "the slips point at one seat each"); await put(0.3, -7.6, 0); await shot("courtyard"); const free = [0, 1, 2, 3].find(t => !right.some(r => r.table === t));
  const sitF = async (i, s) => { const at = E.seatSpot(s); await F[i].go(at.x, at.y); await F[i].act(Object.assign({ type: "sit" }, s)); }, walk = async s => { const at = E.seatSpot(s); await put(at.x, at.y, 0); }, sitMe = async s => { await walk(s); await p.waitForSelector("#b1", { timeout: 9000 }); await p.click("#b1"); await on(() => !!__toomany.v.taken[__toomany.me]); };
  if (!flag("quick")) { await sitMe(right[0]); await sleep(2500); await shot("seated"); for (let i = 1; i < N; i++) await sitF(i, i === N - 1 ? (free === undefined ? { table: right[i].table, side: E.SIDES.find(s => s !== right[i].side) } : { table: free, side: "gate" }) : right[i]);
  await on(() => __toomany.v.out.some(Boolean)); const dark = (await V()).out.indexOf(true); await sleep(3500); log("lantern out:", names[dark]); await shot("lantern-out"); if (dark > 0) { const f = F[dark]; await f.go(-3.2, -5.6); await put(-3.2, -6.9, 0); await p.waitForSelector("#b1", { timeout: 9000 }); await shot("relight"); await p.click("#b1"); } else { const m = await p.evaluate(() => [__toomany.H.me.x, __toomany.H.me.y]); await F[1].go(m[0] + 1, m[1]); await F[1].act({ type: "relight", target: 0 }); } await on(() => !__toomany.v.out.some(Boolean));
  const seen = await p.evaluate(() => __toomany.ghost.on); log("copy in the courtyard:", seen); }
  late = true; await sitMe(right[0]); for (let i = 1; i < N; i++) await sitF(i, right[i]);
  await phase("show"); for (const [ms, what] of [[3400, "show-blaze"], [7700, "show-heads"]]) { await on(q => __toomany.sceneT >= q, ms, 12000); await shot(what); }
  /* three tunes: whatever this phone's job is */
  await phase("drum"); await sleep(2500);
  for (let r = 0; r < 3; r++) {
    const v = await V(), j = v.jobs; log("round", r + 1, "jobs", JSON.stringify(j)); await every(async f => { if (f.seat === j.beat) await f.go(P.drum.x + 0.9, P.drum.y - 1); else if (f.seat === j.hear) await f.go(P.zither.x - 1, P.zither.y - 0.8); else await f.go(0.8, 6.4); });
    const listen = async () => { if (j.hear === 0) { await put(P.zither.x - 1, P.zither.y - 1, 0.6); await p.waitForSelector("#b1", { timeout: 9000 }); await shot("hear"); await p.click("#b1"); await on(() => __toomany.playing); await sleep(1700); await shot("tune"); } else await F[j.hear].act({ type: "listen" }); };
    if (j.watch.includes(0)) { await put(0, 6.6, 0); await listen(); await sleep(2100); await shot("curtain"); } else await listen();
    const all = await views(), tunes = all[j.hear].tunes, d = j.watch.length ? all[j.watch[0]].door : 0, tune = tunes[d]; log("tune", tune.join(""), "door", d);
    if (j.beat === 0) { await put(P.drum.x + 1, P.drum.y - 1, -0.7); await p.waitForSelector("#b0", { timeout: 9000 }); await shot("drum"); for (const x of tune) { const g = (await V()).got; await p.click("#b" + x); await on(([g, r]) => __toomany.v.got > g || __toomany.v.round > r || __toomany.v.phase !== "drum", [g, r]); await sleep(150); } } else { await put(0, 5.8, r ? 0 : -0.8); for (const x of tune) { await F[j.beat].act({ type: "beat", b: x }); await sleep(380); } }
    if (r < 2) { await on(q => __toomany.v.round > q, r); await sleep(1600); }
  }
  await phase("dark"); const d0 = Date.now(); await sleep(1500); await shot("dark"); if (!flag("soft")) { await on(() => __toomany.spook.on, undefined, 12000); await shot("face"); log("face at", Date.now() - d0); }
  await phase("last"); await sleep(3400); await shot("book-again"); await sleep(3500); const spots = [[2.4, -1.4], [-2.2, -1.6], [0.2, -4.6]]; await every((f, i) => f.go(...spots[f.seat - 1])); await put(0, -8.2, 0); await sleep(2000);
  await on(() => __toomany.ghost.on, undefined, 45000); await sleep(1500); const g = await p.evaluate(() => { const T = __toomany, g = T.ghost, m = T.H.me; return { x: g.x, y: g.y, mx: m.x, my: m.y }; }), ga = Math.atan2(g.x - g.mx, g.y - g.my), gd = Math.hypot(g.x - g.mx, g.y - g.my); log("the copy stands", gd.toFixed(1), "m away"); await put(g.mx, g.my, ga); fr.forEach(f => { f.r = 1; }); await shot("last-one"); await sleep(2500); await shot("last-two");
  if (flag("gong")) {                                                               // the ending nobody is told about
    await every((f, i) => sitF(f.seat, { table: f.seat, side: "gate" })); await put(P.drum.x + 1, P.drum.y - 1, -0.7); await p.waitForSelector("#do .pad", { timeout: 9000 }); await shot("gong"); await p.click("#b1"); await on(() => __toomany.v.phase === "over");
    for (const [ms, what] of [[5000, "closed-lights"], [6500, "closed-bow"], [10800, "closed-leaves"]]) { await on(q => __toomany.sceneT >= q, ms, 25000); await shot(what); }
  } else {
  const who = flag("lose") ? "friend" : "ghost"; for (let i = 0; i < 12; i++) { const ok = await p.evaluate(w => { const T = __toomany, f = w === "ghost" ? T.ghost : T.people[0], m = T.H.me; T.H.view.yaw = Math.atan2(f.x - m.x, f.y - m.y); return new Promise(r => setTimeout(() => { T.tapFigure(innerWidth / 2, innerHeight / 2 + 20); setTimeout(() => r(!!document.querySelector("#do .card #b1")), 700); }, 700)); }, who); if (ok) break; await sleep(500); }
  await shot("ask"); await p.click("#b1"); await sleep(1200); await shot("chosen");
  if (flag("lose")) { await every(f => f.act({ type: "mark", who: 0 })); await on(() => __toomany.v.triesLeft < 2 || __toomany.v.phase === "over"); await sleep(1500); await shot("wrong"); if ((await V()).phase !== "over") { await every(f => f.act({ type: "mark", who: 0 })); await on(() => { const T = __toomany; T.game.act(T.me, { type: "mark", who: T.people[0].seat }); return true; }); } } else await every(f => f.act({ type: "mark", who: "copy" }));
  await on(() => __toomany.v.phase === "over"); await sleep(1700); await shot("end-1"); await sleep(3200); await shot("end-2"); }
  await p.waitForSelector("#end .pg-fin", { timeout: 30000 }); await sleep(1500); await shot("results"); log("result", JSON.stringify((await V()).result));
  assert.equal((await V()).result.won, !flag("lose")); const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert(wide <= 0, "the results page scrolls sideways by " + wide);
  assert.deepEqual(errs, [], "page errors"); log("ok"); fr.forEach(f => clearInterval(f.timer)); await b.close(); process.exit(0);
})().catch(e => { console.error("FAIL", e.message.slice(0, 900)); process.exit(1); });
