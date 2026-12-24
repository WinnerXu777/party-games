/* End-to-end browser check of Bullseye Breeze at 390 px wide: pass-the-phone with three players, then a real room with two phones and a computer.
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/breeze-ui.js
   Checks: no sideways scroll, every button at least 44 px, plans are secret in the room (the other phone never receives them before the arrows land),
   and the game reaches the results on every phone. Pages run animations at ?speed=8. Screenshots go to the OS temp folder.
   The server allows 120 requests a minute per address, so leave a pause between runs. */
const { chromium } = require('playwright'), assert = require('assert'), { people, seats } = require('./lib/players.js');
const B = process.env.BASE || 'http://localhost:8791', SP = require('os').tmpdir(), sleep = ms => new Promise(r => setTimeout(r, ms));
const post = async (path, body) => { const r = await fetch(B + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(path + ' ' + r.status + ' ' + JSON.stringify(j)); return j; };
(async () => {
  const br = await chromium.launch(), errs = [];
  const mk = async (name, extra) => {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true }), p = await ctx.newPage(); await people(ctx, ['Ann', 'Bo', 'Cy']);
    p.on('pageerror', e => errs.push(name + ': ' + e)); p.on('console', m => { if (m.type() === 'error' && !/status of|fonts|ERR_|favicon|png|404/.test(m.text())) errs.push(name + ': ' + m.text()); });
    if (extra) await extra(ctx, p); return p;
  };
  const noSide = async (p, where) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'sideways scroll on ' + where);
  const bigTargets = async (p, where) => { const small = await p.evaluate(() => [...document.querySelectorAll('button,a.chip,input')].filter(e => e.offsetParent && !e.closest('#rs-bar,#rs-sheet,.pg-fin')).map(e => { const r = e.getBoundingClientRect(); return { t: (e.id || e.textContent || e.tagName).slice(0, 20), w: Math.round(r.width), h: Math.round(r.height) }; }).filter(r => r.w < 44 || r.h < 44)); assert.deepStrictEqual(small, [], 'targets under 44 px on ' + where + ': ' + JSON.stringify(small)); };

  /* the rush round: start, tap a few times at what is there, and wait for the clock (?speed=8 makes it two seconds) */
  let rushes = 0;
  const rushOut = async p => {
    if (await p.locator('#btnLock').isDisabled()) return sleep(100); await p.click('#btnLock'); const r = await p.locator('#cv').boundingBox();
    for (let i = 0; i < 9; i++) { const q = await p.evaluate(() => { const s = __breeze.scene, at = s.clock + 40; if (__breeze.sel.sent) return null; for (const o of s.round.things) { const t = BreezeSim.thingAt(o, at); if (t && Math.abs(t.x) < 50 && t.y < 38 && t.y > -50) return [t.x, t.y, CX, CY, __breeze.S]; } return null; }); if (q) await p.mouse.click(r.x + q[2] + q[0] * q[4], r.y + q[3] + q[1] * q[4]); await sleep(120); }
    await p.waitForFunction(() => __breeze.sel.sent, null, { timeout: 9000 }); rushes++;
  };
  /* draw the bow, wait a moment, let go */
  const shoot = async p => { if (await p.evaluate(() => __breeze.scene.round.kind === 'rush')) return rushOut(p); await p.click('#btnLock'); await p.waitForFunction(() => __breeze.sel.drawn, null, { timeout: 3000 }); await sleep(120); await p.click('#btnLock'); };

  /* ---- pass the phone: Ann, Bo and Cy ---- */
  {
    const p = await mk('pass');
    await p.goto(B + '/games/breeze/?speed=8'); await noSide(p, 'setup'); await bigTargets(p, 'setup');
    await seats(p, 3); await p.click('#btnStart'); await p.waitForSelector('#gate:not([hidden])'); await noSide(p, 'gate'); assert(/Ann/.test(await p.innerText('#gateWho')));
    await p.screenshot({ path: SP + '/breeze_gate.png' });
    let rounds = 0, shot = false;
    for (let guard = 0; guard < 80; guard++) {
      if (await p.locator('#results:not([hidden])').count()) break;
      if (await p.locator('#gate:not([hidden])').count()) { await p.click('#btnGo'); await p.waitForSelector('#ctlPlan:not([hidden])'); if (!shot) { shot = true; await noSide(p, 'plan'); await bigTargets(p, 'plan'); await p.setViewportSize({ width: 360, height: 740 }); await sleep(120); await noSide(p, 'plan at 360'); await bigTargets(p, 'plan at 360'); const over = await p.evaluate(() => { const b = document.querySelector('#btnLock'); return b.scrollWidth - b.clientWidth; }); assert(over <= 0, 'the Draw button holds its word'); await p.setViewportSize({ width: 390, height: 844 }); await p.click('#segS button[data-s="bold"]'); await p.click('#btnLock'); await p.keyboard.press('ArrowRight'); await p.click('#nU'); await sleep(500); await p.screenshot({ path: SP + '/breeze_plan.png' }); await p.click('#btnLock'); } else await shoot(p); await p.waitForFunction(() => __breeze.screen !== 'play' || !__breeze.sel.active, null, { timeout: 5000 }); await p.waitForFunction(() => __breeze.screen !== 'play' || __breeze.animating || !document.querySelector('#ctlNext').hidden, null, { timeout: 5000 }); }
      else if (await p.locator('#ctlNext:not([hidden])').count()) { rounds++; if (rounds === 1) { await noSide(p, 'recap'); await p.screenshot({ path: SP + '/breeze_recap.png' }); } await p.click('#btnNext'); }
      else await sleep(120);
    }
    await p.waitForSelector('#results:not([hidden])', { timeout: 20000 }); await noSide(p, 'results'); await bigTargets(p, 'results'); await p.screenshot({ path: SP + '/breeze_results.png' });
    assert.strictEqual(await p.locator('.pgf-fig').count(), 3); assert.strictEqual(rounds, 4, 'five rounds means four recaps'); assert.strictEqual(rushes, 3, 'the rush came once for each player'); console.log('pass-the-phone ok: ' + (await p.innerText('.pg-fin h2, .pg-fin h1').catch(() => '')));
  }
  await sleep(1500);

  /* ---- a room: Ann and Bo on two phones, one computer ---- */
  const ann = await post('/api/rooms', { name: 'Ann' }), code = ann.code, bo = await post('/api/rooms/' + code + '/join', { name: 'Bo' });
  await post('/api/rooms/' + code + '/select', { token: ann.token, gameId: 'breeze' }); await post('/api/rooms/' + code + '/bot', { token: ann.token, level: 'medium' });
  const phone = tok => mk('room', async (ctx, p) => { await p.addInitScript(t => localStorage.setItem('party-games.room.v1', JSON.stringify(t)), { server: B, code, token: tok }); });
  const A = await phone(ann.token), Bp = await phone(bo.token);
  await post('/api/rooms/' + code + '/start', { token: ann.token, options: {} });
  await Promise.all([A.goto(B + '/games/breeze/?room=' + code + '&speed=8'), Bp.goto(B + '/games/breeze/?room=' + code + '&speed=8')]);
  await Promise.all([A, Bp].map(p => p.waitForSelector('#ctlPlan:not([hidden])', { timeout: 15000 })));
  await noSide(A, 'room plan'); await bigTargets(A, 'room plan'); await A.screenshot({ path: SP + '/breeze_room_plan.png' });
  await shoot(A); await A.waitForSelector('#ctlPlan[hidden]', { state: 'attached' }); assert(/on its way/.test(await A.innerText('#status')), 'the phone that let go says so: ' + await A.innerText('#status'));
  const v = await Bp.evaluate(() => window.__breeze.room.snapshot.view); assert(!v.mine && v.planned.filter(Boolean).length >= 1 && !JSON.stringify(v).includes('"style"'), "Bo's phone must not see Ann's plan before the bump");
  await A.screenshot({ path: SP + '/breeze_room_locked.png' });
  for (let guard = 0; guard < 200; guard++) {
    let all = true;
    for (const p of [A, Bp]) {
      if (await p.locator('#results:not([hidden])').count()) continue; all = false;
      if (await p.locator('#ctlPlan:not([hidden]) #btnLock:not([disabled])').count()) await shoot(p).catch(() => {});
      else if (await p.locator('#ctlNext:not([hidden])').count()) await p.click('#btnNext').catch(() => {});
    }
    if (all) break; await sleep(250);
  }
  for (const p of [A, Bp]) { await p.waitForSelector('#results:not([hidden])', { timeout: 30000 }); assert.strictEqual(await p.locator('.pgf-fig').count(), 3, 'three players in the results'); }
  await noSide(A, 'room results'); await A.screenshot({ path: SP + '/breeze_room_results.png' });
  assert(await A.locator('[data-rs=rematch]').count(), 'the host sees Play again');
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('breeze ui ok. screenshots in', SP); await br.close();
})().catch(e => { console.error('FAIL', e.message || e); process.exit(1); });
