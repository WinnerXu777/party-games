/* The end of a series, through the real lobby and room shell (Hex Chain):
     A. the last game's sheet is the final table (ordered by total, names the winner), and the host button leads to the final standings;
     B. the host leaves after game 1 of 3: the other player becomes host, gets "Next game", and the table keeps the points.
   PORT=8791 BOT_DELAY_MS=100 node server/server.js &   NODE_PATH=$(npm root -g) node tools/series-final-ui.js
   The server allows 120 requests a minute per address: leave a minute between runs of this and the other room checks. */
const openRoomPanel = async p => { if (!(await p.locator('#rs-panel:not([hidden])').count())) await p.click('#rs-pill'); };   // leave, scores and the skip vote live behind the room pill
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
const play = async (pages, limit = 160) => {                           // each page clicks a random empty hex when the bar says it is its turn
  for (let i = 0; i < limit; i++) {
    for (const p of pages) { if (await p.locator('#rs-sheet.open').count()) return true;
      if (/Your turn/.test(await p.locator('#rs-bar').innerText().catch(() => ''))) { const c = p.locator('.hex-cell.empty'), n = await c.count(); if (n) await c.nth(Math.floor(Math.random() * n)).click({ force: true }).catch(() => {}); } }
    await pages[0].waitForTimeout(450);
  }
  return false;
};
const asHost = (p, body) => p.evaluate(async b => { const r = await PartyGames.resumeRoom(PartyGames.loadSession()); await r.series(b); r.close(); }, body);
(async () => {
  const br = await chromium.launch(), errs = [], watch = p => { p.on('pageerror', e => errs.push(String(e))); return p; };

  /* A: a one-game series is over after game 1, so its sheet is the final table */
  const ca = await br.newContext({ viewport: { width: 360, height: 740 } }), a = watch(await ca.newPage());
  await a.goto(B + '/lobby/'); await a.fill('[data-name]', 'Hal'); await a.click('[data-a="create"]'); await a.waitForSelector('[data-a="botmenu"]'); await a.click('[data-a="botmenu"]'); await a.click('[data-a="addbot"][data-level="easy"]'); await a.waitForSelector('[data-a="tab"]'); await a.waitForTimeout(800);
  await asHost(a, { total: 1, pool: ['hex'], order: 'random' }); await a.waitForSelector('#series-table');
  await a.click('[data-a="start"]'); await a.waitForSelector('#rs-bar');
  assert(await play([a]), 'the game ended');
  const sheet = await a.locator('#rs-sheet').innerText();
  assert(/Final scores/.test(await a.locator('#rs-sheet h3').innerText()), 'the last game\'s sheet is titled Final scores, got: ' + sheet.slice(0, 60));
  assert(/Winner: /.test(sheet) || /Winners: /.test(sheet), 'the sheet names the winner: ' + sheet);
  const tots = (await a.locator('#rs-sheet .rs-tot').allInnerTexts()).map(Number); assert(tots[0] >= tots[1], 'ordered by total: ' + tots);
  assert(await a.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scroll on the final sheet');
  await a.screenshot({ path: require('os').tmpdir() + '/series_final.png' });
  assert(/Final scores/.test(await a.locator('#rs-sheet .rs-go').innerText()), 'host button says Final scores');
  await a.click('#rs-sheet .rs-go'); await a.waitForSelector('#series-panel2', { timeout: 6000 });
  const lob = await a.locator('#series-panel2').innerText(); assert(/Final standings/.test(lob) && /wins the series|tie for the win/.test(lob), 'the lobby shows the final standings and the winner: ' + lob.slice(0, 120));
  console.log('A ok: final table and standings'); await ca.close();

  /* B: the host leaves between games */
  await new Promise(r => setTimeout(r, 1500));                          // stay under the request limit
  const ch = await br.newContext({ viewport: { width: 360, height: 740 } }), cg = await br.newContext({ viewport: { width: 360, height: 740 } }), h = watch(await ch.newPage()), g = watch(await cg.newPage());
  await h.goto(B + '/lobby/'); await h.fill('[data-name]', 'Hal'); await h.click('[data-a="create"]'); await h.waitForSelector('.codebox .code');
  const code = (await h.locator('.codebox .code').innerText()).replace(/\s/g, '');
  await g.goto(B + '/lobby/'); const joined = await g.evaluate(async code => { const r = await PartyGames.joinRoom({ server: location.origin, code, name: 'Gus' }); PartyGames.saveSession({ server: location.origin, code, token: r.token }); r.close(); return true; }, code);
  assert(joined); await g.goto(B + '/lobby/?room=' + code); await h.waitForFunction(() => document.querySelectorAll('.who').length >= 2);
  await asHost(h, { total: 3, pool: ['hex'], order: 'random' }); await h.waitForSelector('#series-table'); await h.click('[data-a="start"]'); await h.waitForSelector('#rs-bar'); await g.waitForSelector('#rs-bar');
  assert(await play([h, g]), 'game 1 ended');
  assert.strictEqual(await h.locator('#rs-sheet .rs-row').count(), 2, 'two players on the sheet');
  h.once('dialog', d => d.accept()); await h.click('#rs-sheet [data-rs="close"]'); await openRoomPanel(h); await h.click('#rs-panel [data-rs="leave"]');
  await g.waitForFunction(() => /Next game/.test((document.querySelector('#rs-sheet.open [data-rs="lobby"]') || {}).innerText || ''), null, { timeout: 8000 });   // the new host's sheet offers Next game
  await g.click('#rs-sheet.open [data-rs="lobby"]'); await g.waitForSelector('#series-table', { timeout: 6000 });
  assert(/Game 2 of 3/.test(await g.locator('.sr-progress').innerText()), 'the new host sees game 2 of 3');
  const names = await g.locator('#series-table').innerText(); assert(/Gus/.test(names) && !/Hal/.test(names), 'the table keeps Gus and drops the leaver: ' + names.replace(/\s+/g, ' '));
  assert(await g.locator('[data-a="start"]').count(), 'the new host can start game 2');
  console.log('B ok: host left, the table and the next game carry on');
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('series final ui ok'); await br.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
