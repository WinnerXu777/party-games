/* End-to-end browser check of Boomhill at 390 px wide: pass-the-phone (Turns, then Volley), then real rooms (Volley with two phones and a computer,
   Turns with one phone and two computers).
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/boom-ui.js            # ONLY=pass, balloon, room or turns runs one part
   Checks: no sideways scroll, every button, link and slider at least 44 px, an aim in Volley mode is secret from the other phone until the shells fly,
   and every game reaches the results. Pages run animations at ?speed=8. Screenshots go to the OS temp folder.
   The server allows 120 requests a minute per address, so leave a pause between runs. */
const part = p => !process.env.ONLY || process.env.ONLY.split(',').includes(p);
const { chromium } = require('playwright'), assert = require('assert'), { people, seats } = require('./lib/players.js');
const B = process.env.BASE || 'http://localhost:8791', SP = require('os').tmpdir(), sleep = ms => new Promise(r => setTimeout(r, ms));
const post = async (path, body) => { const r = await fetch(B + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(path + ' ' + r.status + ' ' + JSON.stringify(j)); return j; };
(async () => {
  const br = await chromium.launch(), errs = [];
  const mk = async (name, extra) => {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true }), p = await ctx.newPage(); await people(ctx, ['Ann', 'Bo']);
    p.on('pageerror', e => errs.push(name + ': ' + e)); p.on('console', m => { if (m.type() === 'error' && !/status of|fonts|ERR_|favicon|png|404/.test(m.text())) errs.push(name + ': ' + m.text()); });
    if (extra) await extra(ctx, p); return p;
  };
  const noSide = async (p, where) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'sideways scroll on ' + where);
  const bigTargets = async (p, where) => { const small = await p.evaluate(() => [...document.querySelectorAll('button,a.chip,input')].filter(e => e.offsetParent && !e.closest('#rs-bar,#rs-sheet,#rs-end')).map(e => { const r = e.getBoundingClientRect(); return { t: (e.id || e.textContent || e.tagName).slice(0, 20), w: Math.round(r.width), h: Math.round(r.height) }; }).filter(r => r.h < 44 || (r.w < 44 && r.t !== 'angle'))); assert.deepStrictEqual(small, [], 'targets under 44 px on ' + where + ': ' + JSON.stringify(small)); };
  /* a late guest watches: the picture and one line, no controls, nothing that breaks */
  const lateGuest = async (code, game) => {
    const eve = await post('/api/rooms/' + code + '/join', { name: 'Eve' }), p = await mk('late guest', async (ctx, q) => { await q.addInitScript(t => localStorage.setItem('party-games.room.v1', JSON.stringify(t)), { server: B, code, token: eve.token }); });
    await p.setViewportSize({ width: 390, height: 664 }); await p.goto(B + '/games/' + game + '/?room=' + code + '&speed=8'); await p.waitForSelector('#play:not([hidden])', { timeout: 15000 }); await sleep(500);
    assert(await p.evaluate(() => document.body.classList.contains('pg-watching')), 'the late guest watches'); assert.strictEqual(await p.locator('#ctl button:visible, #ctl input:visible').count(), 0, 'a late guest sees no controls'); assert((await p.innerText('#status')).length > 5, 'a line says what is going on');
    const c = await p.locator('#cv').boundingBox(), e = await p.locator('#rs-end').boundingBox(); assert(c.height >= 200 && c.y + c.height <= e.y + 1, 'the picture is not covered: ' + JSON.stringify([c, e])); await noSide(p, 'late guest'); await p.screenshot({ path: SP + '/' + game + '_watching.png' }); return p;
  };
  const aimAndFire = async (p, i) => { await p.locator('#angle').fill(String(35 + (i * 17) % 100)); await p.locator('#power').fill(String(45 + (i * 11) % 50)); await p.click('#btnFire'); };

  /* ---- pass the phone, both modes ---- */
  if (part('pass')) for (const mode of ['turns', 'volley']) {
    const p = await mk('pass-' + mode), n = mode === 'turns' ? 3 : 2;
    await p.goto(B + '/games/boomhill/?speed=8'); await noSide(p, 'setup'); await bigTargets(p, 'setup');
    await seats(p, 4); assert.strictEqual(await p.locator('#segM [aria-pressed=true]').innerText(), 'Volley', 'four players: volley is suggested'); await seats(p, n); assert.strictEqual(await p.locator('#segM [aria-pressed=true]').innerText(), 'Turns'); await p.click('#segM button[data-m="' + mode + '"]'); await p.click('#btnStart'); await p.waitForSelector('#gate:not([hidden])'); await noSide(p, 'gate'); assert(/Ann/.test(await p.innerText('#gateWho')));
    let shots = 0, shot = false;
    for (let guard = 0; guard < 400; guard++) {
      if (await p.locator('#results:not([hidden])').count()) break;
      if (await p.locator('#gate:not([hidden])').count()) {
        await p.click('#btnGo'); await p.waitForSelector('#ctlAim:not([hidden]),#ctlDrop:not([hidden])'); if (await p.locator('#ctlDrop:not([hidden])').count()) { await p.click(shots % 2 ? '#btnDrop' : '#btnSkipDrop'); continue; }
        if (!shot) { shot = true; await noSide(p, 'aim'); await bigTargets(p, 'aim'); await p.keyboard.press('ArrowRight'); assert.strictEqual(await p.locator('#segW button').count(), 7); { const x0 = await p.evaluate(() => __boom.sel.drive), b = await p.locator('#drR').boundingBox(); await p.mouse.move(b.x + 20, b.y + 20); await p.mouse.down(); await sleep(260); await p.mouse.up(); const l = await p.evaluate(() => __boom.sel.drive); if (l === x0) { await p.locator('#drL').dispatchEvent('pointerdown'); await p.locator('#drL').dispatchEvent('pointerup'); } assert(await p.evaluate(() => __boom.sel.drive) !== x0, 'the tank can drive'); } assert(await p.evaluate(() => __boom.cam.z) > 1.1, 'the aim view is closer than the whole hill'); await p.click('#btnZoom'); await p.waitForFunction(() => __boom.cam.z < 1.02); await p.click('#btnZoom'); for (const [w, h] of [[360, 640], [390, 664]]) { await p.setViewportSize({ width: w, height: h }); await sleep(150); const f = await p.locator('#btnFire').boundingBox(), c = await p.locator('#cv').boundingBox(); assert(f.y + f.height <= h, 'Fire is on the screen at ' + w + ' x ' + h); assert(c.height >= 200, 'the hill keeps its room: ' + c.height); } await p.setViewportSize({ width: 360, height: 740 }); await sleep(150); await noSide(p, 'aim at 360'); await bigTargets(p, 'aim at 360'); await p.setViewportSize({ width: 390, height: 844 }); await p.screenshot({ path: SP + '/boom_' + mode + '_aim.png' }); }
        await aimAndFire(p, shots++);
        if (shots === 2 && mode === 'turns') { await p.waitForFunction(() => __boom.animating, null, { timeout: 4000 }); await p.screenshot({ path: SP + '/boom_flight.png' }); }
      } else await sleep(100);
    }
    await p.waitForSelector('#results:not([hidden])', { timeout: 30000 }); await noSide(p, 'results'); await bigTargets(p, 'results'); await p.screenshot({ path: SP + '/boom_' + mode + '_results.png' });
    assert.strictEqual(await p.locator('#end .pgf-sr li').count(), n); console.log('pass-the-phone ' + mode + ' ok after ' + shots + ' aims: ' + (await p.innerText('#end .pgf-win')));
  }
  /* ---- out of the game: the balloon drops a crate where you like, and the last shot is still drawn ---- */
  if (part('balloon')) for (const reducedMotion of ['no-preference', 'reduce']) {
    const p = await mk('balloon-' + reducedMotion); await p.emulateMedia({ reducedMotion }); await p.setViewportSize({ width: 390, height: 664 }); await p.goto(B + '/games/boomhill/?speed=8'); await seats(p, 3); await p.click('#btnStart'); await p.click('#btnGo'); await aimAndFire(p, 0); await p.waitForSelector('#gate:not([hidden])', { timeout: 15000 });
    assert(await p.evaluate(() => __boom.scene.traces[0].length > 3), 'the last shot is remembered');
    await p.evaluate(() => { const k = 'boomhill.v3.save', d = JSON.parse(localStorage.getItem(k)), s = JSON.parse(d.game).state || JSON.parse(d.game); s.step = 3; s.round = 1; s.turn = 1; s.tanks[0].alive = false; s.tanks[0].hp = 0; s.outAt[0] = 3; const g = JSON.parse(d.game); d.game = JSON.stringify(g.state ? Object.assign(g, { state: s }) : s); d.queue = [0, 1]; d.qi = 0; localStorage.setItem(k, JSON.stringify(d)); });
    await p.reload(); await p.waitForSelector('#gate:not([hidden])'); assert(/balloon/.test(await p.innerText('#gateWho'))); await p.click('#btnGo'); await p.waitForSelector('#ctlDrop:not([hidden])'); await noSide(p, 'balloon'); await bigTargets(p, 'balloon');
    const c = await p.locator('#cv').boundingBox(); await p.mouse.move(c.x + 100, c.y + 80); await p.mouse.down(); await p.mouse.move(c.x + 250, c.y + 80, { steps: 4 }); await p.mouse.up(); const x = await p.evaluate(() => __boom.dropX); assert(x > 80, 'the balloon follows the finger: ' + x); await p.screenshot({ path: SP + '/boom_balloon.png' });
    await p.click('#btnDrop'); await p.waitForSelector('#gate:not([hidden])'); await p.click('#btnGo'); await p.waitForSelector('#ctlAim:not([hidden])'); const crates = await p.evaluate(() => __boom.scene.crates); assert(crates.some(q => q.by === 0 && Math.abs(q.x - x) < 14), JSON.stringify(crates)); await p.screenshot({ path: SP + '/boom_gift.png' }); console.log('balloon ok, ' + reducedMotion); await p.close();
  }
  await sleep(1500);

  /* ---- a Volley room: Ann and Bo on two phones, one computer ---- */
  const room = async (gameMode, bots, phones) => {
    const ann = await post('/api/rooms', { name: 'Ann' }), code = ann.code, bo = phones > 1 ? await post('/api/rooms/' + code + '/join', { name: 'Bo' }) : null;
    await post('/api/rooms/' + code + '/select', { token: ann.token, gameId: 'boomhill' }); for (const l of bots) await post('/api/rooms/' + code + '/bot', { token: ann.token, level: l });
    const phone = tok => mk('room-' + gameMode, async (ctx, p) => { await p.addInitScript(t => localStorage.setItem('party-games.room.v1', JSON.stringify(t)), { server: B, code, token: tok }); });
    const ps = [await phone(ann.token)]; if (bo) ps.push(await phone(bo.token));
    await post('/api/rooms/' + code + '/start', { token: ann.token, options: { mode: gameMode } });
    await Promise.all(ps.map(p => p.goto(B + '/games/boomhill/?room=' + code + '&speed=8')));
    return { ps, code, ann };
  };
  const play = async (ps, label) => {
    let i = 0;
    for (let guard = 0; guard < 600; guard++) {
      let all = true;
      for (const p of ps) { if (await p.locator('#results:not([hidden])').count()) continue; all = false; if (await p.locator('#ctlAim:not([hidden]) #btnFire:not([disabled])').count()) await aimAndFire(p, i++).catch(() => {}); }
      if (all) break; await sleep(200);
    }
    for (const p of ps) await p.waitForSelector('#results:not([hidden])', { timeout: 40000 });
    console.log(label + ' ok after ' + i + ' aims');
  };
  if (part('room')) {
    const { ps, code } = await room('volley', ['medium'], 2); const [A, Bp] = ps;
    await Promise.all(ps.map(p => p.waitForSelector('#ctlAim:not([hidden])', { timeout: 15000 }))); await noSide(A, 'room aim'); await bigTargets(A, 'room aim'); await A.screenshot({ path: SP + '/boom_room_aim.png' });
    await aimAndFire(A, 0); await A.waitForSelector('#ctlAim', { state: 'hidden' }); assert(/Ready/.test(await A.innerText('#status')), 'locked phone says so: ' + await A.innerText('#status'));
    const v = await Bp.evaluate(() => window.__boom.room.snapshot.view); assert(!v.mine && v.planned.filter(Boolean).length >= 1 && !JSON.stringify(v).includes('"power"'), "Bo's phone must not see Ann's aim before the shells fly");
    const eve = await lateGuest(code, 'boomhill'); await play(ps, 'volley room'); await eve.waitForSelector('#end .pg-fin', { timeout: 20000 }); await sleep(5000); await noSide(A, 'room results'); await A.screenshot({ path: SP + '/boom_room_results.png' }); assert(await A.locator('[data-rs=lobby]').count(), 'the host sees the button back to the lobby');
  }
  await sleep(1500);
  if (part('turns')) { const { ps, code } = await room('turns', ['easy', 'medium', 'medium'], 1); await ps[0].setViewportSize({ width: 390, height: 664 }); await ps[0].waitForSelector('#ctlAim:not([hidden])', { timeout: 15000 }); const f = await ps[0].locator('#btnFire').boundingBox(), b = await ps[0].locator('#rs-bar').boundingBox(); assert(f.y + f.height <= 664 && b.y + b.height <= 50, 'Fire is on the screen and the pill stays at the top: ' + JSON.stringify([f, b])); await ps[0].screenshot({ path: SP + '/boom_room_small.png' }); const eve = await lateGuest(code, 'boomhill'); await play(ps, 'turns room'); await eve.waitForSelector('#end .pg-fin', { timeout: 20000 }); await sleep(5000); await ps[0].screenshot({ path: SP + '/boom_room_small_results.png' }); }
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('boomhill ui ok. screenshots in', SP); await br.close();
})().catch(e => { console.error('FAIL', e.message || e); process.exit(1); });
