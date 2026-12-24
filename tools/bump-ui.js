/* End-to-end browser check of Bump Island: pass-the-phone with three players at 390 px; teams of 2 and 3 on every island at 360 px, once with
   reduced motion; the simulation gives the same answer in the browser as in Node; then a real room (teams of 2, pinball ice) with two phones and a computer,
   and one phone with three computers at 390 x 664: the clock, a snowball after going out, the best hit.
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/bump-ui.js            # ONLY=pass, sim, teams, islands, room or solo runs one part
   Checks: no sideways scroll, every button at least 44 px, plans are secret in the room (the other phone never receives them before the bump),
   and the game reaches the results on every phone. Pages run animations at ?speed=8. Screenshots go to the OS temp folder.
   The server allows 120 requests a minute per address, so leave a pause between runs. */
const part = p => !process.env.ONLY || process.env.ONLY.split(',').includes(p);
const { chromium } = require('playwright'), assert = require('assert'), { people, seats } = require('./lib/players.js');
const B = process.env.BASE || 'http://localhost:8791', SP = require('os').tmpdir(), sleep = ms => new Promise(r => setTimeout(r, ms));
const post = async (path, body) => { const r = await fetch(B + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(path + ' ' + r.status + ' ' + JSON.stringify(j)); return j; };
(async () => {
  const br = await chromium.launch(), errs = [];
  const mk = async (name, extra) => {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e)); p.on('console', m => { if (m.type() === 'error' && !/status of|fonts|ERR_|favicon|png|404/.test(m.text())) errs.push(name + ': ' + m.text()); });
    if (extra) await extra(ctx, p); return p;
  };
  const noSide = async (p, where) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'sideways scroll on ' + where);
  const bigTargets = async (p, where) => { const small = await p.evaluate(() => [...document.querySelectorAll('button,a.chip,input')].filter(e => e.offsetParent && !e.closest('#rs-bar,#rs-sheet,#rs-end')).map(e => { const r = e.getBoundingClientRect(); return { t: (e.id || e.textContent || e.tagName).slice(0, 20), w: Math.round(r.width), h: Math.round(r.height) }; }).filter(r => r.w < 44 || r.h < 44)); assert.deepStrictEqual(small, [], 'targets under 44 px on ' + where + ': ' + JSON.stringify(small)); };

  /* a late guest watches: the picture and one line, no controls, nothing that breaks */
  const lateGuest = async (code, game) => {
    const eve = await post('/api/rooms/' + code + '/join', { name: 'Eve' }), p = await mk('late guest', async (ctx, q) => { await q.addInitScript(t => localStorage.setItem('party-games.room.v1', JSON.stringify(t)), { server: B, code, token: eve.token }); });
    await p.setViewportSize({ width: 390, height: 664 }); await p.goto(B + '/games/' + game + '/?room=' + code + '&speed=8'); await p.waitForSelector('#play:not([hidden])', { timeout: 15000 }); await sleep(500);
    assert(await p.evaluate(() => document.body.classList.contains('pg-watching')), 'the late guest watches'); assert.strictEqual(await p.locator('#ctl button:visible, #ctl input:visible').count(), 0, 'a late guest sees no controls'); assert((await p.innerText('#status')).length > 5, 'a line says what is going on');
    const c = await p.locator('#cv').boundingBox(), e = await p.locator('#rs-end').boundingBox(); assert(c.height >= 200 && c.y + c.height <= e.y + 1, 'the picture is not covered: ' + JSON.stringify([c, e])); await noSide(p, 'late guest'); await p.screenshot({ path: SP + '/' + game + '_watching.png' }); return p;
  };

  /* a player who is out: choose a place on the rim and roll the snowball in */
  let thrown = 0;
  const snow = async (p, where) => {
    if (!await p.locator('#ctlSnow:not([hidden])').count()) return false; await sleep(150); if (!thrown++) { await noSide(p, where + ' snowball'); await bigTargets(p, where + ' snowball'); }
    const at = await p.evaluate(() => { const r = document.querySelector('#cv').getBoundingClientRect(), q = Sim.rimSpot(2, __bump.scene.radius, __bump.scene.map); return [r.left + px(q[0]), r.top + py(q[1])]; }); await p.mouse.click(at[0], at[1]).catch(() => {}); const spot = await p.evaluate(() => __bump.scene.rim && __bump.scene.rim.spot); assert(spot === 2 || spot === null, 'a tap picks the place on the rim: ' + spot);
    await p.screenshot({ path: SP + '/bump_' + where + '_snowball.png' }); await p.click('#btnThrow').catch(() => {}); return true;
  };

  /* ---- pass the phone: Ann, Bo and Cy ---- */
  if (part('pass')) {
    const p = await mk('pass', ctx => people(ctx, ['Ann', 'Bo', 'Cy']));
    await p.goto(B + '/games/bumpisland/?speed=8'); await noSide(p, 'setup'); await bigTargets(p, 'setup');
    await seats(p, 3); await p.click('#btnStart'); await p.waitForSelector('#gate:not([hidden])'); await noSide(p, 'gate'); assert(/Ann/.test(await p.innerText('#gateWho')));
    await p.screenshot({ path: SP + '/bump_gate.png' });
    let rounds = 0, shot = false;
    for (let guard = 0; guard < 80; guard++) {
      if (await p.locator('#results:not([hidden])').count()) break;
      if (await p.locator('#gate:not([hidden])').count()) { await p.click('#btnGo'); await p.waitForSelector('#ctlPlan:not([hidden]),#ctlSnow:not([hidden])'); if (await snow(p, 'pass')) continue; if (!shot) { shot = true; await noSide(p, 'plan'); await bigTargets(p, 'plan'); await p.keyboard.press('ArrowRight'); await p.click('#segS button[data-s="3"]'); await p.screenshot({ path: SP + '/bump_plan.png' }); } await p.click('#btnLock'); }
      else if (await p.locator('#ctlNext:not([hidden])').count()) { rounds++; if (rounds === 1) { await noSide(p, 'recap'); await p.screenshot({ path: SP + '/bump_recap.png' }); } await p.click('#btnNext'); }
      else await sleep(120);
    }
    await p.waitForSelector('#results:not([hidden])', { timeout: 20000 }); await noSide(p, 'results'); await bigTargets(p, 'results'); await p.screenshot({ path: SP + '/bump_results.png' });
    assert.strictEqual(await p.locator('#end .pgf-sr li').count(), 3); console.log('pass-the-phone ok: finished after ' + (rounds + 1) + ' rounds; ' + (await p.innerText('#end .pgf-win')));
  }

  /* ---- the phone and the server must agree: the same rounds through sim.js in the page and in Node ---- */
  if (part('sim')) {
    const p = await mk('sim'); await p.goto(B + '/games/bumpisland/');
    const run = Sim => { let h = 0, x = 12345; const rnd = n => (x = x * 48271 % 2147483647) % n, out = [];
      for (const map of Sim.MAPS) for (let n = 2; n <= 8; n++) for (let g = 0; g < 12; g++) { let b = Sim.startBlobs(n, map, g); let cuts = []; for (let r = 1; r <= 3; r++) { const surprise = [{ kind: 'fish', x: 3, y: -4 }, { kind: 'snow', x: 20, y: 30 }, { kind: 'crack', side: g % 4, at: 50 }, { kind: 'seal', x: -110, y: 12, vx: 1.35, vy: .1 }][rnd(4)], q = Sim.resolve(b, b.map(() => rnd(5) ? { dir: rnd(16), strength: 1 + rnd(3) } : null), Sim.radiusFor(r), map, { cuts, surprise, snow: [{ seat: 0, spot: rnd(8) }], strong: [rnd(n)] }); cuts = Sim.cutsAfter(cuts, surprise); Sim.shrink(q.blobs, Sim.radiusFor(r + 1), map, cuts); b = q.blobs; h += q.hits.length; out.push(b, q.outs, q.hits, q.got, q.balls); } }
      return { hits: h, all: JSON.stringify(out) }; };
    const here = run(require('../games/bumpisland/sim.js')), there = await p.evaluate('(' + run + ')(BumpSim)');
    assert(here.hits > 300, 'the comparison has hits in it'); assert.strictEqual(there.all, here.all, 'browser and Node simulations differ'); console.log('same simulation in the browser and in Node ok: ' + here.hits + ' hits'); await p.close();
  }

  /* ---- teams at 360 px, on every island ---- */
  const teamGame = async (name, n, each, map, reduce) => {
    const p = await mk(name); await p.setViewportSize({ width: 360, height: 640 }); if (reduce) await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.goto(B + '/games/bumpisland/?speed=8'); await seats(p, n); await p.click('#segE button[data-e="' + each + '"]'); await p.click('#segMap button[data-m="' + map + '"]');
    await noSide(p, name + ' setup'); await bigTargets(p, name + ' setup'); await p.screenshot({ path: SP + '/bump_' + name + '_setup.png' }); await p.click('#btnStart');
    let shot = false, moved = 0;
    for (let guard = 0; guard < 300; guard++) {
      if (await p.locator('#results:not([hidden])').count()) break;
      if (await p.locator('#gate:not([hidden])').count()) {
        await p.click('#btnGo'); await p.waitForSelector('#ctlPlan:not([hidden]),#ctlSnow:not([hidden])'); if (await snow(p, name)) continue;
        await sleep(250);                                              // the canvas settles into its new size
        const mine = await p.evaluate(() => { const r = document.querySelector('#cv').getBoundingClientRect(), sel = window.__bump.sel; return sel.own.map(id => { const b = window.__bump.scene.blobs.find(q => q.id === id); return { id, x: r.left + px(b.x), y: r.top + py(b.y) }; }); });
        if (mine.length > 1) {
          assert(await p.locator('#btnLock').isDisabled(), 'a team that has aimed nobody cannot lock in');
          const m = mine[1]; await p.mouse.move(m.x, m.y); await p.mouse.down(); await p.mouse.move(m.x + 20, m.y + 14); await p.mouse.move(m.x + 60, m.y + 30, { steps: 3 }); await p.mouse.up(); moved++;   // drag from the second character: picks it and aims it
          const s = await p.evaluate(() => { const q = window.__bump.sel; return { cur: q.cur, plans: q.plans }; }); assert.strictEqual(s.cur, m.id); assert(s.plans[m.id] && !s.plans[mine[0].id], 'only the dragged character is aimed: ' + JSON.stringify(s));
          await p.click('#segC button[data-id="' + mine[0].id + '"]'); await p.click('#segS button[data-s="3"]');
          if (!shot) { shot = true; await noSide(p, name + ' plan'); await bigTargets(p, name + ' plan'); const lb = await p.locator('#btnLock').boundingBox(); assert(lb.y + lb.height <= 640, 'Lock in is on the screen'); await p.screenshot({ path: SP + '/bump_' + name + '_plan.png' }); }
        }
        await p.click('#btnLock');
      } else if (await p.locator('#ctlNext:not([hidden])').count()) { await noSide(p, name + ' recap'); await p.click('#btnNext'); } else await sleep(80);
    }
    await p.waitForSelector('#results:not([hidden])', { timeout: 20000 }); await noSide(p, name + ' results'); assert(moved > 0); assert.strictEqual(await p.locator('#end .pgf-sr li').count(), n); await p.screenshot({ path: SP + '/bump_' + name + '_results.png' });
    console.log(name + ' ok: ' + (await p.innerText('#end .pgf-win'))); await p.close();
  };
  if (part('teams')) await Promise.all([teamGame('three_pinball', 2, 3, 'pinball'), teamGame('two_long', 4, 2, 'long'), teamGame('two_round_reduced', 3, 2, 'round', true)]);
  if (part('islands')) await Promise.all([teamGame('twin', 4, 2, 'twin'), teamGame('ring', 3, 2, 'ring')]);
  await sleep(1500);

  /* ---- a room: Ann and Bo on two phones, one computer ---- */
  if (part('room')) {
  const ann = await post('/api/rooms', { name: 'Ann' }), code = ann.code, bo = await post('/api/rooms/' + code + '/join', { name: 'Bo' });
  await post('/api/rooms/' + code + '/select', { token: ann.token, gameId: 'bumpisland' }); await post('/api/rooms/' + code + '/bot', { token: ann.token, level: 'medium' });
  const phone = tok => mk('room', async (ctx, p) => { await p.addInitScript(t => localStorage.setItem('party-games.room.v1', JSON.stringify(t)), { server: B, code, token: tok }); });
  const A = await phone(ann.token), Bp = await phone(bo.token);
  await post('/api/rooms/' + code + '/start', { token: ann.token, options: { each: 2, map: 'pinball' } });
  await Promise.all([A.goto(B + '/games/bumpisland/?room=' + code + '&speed=8'), Bp.goto(B + '/games/bumpisland/?room=' + code + '&speed=8')]);
  await Promise.all([A, Bp].map(p => p.waitForSelector('#ctlPlan:not([hidden])', { timeout: 15000 })));
  await noSide(A, 'room plan'); await bigTargets(A, 'room plan'); await A.screenshot({ path: SP + '/bump_room_plan.png' });
  const got = await A.evaluate(() => { const v = window.__bump.room.snapshot.view; return [v.each, v.map, v.blobs.length]; }); assert.deepStrictEqual(got, [2, 'pinball', 6], 'the lobby options reach the game');
  await A.click('#segS button[data-s="2"]'); await A.click('#btnLock'); await A.waitForSelector('#ctlPlan[hidden]', { state: 'attached' }); assert(/Locked in/.test(await A.innerText('#status')), 'the locked-in phone says so: ' + await A.innerText('#status'));
  const v = await Bp.evaluate(() => window.__bump.room.snapshot.view); assert(!v.mine && v.planned.filter(Boolean).length >= 1 && !JSON.stringify(v).includes('"dir"'), "Bo's phone must not see Ann's plan before the bump");
  await A.screenshot({ path: SP + '/bump_room_locked.png' });
  const eve = await lateGuest(code, 'bumpisland'); let rang = false;
  for (let guard = 0; guard < 200; guard++) {
    let all = true; if (!rang && await A.locator('#btnNext.rs-live:visible').count()) { rang = true; await noSide(A, 'room recap'); await bigTargets(A, 'room recap'); await A.screenshot({ path: SP + '/bump_room_recap.png' }); }
    for (const p of [A, Bp]) {
      if (await p.locator('#results:not([hidden])').count()) continue; all = false;
      if (await p.locator('#ctlPlan:not([hidden]) #segS button[data-s="0"][aria-pressed=true]').count()) await p.click('#segS button[data-s="2"]').catch(() => {});       // a team aims someone first
      if (await p.locator('#ctlPlan:not([hidden]) #btnLock:not([disabled])').count()) await p.click('#btnLock').catch(() => {});
      else if (await snow(p, 'room')) continue;
      else if (await p.locator('#ctlNext:not([hidden]) #btnNext:not([disabled])').count()) await p.click('#btnNext').catch(() => {});
    }
    if (all) break; await sleep(250);
  }
  for (const p of [A, Bp]) { await p.waitForSelector('#results:not([hidden])', { timeout: 30000 }); assert.strictEqual(await p.locator('#end .pgf-sr li').count(), 3, 'three players in the results'); }
  assert(rang, 'the Next button has its ring'); await eve.waitForSelector('#end .pg-fin', { timeout: 20000 }); await noSide(A, 'room results'); await sleep(5000); await A.screenshot({ path: SP + '/bump_room_results.png' });
  assert(await A.locator('[data-rs=lobby]').count(), 'the host sees the button back to the lobby');
  }

  /* ---- one phone and three computers on a short phone: the clock runs, going out early still leaves a snowball a round ---- */
  if (part('solo')) for (const [w, h] of [[390, 664], [360, 640]]) {
    const ann = await post('/api/rooms', { name: 'Ann' }), code = ann.code; await post('/api/rooms/' + code + '/select', { token: ann.token, gameId: 'bumpisland' }); for (const l of ['easy', 'medium', 'medium']) await post('/api/rooms/' + code + '/bot', { token: ann.token, level: l });
    const p = await mk('solo', async (ctx, q) => { await q.addInitScript(t => localStorage.setItem('party-games.room.v1', JSON.stringify(t)), { server: B, code, token: ann.token }); }); await p.setViewportSize({ width: w, height: h });
    await post('/api/rooms/' + code + '/start', { token: ann.token, options: { map: w === 390 ? 'round' : 'ring' } }); await p.goto(B + '/games/bumpisland/?room=' + code + '&speed=3'); await p.waitForSelector('#ctlPlan:not([hidden])', { timeout: 15000 }); await sleep(400);
    const c = await p.evaluate(() => __bump.scene.clock()); assert(c && c.left > 8000 && c.left <= 20000, 'the clock runs: ' + JSON.stringify(c)); assert(await p.evaluate(() => !!__bump.scene.surprise), 'the surprise is on the ice before the choice');
    const lb = await p.locator('#btnLock').boundingBox(), bar = await p.locator('#rs-bar').boundingBox(), cv = await p.locator('#cv').boundingBox(); assert(lb.y + lb.height <= h && bar.y + bar.height <= 50, 'Lock in is on the screen and the pill stays at the top: ' + JSON.stringify([lb, bar])); assert(cv.height >= 200, 'the island keeps its room: ' + cv.height); await noSide(p, 'solo'); await bigTargets(p, 'solo'); await p.screenshot({ path: SP + '/bump_solo_' + w + '.png' });
    let balls = 0, late = false, best = false;
    for (let guard = 0; guard < 600; guard++) {
      if (await p.locator('#results:not([hidden])').count()) break; if (await p.evaluate(() => __bump.scene.banner)) { if (!best) await p.screenshot({ path: SP + '/bump_best_' + w + '.png' }); best = true; }
      if (await p.locator('#ctlPlan:not([hidden]) #btnLock:not([disabled])').count()) {
        if (!late && w === 360) { late = true; const r0 = await p.evaluate(() => __bump.room.snapshot.view.round); await p.waitForFunction(r => { const v = __bump.room.snapshot.view; return v.round !== r || v.phase !== 'plan'; }, r0, { timeout: 25000 }); const mine = await p.evaluate(() => __bump.room.snapshot.view.last.plans[0]); assert(mine, 'what was aimed when the time ran out counts'); continue; }      // let the clock run out once
        await p.evaluate(() => { const v = __bump.room.snapshot.view, b = v.blobs[v.me]; __bump.sel.plans[__bump.sel.cur] = { dir: (Sim.towardCentre(b) + 8) % 16, strength: 3 }; }); await p.click('#btnLock').catch(() => {});      // straight into the sea
      } else if (await snow(p, 'solo')) balls++; else if (await p.locator('#ctlNext:not([hidden]) #btnNext:not([disabled])').count()) await p.click('#btnNext').catch(() => {});
      await sleep(120);
    }
    await p.waitForSelector('#results:not([hidden])', { timeout: 30000 }); await noSide(p, 'solo results'); await sleep(5200); const go = await p.locator('#end .pg-act .pgf-go').boundingBox(); assert(go && go.y + go.height <= h, 'Play again is on the screen'); await p.screenshot({ path: SP + '/bump_solo_results_' + w + '.png' }); console.log('one phone and three computers at ' + w + ' x ' + h + ' ok: ' + balls + ' snowballs, best hit ' + (best ? 'replayed' : 'not replayed') + '; ' + (await p.innerText('#end .pgf-win'))); await p.close();
  }
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('bump ui ok. screenshots in', SP); await br.close();
})().catch(e => { console.error('FAIL', e.message || e); process.exit(1); });
