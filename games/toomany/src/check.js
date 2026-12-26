// The check page (?check): one phone, nobody else, one room per tap. Each room is loaded and stood in for some seconds before the next can be asked for, and "Stop" gives everything back at once.
// So a phone that cannot carry the manor fails at a known, small step. The server's log gets one line for each room, with the pictures per second.
export const checking = new URLSearchParams(location.search).has('check');
const SPOT = { courtyard: [0, -9, 0], garden: [15, 1.8, 1.57], hall: [35, 1.8, 1.57], house: [0, 15, 0], counting: [44, 13.4, -1], grotto: [51, 8.5, 1.4], apothecary: [50.3, 15.6, 0.4], cellar: [0, 67.9, 1.5] }, ORDER = Object.keys(SPOT);
const wait = ms => new Promise(r => setTimeout(r, ms)), tell = what => { try { fetch('/api/toomany-check/' + what, { method: 'POST', keepalive: true }).catch(() => {}); } catch { /* only a note */ } };
/* go(place) puts the player there; further(gate) loads the other rooms, asking gate(word) before each; stop() gives the picture up */
export async function check({ T, name, go, further, stop }) {
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;z-index:30;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));background:#140d0bee;border:1px solid #6b4a2c;border-radius:14px;padding:14px;text-align:center;font-size:17px;line-height:1.4'; document.body.appendChild(box); let n = 0, over = false;
  const show = (text, next) => { box.innerHTML = '<p style="margin:0 0 10px"></p>'; box.firstChild.textContent = text; const add = (word, f, main) => { const b = document.createElement('button'); b.className = main ? 'btn main' : 'btn'; b.textContent = word; b.style.margin = '4px'; b.onclick = f; box.appendChild(b); }; if (next) add(next[0], next[1], true); if (!over && n < ORDER.length) add(T('checkStop'), () => { over = true; tell('stopped-' + ORDER[n]); stop(); show(T('checkStopped')); }); };
  const pace = async ms => { let k = 0, on = true; const f = () => { if (on) { k++; requestAnimationFrame(f); } }; requestAnimationFrame(f); await wait(ms); on = false; return Math.round(k / ms * 1000); };
  const stand = async word => { show(T('checkLook', { n: n + 1, of: ORDER.length, name: name(word) })); const [x, y, a] = SPOT[word]; go({ x, y, a }); await wait(2500); const fps = await pace(3500); if (!over) tell(`${n + 1}-${word}-fps${fps}`); return fps; };
  const ask = (word, fps) => new Promise(yes => { if (!over) show(T('checkNext', { n: n + 1, of: ORDER.length, name: name(ORDER[n]), fps }), [T('checkGo', { name: name(word) }), () => { n++; show(T('checkLoad', { name: name(word) })); yes(); }]); });      // after Stop it is never answered, so nothing more is loaded
  await ask('garden', await stand('courtyard')); let first = true;
  await further(async word => { if (first) { first = false; return; } const fps = await stand(ORDER[n]); if (word !== 'all-rooms') await ask(word, fps); });
  if (!over) { n = ORDER.length; tell('all-done'); show(T('checkDone')); }
}
