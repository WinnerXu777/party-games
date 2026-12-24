#!/usr/bin/env node
/* Screenshot a game the way a phone sees it, for the look-refinement work (docs/refine-look-playbook.md).

   Start a server from the repo root first:   python3 -m http.server 8000
   Then:                                        node tools/look-check.js <id> [outDir]
                                                node tools/look-check.js minigolf /tmp/look
   Options (environment variables):
     BASE=http://localhost:8000   where the server is
     STEPS=5                      how many "next" buttons to press after Start
     FIXTURES=1                   block engine.js so the page shows its fixture-preview bar, then shoot every fixture phase
     REDUCED=1                    emulate prefers-reduced-motion: reduce
     H=664                        screen height (default 844). 664 is an iPhone while Safari shows its bars: check every page at this height too
     W=360                        screen width (default 390)
     ROOM=3                       play in a room with that many computer players (guests who never move, for a game without computers). BASE must be a room server:
                                    PORT=8791 BOT_DELAY_MS=100 node server/server.js &      then BASE=http://localhost:8791
     WATCH=1                      with ROOM: also open the page as a late guest who watches, and shoot what that person sees

   It writes <outDir>/<id>-NN.png and prints a JSON report: which buttons it pressed, console errors, the sideways overflow at 360 px wide (must be 0), and
   "unreachable": main buttons that need scrolling or lie under something. Exit code 1 when one of the last three is not clean.
   The <id> is the folder name under games/ (e.g. dune-derby, calculate-24, minigolf). */
"use strict";
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const id = process.argv[2];
if (!id) { console.error("usage: node tools/look-check.js <game-folder> [outDir]"); process.exit(1); }
const OUT = path.resolve(process.argv[3] || "look-check-out");
const BASE = (process.env.BASE || "http://localhost:8000").replace(/\/+$/, "");
const STEPS = +(process.env.STEPS || 5);
fs.mkdirSync(OUT, { recursive: true });

const START = /^(start|play|tee off|deal|begin|new game|let'?s go|go!?|launch|race|kick off|open|light|enter|power|set the|step up|fill|submerge|print|pin|raise|tune|stop the|deal)/i;
const NEXT = /(ready|reveal|i'?m |continue|show|got it|next|begin|start|tap to|pass|i am|see my|look|lock|roll|submit|confirm)/i;
const SKIP = /preview|fixture|how to|rules|^games|^‹|^←|help|setting|sound|close|^lang|^EN$|^[-+−–?⚙×]$|^\+|\badd\b|new player|change|edit|remove|sticker|^wait$|leave|vote to end/i;
const H = +(process.env.H || 844), W = +(process.env.W || 390), ROOM = process.env.ROOM ? +process.env.ROOM : null;
const DIRS = { "dune-derby": "derby", "calculate-24": "c24" };                       // folder names that differ from the engine's id
const api = async (p, body) => { const r = await fetch(BASE + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }), j = await r.json(); if (!r.ok) throw new Error(p + ": " + j.error); return j; };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true, reducedMotion: process.env.REDUCED ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(String(e).slice(0, 200)));
  page.on("console", m => { if (m.type() === "error" && !/navigator\.vibrate|ERR_/.test(m.text())) errors.push(m.text().slice(0, 200)); });
  let watch = null;
  if (ROOM != null) {                                              // a room with computers, already started
    const gid = DIRS[id] || id, me = await api("/api/rooms", { name: "Nadia", gameId: gid });
    for (let k = 0; k < ROOM; k++) await api(`/api/rooms/${me.code}/bot`, { token: me.token, level: "medium" }).catch(() => {});
    await api(`/api/rooms/${me.code}/start`, { token: me.token, options: {} }).catch(async () => {
      for (let k = ROOM - 1; k >= 0; k--) await api(`/api/rooms/${me.code}/kick`, { token: me.token, seat: k + 1 }).catch(() => {});
      for (let k = 0; k < ROOM; k++) await api(`/api/rooms/${me.code}/join`, { name: "Guest " + (k + 1) });
      await api(`/api/rooms/${me.code}/start`, { token: me.token, options: {} });
    });
    const sit = (p, s) => p.addInitScript(([base, s]) => { if (!localStorage.getItem("party-games.room.v1")) localStorage.setItem("party-games.room.v1", JSON.stringify({ server: base, code: s.code, token: s.token })); }, [BASE, s]);
    await sit(page, me);
    if (process.env.WATCH) { const c2 = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: true }), late = await api(`/api/rooms/${me.code}/join`, { name: "Late Lou" }); watch = await c2.newPage(); watch.code = me.code; watch.errs = []; watch.on("pageerror", e => watch.errs.push(String(e).slice(0, 200))); watch.on("console", m => { if (m.type() === "error" && !/Failed to load|navigator\.vibrate|ERR_/.test(m.text())) watch.errs.push(m.text().slice(0, 200)); }); await sit(watch, late); }
    page.room = me.code;
  } else await page.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  if (process.env.FIXTURES) await page.route("**/engine.js", r => r.abort());
  await page.goto(`${BASE}/games/${id}/${page.room ? "?room=" + page.room : ""}`, { waitUntil: "load" });
  await page.waitForTimeout(900);
  let n = 0;
  const shot = async () => { await reach(); await page.screenshot({ path: path.join(OUT, `${id}-${String(n++).padStart(2, "0")}.png`) }); };
  const unreachable = new Set();
  /* The buttons that carry the game forward have to be on the screen, with nothing on top of them, before anybody scrolls: the pinned row, Next, and the page's main button. */
  const reach = async () => (await page.evaluate(skip => {
    scrollTo(0, 0); const sk = new RegExp(skip, "i"), open = [...document.querySelectorAll('[aria-modal="true"],dialog[open]')].some(e => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden"); if (open) return [];
    const main = [...document.querySelectorAll('.pg-act button,[data-pg-next],#btnStart,button[class*="primary"],button[class*="btn-main"]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 40 && r.height > 20 && !e.disabled && getComputedStyle(e).visibility !== "hidden" && !sk.test(e.innerText.trim()); });
    return main.map(e => { const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, name = e.innerText.trim().replace(/\s+/g, " ").slice(0, 40); if (y > innerHeight) return `"${name}" is ${Math.round(r.bottom - innerHeight)} px below the screen`; const t = document.elementFromPoint(x, y); return t && (e === t || e.contains(t) || t.closest(".rs-pop")) ? null : `"${name}" lies under ${t ? (t.id || String(t.className) || t.tagName) : "nothing"}`; }).filter(Boolean);
  }, SKIP.source)).forEach(x => unreachable.add(x));
  const press = re => page.evaluate(([src, skip]) => {
    const re = new RegExp(src, "i"), sk = new RegExp(skip, "i");
    const els = [...document.querySelectorAll("button, a.btn, [role=button], [data-fix]")].filter(e => {
      const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.disabled && !e.closest("#rs-bar,#rs-panel,#rs-end,.rs-hold") && getComputedStyle(e).visibility !== "hidden";
    });
    const txt = e => (e.innerText || e.textContent || "").trim();
    const inSheet = els.filter(e => e.closest('[aria-modal="true"],dialog[open]')); if (inSheet.length) { const c = [...document.querySelectorAll('[aria-modal="true"] button,dialog[open] button')].find(e => /^(cancel|close|done|×)$/i.test(txt(e))); if (c) { c.click(); return "(closed a sheet) " + txt(c); } }      // a sheet that opened by itself: close it, the next press goes on
    let pick = els.find(e => e.matches("#btnStart,[data-pg-next]")) || els.find(e => re.test(txt(e)) && !sk.test(txt(e)));
    if (!pick) { const c = els.filter(e => e.tagName === "BUTTON" && txt(e).length > 2 && !sk.test(txt(e))); c.sort((a, b) => { const x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return y.width * y.height - x.width * x.height; }); pick = c[0]; }
    if (!pick) return null; pick.scrollIntoView({ block: "center" }); pick.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); return txt(pick).slice(0, 60);
  }, [re.source, SKIP.source]);

  const pressed = [];
  await shot();
  if (process.env.FIXTURES) {
    await page.evaluate(() => { const b = [...document.querySelectorAll("button,a")].find(e => /preview|fixture/i.test(e.textContent) && e.offsetParent); b && b.click(); });
    await page.waitForTimeout(700);
    const phases = await page.evaluate(() => [...document.querySelectorAll("[data-fix],[data-fixture],[data-phase]")].filter(e => e.offsetParent).map(e => e.textContent.trim()));
    for (const ph of phases) {
      if (/^(setup|exit|lobby)/i.test(ph)) continue;
      await page.evaluate(ph => { const e = [...document.querySelectorAll("[data-fix],[data-fixture],[data-phase]")].find(e => e.textContent.trim() === ph && e.offsetParent); e && e.click(); }, ph);
      await page.waitForTimeout(600); pressed.push("fixture:" + ph); await shot();
    }
  } else {
    pressed.push(await press(START)); await page.waitForTimeout(900); await shot();
    for (let k = 0; k < STEPS; k++) { pressed.push(await press(NEXT)); await page.waitForTimeout(900); await shot(); }
  }
  let watching;
  if (watch) { await watch.goto(`${BASE}/games/${id}/?room=${watch.code}`, { waitUntil: "load" }); await watch.waitForTimeout(1200); await watch.screenshot({ path: path.join(OUT, `${id}-watching.png`) }); watching = { ownBoard: !(await watch.locator("#rs-watch").count()), errors: watch.errs }; }
  await page.setViewportSize({ width: 360, height: 740 }); await page.waitForTimeout(300); await reach();
  const overflow360 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(JSON.stringify({ id, out: OUT, shots: n, pressed, overflow360, errors, unreachable: [...unreachable], watching }, null, 1));
  if (errors.length || overflow360 > 0 || unreachable.size) process.exitCode = 1;
  await browser.close();
})();
