#!/usr/bin/env node
/* Browser check of the room extras (docs/game-contract.md, "Room extras") with three phones: host, guest and somebody who comes late.
     node tools/finish-ui.js [bank] [lonely] [outDir=/tmp/finish-ui]
   Starts its own room server. Each game is played on 390 x 664 (an iPhone with Safari's bars) and 360 x 740: the pill, who is waited for, the main button in reach without scrolling,
   the ring and Wait, the late guest who watches, stickers, the podium with awards, the picture, "I'm in", Play again. Writes screenshots to outDir. */
"use strict";
process.env.BOT_DELAY_MS = "60"; process.env.PORT = "0";
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright"), { server, rooms, hits } = require("../server/server.js");
const args = process.argv.slice(2), OUT = (args.find(a => a.startsWith("outDir=")) || "outDir=/tmp/finish-ui").slice(7), only = args.filter(a => !a.includes("=")), GAMES = only.length ? only : ["lonely", "bank"];
fs.mkdirSync(OUT, { recursive: true });
let base, fails = 0; const ok = (c, m) => { if (c) console.log("ok   " + m); else { fails++; console.log("FAIL " + m); } }, wait = ms => new Promise(r => setTimeout(r, ms));
const call = (p, body) => new Promise((res, rej) => { hits.clear(); const d = JSON.stringify(body), q = http.request(base + p, { method: "POST", headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(d) } }, r => { let s = ""; r.on("data", c => s += c); r.on("end", () => { const j = JSON.parse(s); r.statusCode === 200 ? res(j) : rej(new Error(j.error)); }); }); q.on("error", rej); q.end(d); });
/* A main button counts as in reach when its middle is on the screen, and nothing lies on top of it, without scrolling. */
const reach = (p, sel) => p.evaluate(sel => { scrollTo(0, 0); const e = [...document.querySelectorAll(sel)].find(x => x.getClientRects().length); if (!e) return "missing"; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y > innerHeight || y < 0) return "off the screen at " + Math.round(y); const t = document.elementFromPoint(x, y); return e === t || e.contains(t) ? "ok" : "covered by " + (t && (t.id || t.className || t.tagName)); }, sel);
const wide = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const MOVE = {
  lonely: async p => { const n = p.locator("#numGrid [data-n]"); if (!await n.count()) return; await n.nth(Math.floor(Math.random() * 3)).click({ timeout: 800 }); await p.locator("#btnLock:not([disabled])").click({ timeout: 800 }); },
  bank: async p => { const r = p.locator("#btnRoll"), b = p.locator("#btnBank"), k = p.locator("#btnKeep:not([disabled])"), s = p.locator("#btnBest"); for (const x of [r, b, k, s]) if (await x.count()) { await x.click({ timeout: 800 }); return; } }
};
const MAIN = { lonely: "#btnLock,#btnNextRound", bank: ".pg-act button" };

(async () => {
  await new Promise(r => (server.listening ? r() : server.listen(0, "127.0.0.1", r))); base = "http://127.0.0.1:" + server.address().port;
  const br = await chromium.launch();
  const phone = async (size, s, game, o) => {
    const c = await br.newContext(Object.assign({ viewport: size, deviceScaleFactor: 2, hasTouch: true }, o)), p = await c.newPage(); p.errs = []; p.on("pageerror", e => p.errs.push(e.message));
    await c.route("**/fonts.g*/**", r => r.abort());
    await p.addInitScript(([s, base]) => { if (!localStorage.getItem("party-games.room.v1")) localStorage.setItem("party-games.room.v1", JSON.stringify({ server: base, code: s.code, token: s.token })); }, [s, base]);
    await p.goto(`${base}/games/${game}/?room=${s.code}`); await p.waitForSelector("#rs-pill"); return p;
  };
  const checkGame = async game => {
    const H = await call("/api/rooms", { name: "Ann-Kathrin", gameId: game, look: { animal: "fox", color: "#EE4F3C" } }), G = await call(`/api/rooms/${H.code}/join`, { name: "Bo", look: { animal: "owl", color: "#22A56C" } }), room = rooms.get(H.code);
    for (const level of ["easy", "medium", "hard"]) await call(`/api/rooms/${H.code}/bot`, { token: H.token, level });
    await call(`/api/rooms/${H.code}/start`, { token: H.token, options: game === "bank" ? { target: 2000 } : { rounds: 5 } });
    const a = await phone({ width: 390, height: 664 }, H, game), b = await phone({ width: 360, height: 740 }, G, game, { reducedMotion: "reduce" }), say = m => game + ": " + m, shot = (p, n) => p.screenshot({ path: path.join(OUT, `${game}-${n}.png`) });
    const W = await call(`/api/rooms/${H.code}/join`, { name: "Late Lou", look: { animal: "cat", color: "#8E5BD0" } }), w = await phone({ width: 390, height: 664 }, W, game);
    await wait(500); await shot(a, "1-play"); await shot(b, "1-play-360"); await shot(w, "1-watching");
    ok(!w.errs.length && !(await w.locator("#rs-watch").count()), say("the page can draw the public view for a watcher " + w.errs.join("|"))); ok(await w.locator("#rs-end .rs-stk button").count() === 6, say("the watcher has six stickers"));
    await w.locator('#rs-end [data-sticker="clap"]').click(); const popped = await a.waitForSelector(".rs-pop", { timeout: 1500 }).then(() => true, () => false); ok(popped === (game === "bank"), say(game === "bank" ? "the watcher's sticker pops up on the host's phone" : "no sticker while the host picks a secret number")); await shot(a, "2-sticker");
    await a.click("#rs-pill"); await a.waitForSelector("#rs-panel:not([hidden])"); await shot(a, "3-panel"); ok(/Vote to end this game/.test(await a.innerText("#rs-panel")) && /Late Lou/.test(await a.innerText("#rs-panel")), say("the panel has the vote and the watchers")); await a.keyboard.press("Escape"); ok(await a.locator("#rs-panel").isHidden(), say("Escape closes the panel"));
    let seenRing = false, seenWait = false, reached = {}; const t0 = Date.now();
    while (room.status === "playing" && Date.now() - t0 < 240000) {
      hits.clear();
      for (const p of [a, b]) { if (await p.locator(MAIN[game]).count()) { const r = await reach(p, MAIN[game]); reached[r] = (reached[r] || 0) + 1; if (r !== "ok" && r !== "missing" && reached[r] === 1) await shot(p, "unreachable"); } }
      if (room.next) {
        const nx = a.locator("[data-pg-next].rs-live");
        if (await nx.count().catch(() => 0)) {
          if (!seenRing) { await wait(room.next ? Math.max(0, room.next.at - Date.now() - 5000) : 0); await shot(a, "4-ring"); ok(await a.locator(".rs-ring").isVisible().catch(() => false), say("the ring fills round Next")); ok(await b.locator("[data-pg-next]").count() === 1, say("the guest has the button too")); ok(await w.locator("[data-pg-next]:visible").count() === 0, say("the watcher does not")); seenRing = true;
            const key = room.next && room.next.key; if (key && await b.locator(".rs-hold").count()) { await b.locator(".rs-hold").click(); await wait(150); ok(room.next && room.next.holds.size === 1, say("Wait stops the ring")); await nx.click(); await wait(200); ok(room.next && room.next.key === key, say("one tap does not move the round while somebody waits")); await shot(b, "5-held-360"); await b.locator("[data-pg-next]").click(); await wait(300); ok(!room.next || room.next.key !== key, say("it moves at once when everybody has tapped")); seenWait = true; } }
          else { for (const p of [a, b]) await p.locator("[data-pg-next]:not([disabled])").click({ timeout: 600 }).catch(() => {}); }
        }
      } else { for (const p of [a, b]) if (/Your turn/.test(await p.innerText("#rs-bar").catch(() => ""))) await MOVE[game](p).catch(() => {}); }
      await wait(60);
    }
    ok(room.status === "over", say("a full game was played")); ok(seenRing && seenWait, say("the ring and Wait were tried")); ok(Object.keys(reached).every(k => k === "ok" || k === "missing"), say("the main button was always in reach without scrolling " + JSON.stringify(reached)));
    await a.waitForSelector(".pg-fin"); await wait(2300); await shot(a, "6-podium-early"); await wait(3200); await shot(a, "7-podium"); await shot(b, "7-podium-360"); await shot(w, "7-podium-watching"); await a.screenshot({ path: path.join(OUT, game + "-8-podium-full.png"), fullPage: true });
    ok(await reach(a, "[data-rs=rematch]") === "ok" && await reach(b, "[data-rs=ready]") === "ok", say("Play again and I'm in are in reach: " + await reach(a, "[data-rs=rematch]") + ", " + await reach(b, "[data-rs=ready]")));
    ok((await a.locator(".pgf-aw li").count()) === room.result.awards.length, say(room.result.awards.length + " awards")); ok(!(await a.locator("#rs-end:visible").count()), say("the shell's own row stays away"));
    ok(await wide(a) <= 0 && await wide(b) <= 0, say("no sideways scroll"));
    const dl = a.waitForEvent("download", { timeout: 6000 }).catch(() => null); await a.evaluate(() => { navigator.canShare = undefined; }); await a.locator("[data-fin=save]").click(); const f = await dl; ok(!!f, say("Save picture gives a file")); if (f) await f.saveAs(path.join(OUT, game + "-picture.png"));
    await b.locator("[data-rs=ready]").click(); await a.waitForFunction(() => /Bo/.test((document.querySelector(".pg-act .pg-act-note") || {}).textContent || ""), null, { timeout: 3000 }).then(() => ok(true, say("the host sees who is in")), () => ok(false, say("the host does not see who is in"))); await wait(100); await shot(b, "9-in-360"); await shot(a, "9-who-is-in");
    await a.locator("[data-rs=rematch]").click(); await wait(1500); ok(room.status === "playing" && room.players.length === 6, say("Play again starts the same game, with the late guest seated")); ok(!/Watching/.test(await w.innerText("#rs-bar")) && !(await w.locator(".pg-fin").count()), say("every phone is in the new game")); await shot(w, "10-seated");
    for (const [n, p] of [["host", a], ["guest", b], ["watcher", w]]) ok(!p.errs.length, say("no page errors: " + n + " " + p.errs.join(" | ").slice(0, 300)));
    for (const p of [a, b, w]) await p.context().close();
  };
  await Promise.all(GAMES.map(checkGame));
  await br.close(); console.log(fails ? "FAILED " + fails : "ALL OK"); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
