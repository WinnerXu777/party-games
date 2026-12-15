/* Install and offline check:  PORT=8791 node server/server.js &   NODE_PATH=$(npm root -g) node tools/pwa-check.js
   A page you have opened once keeps working with no connection; room traffic is never cached; the site can be installed. */
const { chromium } = require('playwright'), assert = require('assert'), fs = require('fs'), path = require('path');
const B = process.env.BASE || 'http://localhost:8791';
(async () => {
  const br = await chromium.launch(), ctx = await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'allow' }), p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(B + '/'); await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller || navigator.serviceWorker.ready.then(() => true), null, { timeout: 15000 });
  await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
  const man = await p.evaluate(async () => { const l = document.querySelector('link[rel="manifest"]'); if (!l) return null; const r = await fetch(l.href); return { ok: r.ok, type: r.headers.get('content-type'), json: await r.json() }; });
  assert(man && man.ok, 'the page links a web app manifest'); assert(/json/.test(man.type), 'manifest is served as JSON, got ' + man.type);
  assert(man.json.display === 'standalone' && man.json.name && man.json.start_url, 'manifest has a name, a start page and standalone display');
  for (const sz of ['192x192', '512x512']) { const ic = man.json.icons.find(i => i.sizes === sz); assert(ic, 'icon ' + sz); const r = await p.evaluate(async u => (await fetch(u)).status, new URL(ic.src, B + '/').href); assert.strictEqual(r, 200, 'icon ' + sz + ' loads'); }
  assert(await p.evaluate(() => !!document.querySelector('meta[name="theme-color"]')), 'theme colour set');
  await p.goto(B + '/games/hex/'); await p.waitForTimeout(800); await p.goto(B + '/lobby/'); await p.waitForTimeout(800);
  await ctx.setOffline(true);
  await p.goto(B + '/games/hex/'); await p.waitForSelector('#btnStart', { timeout: 8000 }); assert(await p.locator('#btnStart').isVisible(), 'a game you opened before still opens with no connection');
  await p.click('#btnStart'); await p.waitForTimeout(600); assert(!(await p.locator('#btnStart').count()), 'and you can start playing it offline');
  const code = await p.evaluate(async () => { try { const r = await fetch('/api/health'); return 'cached:' + r.status; } catch (e) { return 'network-error'; } });
  assert.strictEqual(code, 'network-error', 'room traffic is never answered from the cache, got ' + code);
  await ctx.setOffline(false);
  await p.goto(B + '/lobby/'); await p.fill('[data-name]', 'Zed'); await p.click('[data-a="create"]'); await p.waitForSelector('.codebox .code', { timeout: 8000 });
  // An image replaced at the same address must reach an installed copy (local runs only: the test swaps a temporary file on disk).
  if (/localhost|127\.0\.0\.1/.test(B)) {
    const tmp = path.join(__dirname, '..', 'assets', 'icons', '_swr-test.png');
    const viaSW = () => p.evaluate(async () => (await (await fetch('/assets/icons/_swr-test.png')).text()));
    try {
      fs.writeFileSync(tmp, 'OLD-IMAGE'); assert.strictEqual(await viaSW(), 'OLD-IMAGE', 'first load of an image');
      fs.writeFileSync(tmp, 'NEW-IMAGE'); await viaSW(); await p.waitForTimeout(700);
      assert.strictEqual(await viaSW(), 'NEW-IMAGE', 'an image replaced on the server shows up on the next visit, not never');
    } finally { try { fs.unlinkSync(tmp); } catch (e) {} }
  }
  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('pwa ok'); await br.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
