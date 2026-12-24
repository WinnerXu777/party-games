#!/usr/bin/env node
/* Browser check of what players do live in the drawing games and Spectrum Dial (390 x 664, one room each, no computers):
     node tools/drawing-ui.js            starts its own room server
   Doodle Guess: a line grows on a guesser's phone while the drawer's finger is still down, no more than four messages a second, and a half-typed guess survives it.
   Telephone Doodle: a big drawing gets past the server's 16 KB limit, and somebody else's page does not wipe what a player is typing.
   Spectrum Dial: every phone sees a teammate's pointer move, and the needle stands at the middle of the team. */
"use strict";
process.env.PORT = "0"; process.env.BOT_DELAY_MS = "60";
const assert = require("assert"), { chromium } = require("playwright"), { server } = require("../server/server.js"), NAMES = ["Maya", "Leo", "Sam", "Zoe", "Ana", "Bo"];
let B, br, failed = 0; const errs = [];
const post = async (p, b) => { const r = await fetch(B + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }), j = await r.json(); if (!r.ok) throw new Error(j.error); return j; };
async function room(id, n, options) {
  const host = await post("/api/rooms", { name: NAMES[0], gameId: id }), seats = [host]; for (const name of NAMES.slice(1, n)) seats.push(await post(`/api/rooms/${host.code}/join`, { name }));
  await post(`/api/rooms/${host.code}/start`, { token: host.token, options });
  return Promise.all(seats.map(async s => {
    const p = await (await br.newContext({ viewport: { width: 390, height: 664 }, hasTouch: true })).newPage(); p.setDefaultTimeout(10000); p.on("pageerror", e => errs.push(id + ": " + e.message));
    await p.addInitScript(([server, x]) => localStorage.setItem("party-games.room.v1", JSON.stringify({ server, code: x.code, token: x.token })), [B, s]); await p.goto(`${B}/games/${id}/?room=${host.code}`); return p;
  }));
}
const ink = p => p.evaluate(() => { const d = document.getElementById("drawCanvas").getContext("2d").getImageData(0, 0, 1000, 1000).data; let n = 0; for (let i = 0; i < d.length; i += 40) if (d[i] < 120) n++; return n; });
const test = async (name, fn) => { try { await fn(); console.log("ok  " + name); } catch (e) { failed++; console.error("FAIL " + name + "\n" + (e.stack || e)); } };

(async () => {
  await new Promise(r => (server.listening ? r() : server.listen(0, "127.0.0.1", r))); B = "http://127.0.0.1:" + server.address().port; br = await chromium.launch();
  await Promise.all([
    test("Doodle Guess: the line grows on the other phones while it is drawn", async () => {
      const P = await room("draw", 3, { rounds: 1, seconds: 60 }), [a, b] = P; await a.locator("[data-pick]").first().click(); await b.waitForSelector("#guessInput"); await b.fill("#guessInput", "half typed");
      let posts = 0; a.on("request", r => { if (r.method() === "POST") posts++; }); const r = await a.locator("#drawCanvas").boundingBox(), t0 = Date.now(), seen = [await ink(b)]; await a.mouse.move(r.x + 10, r.y + 10); await a.mouse.down();
      for (let k = 1; k <= 60; k++) { await a.mouse.move(r.x + 10 + (r.width - 20) * k / 60, r.y + r.height / 2 + Math.sin(k / 5) * r.height * .3); await a.waitForTimeout(40); if (k % 20 === 0) seen.push(await ink(b)); }
      const secs = (Date.now() - t0) / 1000; assert(seen[1] > seen[0] && seen[2] > seen[1] && seen[3] > seen[2], "ink on the other phone while the finger is down: " + seen); assert(posts / secs <= 4, posts + " messages in " + secs + " s");
      await a.mouse.up(); await b.waitForTimeout(1100); const x = await ink(a), y = await ink(b); assert(Math.abs(x - y) < x * .05, `both phones show the same: ${x} and ${y}`); assert.strictEqual(await b.inputValue("#guessInput"), "half typed");
    }),
    test("Telephone Doodle: big drawings arrive, and nobody's typing is wiped", async () => {
      const P = await room("doodle", 4, {}), [a, b] = P; await b.fill("#phraseInp", "half typed"); await a.fill("#phraseInp", "a cat"); await a.click("#btnSubmitPhrase"); await b.waitForTimeout(500); assert.strictEqual(await b.inputValue("#phraseInp"), "half typed");
      for (const p of P.slice(1)) { await p.fill("#phraseInp", "a dog"); await p.click("#btnSubmitPhrase"); } await a.waitForSelector("#drawCanvas"); const r = await a.locator("#drawCanvas").boundingBox();
      for (let k = 0; k < 25; k++) { await a.mouse.move(r.x + 20 + k * 8, r.y + 20); await a.mouse.down(); for (let i = 0; i < 60; i++) await a.mouse.move(r.x + 20 + k * 8 + (i % 2) * 9, r.y + 20 + i * (r.height - 40) / 60); await a.mouse.up(); }
      await a.click("#btnSubmitDraw"); await a.waitForFunction(() => !document.getElementById("btnSubmitDraw")); assert.strictEqual(await a.locator(".err.show").count(), 0);
    }),
    test("Spectrum Dial: a pointer for each teammate, live on every phone, the needle at their middle", async () => {
      const P = await room("dial", 6, { targetScore: 5 }), [psychic, other, x, , y] = P; await psychic.fill("#clueInp", "somewhere warm"); await psychic.click("#btnSendClue"); await x.waitForSelector("#btnLock");
      const drag = async (p, to) => { const r = await p.locator("#dialWrap").boundingBox(), at = v => { const t = Math.PI * (1 - v / 100); return [r.x + r.width / 2 + Math.cos(t) * r.width * .3, r.y + r.height * .907 - Math.sin(t) * r.width * .3]; }; await p.mouse.move(...at(50)); await p.mouse.down(); await p.mouse.move(...at(to), { steps: 8 }); };
      const angle = p => p.evaluate(() => parseFloat(document.getElementById("needle").style.getPropertyValue("--a"))), arms = p => p.locator(".arm").count();
      await drag(x, 30); await other.waitForFunction(() => document.querySelectorAll(".arm").length === 1); await other.waitForTimeout(600); assert(Math.abs(await angle(other) - (30 - 50) * 1.8) < 3, "the needle follows while the finger is down"); await x.mouse.up();
      await drag(y, 70); await y.mouse.up(); await other.waitForTimeout(900); assert.strictEqual(await arms(other), 2); assert(Math.abs(await angle(other)) < 3, "in the middle of 30 and 70");
      await x.click("#btnLock"); await y.click("#btnLock"); await psychic.waitForSelector("#btnNext");
    })
  ]);
  if (errs.length) { failed++; console.error("page errors:", errs); }
  await br.close(); console.log(failed ? failed + " failed" : "all passed"); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
