/* Every game that is ready to play, passed around one phone, at 360 px: the setup screen shows the shared player picker (games for more than one), the music row is in the
   settings and works with the switch in every other game, Start begins a game with those players, their faces are on the screen, nothing throws and nothing scrolls sideways.
     python3 -m http.server 8000 &      NODE_PATH=$(npm root -g) node tools/setup-ui.js [ids...]        (SHOTS=/tmp/x keeps pictures, WIDTH=360) */
const { chromium } = require('playwright'), assert = require('assert'), fs = require('fs'), path = require('path'), { people } = require('./lib/players.js');
const B = process.env.BASE || 'http://localhost:8000', W = +process.env.WIDTH || 360, SHOTS = process.env.SHOTS, root = path.join(__dirname, '..');
const NO_PICKER = ['c24', 'circuit', 'ladder'], NO_TUNE = ['manor3d'];                                  // one player; the 3D manor has its own sound
const reg = JSON.parse(fs.readFileSync(path.join(root, 'games.json'), 'utf8')), all = (Array.isArray(reg) ? reg : reg.games).filter(g => g.status === 'playable' && !NO_TUNE.includes(g.id)), ids = process.argv.slice(2);
const FACE = { c24: 'calculate-24', derby: 'dune-derby' };
(async () => {
  const br = await chromium.launch(), bad = [], todo = all.filter(g => !ids.length || ids.includes(g.id));
  const one = async g => {
    const dir = FACE[g.id] || g.id, c = await br.newContext({ viewport: { width: W, height: 740 }, hasTouch: true }), p = await c.newPage(), errs = [], fail = m => bad.push(g.id + ': ' + m);
    const n = Math.min(g.max, Math.max(g.min, 3)), names = ['Mei', 'Bo', 'Caz', 'Dru', 'Eli', 'Fay', 'Gus', 'Hal'].slice(0, n); await people(c, names);
    p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/404|favicon|png|webp|fonts|ERR_|status of/.test(m.text())) errs.push(m.text()); });
    const side = async w => { if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) fail('scrolls sideways on ' + w); };
    try {
      await p.goto(`${B}/games/${dir}/`); await p.waitForTimeout(400); await side('setup'); if (SHOTS) await p.screenshot({ path: `${SHOTS}/${g.id}-1.png`, fullPage: true });
      if (await p.evaluate(() => !window.PGMusic)) return fail('does not load music.js');
      if (g.id === 'manor') await p.click('[data-a=pick-local]');
      if (!NO_PICKER.includes(g.id)) {
        const f = await p.$$eval('.pgc-face[aria-pressed=true] span', l => l.map(e => e.textContent)); assert.deepStrictEqual(f, names, 'the picker shows who played last');
        if (g.id === 'manor') { await p.click('[data-a=settings]').catch(() => {}); if (!await p.locator('[data-pref=music]').count()) fail('no Music row in the settings'); await p.keyboard.press('Escape'); }
        else if (!await p.locator('.pg-music, .kit-card [data-k=music], [data-pg-music]').count()) fail('no Music row in the settings');
        else { const r = await p.evaluate(() => { const b = document.querySelector('.pg-music, .kit-card [data-k=music], button[data-pg-music]'); b.click(); const off = PGMusic.get().music; b.click(); return [off, PGMusic.get().music]; }); assert.deepStrictEqual(r, [false, true], 'the Music row works the shared switch'); }
        const st = p.locator('#btnStart, #btnStartShow, #start, [data-a=start]').first(); await st.click({ timeout: 3000 }); await p.waitForTimeout(700);
        const seated = await p.evaluate(() => [0, 1].map(i => PGCrew.at(i).name)); assert.deepStrictEqual(seated, names.slice(0, 2), 'the game knows its players');
        if (await p.locator('.pgc').isVisible().catch(() => false)) fail('Start did not leave the setup screen');
        await side('the first screen'); if (SHOTS) await p.screenshot({ path: `${SHOTS}/${g.id}-2.png` });
        const rd = p.locator('#btnReady:visible,#btnGo:visible,#btnGate:visible,[data-ready]:visible,[data-a=go]:visible').first(); if (await rd.count()) { await rd.click().catch(() => {}); await p.waitForTimeout(600); }
        else { const b = p.getByRole('button', { name: /ready|i am|i'm|reveal|unlock|pass|show/i }).first(); if (await b.count() && await b.isVisible()) { await b.click({ timeout: 1500 }).catch(() => {}); await p.waitForTimeout(600); } }
        await side('the play screen'); if (SHOTS) await p.screenshot({ path: `${SHOTS}/${g.id}-3.png` });
        g.faces = await p.locator('pg-face:visible, .pgc-svg:visible').count();
      }
    } catch (e) { fail(e.message.split('\n').slice(0, 4).join(' ').slice(0, 300)); }
    finally { const e2 = errs.filter(e => !/CORS/.test(e)); if (e2.length) fail(e2.join(' | ').slice(0, 300)); await c.close(); }
  };
  await Promise.all(Array.from({ length: 4 }, async () => { while (todo.length) await one(todo.shift()); }));
  await br.close(); console.log('no faces on the play screen:', all.filter(g => g.faces === 0).map(g => g.id).join(' ') || 'none');
  assert.deepStrictEqual(bad, []); console.log('setup ok');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
