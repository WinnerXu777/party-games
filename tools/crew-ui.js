/* The crew picker in a real browser: add, pick, change, remove, by touch and by keyboard, in English and Chinese, at 320 px and up.
     python3 -m http.server 8000 &      NODE_PATH=$(npm root -g) node tools/crew-ui.js        (BASE=... to change the address, SHOTS=dir to save pictures)
   Exits non-zero on any failed check. */
const { chromium } = require('playwright'), assert = require('assert'), path = require('path');
const B = process.env.BASE || 'http://localhost:8000', F = f => path.join(__dirname, '../platform/' + f), SHOTS = process.env.SHOTS;
(async () => {
  const br = await chromium.launch(), errs = [];
  const open = async (w, h, zh) => { const ctx = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: SHOTS ? 2 : 1 }), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(zh => { if (zh) localStorage.setItem('party-games.lang.v1', 'zh'); }, zh);
    p.fresh = async () => { await p.goto(B + '/games/bumpisland/'); await p.addScriptTag({ path: F('crew.js') }); await p.evaluate(() => { const n = document.querySelector('#names'); n.id = 'who'; n.className = ''; window.pick = PGCrew.picker(n, { min: 2, max: 3, onChange: v => { window.last = { valid: v.valid, names: v.players.map(x => x.name) }; } }); }); }; await p.fresh(); return p; };
  const last = p => p.evaluate(() => window.last), hint = p => p.innerText('.pgc-foot p'), shot = (p, n) => SHOTS && p.screenshot({ path: path.join(SHOTS, n + '.png') });
  const gone = p => p.waitForSelector('.pgc-ed', { state: 'detached' });
  const add = async (p, name, animal) => { await p.tap('.pgc-add'); if (name) await p.fill('.pgc-ed input', name); if (animal) await p.tap(`[data-an="${animal}"]`); await p.tap('.pgc-save'); await gone(p); };
  const jobs = {
    async 'add people, pick them in turn order, and find them again next time'() {
      const p = await open(390, 844); assert.strictEqual(await hint(p), 'Add each person who is playing.'); assert.strictEqual((await last(p)).valid, false);
      await p.tap('.pgc-add'); await p.tap('[data-an="owl"]'); await p.waitForTimeout(800); await shot(p, 'editor'); await p.fill('.pgc-ed input', 'Mei'); await p.tap('.pgc-save'); await gone(p); assert.strictEqual(await hint(p), 'Pick 1 more.');
      await add(p, 'Bo'); await add(p); assert.deepStrictEqual(await last(p), { valid: true, names: ['Mei', 'Bo', 'Frog'] }); await add(p, 'Zed <b>'); assert.strictEqual((await last(p)).names.length, 3, 'a fourth is saved but not picked'); await shot(p, 'picker');
      await p.tap('.pgc-face >> nth=3'); assert.strictEqual(await hint(p), 'This game takes up to 3 players.'); await p.tap('.pgc-face >> nth=0'); await p.tap('.pgc-face >> nth=3'); assert.deepStrictEqual((await last(p)).names, ['Bo', 'Frog', 'Zed <b>']);
      await p.fresh(); assert.deepStrictEqual((await last(p)).names, ['Bo', 'Frog', 'Zed <b>'], 'the same people are picked next time'); await p.evaluate(() => pick.setRange(1, 2)); assert.deepStrictEqual((await last(p)).names, ['Bo', 'Frog']);
    },
    async 'change and remove someone; Cancel and Escape change nothing'() {
      const p = await open(390, 844); await add(p, 'Mei', 'fox'); await add(p, 'Bo', 'cat'); await p.tap('[data-k="edit"]'); await p.tap('.pgc-face >> nth=0'); await p.fill('.pgc-ed input', 'Mia'); await p.tap('.pgc-no'); await gone(p); assert.strictEqual(await p.innerText('.pgc-face >> nth=0'), 'Mei');
      await p.tap('.pgc-face >> nth=0'); await p.fill('.pgc-ed input', 'Mia'); await p.tap('.pgc-save'); await gone(p); assert.deepStrictEqual((await last(p)).names, ['Mia', 'Bo'], 'the game hears about a new name'); await p.tap('.pgc-face >> nth=1'); await p.tap('.pgc-rm'); await gone(p); assert.deepStrictEqual(await last(p), { valid: false, names: ['Mia'] });
      await p.tap('.pgc-face >> nth=0'); await p.keyboard.press('Escape'); await gone(p); assert.strictEqual(await p.locator('.pgc-ed').count(), 0); assert.strictEqual(await p.evaluate(() => PGCrew.list().length), 1);
    },
    async 'works with a keyboard alone, and focus is never lost'() {
      const p = await open(390, 844); await p.focus('.pgc-add'); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); await p.keyboard.type('Kim'); await p.keyboard.press('Enter'); await p.waitForSelector('.pgc-ed', { state: 'detached' }); assert.deepStrictEqual((await last(p)).names, ['Kim']);
      await p.focus('.pgc-face >> nth=0'); await p.keyboard.press('Space'); assert.deepStrictEqual((await last(p)).names, []); assert.strictEqual(await p.evaluate(() => document.activeElement.className), 'pgc-face');
    },
    async 'fits small phones and Chinese, with thumb-sized buttons'() {
      for (const [w, h, zh] of [[320, 568, true], [360, 640, false], [844, 390, false]]) {
        const p = await open(w, h, zh); await add(p, zh ? '很长的名字很长的名字呀' : 'WWWWWWWWWWWW'); await p.tap('.pgc-add');
        const m = await p.evaluate(() => { const f = document.querySelector('.pgc-ed form'), small = [...document.querySelectorAll('.pgc button,.pgc-ed button')].map(b => [b.className || b.outerHTML.slice(0, 40), b.getBoundingClientRect()]).filter(x => x[1].width < 43.5 || x[1].height < 43.5).map(x => x[0] + ' ' + Math.round(x[1].width) + 'x' + Math.round(x[1].height)); return { small, over: f.scrollWidth - f.clientWidth, top: document.querySelector('.pgc-peek').getBoundingClientRect().top }; });
        assert.deepStrictEqual(m.small, [], w + ' px'); assert(m.over <= 0, w + ' px scrolls sideways'); assert(m.top >= 0, 'the animal is cut off at ' + w + ': ' + m.top); if (zh) assert.strictEqual(await p.innerText('.pgc-ed h2'), '新玩家'); await shot(p, 'editor-' + w); await p.locator('.pgc-save').scrollIntoViewIfNeeded(); await p.tap('.pgc-save'); await gone(p);
        assert(await p.evaluate(() => { const g = document.querySelector('.pgc'); return g.scrollWidth <= g.clientWidth; }), w + ' px picker'); await shot(p, 'picker-' + w);
      }
    },
    async 'the canvas and the page draw the same head, fast enough for a game'() {
      const p = await open(390, 844), r = await p.evaluate(async () => {
        const who = { animal: 'fox', color: '#EE4F3C' }, mk = () => { const c = document.createElement('canvas'); c.width = c.height = 124; return c.getContext('2d', { willReadFrequently: true }); }, a = mk(), b = mk(); PGCrew.draw(a, who, 62, 62, 42);
        const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(PGCrew.svg(who, { size: 124 }).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')); await im.decode(); b.drawImage(im, 0, 0);
        const x = a.getImageData(0, 0, 124, 124).data, y = b.getImageData(0, 0, 124, 124).data; let d = 0; for (let i = 0; i < x.length; i++) d += Math.abs(x[i] - y[i]) > 40; const t = performance.now(); for (let f = 0; f < 100; f++) for (let i = 0; i < 8; i++) PGCrew.figure(a, { animal: PGCrew.ANIMALS[i], color: PGCrew.COLORS[i].hex }, 60, 120, 60, { pose: 'run', phase: f / 30 }); a.getImageData(0, 0, 1, 1);
        return { diff: d / x.length, ms: (performance.now() - t) / 100 }; });
      assert(r.diff < .01, 'different pixels: ' + r.diff); console.log('      8 running figures take', r.ms.toFixed(2), 'ms a frame'); assert(r.ms < 6);
    }
  };
  const res = await Promise.all(Object.entries(jobs).map(async ([k, f]) => { try { await f(); console.log('ok  ', k); return 0; } catch (e) { console.log('FAIL', k, '\n     ', e.message.slice(0, 600)); return 1; } }));
  await br.close(); if (errs.length) console.log('page errors:', errs); const bad = res.reduce((a, b) => a + b, 0) + errs.length; console.log(bad ? 'crew ui: ' + bad + ' failed' : 'crew ui ok'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
