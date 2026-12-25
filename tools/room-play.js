/* End-to-end check: one person plays a real game in a room through the real page against computer players.
   Needs Playwright (`npm i -g playwright` or use the preinstalled one) and a running server:
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     node tools/room-play.js <gameId> <computerPlayers> <maxSteps>
   SERIES=1 plays it as game 1 of a 3-game series at 360 px wide and checks the results sheet: it fits the screen, its buttons are not covered by the page, the page's own
   controls are not hidden by the room bar, and "Next game" leads to game 2.
   SERIES=1 BARONLY=1 does not play: it only starts the game and checks that the room bar hides nothing on the first screen (for pages with no MOVES entry yet).
   Add an entry to MOVES for your game: an async function that makes ONE legal click on the page for the human seat and returns true if it did.
   Paces itself (~450 ms per move) because the server allows 120 requests a minute per address. */
const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:8791', SP = require('os').tmpdir(), game = process.argv[2], bots = +(process.argv[3] || 1), maxSteps = +(process.argv[4] || 400);
const SERIES = !!process.env.SERIES, GUESTS = +(process.env.GUESTS || 0);   // GUESTS=n: n more people join from the host's page (for games with no computer players; they never move)
const MOVES = {
  gomoku: async p => { const pb = p.locator('#btnPlace'); if (await pb.count() && await pb.isEnabled()) { await pb.click(); return true; }
    if (!await pb.count()) return false; const bb = await p.locator('#board').boundingBox(); if (!bb) return false; const k = 1 + Math.floor(Math.random() * 13);
    await p.mouse.click(bb.x + bb.width * (0.1 + 0.8 * Math.random()), bb.y + bb.height * (0.1 + 0.8 * Math.random())); return false; },
  muse: async p => { const nx = p.locator('#btnNext'); if (await nx.count() && await nx.isVisible()) { await nx.click(); return true; }
    if (await p.locator('.zoom').count()) { const go = p.locator('#zoomGo'); await (await go.count() ? go : p.locator('#zoomBack')).click(); return true; }
    const c = p.locator('.pic[aria-pressed]:not([disabled])'); if (!await c.count()) return false;
    await c.nth(Math.floor(Math.random() * await c.count())).click();
    if (await p.locator('#clueIn').count()) { await p.locator('#clueIn').fill('a quiet door'); const b = p.locator('#btnClue:not([disabled])'); if (await b.count()) { await b.click(); return true; } return false; }
    const z = p.locator('#zoomGo'); if (await z.count()) { await z.click(); return true; }
    const b = p.locator('#btnPlay:not([disabled]), #btnVote:not([disabled])'); if (await b.count()) { await b.first().click(); return true; } return false; },
  lonely: async p => { const nx = p.locator('#btnNextRound'); if (await nx.count() && await nx.isVisible()) { await nx.click(); return true; }
    const n = p.locator('#numGrid [data-n]:not([disabled])'); const k = await n.count(); if (!k) return false;
    await n.nth(Math.floor(Math.random() * k)).click(); const lk = p.locator('#btnLock:not([disabled])'); if (await lk.count()) { await lk.click(); return true; } return false; },
  claim: async p => { const t = p.locator('.tile.legal'); const k = await t.count(); if (!k) return false; await t.nth(Math.floor(Math.random() * k)).click(); return true; },
  lantern: async p => { const nx = p.locator('#btnNextRound'); if (await nx.count() && await nx.isVisible()) { await nx.click(); return true; }
    const m = p.locator('.post.legal'); const k = await m.count(); if (!k) return false; await m.nth(Math.floor(Math.random() * k)).dispatchEvent('click'); return true; },   // tap a post on the map: the list of moves is folded away
  chain: async p => { const nx = p.locator('#btnNextRound'); if (await nx.count() && await nx.isVisible()) { await nx.click(); return true; }
    const vt = p.locator('.vote-btn:not([disabled])'); if (await vt.count()) { await vt.first().click(); return true; }
    const tx = p.locator('#txtLine'); if (await tx.count() && await tx.isVisible()) { const w = await p.locator('#wordRow [data-w]').first().getAttribute('data-w').catch(() => 'cat'); await tx.fill('The ' + w + ' wandered into town.'); const sb = p.locator('#btnSubmitLine:not([disabled])'); if (await sb.count()) { await sb.click(); return true; } } return false; },
  ballpark: async p => { const nx = p.locator('#btnNextRound'); if (await nx.count() && await nx.isVisible()) { await nx.click(); return true; }
    const g = p.locator('#numGuess'); if (await g.count() && await g.isVisible()) { await g.fill(String(1 + Math.floor(Math.random() * 100))); const lk = p.locator('#btnLockGuess:not([disabled])'); if (await lk.count()) { await lk.click(); return true; } } return false; },
  scramble: async p => { const nx = p.locator('#btnNextRound'); if (await nx.count() && await nx.isVisible()) { await nx.click(); return true; }
    const d = p.locator('#btnDone:not([disabled])'); if (await d.count() && await d.isVisible()) { const t = p.locator('#letterTray [data-idx]'); for (let i = 0; i < Math.min(3, await t.count()); i++) await t.nth(i).click(); const a = p.locator('#btnAddWord:not([disabled])'); if (await a.count()) await a.click(); await d.click(); return true; } return false; },
  echo: async p => { const nx = p.locator('#btnNextRound'); if (await nx.count() && await nx.isVisible()) { await nx.click(); return true; }
    const pads = p.locator('#padGrid [data-p]'); if (!(await pads.count())) return false; for (let i = 0; i < 3; i++) { await pads.nth(Math.floor(Math.random() * 4)).click({ timeout: 1500 }).catch(() => {}); await p.waitForTimeout(150); } return true; },
  bluff: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click(); return true; }
    const bl = p.locator('#btnBluff:not([disabled])'); if (await bl.count() && Math.random() < 0.5) { await bl.click(); return true; }
    const c = p.locator('.card-btn:not([disabled])'); const n = await c.count(); if (!n) return false;
    await c.nth(Math.floor(Math.random() * n)).click(); const pl = p.locator('#btnPlay:not([disabled])'); if (await pl.count()) { await pl.click(); return true; } return false; },
  eights: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click(); return true; }
    const sp = p.locator('[data-suit]:visible'); if (await sp.count()) { await sp.first().click(); return true; }
    const c = p.locator('.card-btn.legal:not([disabled])'); const n = await c.count();
    if (n) { await c.nth(Math.floor(Math.random() * n)).click(); await p.waitForTimeout(150); const sm = p.locator('#suitModalGrid [data-suit]:visible'); if (await sm.count()) await sm.first().click(); return true; }
    const d = p.locator('#btnDraw:not([aria-disabled])'); if (await d.count()) { await d.click(); return true; }
    const ps = p.locator('#btnPass:not([aria-disabled])'); if (await ps.count()) { await ps.click(); return true; } return false; },   // after drawing, the turn ends with Pass
  skull: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click(); return true; }
    const fl = p.locator('[data-flip]'); if (await fl.count()) { await fl.first().click(); return true; }
    const ra = p.locator('#btnRaise:not([disabled])'); if (await ra.count() && Math.random() < 0.5) { await ra.click(); return true; }
    const pa = p.locator('#btnPass:not([disabled])'); if (await pa.count()) { await pa.click(); return true; }
    const ob = p.locator('#btnOpenBid:not([disabled])'); if (await ob.count() && Math.random() < 0.35) { await ob.click(); return true; }
    const r = p.locator('#btnPlaceRose:not([disabled])'); if (await r.count()) { await r.click(); return true; }
    const sk = p.locator('#btnPlaceSkull:not([disabled])'); if (await sk.count()) { await sk.click(); return true; }
    if (await ob.count()) { await ob.click(); return true; } return false; },
  fleet: async p => { if (await p.locator('#btnAuto').count()) { await p.locator('#btnAuto').click(); const l = p.locator('#btnLockFleet'); if (!(await l.isDisabled())) { await l.click(); return true; } return false; }
    const c = p.locator('#enemyCells .cell:not([disabled])'); const n = await c.count(); if (!n) return false; await c.nth(Math.floor(Math.random() * n)).click(); return true; },
  dice: async p => { const seen = p.locator('#btnSeen'); if (await seen.count()) { await seen.click(); return true; }
    const nx = p.locator('#btnNext'); if (await nx.count()) { if (/Play Again/.test(await nx.textContent())) return false; await nx.click(); return true; }
    const liar = p.locator('#btnLiar'); if (await liar.count() && !(await liar.isDisabled()) && Math.random() < 0.5) { await liar.click(); return true; }
    const bid = p.locator('#btnBid'); if (await bid.count() && !(await bid.isDisabled())) { await p.locator('#incQ').click().catch(() => {}); await bid.click(); return true; } return false; },
  blind: async p => { const r = Math.random();
    if (r < 0.45) { const h = p.locator('.tm-hint-btn:not([disabled])'); if (await h.count()) { await h.first().click(); await p.waitForTimeout(150); const o = p.locator('[data-hk]:visible'); const n = await o.count(); if (n) { await o.nth(Math.floor(Math.random() * n)).click(); const sh = p.locator('#btnSendHint'); if (await sh.count()) { await sh.click({ timeout: 2000 }); return true; } } } }
    const c = p.locator('[data-slot]'); const n = await c.count(); if (!n) return false; await c.nth(Math.floor(Math.random() * n)).click();
    const d = p.locator('#btnDiscardCard'); if (r < 0.8 && await d.count()) { await d.click({ timeout: 2000 }); return true; } const pl = p.locator('#btnPlayCard'); if (await pl.count()) { await pl.click({ timeout: 2000 }); return true; } return false; },
  auction: async p => { const op = p.locator('#btnOpenBid'); if (await op.count()) { await op.click({ timeout: 2000 }); return true; }
    const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click({ timeout: 2000 }); return true; }
    const lk = p.locator('#btnLockBid'); if (await lk.count()) { const d = p.locator('[data-delta]'); if (await d.count() && Math.random() < 0.6) await d.nth(Math.floor(Math.random() * await d.count())).click(); await lk.click({ timeout: 2000 }); return true; } return false; },
  beat: async p => { const nx = p.locator('#btnContinue'); if (await nx.count()) { await nx.click({ timeout: 2000 }); return true; }
    const se = p.locator('#btnStartEcho'); if (await se.count()) { await se.click({ timeout: 2000 }); return true; }
    const pads = p.locator('.synth-pad:not([disabled])'); const n = await pads.count(); if (!n) return false; await pads.nth(Math.floor(Math.random() * n)).click({ timeout: 2000 }); return true; },
  clock: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click({ timeout: 2000 }); return true; }
    const rd = p.locator('#btnReady'); if (await rd.count()) { await rd.click({ timeout: 2000 }); return true; }
    const lk = p.locator('#btnLockTime'); if (await lk.count()) { await lk.click({ timeout: 2000 }); return true; }
    const pu = p.locator('#btnPusher'); if (await pu.count()) { await pu.click({ timeout: 2000 }); await p.waitForTimeout(500 + Math.random() * 2500); await pu.click({ timeout: 2000 }).catch(() => {}); return true; } return false; },
  blackjack: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click({ timeout: 2000 }); return true; }
    const pb = p.locator('#btnPlaceBet'); if (await pb.count()) { await pb.click({ timeout: 2000 }); return true; }
    const dbl = p.locator('#btnDouble:not([disabled])'); if (await dbl.count() && Math.random() < 0.15) { await dbl.click({ timeout: 2000 }); return true; }
    const h = p.locator('#btnHit:not([disabled])'), st = p.locator('#btnStand:not([disabled])'); if (await h.count() && Math.random() < 0.45) { await h.click({ timeout: 2000 }); return true; }
    if (await st.count()) { await st.click({ timeout: 2000 }); return true; } return false; },
  holdem: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click({ timeout: 2000 }); return true; }
    const r = Math.random(); const f = p.locator('#btnFold:not([disabled])'), c = p.locator('#btnCheck:not([disabled])'), k = p.locator('#btnCall:not([disabled])'), a = p.locator('#btnAllIn:not([disabled])');
    if (r < 0.06 && await a.count()) { await a.click({ timeout: 2000 }); return true; }
    if (r < 0.5 && await f.count() && !(await c.count())) { await f.click({ timeout: 2000 }); return true; }
    if (await c.count()) { await c.click({ timeout: 2000 }); return true; } if (await k.count()) { await k.click({ timeout: 2000 }); return true; } if (await f.count()) { await f.click({ timeout: 2000 }); return true; } return false; },
  minigolf: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click({ timeout: 2000 }); return true; }
    const sl = p.locator('#pwrSlider'); if (await sl.count()) { if (!await sl.isVisible()) await p.locator('#fineTune summary').click({ timeout: 2000 });   /* sliders sit in a folded row; players usually drag */ await sl.fill(String(25 + Math.floor(Math.random() * 60))); await p.locator('#angSlider').fill(String(Math.floor(Math.random() * 360))); const b = p.locator('#btnPutt'); if (await b.count()) { await b.click({ timeout: 2000 }); await p.waitForTimeout(2500); return true; } } return false; },
  bank: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click(); return true; }
    const bank = p.locator('#btnBank'); if (await bank.count()) { if (Math.random() < 0.5) { await bank.click(); } else await p.locator('#btnRollMore').click(); return true; }
    const keep = p.locator('#btnKeep:not([disabled])'); if (await keep.count()) { await keep.click(); return true; }
    const best = p.locator('#btnBest'); if (await best.count()) { await best.click(); return true; }
    const roll = p.locator('#btnRoll'); if (await roll.count()) { await roll.click(); return true; } return false; },
  fence: async p => { const e = p.locator('g.edge-hit'); const n = await e.count(); if (!n) return false; await e.nth(Math.floor(Math.random() * n)).click({ timeout: 2000 }); return true; },   // the page listens for pointer events, so this must be a real tap
  drop: async p => { const c = p.locator('button.col:not([disabled])'); const n = await c.count(); if (!n) return false; await c.nth(Math.floor(Math.random() * n)).click(); return true; },
  quiz: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click(); return true; } const c = p.locator('[data-ch]:not([disabled])'); const n = await c.count(); if (!n) return false; await c.nth(Math.floor(Math.random() * n)).click(); return true; },
  hex: async p => { const n = await p.locator('.hex-cell.empty').count(); if (!n) return false; await p.locator('.hex-cell.empty').nth(Math.floor(Math.random() * n)).click({ force: true }); return true; },
  mancala: async p => { const l = p.locator('.pit-btn.playable'); if (!(await l.count())) return false; await l.nth(Math.floor(Math.random() * await l.count())).click(); return true; },
  ultgrid: async p => { const l = p.locator('.cell-btn:not(:disabled)'); const n = await l.count(); if (!n) return false; await l.nth(Math.floor(Math.random() * n)).click(); return true; },
  timeline: async p => { const nx = p.locator('#btnNext'); if (await nx.count()) { await nx.click(); return true; } const l = p.locator('.gap[data-slot]'); const n = await l.count(); if (!n) return false; await l.nth(Math.floor(Math.random() * n)).click(); return true; },
};
const barHides = a => a.evaluate(() => { const b = document.getElementById('rs-bar'); if (!b) return []; const br = b.getBoundingClientRect(), out = [];
  document.querySelectorAll('button,a[href],input,select,[role=button]').forEach(e => { if (b.contains(e) || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return; const r = e.getBoundingClientRect(); if (r.width < 4 || r.bottom < 0 || r.top > innerHeight) return;
    const cx = r.x + r.width / 2, cy = r.y + r.height / 2; if (cx > br.left && cx < br.right && cy > br.top && cy < br.bottom && b.contains(document.elementFromPoint(cx, cy))) out.push((e.id || e.className || e.tagName).toString().slice(0, 30)); }); return out; });
/* The game's own controls that stay on screen while you scroll (bottom action bars) must never sit under the room bar: scrolling cannot free them. */
const underBar = a => a.evaluate(() => { const b = document.getElementById('rs-bar'); if (!b) return []; const br = b.getBoundingClientRect(), out = [];
  document.querySelectorAll('button,input,select,a[href],[role=button]').forEach(e => { if (b.contains(e)) return; let p = e, stuck = false; while (p && p !== document.body) { const s = getComputedStyle(p); if (s.position === 'fixed' || s.position === 'sticky') stuck = s.visibility !== 'hidden'; p = p.parentElement; } if (!stuck) return;
    const r = e.getBoundingClientRect(); if (r.width < 4 || r.top >= innerHeight || r.bottom <= 0) return;
    const x = Math.min(r.right, br.right) - Math.max(r.left, br.left), y = Math.min(r.bottom, br.bottom) - Math.max(r.top, br.top);
    if (x > 2 && y > 2) out.push((e.id || e.textContent.trim() || e.tagName).slice(0, 30)); }); return out; }).catch(() => []);
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
(async () => {
  const br = await chromium.launch(); const c = await br.newContext({ viewport: { width: SERIES ? 360 : 390, height: SERIES ? 740 : 800 }, reducedMotion: 'reduce', hasTouch: true }); const a = await c.newPage();
  const errs = []; a.on('pageerror', e => errs.push(e.message)); a.on('console', m => { if (m.type()==='error' && !/404|favicon|available\.json|png|webp|jpg|status of 400/.test(m.text())) errs.push(m.text()); });
  await a.goto(B + '/lobby/'); await a.fill('[data-name]', 'Ann'); await a.click('[data-a=create]'); await a.waitForSelector('div.code');
  if (GUESTS) { const code = (await a.locator('.codebox .code').innerText()).replace(/\s/g, ''); await a.evaluate(async ([code, n]) => { window.__g = []; for (let i = 0; i < n; i++) window.__g.push(await PartyGames.joinRoom({ server: location.origin, code, name: 'Guest' + (i + 1) })); }, [code, GUESTS]); await a.waitForFunction(n => document.querySelectorAll('.who').length >= n, GUESTS + 1); }
  if (!SERIES) { await a.evaluate(() => document.querySelectorAll('details.more').forEach(d => { d.open = true; })); await a.click('.gc[data-id=' + game + ']'); }
  for (let i = 0; i < bots; i++) { await a.click('[data-a=botmenu]'); await a.click('[data-a=addbot][data-level=' + ['easy', 'medium', 'hard'][i % 3] + ']'); await a.waitForFunction(n => document.querySelectorAll('.who').length >= n, i + 2); }
  if (SERIES) { await a.click('[data-a="tab"][data-v="series"]'); await a.click('[data-a="sr-mix"][data-v="own"]'); await a.waitForTimeout(800); await a.click('[data-a="sr-none"]'); await a.check('[data-sr-game="' + game + '"]'); await a.click('[data-a="sr-total"][data-n="3"]'); await a.click('[data-a="sr-start"]'); await a.waitForSelector('#series-table'); }
  await a.click('[data-a=start]'); await a.waitForURL(new RegExp('games/' + game)); await a.waitForSelector('#rs-bar', {timeout: 8000}).catch(async e => { console.log('NO BAR', errs, a.url(), (await a.innerText('body')).slice(0,200)); process.exit(1); });
  if (process.env.BARONLY) {                                         // no playing: is anything on the page's first screen hidden under the room bar once scrolled to the bottom?
    await a.waitForTimeout(800); await a.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await a.waitForTimeout(250);
    const h = await barHides(a); ok(!h.length, game + ': the room bar hides none of the first screen\'s controls ' + h.join(', ')); await a.screenshot({ path: SP + '/bar_' + game + '.png' });
    ok(await a.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), game + ': no sideways scroll'); ok(errs.length === 0, 'no page errors ' + errs.join(' | ').slice(0, 300));
    await br.close(); console.log(fails ? 'FAILED ' + fails : 'ALL OK'); process.exit(fails ? 1 : 0);
  }
  let moves = 0, over = false; const covered = new Set();
  for (let i = 0; i < maxSteps && !over; i++) {
    const bar = await a.textContent('#rs-bar', {timeout: 3000}).then(x => x.replace(/\s+/g, ' ')).catch(async e => { if (/lobby/.test(a.url()) && moves > 3) return 'Game over (host tapped Play Again)'; console.log('BAR GONE at step', i, 'moves', moves, a.url(), errs); process.exit(1); });
    if (/Game over/.test(bar)) { over = true; break; }
    (await underBar(a)).forEach(x => covered.add(x));
    if (/Your turn/.test(bar) || ['lonely', 'chain', 'ballpark', 'scramble', 'echo', 'muse', 'gomoku'].includes(game) || game === 'skull' || game === 'minigolf' || game === 'blackjack' || game === 'holdem' || game === 'clock' || game === 'quiz' || game === 'bank' || game === 'beat' || game === 'auction' || game === 'bluff' || game === 'eights' || game === 'timeline' || (game === 'dice' && (await a.locator('#btnSeen, #btnNext:not(:has-text("Play Again"))').count()))) { if (await MOVES[game](a).catch(() => false)) moves++; await a.waitForTimeout(450); } else await a.waitForTimeout(80);
  }
  ok(over, game + ': game finished after ' + moves + ' human moves');
  ok(!covered.size, game + ': the room bar never covers the page\'s bottom buttons ' + [...covered].join(', '));
  if (over && SERIES) {
    const hit = sel => a.evaluate(sel => { const e = document.querySelector(sel); if (!e) return 'missing'; const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e === t || e.contains(t) ? 'ok' : 'covered by ' + (t && (t.id || t.className || t.tagName)); }, sel);
    if (await a.locator('.pg-fin').count()) {                       // a game with the shared ending: the running total and Next game are part of the podium screen
      await a.waitForTimeout(600); ok(await a.locator('.pgf-tot tr').count() === bots + 1, game + ': the podium screen shows the running total'); ok(await hit('.pg-fin [data-rs=lobby]') === 'ok', game + ': Next game is in reach'); ok(!(await a.locator('#rs-sheet.open').count()), game + ': no sheet on top of the podium'); await a.screenshot({ path: SP + '/podium_' + game + '.png' });
      await a.click('.pg-fin [data-rs=lobby]'); await a.waitForSelector('#series-table', { timeout: 6000 }).catch(() => {}); ok(/Game 2 of 3/.test(await a.locator('.sr-progress').innerText().catch(() => '')), game + ': Next game leads to game 2');
    }
    const open = !/lobby/.test(a.url()) && await a.waitForSelector('#rs-sheet.open', { timeout: 6000 }).then(() => true, () => false); if (!/lobby/.test(a.url())) ok(open, game + ': the results sheet opens when the game ends');
    if (open) {
      await a.waitForTimeout(400); await a.screenshot({ path: SP + '/sheet_' + game + '.png' });
      const fit = await a.evaluate(() => { const r = document.querySelector('#rs-sheet .rs-card').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth + 1; });
      ok(fit, game + ': the sheet fits the screen with no sideways scroll');
      const rows = await a.locator('#rs-sheet .rs-row').count(); ok(rows === bots + 1, game + ': one sheet row per player (' + rows + ')');
      ok(/Winner/.test(await a.locator('#rs-sheet').innerText()) === false, game + ': game 1 of 3 is not shown as the final table');
      ok(await hit('#rs-sheet [data-rs=close]') === 'ok', game + ': the sheet\'s Close button is tappable');
      ok(await hit('#rs-sheet .rs-go') === 'ok', game + ': the sheet\'s Next game button is tappable (' + await hit('#rs-sheet .rs-go') + ')');
      await a.click('#rs-sheet [data-rs=close]'); await a.waitForTimeout(250);
      ok(await hit('#rs-end [data-rs=lobby]') === 'ok', game + ': the Next game button below is tappable (' + await hit('#rs-end [data-rs=lobby]') + ')');
      await a.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await a.waitForTimeout(250);   // content under the bar is fine while it can be scrolled clear: check the bottom of the page
      const hidden = await barHides(a);
      ok(!hidden.length, game + ': the room bar hides none of the page\'s own controls ' + hidden.join(', '));
      await a.screenshot({ path: SP + '/sheet_closed_' + game + '.png' });
      await a.click('#rs-end [data-rs=lobby]'); await a.waitForSelector('#series-table', { timeout: 6000 }).catch(() => {}); ok(/Game 2 of 3/.test(await a.locator('.sr-progress').innerText().catch(() => '')), game + ': Next game leads to game 2');
    }
  } else
  if (over && /lobby/.test(a.url())) { ok(true, 'game ended and the room is back in the lobby'); } else if (over) { await a.screenshot({ path: SP + '/play_' + game + '.png' }); const b = await a.$('[data-rs=lobby]'); ok(!!b, 'host sees "Another game"'); await b.click(); await a.waitForURL(/lobby/); await a.waitForSelector('div.code'); ok(true, 'back in the lobby with the room'); }
  ok(errs.length === 0, 'no page errors ' + errs.join(' | ').slice(0, 300));
  await br.close(); console.log(fails ? 'FAILED ' + fails : 'ALL OK'); process.exit(fails ? 1 : 0);
})();
