/* Phones held sideways: the games that have a landscape layout (Mini Golf, Mancala, Hex Chain, Dune Derby, Glowpath, Bump Island,
   Bullseye Breeze, Boomhill) must fit the screen with no sideways scroll, show their main controls without scrolling, and the room bar
   must not sit on top of those controls. The other games stay portrait-first and are not checked here.
   PORT=8791 BOT_DELAY_MS=100 node server/server.js &
   NODE_PATH=$(npm root -g) node tools/landscape-ui.js            (both sizes, about 4 minutes)
   SIZES=844x390 GAMES=minigolf,hex node tools/landscape-ui.js     (a subset)
   The server allows 120 requests a minute per address, so there is a pause between rooms. */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
const SIZES = (process.env.SIZES || '844x390,740x360').split(',').map(s => s.split('x').map(Number));
// what must be on screen, per game: a selector; every match must be fully visible
const KEY = {
  minigolf: '#fineTune summary', mancala: '.pit-btn', hex: '.hex-svg', derby: '#actions button',
  glowpath: '#bJump, #bL, #bR', bumpisland: '#btnLock', breeze: '#btnLock', boomhill: '#btnFire'
};
const GAMES = (process.env.GAMES || Object.keys(KEY).join(',')).split(',');
(async () => {
  const br = await chromium.launch(), errs = [], rows = [];
  for (const [w, hgt] of SIZES) for (const id of GAMES) {
    const c = await br.newContext({ viewport: { width: w, height: hgt }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    const p = await c.newPage(); p.on('pageerror', e => errs.push(id + ': ' + e));
    await p.goto(B + '/lobby/'); await p.fill('[data-name]', 'Hal'); await p.click('[data-a="create"]'); await p.waitForSelector('[data-a="botmenu"]');
    await p.click('[data-a="botmenu"]'); await p.click('[data-a="addbot"][data-level="easy"]'); await p.waitForFunction(() => document.querySelectorAll('.who').length >= 2);
    await p.click('.gc[data-id="' + id + '"]'); await p.click('[data-a="start"]'); await p.waitForURL(/games\//);
    await p.waitForTimeout(3500);
    const sc = p.locator('.scrim button').last();                       // Dune Derby opens with a "How to play" card
    if (await sc.count()) { await sc.click(); await p.waitForTimeout(600); }
    await p.waitForSelector(KEY[id].split(',')[0], { timeout: 8000 });
    const r = await p.evaluate(sel => {
      const vw = innerWidth, vh = innerHeight, box = e => e.getBoundingClientRect(), bar = document.querySelector('#rs-bar');
      const bb = bar && box(bar), hit = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      const els = [...document.querySelectorAll(sel)].filter(e => box(e).width > 0);
      return {
        sideways: document.documentElement.scrollWidth > vw + 1,
        n: els.length,
        off: els.filter(e => { const b = box(e); return b.left < -1 || b.top < -1 || b.right > vw + 1 || b.bottom > vh + 1; }).length,
        covered: bb ? els.filter(e => hit(box(e), bb)).length : 0
      };
    }, KEY[id]);
    rows.push([id, w + 'x' + hgt, JSON.stringify(r)]);
    try {
      assert(!r.sideways, 'sideways scroll'); assert(r.n > 0, 'main control missing');
      assert.strictEqual(r.off, 0, 'a main control is off screen'); assert.strictEqual(r.covered, 0, 'the room bar covers a main control');
    } catch (e) { errs.push(id + ' ' + w + 'x' + hgt + ': ' + e.message + ' ' + JSON.stringify(r)); }
    await c.close(); await new Promise(r => setTimeout(r, 13000));
  }
  await br.close();
  rows.forEach(r => console.log(r.join('  ')));
  assert.strictEqual(errs.length, 0, errs.join('\n'));
  console.log('landscape ok: ' + GAMES.length + ' games x ' + SIZES.length + ' sizes');
})().catch(e => { console.error(e.message); process.exit(1); });
