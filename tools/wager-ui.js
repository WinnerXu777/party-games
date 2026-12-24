/* Ballpark Wager: a year is written 1914, not 1,914, on the betting lanes and in the answer; other numbers keep their comma.
   PORT=8791 node server/server.js &   NODE_PATH=$(npm root -g) node tools/wager-ui.js */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
(async () => {
  const br = await chromium.launch(), c = await br.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' }), p = await c.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  for (const [unit, shown, not] of [['year', ['1914', '1281'], ['1,914', '1,281']], ['metres', ['1,914', '1,281'], []]]) {
    for (const phase of ['bet', 'reveal']) {
      await p.goto(B + '/games/wager/');
      await p.evaluate(([unit, phase]) => {
        const g = PartyGames.createLocal(GameEngine, { players: 3, names: ['Ann', 'Bo', 'Cy'], options: {} }), saved = JSON.parse(g.save());
        saved.state.cards[0] = { q: 'Test question?', answer: 1914, unit };
        let s = saved.state;
        const act = (seat, a) => { s = GameEngine.act(s, seat, a, Math.random).state; };
        act(0, { type: 'submitGuess', value: 1281 }); act(1, { type: 'submitGuess', value: 1914 }); act(2, { type: 'submitGuess', value: 1281 });
        if (phase === 'reveal') for (const seat of [0, 1, 2]) act(seat, { type: 'placeBets', bets: [{ slotId: 'low', amount: 1 }] });
        saved.state = s; localStorage.setItem('pg_wager_v1', JSON.stringify(saved));
      }, [unit, phase]);
      await p.reload(); await p.waitForTimeout(500);
      const gate = p.locator('#app button', { hasText: /Ann|Ready|Show|Reveal/ }); if (phase === 'bet' && await gate.count()) await gate.first().click();
      await p.waitForSelector(phase === 'bet' ? '.lane-val' : '#ansSvg'); await p.waitForTimeout(300);
      const text = await p.evaluate(() => [...document.querySelectorAll('.lane-val, #ansSvg text')].map(e => e.textContent).join(' | '));
      console.log(unit, phase, text);
      for (const t of phase === 'bet' ? shown : [shown[0]]) assert(text.includes(t), t + ' missing: ' + text);
      for (const t of not) assert(!text.includes(t), t + ' shown: ' + text);
    }
  }
  assert.deepStrictEqual(errs, []); await br.close(); console.log('wager ui ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
