/* The site language switch, in a real browser at phone width:
     A. home page: Chinese when the browser says so, the switch works and is remembered, Word Ladder is hidden in Chinese and back in English,
        a game whose words are English only says so;
     B. lobby: Chinese labels, the series list leaves Word Ladder out, Odd One Out's "Words" option starts on the host's language;
     C. Odd One Out in a room: the table gets Chinese words and a Chinese room bar;
     D. Odd One Out passing one phone: setup and the first screens in Chinese, no sideways scroll.
   PORT=8791 BOT_DELAY_MS=100 node server/server.js &   NODE_PATH=$(npm root -g) node tools/lang-ui.js
   The server allows 120 requests a minute per address: leave a minute between runs of this and the other room checks. */
const openRoomPanel = async p => { if (!(await p.locator('#rs-panel:not([hidden])').count())) await p.click('#rs-pill'); };   // leave, scores and the skip vote live behind the room pill
const { chromium } = require('playwright'), assert = require('assert');
const B = process.env.BASE || 'http://localhost:8791';
const CJK = /[一-鿿]/, wide = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const english = t => (t.match(/[A-Za-z]{4,}/g) || []).filter(w => w !== w.toUpperCase());                  // long English words left on a Chinese screen
(async () => {
  const br = await chromium.launch(), errs = [], watch = p => { p.on('pageerror', e => errs.push(String(e))); return p; };
  const ctx = await br.newContext({ viewport: { width: 360, height: 740 }, locale: 'zh-CN' }), a = watch(await ctx.newPage());

  /* A */
  await a.goto(B + '/'); await a.waitForSelector('.g');
  assert.strictEqual(await a.evaluate(() => document.documentElement.lang), 'zh-Hans', 'html lang is zh-Hans');
  assert(CJK.test(await a.locator('.together b').innerText()), 'the Make a room button is Chinese by browser language');
  assert.strictEqual(await a.locator('.pg-lang [aria-pressed="true"]').innerText(), '中文', 'the switch shows 中文 pressed');
  const cards = await a.locator('.g').allInnerTexts();
  assert(!cards.some(t => /Word Ladder|单词天梯/.test(t)), 'Word Ladder is not offered in Chinese');
  assert(cards.some(t => /谁是异类/.test(t)), 'Odd One Out has its Chinese name');
  assert(cards.some(t => /词语仅限英文/.test(t)), 'a game with English-only words says so');
  const text = await a.evaluate(() => { const c = document.querySelector('.site').cloneNode(true); c.querySelectorAll('.art, .pg-lang, .sr').forEach(e => e.remove()); return c.textContent; });   // the titles drawn inside cover art stay English
  const left = english(text); assert(left.length === 0, 'English left on the Chinese home page: ' + left.join(', '));
  assert(await wide(a), 'no sideways scroll on the Chinese home page');
  await a.click('.pg-lang [data-lang="en"]');
  assert(/Make a room/.test(await a.locator('.together b').innerText()), 'English button after the switch');
  assert((await a.locator('.g').allInnerTexts()).some(t => /Word Ladder/.test(t)), 'Word Ladder comes back in English');
  await a.reload(); await a.waitForSelector('.g'); assert(/Make a room/.test(await a.locator('.together b').innerText()), 'English is remembered after a reload (beats the browser language)');
  await a.click('.pg-lang [data-lang="zh"]');
  console.log('A ok: home page language, Word Ladder hidden, remembered');

  /* B and C: lobby and a room of Odd One Out */
  await a.goto(B + '/lobby/'); await a.waitForSelector('[data-a="create"]');
  assert(CJK.test(await a.locator('[data-a="create"]').innerText()), 'the lobby is in Chinese (the choice carried over)');
  await a.fill('[data-name]', 'Hal'); await a.click('[data-a="create"]'); await a.waitForSelector('[data-a="botmenu"]');
  for (let i = 0; i < 2; i++) { await a.click('[data-a="botmenu"]'); await a.click('[data-a="addbot"][data-level="easy"]'); await a.waitForFunction(n => document.querySelectorAll('.who').length >= n, i + 2); }
  const cardsL = await a.locator('.gc').allInnerTexts();
  assert(!cardsL.some(t => /Word Ladder|单词天梯/.test(t)), 'the lobby does not offer Word Ladder in Chinese');
  await a.click('[data-a="tab"][data-v="series"]'); await a.click('[data-a="sr-mix"][data-v="own"]');
  assert(await a.locator('#series-panel').count(), 'the series panel is there');
  const pool = await a.locator('.pool').innerText(); assert(!/Word Ladder|单词天梯/.test(pool), 'the series list leaves Word Ladder out');
  const lobbyLeft = english((await a.locator('#app').innerText()).replace(/Hal|Pixel|Biscuit|Comet|Plus/g, '')); assert(lobbyLeft.length === 0, 'English left in the lobby: ' + lobbyLeft.join(', '));
  assert(await wide(a), 'no sideways scroll in the Chinese lobby');
  await a.click('[data-a="tab"][data-v="one"]'); await a.click('.gc[data-id="odd"]'); await a.click('[data-a="opts"]'); await a.waitForSelector('select[data-opt="lang"]');
  assert.strictEqual(await a.locator('select[data-opt="lang"]').inputValue(), 'zh', 'the Words option starts on the host language');
  await a.click('#sheet [data-a="close"]'); await a.click('[data-a="start"]'); await a.waitForSelector('#rs-bar', { timeout: 8000 });
  await a.waitForSelector('#app .card, #app .casefile', { timeout: 8000 });
  assert(/[一-鿿]/.test(await a.locator('#rs-bar').innerText()), 'the room bar is in Chinese');
  const word = await a.locator('#secWord').innerText(); assert(CJK.test(word), 'the secret word is Chinese: ' + word);
  assert(await wide(a), 'no sideways scroll in the room');
  console.log('B, C ok: lobby and a Chinese room (' + word + ')');
  a.once('dialog', d => d.accept()); await openRoomPanel(a); await a.click('#rs-panel [data-rs="leave"]'); await new Promise(r => setTimeout(r, 1500));

  /* D: pass the phone */
  await a.goto(B + '/games/odd/'); await a.waitForSelector('#btnStart');
  assert(CJK.test(await a.locator('h1').innerText()), 'Odd One Out setup heading is Chinese');
  const setup = english((await a.locator('#app').innerText()).replace(/English/g, '')); assert(setup.length === 0, 'English left on the setup screen: ' + setup.join(', '));
  assert.strictEqual(await a.locator('#optLang').inputValue(), 'zh', 'the setup Words choice follows the site language');
  assert(await wide(a), 'no sideways scroll on the setup screen');
  await a.click('#btnStart'); await a.waitForSelector('#btnUnlock'); assert(CJK.test(await a.locator('#btnUnlock').innerText()), 'the pass-the-phone gate is Chinese');
  await a.click('#btnUnlock'); await a.click('#btnPeek'); const w2 = await a.locator('#secWord').innerText(); assert(CJK.test(w2), 'the dealt word is Chinese: ' + w2);
  const deal = english((await a.locator('#app').innerText())); assert(deal.length === 0, 'English left on the deal screen: ' + deal.join(', '));
  await a.click('#btnHelp'); assert(CJK.test(await a.locator('#helpBody').innerText()), 'How to Play is Chinese'); await a.click('#helpBody [data-close]');
  await a.click('#btnSettings'); await a.click('#settingsBody .pg-lang [data-lang="en"]');
  assert(/How to play|Hide Word|Hold or Tap/.test(await a.locator('#app').innerText() + await a.locator('#btnHelp').getAttribute('title')), 'switching to English inside the game page re-draws it');
  assert(/[a-z]/.test(await a.locator('#btnRestart').innerText()), 'settings sheet is English after the switch');
  console.log('D ok: Odd One Out passing one phone');

  assert.deepStrictEqual(errs, [], 'page errors: ' + errs.join(' | '));
  console.log('lang ui ok'); await br.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
