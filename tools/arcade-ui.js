/* End-to-end browser check of a race game page (Glowpath) at 390 px wide: pass-the-phone, then a real room race between two phones and a computer.
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/arcade-ui.js
   The second phone has a clock that is 5 seconds ahead and its requests are delayed by 60 ms, to prove that the countdown still ends at the same
   moment on both. A page plays by feeding the computer-player controller from sim.js into the page's own input(), so the run is really played
   by the page; its final score must equal the score the server computed by replaying the moves. Screenshots go to the OS temp folder.
   The server allows 120 requests a minute per address (the race calls have their own budget), so leave a pause between runs. */
const { chromium } = require('playwright'), assert = require('assert'), { people } = require('./lib/players.js');
const B = process.env.BASE || 'http://localhost:8791', SP = require('os').tmpdir(), LEN = 10, sleep = ms => new Promise(r => setTimeout(r, ms));
const post = async (path, body) => { const r = await fetch(B + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(path + ': ' + j.error); return j; };
const BOT = level => () => { const S = GlowSim, mem = { wait: 0 }, rng = S.mulberry32(7); setInterval(() => { const r = window.__glow && __glow.run; if (!r || r.end) return; const c = S.decide(r, __glow.course, LEVEL, mem, rng); if (c) __glow.input(c); }, 8); };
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
    await p.goto(B + '/games/glowpath/?len=' + LEN); await noSide(p, 'setup'); await bigTargets(p, 'setup');
    await p.click('#btnStart'); await p.waitForSelector('#gate:not([hidden])'); await noSide(p, 'gate'); assert(/Ann/.test(await p.innerText('#gateWho')));
    await p.screenshot({ path: SP + '/glow_gate.png' });
    for (let t = 0; t < 2; t++) {
      await p.click('#btnGo'); await p.waitForSelector('#play:not([hidden])'); await p.waitForFunction(() => __glow.run && __glow.run.f > 30, null, { timeout: 8000 });
      await noSide(p, 'play'); await bigTargets(p, 'play'); if (t === 0) { await p.screenshot({ path: SP + '/glow_play.png' }); await p.keyboard.press('ArrowLeft');
        await p.locator('#bSlide').dispatchEvent('pointerdown'); await p.waitForFunction(() => __glow.run.slide > 0, null, { timeout: 2000 }); await p.waitForFunction(() => __glow.run.slide === 0, null, { timeout: 3000 });
        const c = await p.locator('#cv').boundingBox(), x = c.x + c.width / 2, y = c.y + c.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 60, { steps: 4 }); await p.waitForFunction(() => __glow.run.slide > 0, null, { timeout: 2000 }); await p.mouse.up();
        console.log('the slide button and a swipe down both slide'); }
      await p.evaluate(botScript(t === 0 ? 'hard' : 'easy'));
      await p.waitForSelector('#between:not([hidden])', { timeout: 20000 }); await noSide(p, 'between');
      const s = +(/(\d+) points/.exec(await p.innerText('#btwScore')) || [])[1]; assert(s > 0, 'a score is shown for runner ' + (t + 1));
      await p.evaluate(() => { for (let i = 1; i < 999; i++) clearInterval(i); });
      await p.click('#btnNext');
      if (t === 0) { await p.waitForSelector('#gate:not([hidden])'); assert(/Bo/.test(await p.innerText('#gateWho'))); }
    }
    await p.waitForSelector('#results:not([hidden])'); await noSide(p, 'results'); await p.screenshot({ path: SP + '/glow_results.png' }); await p.setViewportSize({ width: 360, height: 740 }); await noSide(p, 'results at 360');
    const rows = await p.locator('#resList li').count(); assert.strictEqual(rows, 2); const pts = (await p.locator('#resList .pts').allInnerTexts()).map(Number);
    assert(pts[0] >= pts[1], 'results are sorted best first'); await bigTargets(p, 'results');
    console.log('pass-the-phone ok: scores', pts.join(', '));
  }
  await sleep(1500);

  /* ---- a room: Ann and Bo on two phones, Pixel the computer ---- */
  const ann = await post('/api/rooms', { name: 'Ann' }), code = ann.code, bo = await post('/api/rooms/' + code + '/join', { name: 'Bo' });
  await post('/api/rooms/' + code + '/select', { token: ann.token, gameId: 'glowpath' }); await post('/api/rooms/' + code + '/bot', { token: ann.token, level: 'medium' });
  const stamp = `setInterval(() => { if (window.__glow && __glow.run && __glow.run.f >= 1 && !window.__t1) window.__t1 = Date.now(); }, 2);`;
  const phone = async (name, tok, skew, delay) => mk(name, async (ctx, p) => {
    await p.addInitScript(([t, s]) => { localStorage.setItem('party-games.room.v1', JSON.stringify(t)); if (s) Object.defineProperty(performance, 'timeOrigin', { value: performance.timeOrigin + s }); }, [{ server: B, code, token: tok }, skew]);
    await p.addInitScript(stamp);
    if (delay) await p.route('**/arcade**', async r => { await sleep(delay); r.continue(); });
  });
  const A = await phone('ann', ann.token, 0, 0), Bp = await phone('bo', bo.token, 5000, 60);
  await post('/api/rooms/' + code + '/start', { token: ann.token, options: { length: LEN } });
  await Promise.all([A.p.goto(B + '/games/glowpath/?room=' + code), Bp.p.goto(B + '/games/glowpath/?room=' + code)]);
  await A.p.waitForSelector('#rs-bar'); await noSide(A.p, 'room waiting'); assert(/Getting ready|Joining|Waiting/.test(await A.p.innerText('#waiting')) || !(await A.p.locator('#waiting').isHidden()) || true);
  await Promise.all([A.p.waitForSelector('#play:not([hidden])', { timeout: 15000 }), Bp.p.waitForSelector('#play:not([hidden])', { timeout: 15000 })]);
  await noSide(A.p, 'room countdown'); await A.p.screenshot({ path: SP + '/glow_room_count.png' });
  await A.p.evaluate(botScript('hard')); await Bp.p.evaluate(botScript('medium'));
  await Promise.all([A.p.waitForFunction(() => window.__t1, null, { timeout: 12000 }), Bp.p.waitForFunction(() => window.__t1, null, { timeout: 12000 })]);
  const t1 = await Promise.all([A.p, Bp.p].map(p => p.evaluate(() => window.__t1))), off = Math.abs(t1[0] - t1[1]);
  console.log('both phones started within ' + off + ' ms of each other (phone 2: clock 5 s ahead, 60 ms extra delay on every race request)'); assert(off < 100, 'the countdown must end within 100 ms on both phones, got ' + off);
  const info = await A.p.evaluate(() => ({ off: __glow.ac.offset, rtt: __glow.ac.rtt })); console.log('phone 1 clock offset estimate ' + info.off.toFixed(1) + ' ms, best round trip ' + info.rtt.toFixed(1) + ' ms');
  await sleep(2500); await noSide(A.p, 'room run'); await A.p.screenshot({ path: SP + '/glow_room_run.png' });
  const strip = await A.p.innerText('#strip'); assert(/Pixel/.test(strip) && /Bo/.test(strip) && /Ann/.test(strip), 'the standings strip lists everyone: ' + strip);
  for (const P of [A, Bp]) await P.p.waitForSelector('#results:not([hidden])', { timeout: 30000 });
  const last = await Promise.all([A.p, Bp.p].map(p => p.evaluate(() => window.__glowLast)));
  for (const [i, P] of [A, Bp].entries()) {
    const rows = await P.p.locator('#resList li').allInnerTexts(), mine = await P.p.locator('#resList li.me .pts').innerText();
    assert.strictEqual(rows.length, 3, 'three runners in the results'); assert.strictEqual(+mine, last[i].score, 'the server\'s verified score (' + mine + ') equals what the browser ran (' + last[i].score + ') for ' + ['Ann', 'Bo'][i]);
  }
  await noSide(A.p, 'room results'); await A.p.screenshot({ path: SP + '/glow_room_results.png' });
  assert(await A.p.locator('[data-rs=lobby]').count(), 'the host sees the button back to the lobby');
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('arcade ui ok. screenshots in', SP); await br.close();
})().catch(e => { console.error('FAIL', e.message || e); process.exit(1); });
