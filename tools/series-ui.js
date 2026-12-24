/* End-to-end check of Series mode through the real lobby and room shell (one human plus one computer, Hex Chain).
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/series-ui.js
   Screenshots go to the OS temp folder. Exits non-zero on any failed assertion or page error. */
const openRoomPanel = async p => { if (!(await p.locator('#rs-panel:not([hidden])').count())) await p.click('#rs-pill'); };   // leave, scores and the skip vote live behind the room pill
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791', SP = require('os').tmpdir();
(async () => {
  const br = await chromium.launch(), ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }), p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/status of 400|fonts|ERR_/.test(m.text())) errs.push(m.text()); });
  const noSideScroll = async where => assert(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'sideways scroll on ' + where);
  await p.goto(B + '/lobby/'); await p.fill('[data-name]', 'Hal'); await p.click('[data-a="create"]');
  await p.waitForSelector('[data-a="botmenu"]'); await p.click('[data-a="botmenu"]'); await p.click('[data-a="addbot"][data-level="easy"]');
  await p.click('[data-a="tab"][data-v="series"]'); await p.click('[data-a="sr-mix"][data-v="own"]'); await p.waitForSelector('#series-panel'); await noSideScroll('lobby before series');
  await p.waitForTimeout(800);                                         // the lobby redraws when the computer joins; measure after it settles
  for (const a of ['sr-all', 'sr-none']) assert((await p.locator('[data-a="' + a + '"]').boundingBox()).height >= 44, a + ' is at least 44 px tall');
  await p.focus('[data-a="sr-total"][data-n="3"]'); await p.keyboard.press('ArrowRight');
  assert.strictEqual(await p.getAttribute('[data-a="sr-total"][data-n="5"]', 'aria-checked'), 'true', 'arrow right picks the next length');
  assert.strictEqual(await p.evaluate(() => document.activeElement && document.activeElement.dataset.n), '5', 'focus follows the arrow key');
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft');
  assert.strictEqual(await p.getAttribute('[data-a="sr-total"][data-n="10"]', 'aria-checked'), 'true', 'arrow left wraps round to the last length');
  await p.click('[data-a="sr-none"]'); await p.check('[data-sr-game="hex"]'); await p.click('[data-a="sr-total"][data-n="3"]'); await p.click('[data-a="sr-start"]');
  await p.waitForSelector('#series-table'); assert(/Game 1 of 3/.test(await p.locator('.sr-progress').innerText()), 'lobby progress line');
  assert(/Start game 1 of 3/.test(await p.locator('[data-a="start"]').innerText()), 'start button names the game number');
  await p.waitForTimeout(500); await p.screenshot({ path: SP + '/series_lobby.png', fullPage: true }); await noSideScroll('lobby with series');
  await p.click('[data-a="start"]'); await p.waitForSelector('#rs-bar');
  assert(/Game 1\/3/.test(await p.locator('#rs-bar').innerText()), 'bar shows the game number');
  for (let i = 0; i < 120 && !(await p.locator('#rs-sheet.open').count()); i++) {
    const c = p.locator('.hex-cell.empty'), n = await c.count();
    if (n && /Your turn/.test(await p.locator('#rs-bar').innerText())) await c.nth(Math.floor(Math.random() * n)).click({ force: true }).catch(() => {});
    await p.waitForTimeout(450);
  }
  assert(await p.locator('#rs-sheet.open').count(), 'results sheet opens when the game ends');
  const sheet = await p.locator('#rs-sheet').innerText(); assert(/Points/.test(sheet), 'sheet says Points'); assert.strictEqual(await p.locator('#rs-sheet .rs-row').count(), 2, 'one row per player');
  await p.screenshot({ path: SP + '/series_sheet.png' }); await noSideScroll('results sheet');
  const inSheet = () => p.evaluate(() => !!document.activeElement && !!document.activeElement.closest('#rs-sheet'));
  assert(await inSheet(), 'focus moves into the sheet when it opens');
  for (let i = 0; i < 6; i++) { await p.keyboard.press('Tab'); assert(await inSheet(), 'Tab stays inside the open sheet (press ' + (i + 1) + ')'); }
  await p.keyboard.press('Shift+Tab'); assert(await inSheet(), 'Shift+Tab stays inside the open sheet');
  await p.keyboard.press('Escape'); assert.strictEqual(await p.locator('#rs-sheet.open').count(), 0, 'Escape closes the sheet');
  assert.strictEqual(await p.evaluate(() => document.activeElement && document.activeElement.id), 'rs-pill', 'focus returns to the room pill');
  await openRoomPanel(p); await p.click('#rs-panel [data-rs="scores"]'); await p.waitForSelector('#rs-sheet.open');
  await p.click('#rs-sheet [data-rs="close"]'); assert.strictEqual(await p.locator('#rs-sheet.open').count(), 0, 'sheet closes');
  assert(/Next game/.test(await p.locator('[data-rs="lobby"]:visible').innerText()), 'host button says Next game');
  await p.click('[data-rs="lobby"]:visible'); await p.waitForSelector('#series-table');
  assert(/Game 2 of 3/.test(await p.locator('.sr-progress').innerText()), 'second game announced');
  const pts = (await p.locator('#series-table .sr-pts').allInnerTexts()).map(Number); assert.strictEqual(pts.length, 2); assert.strictEqual(pts[0] + pts[1], 3, 'a two-player game is worth 2 + 1 points');
  await p.waitForTimeout(500); await p.screenshot({ path: SP + '/series_standings.png', fullPage: true }); await noSideScroll('standings');
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('series ui ok. screenshots in', SP); await br.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
