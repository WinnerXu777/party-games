/* Characters in a room: two phones choose, see each other, change, and the game page gets the same crew.
     PORT=8791 node server/server.js &      NODE_PATH=$(npm root -g) node tools/crew-room-ui.js        (SHOTS=dir to save pictures) */
const { chromium } = require('playwright'), assert = require('assert'), path = require('path');
const B = process.env.BASE || 'http://localhost:8791', SHOTS = process.env.SHOTS;
(async () => {
  const br = await chromium.launch(), errs = [], open = async w => { const p = await (await br.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: SHOTS ? 2 : 1 })).newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept()); return p; };
  const crew = p => p.evaluate(() => PGCrew.forRoom(S.players)), shot = (p, n) => SHOTS && p.screenshot({ path: path.join(SHOTS, n + '.png'), fullPage: true });
  const a = await open(390), b = await open(320);
  await a.goto(B + '/lobby/'); await a.waitForSelector('[data-a="create"]'); await a.fill('[data-name]', 'Ann'); await a.click('[data-a="face"]'); assert.strictEqual(await a.inputValue('.pgc-ed input'), 'Ann', 'the name typed so far comes along');
  await a.click('[data-an="owl"]'); await a.click('[data-sw="#22A56C"]'); await a.click('.pgc-save'); await a.waitForSelector('.pgc-ed', { state: 'detached' }); await shot(a, 'lobby-door'); await a.click('[data-a="create"]'); await a.waitForSelector('.codebox .code');
  const code = (await a.locator('.codebox .code').innerText()).trim(); await b.goto(B + '/lobby/?room=' + code); await b.waitForSelector('[data-a="join"]'); await b.fill('[data-name]', 'Bo'); await b.click('[data-a="join"]'); await b.waitForSelector('.codebox .code');
  await a.waitForFunction(() => S.players.length === 2); await a.click('[data-a="botmenu"]'); await a.click('[data-a="addbot"][data-level="easy"]'); await b.waitForFunction(() => S.players.length === 3); assert.deepStrictEqual(await crew(a), await crew(b)); assert.deepStrictEqual((({ animal, color }) => [animal, color])((await crew(b))[0]), ['owl', '#22A56C']);
  await b.click('[data-a="face"]'); assert(!(await b.isVisible('.pgc-ed input')), 'the name is settled in a room'); await b.click('[data-an="pig"]'); await b.click('[data-sw="#22A56C"]'); await b.click('.pgc-save'); await a.waitForFunction(() => S.players[1].look.animal === 'pig');
  const c = await crew(a); assert.deepStrictEqual(c, await crew(b)); assert.strictEqual(c[1].animal, 'pig'); assert.strictEqual(new Set(c.map(x => x.color)).size, 3, 'the colour Ann already has is not given twice'); await shot(a, 'lobby-room'); assert(await b.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'fits 320 px'); await shot(b, 'lobby-room-320');
  await a.locator('[data-a="pick"][data-id="bumpisland"]').click(); await a.waitForSelector('[data-a="start"]:not([disabled])'); await a.click('[data-a="start"]'); await b.waitForURL(/bumpisland/); await b.addScriptTag({ path: path.join(__dirname, '../platform/crew.js') });
  const inGame = await b.evaluate(() => new Promise(r => RoomShell.boot('bumpisland', g => r(g.crew)))); assert.deepStrictEqual(inGame, c, 'the game page sees the same crew'); assert.strictEqual(await b.evaluate(() => PGCrew.crew.mine().name), 'Bo');
  await a.goto(B + '/lobby/'); await br.close(); assert.deepStrictEqual(errs, []); console.log('crew room ui ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
