#!/usr/bin/env node
/* Browser check of the round clock in the room bar:  node tools/clock-ui.js [gameId=scramble]
   Starts its own room server and a timed game with two phones. For seven quiet seconds, when nobody moves and no news comes from the server, the time in the bar has to run down with the
   server's clock: the bar is painted again every second and once more when the language changes, and neither may put the time back to where the last move left it. */
"use strict";
process.env.PORT = "0";
const http = require("http"), { chromium } = require("playwright"), { server, rooms } = require("../server/server.js"), game = process.argv[2] || "scramble";
let base, fails = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails++; }, wait = ms => new Promise(r => setTimeout(r, ms));
const call = (p, body) => new Promise((res, rej) => { const d = JSON.stringify(body), q = http.request(base + p, { method: "POST", headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(d) } }, r => { let s = ""; r.on("data", x => s += x); r.on("end", () => r.statusCode < 300 ? res(JSON.parse(s)) : rej(new Error(s))); }); q.on("error", rej); q.end(d); });
(async () => {
  await new Promise(r => (server.listening ? r() : server.listen(0, "127.0.0.1", r))); base = "http://127.0.0.1:" + server.address().port;
  const H = await call("/api/rooms", { name: "Ann", gameId: game }), G = await call(`/api/rooms/${H.code}/join`, { name: "Bo" }), room = rooms.get(H.code); await call(`/api/rooms/${H.code}/start`, { token: H.token });
  const br = await chromium.launch(), phone = async s => {
    const c = await br.newContext({ viewport: { width: 390, height: 664 } }), p = await c.newPage(); p.errs = []; p.on("pageerror", e => p.errs.push(e.message)); await c.route("**/fonts.g*/**", r => r.abort());
    await p.addInitScript(([s, base]) => localStorage.setItem("party-games.room.v1", JSON.stringify({ server: base, code: s.code, token: s.token })), [s, base]); await p.goto(`${base}/games/${game}/?room=${s.code}`); await p.waitForSelector("#rs-bar .rs-clock"); return p; };
  const a = await phone(H), b = await phone(G); await wait(600);
  const key = room.clock.key, secs = t => { const [m, s] = t.split(":"); return +m * 60 + +s; }, seen = [[], []], off = [0, 0], t0 = Date.now(); let turned = false;
  while (Date.now() - t0 < 7000) {
    if (!turned && Date.now() - t0 > 3500) { turned = true; await a.evaluate(() => PGLang.set("zh")); }
    for (const [i, p] of [a, b].entries()) { const s = secs(await p.innerText("#rs-bar .rs-clock")), real = (room.clock.at - Date.now()) / 1000; seen[i].push(s); off[i] = Math.max(off[i], Math.abs(s - real - .5)); }
    await wait(100);
  }
  ok(room.clock.key === key && turned, "nothing else happened in the room meanwhile");
  ["host, who changes the language halfway", "guest"].forEach((who, i) => {
    ok(seen[i].every((s, k) => !k || s <= seen[i][k - 1]), who + ": the time never goes up: " + [...new Set(seen[i])].join(" ")); ok(off[i] < 1.5, who + ": in step with the server, at most " + off[i].toFixed(1) + " s off"); });
  ok(!a.errs.length && !b.errs.length, "no page errors " + a.errs.concat(b.errs).join(" | "));
  await br.close(); console.log(fails ? "FAILED " + fails : "ALL OK"); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
