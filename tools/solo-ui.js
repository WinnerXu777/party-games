/* Page test for racing alone (ArcadeSolo in platform/arcade-client.js) in the five race games: the run of the day and its three tries, the ending with
   its medal, an instant restart with no countdown, a new course, and that two players still pass the phone.
     BASE=http://localhost:8787 NODE_PATH=$(npm root -g) node tools/solo-ui.js [game]          (any static or game server for the repo) */
"use strict";
const { chromium } = require("playwright"), assert = require("assert"), { people } = require("./lib/players.js"), B = process.env.BASE || "http://localhost:8787", DIR = process.env.TMPDIR || "/tmp";
const GAMES = { glowpath: "__glow", brolly: "__brolly", ridgeleap: "__ridge", pennant: "__pennant", skidway: "__skidway" };
(async () => {
  const b = await chromium.launch(), only = process.argv[2];
  await Promise.all(Object.keys(GAMES).filter(g => !only || g === only).map(async id => {
    const H = GAMES[id], ctx = await b.newContext({ viewport: { width: 390, height: 664 } }), errs = []; await people(ctx, ["Ann"]);
    const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
    const cutShort = async f => { await p.waitForFunction(h => window[h].run && window[h].run.f > 0, H); await p.evaluate(([h, f]) => { window[h].run.max = window[h].run.f + f; }, [H, f]); };
    const fits = async sel => { const r = await p.evaluate(q => { const e = document.querySelector(q).getBoundingClientRect(); return e.width > 0 && e.bottom <= innerHeight + 1 && e.right <= innerWidth + 1; }, sel); assert(r, id + ": " + sel + " is not on the screen without scrolling"); };
    await p.goto(B + "/games/" + id + "/"); await p.waitForSelector("#asDay button"); await fits("#btnStart");
    await p.click("#asDay button"); await fits("#btnGo"); await p.click("#btnGo"); await fits("#asRestart"); await cutShort(40);
    await p.waitForSelector("#between:not([hidden]) [data-as=again]"); const seed = await p.evaluate(h => window[h].course.seed, H);
    assert(/2 left/.test(await p.innerText("[data-as=again]")), id + ": tries left"); assert(await p.$("#asBox .as-medal"), id + ": the medal is shown"); assert(await p.isHidden("#btnNext"), id + ": no Next button when alone");
    await fits("[data-as=again]"); await p.waitForTimeout(400); await p.screenshot({ path: DIR + "/solo-" + id + ".png" });
    const wait = await p.evaluate(h => new Promise(res => { const old = window[h].run, t0 = performance.now(); document.querySelector("[data-as=again]").click(); const f = () => { const r = window[h].run; if (r && r !== old && r.f > 0) res(performance.now() - t0); else requestAnimationFrame(f); }; f(); }), H);
    assert(wait < 700, id + ": running again after " + Math.round(wait) + " ms"); assert.strictEqual(await p.evaluate(h => window[h].course.seed, H), seed, id + ": the same course again");
    await p.waitForTimeout(600); await p.click("#asRestart"); await cutShort(30); await p.waitForSelector("#between:not([hidden]) [data-as=done]");
    assert(!(await p.$("[data-as=again]")), id + ": three tries a day, and a restart uses one"); await p.click("[data-as=done]"); await p.waitForSelector("#setup:not([hidden])");
    assert(await p.isDisabled("#asDay button"), id + ": no fourth try"); await p.reload(); await p.waitForSelector("#asDay button"); assert(await p.isDisabled("#asDay button"), id + ": a reload gives no extra try");
    /* an ordinary run alone: again, then a new course */
    await p.click("#btnStart"); await p.click("#btnGo"); await cutShort(20); await p.waitForSelector("#between:not([hidden]) [data-as=new]"); const s1 = await p.evaluate(h => window[h].course.seed, H); await fits("[data-as=done]");
    await p.click("[data-as=new]"); await cutShort(20); assert.notStrictEqual(await p.evaluate(h => window[h].course.seed, H), s1, id + ": a new course"); await p.waitForSelector("#between:not([hidden]) [data-as=done]"); await p.click("[data-as=done]");
    assert(await p.isHidden("#asRestart"), id + ": the restart button goes away");
    /* two players pass the phone as before */
    await p.click('.pgc-step [data-k="more"]'); await p.click("#btnStart"); await p.click("#btnGo"); await cutShort(20); await p.waitForSelector("#btnNext:visible"); assert(await p.isHidden("#asRestart"), id + ": no restart with others waiting"); assert(!(await p.$("[data-as=again]")), id + ": no solo buttons with two");
    assert.deepStrictEqual(errs, [], id + ": page errors"); console.log("ok", id); await ctx.close();
  }));
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
