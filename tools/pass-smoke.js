/* Pass-the-phone smoke test for the pages that have no browser test of their own: open the page at 360 px, press Start, press the
   hand-over button if there is one, and check nothing throws, nothing scrolls sideways and the main play area is on screen.
   PORT=8791 node server/server.js &   NODE_PATH=$(npm root -g) node tools/pass-smoke.js            (GAMES=lonely,claim to pick) */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
const GAMES = (process.env.GAMES || 'lonely,claim,lantern,chain,ballpark,scramble,echo,muse').split(',');
(async () => {
  const br = await chromium.launch(), bad = [];
  for (const id of GAMES) {
    const c = await br.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true }), p = await c.newPage(), errs = [];
    p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/404|favicon|png|webp|fonts/.test(m.text())) errs.push(m.text()); });
    await p.goto(B + '/games/' + id + '/'); await p.click('#btnStart'); await p.waitForTimeout(400);
    const rd = p.locator('#btnReady:visible'); if (await rd.count()) { await rd.first().click(); await p.waitForTimeout(400); }
    const r = await p.evaluate(() => { const a = document.querySelector('#playArea, #boardEl, #scrPlay'); const b = a && a.getBoundingClientRect(); return { side: document.documentElement.scrollWidth > innerWidth + 1, area: !!b && b.width > 0 && b.height > 0 }; });
    await p.screenshot({ path: require('os').tmpdir() + '/pass_' + id + '.png' });
    console.log(id, JSON.stringify(r), errs.length ? errs.join(' | ').slice(0, 200) : 'no errors');
    if (r.side || !r.area || errs.length) bad.push(id);
    await c.close();
  }
  await br.close(); assert.deepStrictEqual(bad, [], 'problems on: ' + bad.join(', ')); console.log('pass-the-phone smoke ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
