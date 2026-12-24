/* Page test for the race games in a room, at 390 x 664 (what a phone browser really leaves) or another size: one person and three computers run a whole race.
   Checks that the others are drawn on the course, that nothing is off the screen or under the room bar, and that the results list everyone.
     PORT=8787 node server/server.js &   BASE=http://localhost:8787 NODE_PATH=$(npm root -g) node tools/race-room-ui.js [game] [width] [height] [reduced] */
"use strict";
const { chromium } = require("playwright"), assert = require("assert"), B = process.env.BASE || "http://localhost:8787", DIR = process.env.TMPDIR || "/tmp";
const GAMES = { glowpath: ["__glow", "GlowSim"], brolly: ["__brolly", "BrollySim"], ridgeleap: ["__ridge", "LeapSim"], pennant: ["__pennant", "PennantSim"], skidway: ["__skidway", "SkidSim"] };
const [, , only, W = 390, H = 664, reduced] = process.argv, sleep = ms => new Promise(r => setTimeout(r, ms));
const post = (p, b) => fetch(B + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.error || r.status); return d; });
(async () => {
  const b = await chromium.launch(), list = Object.keys(GAMES).filter(g => !only || only === "all" || g === only);
  for (const id of list) {
    const [hook, simName] = GAMES[id], errs = [], ann = await post("/api/rooms", { name: "Ann" }), code = ann.code; await post("/api/rooms/" + code + "/select", { token: ann.token, gameId: id });
    for (const level of ["medium", "medium", "hard"]) await post("/api/rooms/" + code + "/bot", { token: ann.token, level });
    const ctx = await b.newContext({ viewport: { width: +W, height: +H }, reducedMotion: reduced ? "reduce" : "no-preference" }), p = await ctx.newPage(); p.on("pageerror", e => { if (!errs.includes(e.message)) errs.push(e.message); });
    await p.addInitScript(t => localStorage.setItem("party-games.room.v1", JSON.stringify(t)), { server: B, code, token: ann.token });
    await post("/api/rooms/" + code + "/start", { token: ann.token, options: { length: id === "skidway" ? 60 : 30 } }); await p.goto(B + "/games/" + id + "/?room=" + code);
    await p.waitForSelector("#play:not([hidden])", { timeout: 20000 });
    await p.evaluate(([hook, simName]) => {                                                    // a computer drives Ann's phone
      const h = window[hook], S = window[simName], mem = {}; let f = -1; window.__most = 0;
      const go = () => { requestAnimationFrame(go); window.__most = Math.max(window.__most, look.others || 0); const r = h.run; if (!r || r.end || r.f === f || r.f < 1) return; f = r.f; if (!S.decide) { if (h.course.beats[r.next] - r.f <= 1) h.tap(); return; } const c = S.decide(r, h.course, "medium", mem, Math.random); if (c) h.input(c); }; go();
    }, [hook, simName]);
    await p.waitForFunction(h => window[h].run && window[h].run.f > 60, hook, { timeout: 20000 });
    const shot = n => p.screenshot({ path: `${DIR}/room-${id}-${W}-${n}.png` });
    /* somebody who comes late watches: a list of who is racing, no controls, no errors */
    const lou = await post("/api/rooms/" + code + "/join", { name: "Late Lou" }), wc = await b.newContext({ viewport: { width: +W, height: +H } }), w = await wc.newPage(); w.on("pageerror", e => errs.push("watcher: " + e.message));
    await w.addInitScript(t => localStorage.setItem("party-games.room.v1", JSON.stringify(t)), { server: B, code, token: lou.token }); await w.goto(B + "/games/" + id + "/?room=" + code);
    await sleep(3000); await shot(1); assert(/The race is on/.test(await w.innerText("#waiting")), id + ": the watcher is told what is going on: " + (await w.innerText("body")).slice(0, 80)); assert(await w.isHidden("#play"), id + ": no controls for a watcher"); assert(!(await w.locator("#rs-watch:visible").count()), id + ": the page draws the race for a watcher itself"); await w.screenshot({ path: `${DIR}/room-${id}-${W}-watch.png` }); await sleep(4000); await shot(2); await sleep(5000); await shot(3);
    const fit = await p.evaluate(() => { const bar = document.querySelector("#rs-bar"), br = bar && bar.getBoundingClientRect(), bad = []; if (document.documentElement.scrollWidth > innerWidth) bad.push("the page scrolls sideways");
      document.querySelectorAll("#play button, #cv").forEach(e => { if (!e.offsetParent) return; const r = e.getBoundingClientRect(); if (r.bottom > innerHeight + 1 || r.right > innerWidth + 1) bad.push((e.id || e.className) + " is off the screen"); if (e.id !== "cv" && br && br.height && r.bottom > br.top + 1 && r.top < br.bottom && r.right > br.left && r.left < br.right) bad.push((e.id || e.className) + " is under the room bar"); }); return bad; });
    assert.deepStrictEqual(fit, [], id + ": layout"); assert((await p.evaluate(() => window.__most)) >= 1, id + ": the other runners are drawn on the course");
    await p.waitForSelector("#results:not([hidden])", { timeout: 90000 }); assert.strictEqual(await p.locator("#resList li").count(), 4, id + ": four runners in the results"); await sleep(6000); await shot("end");
    const inView = sel => p.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return r.width > 0 && r.bottom <= innerHeight + 1 && r.top >= 0; }, sel); assert(await inView("[data-rs=rematch]"), id + ": Play again is in reach"); assert(await p.locator(".pgf-aw li").count() >= 1, id + ": somebody gets an award");
    await w.waitForSelector("#results:not([hidden]) .pg-fin", { timeout: 5000 }); await w.close(); await wc.close(); await post("/api/rooms/" + code + "/leave", { token: lou.token });
    /* Play again: a new race starts on the same page, and the server hears from this phone again */
    await p.click("[data-rs=rematch]"); await p.waitForSelector("#play:not([hidden])", { timeout: 20000 }); await p.waitForFunction(h => window[h].run && window[h].run.f > 120, hook, { timeout: 20000 }); await sleep(1500);
    const heard = await p.evaluate(h => window[h].ac.acked, hook); assert(heard > 60, id + ": the second race is reported too: " + heard);
    assert.deepStrictEqual(errs, [], id + ": page errors"); console.log("ok", id); await ctx.close();
  }
  await b.close();
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
