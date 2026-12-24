/* End-to-end browser check of Skidway at 390 px wide: pass-the-phone (with real finger drags on the steering pad, the wheel and the handbrake, and the twist banner),
   then a real room race between two phones and a computer.
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/skid-ui.js
   The second phone has a clock that is 5 seconds ahead and its requests are delayed by 60 ms, to prove that the countdown still ends at the same moment on
   both. A page plays by feeding the computer-player controller from sim.js into the page's own input(), so the run is really played by the page; its final
   score must equal the score the server computed by replaying the moves. Races last 30 seconds (short, for the test), so this takes about two minutes.
   The server allows 120 requests a minute per address (the race calls have their own budget), so leave a pause between runs. Screenshots go to the OS temp folder. */
const { chromium } = require('playwright'), assert = require('assert'), { people } = require('./lib/players.js');
const B = process.env.BASE || 'http://localhost:8791', SP = require('os').tmpdir(), LEN = 30, sleep = ms => new Promise(r => setTimeout(r, ms));
const post = async (path, body) => { const r = await fetch(B + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(path + ': ' + j.error); return j; };
const BOT = level => () => { const S = SkidSim, mem = { wait: 0 }, rng = S.mulberry32(7); let lf = -1; setInterval(() => { const r = window.__skidway && __skidway.run; if (!r || r.end || r.f === lf) return; lf = r.f; const c = S.decide(r, __skidway.course, LEVEL, mem, rng); if (c) __skidway.input(c); }, 8); };
const botScript = level => `(${BOT(level).toString().replace('LEVEL', JSON.stringify(level))})()`;

(async () => {
  const br = await chromium.launch(), errs = [];
  const mk = async (name, extra) => {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true }), p = await ctx.newPage(); await people(ctx, ['Ann', 'Bo']);
    p.on('pageerror', e => errs.push(name + ': ' + e)); p.on('console', m => { if (m.type() === 'error' && !/status of|fonts|ERR_|favicon|png|404/.test(m.text())) errs.push(name + ': ' + m.text()); });
    if (extra) await extra(ctx, p); return { ctx, p };
  };
  const noSide = async (p, where) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'sideways scroll on ' + where);
  const bigTargets = async (p, where) => { const small = await p.evaluate(() => [...document.querySelectorAll('button:not([hidden]),a.chip,input,select')].filter(e => e.offsetParent && !e.closest('[hidden]')).map(e => { const r = e.getBoundingClientRect(); return { n: (e.id || e.textContent || e.tagName).slice(0, 20), w: r.width, h: r.height }; }).filter(x => x.h < 43.5 || x.w < 43.5)); assert.deepStrictEqual(small, [], 'touch targets under 44 px on ' + where); };
  /* ---- pass the phone ---- */
  {
    const { p } = await mk('pass');
    await p.goto(B + '/games/skidway/?len=' + LEN); await noSide(p, 'setup'); await bigTargets(p, 'setup');
    assert.strictEqual(await p.inputValue('#selTwist'), 'twist', 'surprise flips are on by default');
    await p.screenshot({ path: SP + '/skidway_setup.png' });
    await p.click('#btnStart'); await p.waitForSelector('#gate:not([hidden])'); await noSide(p, 'gate'); assert(/Ann/.test(await p.innerText('#gateWho')));
    await p.screenshot({ path: SP + '/skidway_gate.png' });
    for (let t = 0; t < 2; t++) {
      await p.click('#btnGo'); await p.waitForSelector('#play:not([hidden])'); await p.waitForFunction(() => __skidway.run && __skidway.run.f > 30, null, { timeout: 8000 });
      await noSide(p, 'play'); await bigTargets(p, 'play');
      if (t === 0) {
        const sb = await p.locator('#slide').boundingBox(), sx = sb.x + sb.width / 2, sy = sb.y + sb.height / 2;            // the usual steering: slide a thumb left or right on the strip
        await p.mouse.move(sx, sy); await p.mouse.down(); await p.mouse.move(sx + 70, sy, { steps: 6 }); await p.waitForFunction(() => __skidway.run.lvl >= 9, null, { timeout: 3000 });
        await p.mouse.move(sx - 40, sy, { steps: 6 }); await p.waitForFunction(() => __skidway.run.lvl < 0, null, { timeout: 3000 }); await p.mouse.up(); await p.waitForFunction(() => __skidway.run.lvl === 0, null, { timeout: 3000 });
        await p.click('#btnSteer'); assert.strictEqual(await p.evaluate(() => __skidway.wheel.mode), 'dir'); await p.waitForSelector('#wheel', { state: 'visible' });          // swap to the dial
        const bx = await p.locator('#wheel').boundingBox(), cx = bx.x + bx.width / 2, cy = bx.y + bx.height / 2;
        await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 60, cy - 10, { steps: 6 });          // drag to the right: full lock right
        await p.waitForFunction(() => __skidway.run.lvl >= 8 && __skidway.wheel.level >= 8, null, { timeout: 3000 });
        await p.mouse.move(cx - 55, cy - 30, { steps: 6 }); await p.waitForFunction(() => __skidway.run.lvl < 0, null, { timeout: 3000 });
        await p.mouse.up(); await p.waitForFunction(() => __skidway.run.lvl === 0, null, { timeout: 3000 });
        const hb = await p.locator('#hb').boundingBox(); await p.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await p.mouse.down();
        await p.waitForFunction(() => __skidway.run.hb === 1, null, { timeout: 3000 }); await p.screenshot({ path: SP + '/skidway_play.png' }); await p.mouse.up(); await p.waitForFunction(() => __skidway.run.hb === 0, null, { timeout: 3000 });
        await p.click('#btnSteer'); assert.strictEqual(await p.evaluate(() => __skidway.wheel.mode), 'wheel');                       // swap to the wheel
        const ring = { x: bx.x + bx.width / 2, y: bx.y + bx.height / 2 }, r = Math.min(bx.width, bx.height) * 0.4;
        await p.mouse.move(ring.x, ring.y - r); await p.mouse.down(); await p.mouse.move(ring.x + r * 0.7, ring.y - r * 0.7, { steps: 4 }); await p.mouse.move(ring.x + r, ring.y, { steps: 4 });   // a quarter turn clockwise along the rim
        await p.waitForFunction(() => __skidway.wheel.level >= 7, null, { timeout: 3000 }); await p.screenshot({ path: SP + '/skidway_wheel.png' });
        await p.mouse.up(); await p.waitForFunction(() => __skidway.wheel.level === 0, null, { timeout: 3000 });
        await p.click('#btnSteer'); await p.waitForSelector('#slide', { state: 'visible' });                                        // and back to the slide strip
        await p.keyboard.down('ArrowLeft'); await p.waitForFunction(() => __skidway.run.lvl === -10, null, { timeout: 3000 }); await p.keyboard.up('ArrowLeft'); await p.waitForFunction(() => __skidway.run.lvl === 0, null, { timeout: 3000 });
        console.log('finger drag, wheel, handbrake and keys all reach the run');
      }
      if (t === 1) { assert(await p.evaluate(() => __skidway.ghost && __skidway.ghost.run.f === __skidway.run.f && __skidway.ghost.name === 'Ann'), 'the best run drives along as a ghost, in step'); await p.screenshot({ path: SP + '/skidway_ghost.png' }); }
      await p.evaluate(botScript(t === 0 ? 'hard' : 'easy'));
      if (t === 0) {                                                                                      // the twist: a warning, then a reversal, then back to normal (the first flip comes after the first lap)
        await p.waitForFunction(() => /FLIPS IN/.test(document.querySelector('#banner').textContent) && !document.querySelector('#banner').hidden, null, { timeout: 45000, polling: 50 });
        await p.screenshot({ path: SP + '/skidway_warn.png' });
        await p.waitForFunction(() => /FLIPPED/.test(document.querySelector('#banner').textContent) && !document.querySelector('#banner').hidden, null, { timeout: 8000, polling: 50 });
        assert(await p.locator('#slide.rev').count(), 'the pad is tinted while the steering is reversed'); await noSide(p, 'twist'); await p.screenshot({ path: SP + '/skidway_reversed.png' });
        await p.waitForFunction(() => document.querySelector('#banner').hidden, null, { timeout: 12000, polling: 50 });
      }
      await p.waitForSelector('#between:not([hidden])', { timeout: 60000 }); await noSide(p, 'between');
      const s = +(/(\d+) points/.exec(await p.innerText('#btwScore')) || [])[1]; assert(s > 100, 'a score is shown for driver ' + (t + 1) + ': ' + s);
      await p.evaluate(() => { for (let i = 1; i < 9999; i++) clearInterval(i); });
      await p.click('#btnNext');
      if (t === 0) { await p.waitForSelector('#gate:not([hidden])'); assert(/Bo/.test(await p.innerText('#gateWho'))); assert(/ghost of Ann/.test(await p.innerText('#gateInfo')), 'the second driver is told about the ghost'); }
    }
    await p.waitForSelector('#results:not([hidden])'); await noSide(p, 'results'); await p.screenshot({ path: SP + '/skidway_results.png' });
    const rows = await p.locator('#resList li').count(); assert.strictEqual(rows, 2); const pts = (await p.locator('#resList .pts').allInnerTexts()).map(Number);
    assert(pts[0] >= pts[1], 'results are sorted best first'); await bigTargets(p, 'results');
    const seed = await p.evaluate(() => __skidway.course.seed); await p.click('#btnSame'); await p.waitForSelector('#gate:not([hidden])'); assert(/ghost/.test(await p.innerText('#gateInfo')), 'Same track keeps the ghost');
    await p.click('#btnGo'); await p.waitForFunction(() => __skidway.run && __skidway.state === 'play'); assert.strictEqual(await p.evaluate(() => __skidway.course.seed), seed, 'Same track is the same track');
    for (const w of [360, 740]) { await p.setViewportSize({ width: w, height: w === 360 ? 740 : 390 }); await sleep(200); await noSide(p, 'play at ' + w); }
    console.log('pass-the-phone ok: scores', pts.join(', '));
  }
  await sleep(1500);

  /* ---- a room: Ann and Bo on two phones, Pixel the computer ---- */
  const ann = await post('/api/rooms', { name: 'Ann' }), code = ann.code, bo = await post('/api/rooms/' + code + '/join', { name: 'Bo' });
  await post('/api/rooms/' + code + '/select', { token: ann.token, gameId: 'skidway' }); await post('/api/rooms/' + code + '/bot', { token: ann.token, level: 'medium' });
  const stamp = `setInterval(() => { if (window.__skidway && __skidway.run && __skidway.run.f >= 1 && !window.__t1) window.__t1 = Date.now(); }, 2);`;
  const phone = async (name, tok, skew, delay) => mk(name, async (ctx, p) => {
    await p.addInitScript(([t, s]) => { localStorage.setItem('party-games.room.v1', JSON.stringify(t)); if (s) Object.defineProperty(performance, 'timeOrigin', { value: performance.timeOrigin + s }); }, [{ server: B, code, token: tok }, skew]);
    await p.addInitScript(stamp);
    if (delay) await p.route('**/arcade**', async r => { await sleep(delay); r.continue(); });
  });
  const A = await phone('ann', ann.token, 0, 0), Bp = await phone('bo', bo.token, 5000, 60);
  await post('/api/rooms/' + code + '/start', { token: ann.token, options: { length: LEN, twist: 'twist' } });
  await Promise.all([A.p.goto(B + '/games/skidway/?room=' + code), Bp.p.goto(B + '/games/skidway/?room=' + code)]);
  await A.p.waitForSelector('#rs-bar'); await noSide(A.p, 'room waiting');
  await Promise.all([A.p.waitForSelector('#play:not([hidden])', { timeout: 15000 }), Bp.p.waitForSelector('#play:not([hidden])', { timeout: 15000 })]);
  await noSide(A.p, 'room countdown'); await A.p.screenshot({ path: SP + '/skidway_room_count.png' });
  await A.p.evaluate(botScript('hard')); await Bp.p.evaluate(botScript('medium'));
  await Promise.all([A.p.waitForFunction(() => window.__t1, null, { timeout: 12000 }), Bp.p.waitForFunction(() => window.__t1, null, { timeout: 12000 })]);
  const t1 = await Promise.all([A.p, Bp.p].map(p => p.evaluate(() => window.__t1))), off = Math.abs(t1[0] - t1[1]);
  console.log('both phones started within ' + off + ' ms of each other (phone 2: clock 5 s ahead, 60 ms extra delay on every race request)'); assert(off < 100, 'the countdown must end within 100 ms on both phones, got ' + off);
  const info = await A.p.evaluate(() => ({ off: __skidway.ac.offset, rtt: __skidway.ac.rtt })); console.log('phone 1 clock offset estimate ' + info.off.toFixed(1) + ' ms, best round trip ' + info.rtt.toFixed(1) + ' ms');
  await sleep(6000); await noSide(A.p, 'room run'); await A.p.screenshot({ path: SP + '/skidway_room_run.png' });
  const rv = await A.p.evaluate(() => ({ n: __skidway.rivals.runners.length, ok: __skidway.rivals.runners.every(r => typeof r.x === 'number' && typeof r.y === 'number' && typeof r.h === 'number'), moved: __skidway.rivals.runners.filter(r => r.seat !== __skidway.rivals.me && r.f > 60).length, pos: document.querySelector('#hPos').textContent }));
  assert.strictEqual(rv.n, 3, 'the phone knows all three cars'); assert(rv.ok, 'every car has a position'); assert(rv.moved >= 1, 'at least one rival has been verified moving: ' + JSON.stringify(rv)); assert(/of 3/.test(rv.pos), 'a place is shown: ' + rv.pos);
  console.log('rivals on phone 1: ' + JSON.stringify(rv));
  for (const P of [A, Bp]) await P.p.waitForSelector('#results:not([hidden])', { timeout: 40000 });
  const last = await Promise.all([A.p, Bp.p].map(p => p.evaluate(() => window.__skidLast)));
  for (const [i, P] of [A, Bp].entries()) {
    const rows = await P.p.locator('#resList li').allInnerTexts(), mine = await P.p.locator('#resList li.me .pts').innerText();
    assert.strictEqual(rows.length, 3, 'three drivers in the results'); assert.strictEqual(+mine, last[i].score, 'the server\'s verified score (' + mine + ') equals what the browser ran (' + last[i].score + ') for ' + ['Ann', 'Bo'][i]);
  }
  await noSide(A.p, 'room results'); await A.p.screenshot({ path: SP + '/skidway_room_results.png' });
  assert(await A.p.locator('[data-rs=lobby]').count(), 'the host sees the button back to the lobby');
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('skidway ui ok. screenshots in', SP); await br.close();
})().catch(e => { console.error('FAIL', (e.stack || String(e)).split('\n').slice(0, 4).join('\n')); process.exit(1); });
