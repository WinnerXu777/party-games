/* Bullseye Breeze aiming: slide anywhere to steer the crosshair, tap to jump it, and the hands shake (bold shakes more).
     PORT=8791 BOT_DELAY_MS=100 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/breeze-aim.js          (PAGE=old.html tests another file in games/breeze/) */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791', PAGE = process.env.PAGE || '', sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const br = await chromium.launch(), errs = [];
  const open = async (q, opts) => {
    const ctx = await br.newContext(Object.assign({ viewport: { width: 390, height: 844 }, hasTouch: false }, opts || {})), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(B + '/games/breeze/' + PAGE + '?speed=8' + (q || '')); await p.click('#segN button[data-n="3"]'); await p.click('#btnStart'); await p.waitForSelector('#gate:not([hidden])'); await p.click('#btnGo'); await p.waitForSelector('#ctlPlan:not([hidden])');
    return p;
  };
  const geom = async p => p.evaluate(() => { const r = document.querySelector('#cv').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, S: Math.min(r.width, r.height) / 2 / 66 }; });
  const cross = p => p.evaluate(() => { const c = window.__breeze.scene.cross, s = window.__breeze.sel; return { x: c.x, y: c.y, bx: s.bx, by: s.by, ix: s.x, iy: s.y }; });
  const spread = async (p, ms) => { let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; const t0 = Date.now(); while (Date.now() - t0 < ms) { const c = await cross(p); mnx = Math.min(mnx, c.x); mxx = Math.max(mxx, c.x); mny = Math.min(mny, c.y); mxy = Math.max(mxy, c.y); await sleep(40); } return Math.max(mxx - mnx, mxy - mny); };

  { /* shaky hands */
    const p = await open(); const steady = await spread(p, 2500); await p.click('#segS button[data-s="bold"]'); const bold = await spread(p, 2500);
    console.log('      sway range, steady ' + steady.toFixed(1) + ' units, bold ' + bold.toFixed(1));
    assert(steady > 1.5, 'the crosshair sways while you aim (steady range ' + steady.toFixed(2) + ')'); assert(steady < 12, 'steady sway stays small'); assert(bold > 1.5, 'bold sways too');
    const k = await p.evaluate(() => { const b = window.__breeze, t = 12345; b.sel.style = 'steady'; const a = b.sway(t); b.sel.style = 'bold'; const c = b.sway(t); return [a[0] ? c[0] / a[0] : 0, a[1] ? c[1] / a[1] : 0]; });
    assert(Math.abs(k[0] - 2) < 1e-6 && Math.abs(k[1] - 2) < 1e-6, 'bold shakes exactly twice as much as steady (' + k + ')');
    const c = await cross(p); assert(c.ix === Math.round(c.x) && c.iy === Math.round(c.y), 'the aim shown is the crosshair where it is');
    await p.close();
  }
  { /* ?noshake and reduced motion keep the crosshair still */
    const p = await open('&noshake'); assert(await spread(p, 800) < 0.01, 'no sway with ?noshake'); await p.close();
    const q = await open('', { reducedMotion: 'reduce' }); assert(await q.evaluate(() => true)); assert(await spread(q, 800) < 0.01, 'no sway when the phone asks for reduced motion'); await q.close();
  }
  { /* slide: the crosshair moves by the distance the finger moved, wherever the finger starts */
    const p = await open('&noshake'), g = await geom(p), before = await cross(p);
    const sx = g.x + g.w * 0.2, sy = g.y + g.h * 0.8;                                 // start far from the crosshair
    await p.mouse.move(sx, sy); await p.mouse.down(); await p.mouse.move(sx + 30, sy + 10, { steps: 4 }); await p.mouse.move(sx + 60, sy - 20, { steps: 4 }); await p.mouse.up();
    const after = await cross(p), ex = 60 / g.S, ey = -20 / g.S;
    console.log('      slide: moved ' + (after.bx - before.bx).toFixed(1) + ', ' + (after.by - before.by).toFixed(1) + ' units (expected ' + ex.toFixed(1) + ', ' + ey.toFixed(1) + ')');
    assert(Math.abs(after.bx - before.bx - ex) < 1, 'slides by the finger distance across'); assert(Math.abs(after.by - before.by - ey) < 1, 'slides by the finger distance down');
    /* tap: jumps to the spot */
    const g2 = await geom(p); await p.mouse.click(g2.x + g2.w / 2 + 20 * g2.S, g2.y + g2.h / 2 - 10 * g2.S); const t = await cross(p);
    assert(Math.abs(t.bx - 20) < 1 && Math.abs(t.by + 10) < 1, 'a tap jumps the crosshair there (' + t.bx.toFixed(1) + ', ' + t.by.toFixed(1) + ')');
    await p.close();
  }
  { /* Lock in takes the crosshair where it is, and a locked shot is sent to the game as whole numbers */
    const p = await open('&noshake'); await sleep(300); const g = await geom(p); await p.mouse.click(g.x + g.w / 2 + 12 * g.S, g.y + g.h / 2 + 6 * g.S);
    await p.click('#btnLock'); await p.waitForSelector('#gate:not([hidden]), #ctlNext:not([hidden])');
    const shot = await p.evaluate(() => { const l = window.__breeze.local; return JSON.stringify(l && l.state && l.state.plans ? l.state.plans : null); });
    console.log('      locked plans: ' + shot); assert(/"x":12,"y":6/.test(shot), 'the locked shot is where the crosshair was'); await p.close();
  }
  await br.close(); assert.deepStrictEqual(errs, []); console.log('breeze aim ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
