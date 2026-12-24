/* Bullseye Breeze aiming: draw the bow, slide to steer, the breath moves the sight, let go. What was on the screen is what the engine scores.
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/breeze-aim.js */
const { chromium } = require('playwright'), assert = require('assert'), { people, seats } = require('./lib/players.js');
const B = process.env.BASE || 'http://localhost:8791', sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const br = await chromium.launch(), errs = [];
  const open = async opts => {
    const ctx = await br.newContext(Object.assign({ viewport: { width: 390, height: 844 } }, opts || {})), p = await ctx.newPage(); await people(ctx, ['Ann', 'Bo', 'Cy']);
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(B + '/games/breeze/?speed=8'); await seats(p, 3); await p.click('#btnStart'); await p.waitForSelector('#gate:not([hidden])'); await p.click('#btnGo'); await p.waitForSelector('#ctlPlan:not([hidden])'); await p.waitForFunction(() => __breeze.scene.cross);
    return p;
  };
  const cross = p => p.evaluate(() => { const c = __breeze.scene.cross, s = __breeze.sel; return { x: c.x, y: c.y, bx: s.x, by: s.y, held: s.held }; });
  const sample = async (p, ms) => { const out = [], t0 = Date.now(); while (Date.now() - t0 < ms) { out.push(await cross(p)); await sleep(40); } return out; };
  const range = (a, k) => Math.max(...a.map(c => c[k])) - Math.min(...a.map(c => c[k]));

  await Promise.all([
    (async () => { /* the bow rests until it is drawn, then the breath lifts the sight */
      const p = await open(); assert(range(await sample(p, 400), 'y') < 0.01, 'the sight rests before the bow is drawn'); assert(await p.locator('#nL').isDisabled(), 'no steering before the bow is drawn');
      await p.click('#btnLock'); const a = await sample(p, 3400); console.log('      one breath moves the sight ' + range(a, 'y').toFixed(1) + ' units up and down, ' + range(a, 'x').toFixed(1) + ' sideways'); assert(range(a, 'y') > 9 && range(a, 'y') < 22 && range(a, 'x') > 1.5);
      assert(await p.locator('#segS button[data-s="bold"]').isDisabled(), 'the style is fixed once the bow is drawn'); await p.close();
    })(),
    (async () => { /* reduced motion: the same sway at half speed */
      const p = await open({ reducedMotion: 'reduce' }); await p.click('#btnLock'); const a = await cross(p), t0 = Date.now(); await sleep(1500); const b = await cross(p), k = (b.held - a.held) / (Date.now() - t0) * 1000; console.log('      reduced motion: ' + k.toFixed(1) + ' ticks a second'); assert(k > 11 && k < 17); assert.strictEqual(await p.evaluate(() => __breeze.cam.z), 1, 'the camera stays still'); await p.close();
    })(),
    (async () => { /* slide: the sight moves by the distance the finger moved, wherever the finger starts */
      const p = await open(); await p.click('#btnLock'); await sleep(900); const r = await p.locator('#cv').boundingBox(), S = await p.evaluate(() => __breeze.S), before = await cross(p), sx = r.x + r.width * 0.2, sy = r.y + r.height * 0.7;
      await p.mouse.move(sx, sy); await p.mouse.down(); await p.mouse.move(sx + 60, sy - 40, { steps: 6 }); await p.mouse.up(); const after = await cross(p);
      console.log('      slide: moved ' + (after.bx - before.bx).toFixed(1) + ', ' + (after.by - before.by).toFixed(1) + ' units (expected ' + (60 / S).toFixed(1) + ', ' + (-40 / S).toFixed(1) + ')');
      assert(Math.abs(after.bx - before.bx - 60 / S) < 1.2 && Math.abs(after.by - before.by + 40 / S) < 1.2); await p.mouse.click(r.x + 40, r.y + 80); const t = await cross(p); assert(Math.abs(t.bx - after.bx) < 0.01, 'a tap does not make the sight jump'); await p.close();
    })(),
    (async () => { /* the shot that is sent is the picture that was seen, and the engine scores that */
      const p = await open(); await p.click('#btnLock'); await p.evaluate(() => { __breeze.sel.x = 12; __breeze.sel.y = 6; __breeze.freeze(77, 40); }); await sleep(120); const seen = await cross(p); await p.click('#btnLock'); await p.waitForSelector('#gate:not([hidden])');
      const r = await p.evaluate(() => { const s = JSON.parse(__breeze.local.save()).state, q = s.plans[0]; return { q, sight: BreezeSim.sway(q.held, s.breaths[0][0], q.style) }; }); console.log('      sent: ' + JSON.stringify(r.q));
      assert.deepStrictEqual(r.q, { x: 12, y: 6, style: 'steady', at: 77, held: 40 }); assert(Math.abs(12 + r.sight.x - seen.x) < 0.01 && Math.abs(6 + r.sight.y - seen.y) < 0.01, 'the sight on the screen is the sight the engine works out'); await p.close();
    })(),
    (async () => { /* after ten seconds the arrow leaves by itself */
      const p = await open(); await p.click('#btnLock'); const t0 = Date.now(); await p.waitForSelector('#gate:not([hidden])', { timeout: 14000 }); const s = (Date.now() - t0) / 1000; console.log('      the arrow left by itself after ' + s.toFixed(1) + ' s'); assert(s > 9 && s < 12); await p.close();
    })()
  ]);
  await br.close(); assert.deepStrictEqual(errs, []); console.log('breeze aim ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
