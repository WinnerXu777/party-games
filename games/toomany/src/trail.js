// What a phone was doing when the browser closed the page. An iPhone does that without a word when a page takes too much memory, and then loads it again.
// The page writes down each step as it goes. If it was closed in the middle of one, the next start is lighter for a day: a coarser picture and smaller sheets (`light`), and the server's log gets one line with the step.
const KEY = 'toomany.step', LIGHT = 'toomany.light', DAY = 864e5, FRESH = 15 * 6e4;
const get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } }, set = (k, x) => { try { if (x === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(x)); } catch { /* private mode */ } };
const last = get(KEY), touch = matchMedia('(pointer:coarse)').matches; let now = null, over = false;
export const closed = touch && last && Date.now() - last.at < FRESH ? last.step : null; set(KEY, null);
if (closed) { set(LIGHT, Date.now()); try { fetch('/api/toomany-closed/' + encodeURIComponent(closed), { method: 'POST', keepalive: true }).catch(() => {}); } catch { /* it is only a note */ } }
export const light = touch && Date.now() - (get(LIGHT) || 0) < DAY;
/* what begins now, a short word. It stays written down until the next one, or until the page is left in the ordinary way */
export const step = word => { now = word; if (touch && !over && !document.hidden) set(KEY, { step: (light ? 'light-' : '') + word, at: Date.now() }); };
export const lighter = () => { if (touch) set(LIGHT, Date.now()); };                   // the picture was lost: the next start is lighter too
addEventListener('pagehide', () => { over = true; set(KEY, null); }); addEventListener('pageshow', () => { over = false; });
/* Only one page of the game may draw on a phone: two of them were too much for an iPhone. The newest one goes on, an older one gives its picture back (away). So does a page that the browser keeps for the "back" button, which starts again when it is shown */
export function only(away) {
  if (!touch) return Promise.resolve(); addEventListener('pagehide', e => { if (e.persisted) away(); }); addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  if (!window.BroadcastChannel) return Promise.resolve(); const id = Math.random(), line = new BroadcastChannel('toomany-page'); line.onmessage = e => { if (e.data !== id) { line.close(); set(KEY, null); over = true; away(); } }; line.postMessage(id); return new Promise(r => setTimeout(r, 400));
}
document.addEventListener('visibilitychange', () => (document.hidden ? set(KEY, null) : now && step(now)));      // a page in the background may be thrown away at any time: that says nothing
setInterval(() => { if (now) step(now); }, 60000);
