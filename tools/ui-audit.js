/* UI audit: opens every playable game (or GAMES=a,b) in pass-the-phone mode at phone sizes, steps through its first screens, and reports
   what would stop someone playing: sideways scroll, controls covered by other things (fixed bars, other buttons), tiny touch targets,
   controls off-screen, console errors, images that fail to load. Writes screenshots and a JSON report to OUT (default /tmp/ui-audit).
     PORT=8791 node server/server.js &
     NODE_PATH=$(npm root -g) node tools/ui-audit.js                      (GAMES=minigolf,fence VIEWS=360x640,390x844 STEPS=6 OUT=dir)
   Findings are heuristics: look at the screenshots too. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const B = process.env.BASE || 'http://localhost:8791', OUT = process.env.OUT || '/tmp/ui-audit';
const VIEWS = (process.env.VIEWS || '360x640,390x844').split(',').map(s => s.split('x').map(Number));
const STEPS = +(process.env.STEPS || 6), ROOM = process.env.MODE === 'room';
const reg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'games.json'), 'utf8')).games.filter(g => g.status === 'playable' && !g.hidden);
const IDS = process.env.GAMES ? process.env.GAMES.split(',') : reg.map(g => g.id);
fs.mkdirSync(OUT, { recursive: true });

/* runs in the page: returns problems for the current screen */
function inspect(minTarget) {
  const out = [], vw = innerWidth, vh = innerHeight, de = document.documentElement;
  const name = e => (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') || e.tagName.toLowerCase();
  const label = e => ((e.getAttribute('aria-label') || e.innerText || e.value || e.title || '') + '').replace(/\s+/g, ' ').trim().slice(0, 28);
  if (de.scrollWidth > vw + 1) {
    let worst = null; document.querySelectorAll('body *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.right > vw + 1 && getComputedStyle(e).position !== 'fixed' && (!worst || r.right > worst.r)) worst = { r: r.right, n: name(e) }; });
    out.push({ k: 'sideways', d: 'page is ' + de.scrollWidth + 'px wide in ' + vw + 'px' + (worst ? '; widest ' + worst.n + ' ends at ' + Math.round(worst.r) : '') });
  }
  /* first screen: is the main action on screen, and not under a fixed bar, before anyone scrolls? */
  document.querySelectorAll('button.full,button.primary,button.big,button.cta,#btnPutt,#btnNext,#btnNextRound,#btnDone,#btnLock,#btnSubmit,#btnReady,#btnConfirm,#btnRoll,#btnPlay').forEach(e => {
    const cs = getComputedStyle(e), r = e.getBoundingClientRect(); if (cs.display === 'none' || cs.visibility === 'hidden' || r.width < 4 || e.disabled || e.id === 'btnStart') return;
    const t = document.elementFromPoint(Math.min(Math.max(r.x + r.width / 2, 1), vw - 1), Math.min(Math.max(r.y + r.height / 2, 1), vh - 1));
    const why = (() => { if (cs.position !== 'sticky') return ' [not sticky]'; let n = e.parentElement; while (n && n !== document.documentElement) { const c = getComputedStyle(n); if (/(hidden|auto|scroll)/.test(c.overflowX + c.overflowY)) return ' [sticky blocked by ' + name(n) + ' overflow ' + c.overflowX + '/' + c.overflowY + ']'; n = n.parentElement; } let t = e.parentElement; const tf = []; while (t && t !== document.documentElement) { const c = getComputedStyle(t); if (c.transform !== 'none' || c.contain !== 'none' || c.filter !== 'none' || c.willChange !== 'auto') tf.push(name(t) + ':' + (c.transform !== 'none' ? 'transform' : c.contain !== 'none' ? 'contain' : c.filter !== 'none' ? 'filter' : 'will-change')); t = t.parentElement; } const pr = e.parentElement.getBoundingClientRect(); return (tf.length ? ' [ancestor ' + tf.join(',') + ']' : '') + ' [sticky parent ' + name(e.parentElement) + ' spans ' + Math.round(pr.top) + '..' + Math.round(pr.bottom) + ']'; })();
    if (r.top > vh - 4) out.push({ k: 'belowfold', d: name(e) + ' "' + label(e) + '" starts at y=' + Math.round(r.top) + ' of ' + vh + why });
    else if (r.bottom > vh) out.push({ k: 'belowfold', d: name(e) + ' "' + label(e) + '" is cut off at the bottom (' + Math.round(r.bottom) + ' of ' + vh + ')' });
    else if (t && t !== e && !e.contains(t) && !t.contains(e)) out.push({ k: 'covered-first-screen', d: name(e) + ' "' + label(e) + '" is under ' + name(t) });
  });
  const sel = 'button,a[href],input:not([type=hidden]),select,textarea,[role=button],[role=slider],[tabindex="0"],summary,label[for]';
  const els = [...document.querySelectorAll(sel)].filter(e => { const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; });
  const seen = new Set();
  for (const e of els) {
    if (e.disabled && e.tagName === 'BUTTON') continue;
    const id = (name(e) + '|' + label(e)).replace(/\d+/g, '#'); if (seen.has(id)) continue; seen.add(id);
    const fixed = (function f(n) { while (n && n !== document.body) { if (getComputedStyle(n).position === 'fixed') return true; n = n.parentElement; } return false; })(e);
    if (!fixed) e.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = e.getBoundingClientRect(), small = e.type === 'range' ? Math.min(r.height) < 24 : (r.width < minTarget || r.height < minTarget);
    if (r.right > vw + 2 || r.left < -2) out.push({ k: 'offscreen', d: name(e) + ' "' + label(e) + '" spans ' + Math.round(r.left) + '..' + Math.round(r.right) });
    if (small && !(e.classList.contains('fld') || (e.tagName === 'LABEL' && !e.querySelector('input,select,textarea') === false)) && !(e.tagName === 'A' && e.closest('p,li,span') && !e.className)) out.push({ k: 'tiny', d: name(e) + ' "' + label(e) + '" ' + Math.round(r.width) + 'x' + Math.round(r.height) });
    /* covered: sample 5 points inside the visible part */
    const x0 = Math.max(r.left, 0), x1 = Math.min(r.right, vw), y0 = Math.max(r.top, 0), y1 = Math.min(r.bottom, vh);
    if (x1 - x0 < 2 || y1 - y0 < 2) { if (!fixed) out.push({ k: 'offscreen', d: name(e) + ' "' + label(e) + '" cannot be brought on screen' }); continue; }
    const pts = [[.5, .5], [.2, .5], [.8, .5], [.5, .2], [.5, .8]];
    let hit = 0, blocker = '';
    for (const [fx, fy] of pts) { const t = document.elementFromPoint(x0 + (x1 - x0) * fx, y0 + (y1 - y0) * fy); if (!t || t === e || e.contains(t) || t.contains(e) || (e.tagName === 'LABEL' && e.control && (t === e.control))) hit++; else blocker = blocker || name(t) + ' "' + label(t) + '"'; }
    if (hit < 3) out.push({ k: 'covered', d: name(e) + ' "' + label(e) + '" is under ' + blocker });
  }
  window.scrollTo(0, 0);
  return out;
}
const SKIP = /^(games|home|\?|⚙|settings|help|how to play|restart|new round|new game|exit|setup|leave|back|quit|close|mute|sound|music|haptic|language|中文|english|×|x)$|games$|^(←|‹|<)/i;
async function pickNext(p) {   /* choose one safe, enabled, visible button to advance the game */
  return p.evaluate(() => {
    const vis = e => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.visibility !== 'hidden' && cs.display !== 'none' && r.width > 4 && r.height > 4 && !e.disabled; };
    const ov = document.querySelector('.scrim:not([hidden]), .sheet-backdrop.open, [aria-modal=true].open'); if (ov) { const cb = [...ov.querySelectorAll('button')].find(vis); if (cb) { cb.setAttribute('data-audit-pick', '1'); return { sel: '[data-audit-pick]' }; } }
    const pri = ['#btnReady', '#btnStart', '#btnNext', '#btnNextRound', '#btnContinue', '#btnGo', '#btnPutt', '#btnReveal', '#btnDone', '#btnConfirm', '#btnSubmit', '#btnLock'];
    for (const s of pri) { const e = document.querySelector(s); if (e && vis(e)) return { sel: s, via: 'id' }; }
    const list = [...document.querySelectorAll('button,[role=button]')].filter(vis).filter(e => !e.closest('#rs-bar,.topbar,header,nav,[aria-modal=true]:not(.open):not(.show)'));
    const bad = /^(games|home|\?|⚙|settings|help|how to play|restart|new round|new game|exit|setup|leave|back|quit|close|mute|sound|music|language|中文|english|×|−|\+|undo|clear|skip)/i;
    const good = list.filter(e => !bad.test((e.innerText || e.getAttribute('aria-label') || '').trim()));
    const c = good.filter(e => /full|primary|cta|big|go|play|next|ready|ok|done|start|reveal|continue/i.test(e.className + ' ' + e.id + ' ' + e.innerText)).concat(good);
    if (!c.length) return null; const e = c[0]; const idx = list.indexOf(e); e.setAttribute('data-audit-pick', '1'); return { sel: '[data-audit-pick]', via: 'class' };
  });
}
(async () => {
  const br = await chromium.launch(), report = [];
  for (const [w, h] of VIEWS) for (const id of IDS) {
    const g = reg.find(x => x.id === id); if (!g) { console.log('unknown', id); continue; }
    if (ROOM && !(g.modes || []).includes('room')) continue;
    if (ROOM && !/room-shell/.test(fs.readFileSync(path.join(__dirname, '..', g.path, 'index.html'), 'utf8'))) { console.log(id.padEnd(12), 'no room page'); continue; }
    const c = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1, reducedMotion: 'reduce' }), p = await c.newPage();
    const errs = [], bad404 = [];
    p.on('pageerror', e => errs.push('pageerror: ' + String(e.message || e).slice(0, 160)));
    p.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource.*(404|400)/.test(m.text())) errs.push('console: ' + m.text().slice(0, 160)); });
    p.on('response', r => { if (r.status() >= 400 && !/favicon|available\.json/.test(r.url())) bad404.push(r.status() + ' ' + r.url().replace(B, '')); });
    p.on('dialog', d => d.accept().catch(() => {}));
    const rec = { id, view: w + 'x' + h + (ROOM ? ' room' : ''), screens: [], errs, bad404 };
    try {
      if (ROOM) {   /* host a room from the lobby, add a computer player (or a guest), start the game */
        await p.goto(B + '/lobby/'); await p.fill('[data-name]', 'Ann'); await p.click('[data-a=create]'); await p.waitForSelector('div.code');
        await p.click('.gc[data-id=' + id + ']');
        const need = Math.max(2, g.min || 2); let have = 1;
        const code = (await p.locator('.codebox .code').innerText()).replace(/\s/g, '');
        while (have < need) {
          if (await p.locator('[data-a=addbot]').count()) await p.click('[data-a=addbot]');
          else await p.evaluate(async ([code, n]) => { (window.__g = window.__g || []).push(await PartyGames.joinRoom({ server: location.origin, code, name: 'Guest' + n })); }, [code, have]);
          have++; await p.waitForFunction(n => document.querySelectorAll('.who').length >= n, have); await p.waitForTimeout(250);
        }
        await p.click('[data-a=start]'); await p.waitForURL(new RegExp('games/' + id)); await p.waitForTimeout(900);
      } else { await p.goto(B + '/' + g.path, { waitUntil: 'load', timeout: 15000 }); await p.waitForTimeout(500); }
      let sig = '';
      for (let s = 0; s <= STEPS; s++) {
        const txt = await p.evaluate(() => document.body.innerText.slice(0, 400));
        if (txt !== sig || s === 0) {
          sig = txt; const file = `${id}_${w}x${h}_${s}.png`;
          const finds = await p.evaluate(inspect, 44).catch(e => [{ k: 'audit-error', d: String(e).slice(0, 100) }]);
          await p.screenshot({ path: path.join(OUT, file) }).catch(() => {});
          const full = await p.evaluate(() => document.documentElement.scrollHeight);
          rec.screens.push({ step: s, file, pageH: full, finds, text: txt.replace(/\s+/g, ' ').slice(0, 80) });
        }
        if (s === STEPS) break;
        const pick = await pickNext(p); if (!pick) break;
        const before = await p.evaluate(() => document.body.innerText.length);
        await p.locator(pick.sel).first().click({ timeout: 2500 }).catch(async e => { rec.screens[rec.screens.length - 1].finds.push({ k: 'unclickable', d: pick.sel + ': ' + String(e.message).split('\n')[0].slice(0, 120) }); });
        await p.evaluate(() => document.querySelectorAll('[data-audit-pick]').forEach(e => e.removeAttribute('data-audit-pick')));
        await p.waitForTimeout(450);
      }
    } catch (e) { rec.fatal = String(e.message).split('\n')[0]; }
    report.push(rec);
    const n = rec.screens.reduce((a, s) => a + s.finds.length, 0);
    console.log(`${id.padEnd(12)} ${w}x${h}${ROOM ? ' room' : ''} screens=${rec.screens.length} finds=${n} errs=${errs.length} 404=${bad404.length}${rec.fatal ? ' FATAL ' + rec.fatal : ''}`);
    await c.close();
  }
  await br.close();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
