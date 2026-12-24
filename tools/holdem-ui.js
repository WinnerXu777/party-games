/* Hold'em table layout: with 2 to 8 players at phone widths, no seat, hidden hand, bet or dealer button may cover one of the five shared cards.
   PORT=8791 node server/server.js &   NODE_PATH=$(npm root -g) node tools/holdem-ui.js */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
(async () => {
  const br = await chromium.launch(), bad = [];
  for (const width of [360, 390, 430]) for (let n = 2; n <= 8; n++) {
    const c = await br.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' }), p = await c.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(B + '/games/holdem/');
    await p.evaluate(n => { const g = PartyGames.createLocal(GameEngine, { players: n, names: Array.from({ length: n }, (_, i) => 'Margaret ' + i), options: { startingChips: 1000, smallBlind: 50, blindsDoubleEvery: 0, maxHands: 0 } }); const saved = JSON.parse(g.save()); saved.state.bets = saved.state.bets.map(() => 1000);   // later rounds can have chips in front of every seat
      localStorage.setItem('partygames.holdem.save.v1', JSON.stringify(saved)); }, n);
    await p.reload(); await p.click('#btnRevealGate');
    const look = () => p.evaluate(() => { const cards = [...document.querySelectorAll('.board > *')].map(e => e.getBoundingClientRect()), out = [];
      document.querySelectorAll('.plate, .plate .mini span, .bet, .disc').forEach(e => { const r = e.getBoundingClientRect();
        cards.forEach((q, i) => { const x = Math.min(r.right, q.right) - Math.max(r.left, q.left), y = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top); if (x > 1 && y > 1) out.push((e.dataset.plate != null ? 'seat ' + e.dataset.plate : e.dataset.bet != null ? 'bet ' + e.dataset.bet : e.getAttribute('class') || 'card back') + ' on card ' + (i + 1) + ' (' + Math.round(x) + 'x' + Math.round(y) + ')'); }); });
      const plates = [...document.querySelectorAll('.plate')].map(e => e.getBoundingClientRect());
      plates.forEach((a, i) => plates.forEach((b, j) => { if (j > i && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) out.push('seats ' + i + ' and ' + j + ' overlap'); }));
      const room = document.querySelector('.room').getBoundingClientRect(), off = [...document.querySelectorAll('.plate, .disc, .bet')].filter(e => { const r = e.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1; }).length;
      return { cards: cards.length, out, off, tall: Math.round(room.height) }; });
    const r = await look();
    assert.strictEqual(r.cards, 5); assert.strictEqual(await p.locator('.bet').count(), n, 'a bet in front of every seat');
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/holdem_' + width + '_' + n + '.png' });
    const msg = width + 'px ' + n + ' players: ' + (r.out.length ? r.out.join(', ') : 'clear') + (r.off ? ' | ' + r.off + ' off screen' : '') + (errs.length ? ' | ' + errs[0] : '');
    console.log(msg); if (r.out.length || r.off || errs.length) bad.push(msg);
    await c.close();
  }
  await br.close(); assert.strictEqual(bad.length, 0, bad.length + ' table layouts cover the shared cards'); console.log('holdem layout ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
