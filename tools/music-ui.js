/* The shared music in a real browser: starts on a tap, stops when hidden, silent for guests, and every tune and effect makes a sane sound.
     python3 -m http.server 8000 &      NODE_PATH=$(npm root -g) node tools/music-ui.js        (BASE=... to change the address)
   Exits non-zero on any failed check. */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8000', MUSIC = require('path').join(__dirname, '../platform/music.js');
/* listen in on what reaches the speaker */
const TAP = () => { const c = AudioNode.prototype.connect; AudioNode.prototype.connect = function (to, ...r) { if (this.context.destination === to && !(this.context instanceof OfflineAudioContext)) { const an = this.context.createAnalyser(); an.fftSize = 8192; c.call(this, an); window.__an = an; } return c.call(this, to, ...r); };
  window.__loud = async ms => { const d = new Float32Array(8192); let m = 0; const t = performance.now(); while (performance.now() - t < ms) { if (window.__an) { __an.getFloatTimeDomainData(d); let s = 0; for (const x of d) s += x * x; m = Math.max(m, Math.sqrt(s / d.length)); } await new Promise(r => setTimeout(r, 40)); } return m; }; };
(async () => {
  const br = await chromium.launch(), errs = [];
  const open = async (url, before) => { const p = await (await br.newContext({ viewport: { width: 390, height: 844 } })).newPage(); p.on('pageerror', e => errs.push(url + ': ' + e.message)); await p.addInitScript(TAP); if (before) await p.addInitScript(before); await p.goto(B + url); await p.addScriptTag({ path: MUSIC }); return p; };
  const st = p => p.evaluate(() => PGMusic.state()), wait = (p, f) => p.waitForFunction(f, null, { timeout: 8000 });
  const jobs = {
    async 'starts on the first tap, ducks, goes quiet and stops when hidden'() {
      const p = await open('/AGENTS.md'); await p.evaluate(() => PGMusic.use('bumpisland')); await p.waitForTimeout(300); assert.strictEqual((await st(p)).context, 'none', 'nothing before a tap');
      await p.mouse.click(200, 400); await wait(p, () => PGMusic.state().playing); assert(await p.evaluate(() => __loud(1500)) > .01, 'it can be heard'); const [b0, b1] = await p.evaluate(async () => { const a = PGMusic.beat(); await new Promise(r => setTimeout(r, 1000)); return [a, PGMusic.beat()]; }); assert(Math.abs(b1 - b0 - 2) < .4, 'beat() runs at 120 a minute: ' + (b1 - b0));
      await p.evaluate(() => PGMusic.duck(400)); assert(Math.abs((await st(p)).level - .28 * .3) < 1e-6); await p.waitForTimeout(500); assert(Math.abs((await st(p)).level - .28) < 1e-6, 'and comes back by itself');
      await p.evaluate(() => PGMusic.quiet(true)); await p.waitForTimeout(1800); assert(await p.evaluate(() => __loud(500)) < .002, 'silent while someone reads a secret'); const at = (await st(p)).at;
      await p.evaluate(() => PGMusic.quiet(false)); await p.waitForTimeout(700); assert(await p.evaluate(() => __loud(700)) > .01); assert((await st(p)).at > at, 'it carried on, it did not start again');
      await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await wait(p, () => PGMusic.state().context === 'suspended');
      await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); }); await wait(p, () => PGMusic.state().playing);
      await p.evaluate(() => PGMusic.set({ music: false })); assert.strictEqual((await st(p)).playing, false); await p.waitForTimeout(1500); assert(await p.evaluate(() => __loud(300)) < .001, 'Music off is off');
      await p.evaluate(() => { PGMusic.sfx.boing(1); }); assert(await p.evaluate(() => __loud(300)) > .01, 'Effects still sound'); await p.evaluate(() => PGMusic.set({ music: true })); await wait(p, () => PGMusic.state().playing);
      await p.evaluate(() => PGMusic.use('potato')); assert.strictEqual((await st(p)).playing, false, 'no tune in a game that hides its timing');
    },
    async 'a room: quiet until it knows, then only on the host\'s phone'() {
      const p = await open('/AGENTS.md?room=ABCD'); await p.evaluate(() => PGMusic.use('minigolf')); await p.mouse.click(200, 400); await p.waitForTimeout(700); assert.strictEqual((await st(p)).playing, false);
      await p.evaluate(() => PGMusic.room(false)); await p.waitForTimeout(400); assert.strictEqual((await st(p)).playing, false); await p.evaluate(() => PGMusic.room(true)); await wait(p, () => PGMusic.state().playing);
    },
    async 'the band follows a list of beats and ends with it'() {
      const p = await open('/AGENTS.md'); await p.evaluate(() => PGMusic.use('pennant')); await p.mouse.click(200, 400); await wait(p, () => PGMusic.state().playing);
      await p.evaluate(() => { const l = []; for (let k = 0; k < 6; k++) l.push(300 + k * 450); PGMusic.followBeats(l, { accents: [0, 0, 1, 0, 0, 0] }); }); await p.waitForTimeout(1500); const s = await st(p); assert(s.playing && s.following && s.at > 1 && s.at < 5, JSON.stringify(s));
      await p.waitForTimeout(1800); assert.strictEqual((await st(p)).playing, false, 'over after the last beat'); await p.evaluate(() => PGMusic.followBeats(null)); await wait(p, () => PGMusic.state().playing);
    },
    async 'the settings sheet of a real game gets a Music row that works'() {
      const p = await open('/games/bumpisland/'); await p.evaluate(() => { PGMusic.adopt(KIT.P); PGMusic.addRow(document.querySelector('.kit-card')); PGMusic.addRow(document.querySelector('.kit-card')); });
      await p.click('#btnSet'); assert.deepStrictEqual(await p.$$eval('.kit-row', r => r.map(x => x.innerText.replace(/\s+/g, ' ').trim())), ['Music On', 'Effects On', 'Vibration On']);
      await p.click('[data-k="music"]'); await p.click('[data-k="sound"]'); assert.deepStrictEqual(await p.evaluate(() => PGMusic.get()), { music: false, effects: false, vibration: true }); assert.strictEqual(await p.innerText('[data-k="music"]'), 'Off');
      await p.reload(); await p.addScriptTag({ path: MUSIC }); assert.deepStrictEqual(await p.evaluate(() => PGMusic.get()), { music: false, effects: false, vibration: true }, 'kept after a reload');
    },
    async 'every effect makes a sound that is neither silent nor broken'() {
      const p = await open('/AGENTS.md'), out = await p.evaluate(async () => { const r = {}; for (const k of Object.keys(PGMusic.sfx)) { const b = await PGMusic.render(null, { seconds: 2.5, fx: E => { const h = k === 'step' ? E.step('stone', 0) : E[k](k === 'whistle' || k === 'drumroll' ? 1 : .8); if (h && h.set) h.set(.8); } }); let m = 0; for (const x of b.getChannelData(0)) m = Math.max(m, Math.abs(x)) || (Number.isFinite(x) ? m : 99); r[k] = +m.toFixed(3); } return r; });
      Object.entries(out).forEach(([k, m]) => assert(m > .03 && m < .98, k + ' peaks at ' + m)); console.log('     ', Object.entries(out).map(x => x.join(' ')).join(', '));
    }
  };
  const names = await (async () => { const p = await open('/AGENTS.md'); return p.evaluate(() => Object.keys(PGMusic.TRACKS)); })();
  [0, 1, 2].forEach(g => { jobs['tunes, part ' + (g + 1) + ': heard, not clipped, and the tense layer adds something'] = async () => {
    const p = await open('/AGENTS.md'); for (const n of names.filter((_, i) => i % 3 === g)) { const r = await p.evaluate(async n => { const f = async tense => { const b = await PGMusic.render(n, { seconds: 10, tense }), d = b.getChannelData(0); let m = 0, s = 0; for (const x of d) { m = Math.max(m, Math.abs(x)); s += x * x; } return { m, r: Math.sqrt(s / d.length) }; }; return [await f(false), await f(true)]; }, n);
      assert(r[0].r > .012 && r[0].r < .1 && r[1].m < .98 && r[1].r > r[0].r && r[1].r < r[0].r * 2.2, n + ' ' + JSON.stringify(r)); } }; });
  { // alone, so that nothing else slows it: making the instruments and the early effects must not freeze the page
    const p = await open('/AGENTS.md'); await p.evaluate(() => { PGMusic.use('bumpisland', { effects: ['cheer', 'ooh', 'win', 'coin'] }); window.__gap = 0; let l = performance.now(); setInterval(() => { const n = performance.now(); __gap = Math.max(__gap, n - l); l = n; }, 5); });
    await p.mouse.click(200, 400); await wait(p, () => PGMusic.state().playing); await p.waitForTimeout(2500); const g = await p.evaluate(() => __gap), t = await p.evaluate(() => { const t = performance.now(); PGMusic.sfx.win(); PGMusic.sfx.cheer(1); return performance.now() - t; });
    if (g > 120 || t > 25) errs.push('too slow: longest pause ' + Math.round(g) + ' ms, a fanfare took ' + Math.round(t) + ' ms to start'); else console.log('ok   never freezes the page: longest pause', Math.round(g), 'ms, fanfare and cheer start in', Math.round(t), 'ms'); await p.close();
  }
  const res = await Promise.all(Object.entries(jobs).map(async ([k, f]) => { try { await f(); console.log('ok  ', k); return 0; } catch (e) { console.log('FAIL', k, '\n     ', e.message); return 1; } }));
  await br.close(); if (errs.length) console.log('page errors:', errs); const bad = res.reduce((a, b) => a + b, 0) + errs.length; console.log(bad ? 'music ui: ' + bad + ' failed' : 'music ui ok'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
