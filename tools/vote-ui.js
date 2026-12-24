/* Voting in a real browser at phone width, two phones:
     A. a series set to "Vote on three games": both phones show three cards, taps are counted, the winner is selected for the host to start;
     B. in the game, "Vote to end this game" behind the room pill: one vote shows 1/2, the second (with a confirm) ends the game, both phones are back in the lobby
        with a "skipped" note and three new cards that leave the skipped game out.
   PORT=8791 BOT_DELAY_MS=100 node server/server.js &   NODE_PATH=$(npm root -g) node tools/vote-ui.js
   The server allows 120 requests a minute per address: leave a minute between runs of this and the other room checks. */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
const wide = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
(async () => {
  const br = await chromium.launch(), errs = [], watch = p => { p.on('pageerror', e => errs.push(String(e))); return p; };
  const ch = await br.newContext({ viewport: { width: 360, height: 740 } }), cg = await br.newContext({ viewport: { width: 360, height: 740 } }), h = watch(await ch.newPage()), g = watch(await cg.newPage());
  await h.goto(B + '/lobby/'); await h.fill('[data-name]', 'Hal'); await h.click('[data-a="create"]'); await h.waitForSelector('.codebox .code');
  const code = (await h.locator('.codebox .code').innerText()).replace(/\s/g, '');
  await g.goto(B + '/lobby/'); await g.evaluate(async code => { const r = await PartyGames.joinRoom({ server: location.origin, code, name: 'Gus' }); PartyGames.saveSession({ server: location.origin, code, token: r.token }); r.close(); }, code);
  await g.goto(B + '/lobby/?room=' + code); await h.waitForFunction(() => document.querySelectorAll('.who').length >= 2);

  /* the series panel offers the vote and it is the default */
  await h.click('[data-a="tab"][data-v="series"]');
  assert.strictEqual(await h.locator('[data-a="sr-order"][aria-checked="true"]').getAttribute('data-v'), 'vote', 'vote is the default order');
  await h.evaluate(async () => { const r = await PartyGames.resumeRoom(PartyGames.loadSession()); await r.series({ total: 3, pool: ['hex', 'mancala', 'ultgrid', 'timeline'], order: 'vote' }); r.close(); });
  await h.waitForSelector('#offer .gc'); await g.waitForSelector('#offer .gc');
  assert.strictEqual(await h.locator('#offer .gc').count(), 3, 'three cards'); assert.strictEqual(await g.locator('#offer .gc').count(), 3);
  assert(await wide(h) && await wide(g), 'no sideways scroll with the cards');
  assert.strictEqual(await g.locator('[data-a="start"]').count(), 0, 'a guest has no Start button');
  assert(await h.locator('[data-a="start"]').isDisabled(), 'the host cannot start before a game is chosen');
  await h.screenshot({ path: require('os').tmpdir() + '/vote_cards.png' });
  const ids = await h.locator('#offer .gc').evaluateAll(els => els.map(e => e.dataset.id));
  await h.click('#offer .gc[data-id="' + ids[0] + '"]'); await h.waitForFunction(() => /1/.test(document.querySelector('#offer .gc[aria-checked="true"] .votes')?.innerText));
  await g.waitForFunction(() => /1 of 2/.test(document.querySelector('#offer')?.innerText), null, { timeout: 5000 });
  await g.click('#offer .gc[data-id="' + ids[0] + '"]');
  await h.waitForSelector('#offer', { state: 'detached', timeout: 5000 }); await g.waitForFunction(() => !document.querySelector('#offer'));
  const chosen = await h.locator('.gc[aria-checked="true"]').getAttribute('data-id'); assert.strictEqual(chosen, ids[0], 'the card both voted for is the game');
  console.log('A ok: three cards, votes counted, ' + chosen + ' chosen');

  /* B: skip */
  await h.click('[data-a="start"]'); for (const p of [h, g]) { await p.waitForSelector('#rs-pill', { timeout: 8000 }); await p.click('#rs-pill'); await p.waitForSelector('#rs-panel [data-rs="skip"]'); }
  await h.click('#rs-panel [data-rs="skip"]'); await g.waitForFunction(() => /end this game 1\/2/i.test(document.querySelector('#rs-panel')?.innerText), null, { timeout: 5000 });
  await h.waitForFunction(() => document.querySelector('#rs-panel [data-rs="skip"]')?.getAttribute('aria-pressed') === 'true', null, { timeout: 5000 });   // your own vote shows as pressed
  await h.click('#rs-panel [data-rs="skip"]'); await g.waitForFunction(() => /end this game\s*$/i.test(document.querySelector('#rs-panel [data-rs="skip"]')?.innerText.trim()), null, { timeout: 5000 });   // taking the vote back
  await h.click('#rs-panel [data-rs="skip"]'); await g.waitForFunction(() => /end this game 1\/2/i.test(document.querySelector('#rs-panel')?.innerText), null, { timeout: 5000 });
  let asked = ''; g.once('dialog', d => { asked = d.message(); d.accept(); }); await g.click('#rs-panel [data-rs="skip"]');
  assert(/last one needed/.test(asked), 'the vote that ends the game asks first: ' + asked);
  await h.waitForSelector('#offer .gc', { timeout: 10000 }); await g.waitForSelector('#offer .gc', { timeout: 10000 });
  assert(/skipped/.test(await h.locator('.note').innerText()), 'the lobby says the last game was skipped');
  const again = await h.locator('#offer .gc').evaluateAll(els => els.map(e => e.dataset.id)); assert(!again.includes(chosen), 'the skipped game is not offered again: ' + again + ' vs ' + chosen);
  assert(/Game 1 of 3/.test(await h.locator('.sr-progress').innerText()), 'nothing counted: still game 1 of 3');
  assert(await wide(h) && await wide(g), 'no sideways scroll back in the lobby');
  console.log('B ok: skip vote, take-back, confirm, lobby with new cards');

  /* C: the two pages that draw their own room screen (Midnight Manor, Dune Derby) offer the vote inside their "Leave" dialog */
  for (const [id, openLeave, voteBtn] of [['manor', async p => { await p.click('[data-a=help]'); await p.click('[data-a=leavegame]'); }, '[data-a=skipv]'], ['derby', async p => { const b = p.locator('.scrim button'); if (await b.count()) await b.last().click(); await p.click('#quitBtn'); }, '#skipv']]) {
    await new Promise(r => setTimeout(r, 1500));
    await h.goto(B + '/lobby/?room=' + code); await g.goto(B + '/lobby/?room=' + code); await h.waitForSelector('[data-a="start"], [data-a="sr-start"]', { timeout: 8000 });
    await h.evaluate(async id => { const r = await PartyGames.resumeRoom(PartyGames.loadSession()); await r.series({ off: true }).catch(() => {}); await r.select(id); r.close(); }, id);
    await h.waitForSelector('[data-a="start"]:not([disabled])', { timeout: 8000 }); await h.click('[data-a="start"]');
    await h.waitForURL(new RegExp('games/' + (id === 'derby' ? 'dune-derby' : id)), { timeout: 8000 }); await g.waitForURL(new RegExp('games/' + (id === 'derby' ? 'dune-derby' : id)), { timeout: 8000 });
    await new Promise(r => setTimeout(r, 1500));
    await openLeave(h); await h.waitForSelector(voteBtn, { timeout: 5000 }); await h.click(voteBtn);
    await new Promise(r => setTimeout(r, 2500));                       // the first vote has to reach the other phone before its dialog is drawn (slow over the internet)
    await openLeave(g); await g.waitForSelector(voteBtn + ':has-text("(1 of 2)")', { timeout: 8000 }); await g.click(voteBtn);
    await h.waitForURL(/lobby/, { timeout: 8000 }); await g.waitForURL(/lobby/, { timeout: 8000 });
    console.log('C ok: ' + id + ' skip vote from its Leave dialog');
  }
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('vote ui ok'); await br.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
