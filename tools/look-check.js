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

   It writes <outDir>/<id>-NN.png (390x844, phone size) and prints a JSON report:
   which buttons it pressed, console errors, and the sideways overflow at 360 px wide (must be 0).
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
const SKIP = /preview|fixture|how to|rules|^games|help|setting|sound|close|^lang|^EN$|^[-+−?⚙×]$/i;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, reducedMotion: process.env.REDUCED ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(String(e).slice(0, 200)));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  await page.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  if (process.env.FIXTURES) await page.route("**/engine.js", r => r.abort());
  await page.goto(`${BASE}/games/${id}/`, { waitUntil: "load" });
  await page.waitForTimeout(900);
  let n = 0;
  const shot = async () => { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(OUT, `${id}-${String(n++).padStart(2, "0")}.png`) }); };
  const press = re => page.evaluate(([src, skip]) => {
    const re = new RegExp(src, "i"), sk = new RegExp(skip, "i");
    const els = [...document.querySelectorAll("button, a.btn, [role=button], [data-fix]")].filter(e => {
      const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.disabled && getComputedStyle(e).visibility !== "hidden";
    });
    const txt = e => (e.innerText || e.textContent || "").trim();
    let pick = els.find(e => re.test(txt(e)) && !sk.test(txt(e)));
    if (!pick) { const c = els.filter(e => e.tagName === "BUTTON" && txt(e).length > 2 && !sk.test(txt(e))); c.sort((a, b) => { const x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return y.width * y.height - x.width * x.height; }); pick = c[0]; }
    if (!pick) return null; pick.scrollIntoView({ block: "center" }); pick.click(); return txt(pick).slice(0, 60);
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
  await page.setViewportSize({ width: 360, height: 740 }); await page.waitForTimeout(300);
  const overflow360 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(JSON.stringify({ id, out: OUT, shots: n, pressed, overflow360, errors }, null, 1));
  await browser.close();
})();
