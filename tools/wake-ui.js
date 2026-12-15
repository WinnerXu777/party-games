/* The room server on a free host sleeps when nobody is playing. The lobby must say so, and keep trying on its own.
     PORT=8791 node server/server.js &      NODE_PATH=$(npm root -g) node tools/wake-ui.js
   Simulates a slow server and a server that refuses the first few tries. Exits non-zero on any failed check. */
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
(async () => {
  const br = await chromium.launch();
  { // 1. a slow first answer: say what is happening
    const p = await (await br.newContext({ viewport: { width: 390, height: 844 } })).newPage(); let n = 0;
    await p.route('**/api/health', async r => { if (n++ < 1) await new Promise(s => setTimeout(s, 6000)); await r.continue(); });
    await p.goto(B + '/lobby/'); await p.waitForTimeout(4200);
    const t = await p.locator('#app').innerText(); assert(/Waking the game server/i.test(t), 'slow server: lobby says it is waking the server. Saw: ' + t.slice(0, 120));
    assert(/minute/i.test(t), 'slow server: says it can take up to a minute');
    await p.waitForSelector('[data-a="create"]', { timeout: 15000 });
    assert(!/Waking/.test(await p.locator('#app').innerText()), 'the waking message goes away once the server answers'); await p.close();
  }
  { // 2. the first tries fail outright: keep trying without a tap
    const p = await (await br.newContext({ viewport: { width: 390, height: 844 } })).newPage(); let n = 0;
    await p.route('**/api/health', r => (n++ < 4 ? r.abort('failed') : r.continue()));
    await p.goto(B + '/lobby/'); await p.waitForSelector('[data-a="create"]', { timeout: 25000 });
    assert(n >= 5, 'it retried by itself (' + n + ' health requests)'); await p.close();
  }
  { // 3. a server that never answers: after a while, give up kindly and offer a retry button
    const p = await (await br.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    await p.route('**/api/health', r => r.abort('failed'));
    await p.goto(B + '/lobby/'); await p.waitForSelector('[data-a="recheck"]', { timeout: 45000 });
    assert(/Passing one phone around still works/.test(await p.locator('#app').innerText()), 'gives up kindly and says pass-the-phone still works'); await p.close();
  }
  console.log('wake ui ok'); await br.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
