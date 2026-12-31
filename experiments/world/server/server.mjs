// node server/server.mjs: the world server. PORT, DATA (folder of the saves) or DATABASE_URL (Postgres), PEOPLE in a new town, PROXY=1 behind a proxy that names the caller.
// Keys and recovery codes come in headers and bodies, never in an address, because addresses end up in logs.
import http from 'node:http'; import { readdir, readFile } from 'node:fs/promises'; import { randomInt } from 'node:crypto'; import { promisify } from 'node:util'; import zlib from 'node:zlib'; import { VERSION } from '../save.js'; import { fileURLToPath } from 'node:url'; import { makeNet } from '../../daily-life/nav.js'; import { standing } from '../../daily-life/cities/ground.js'; import { plain } from '../../daily-life/cities/plain.js'; import { LivingTown } from '../living.js'; import { FileStore } from './store.js'; import { Worlds, Refused } from './worlds.js'; import { ground, frame, person, place, news } from './view.js';
const gunzip = promisify(zlib.gunzip), TOWNS = new URL('../towns/', import.meta.url), PAGE = new URL('./page/', import.meta.url), FILES = { '/': ['index.html', 'text/html'], '/page.js': ['page.js', 'text/javascript'], '/page.css': ['page.css', 'text/css'] };
const HEAD = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; img-src 'self' data:" };
/** a new town takes a slow server half a minute, so some are made while it is built (seeds.mjs). From the first moment each goes its own way */
async function grown(people) { const l = (await readdir(TOWNS).catch(() => [])).filter(f => f.startsWith(people + '-')); if (!l.length) return null; const d = JSON.parse(await gunzip(await readFile(new URL(l[randomInt(l.length)], TOWNS)))); if (d.v !== VERSION) return null; d.r = randomInt(1, 2 ** 32 - 1); d.eco.r = randomInt(1, 2 ** 32 - 1); return d; }
/** at most `max` tries in `ms` for each caller */
class Gate { constructor(max, ms) { this.max = max; this.ms = ms; this.m = new Map(); } over(who, n = 1) { const t = Date.now(); let e = this.m.get(who); if (!e || t > e.end) { if (this.m.size > 5000) for (const [k, v] of this.m) if (t > v.end) this.m.delete(k); this.m.set(who, e = { n: 0, end: t + this.ms }); } e.n += n; return e.n > this.max; } }
export async function serve({ port = 0, dir, store = new FileStore(dir), people = 460, rules = {}, proxy = false, now = Date.now, makes = 10 } = {}) {
  let base; const city = () => base ||= (() => { const c = plain(), net = makeNet({ ...standing(c), seeds: [c.start], box: c.box, wide: 0.24 }); return { ...c, net }; })(); city();
  const W = new Worlds({ store, city, grown: () => grown(people), build: era => new LivingTown(city(), era, { people, seed: 1 + Math.floor(Math.random() * 1e9), day: 100 }), rules, now }), codes = new Gate(12, 6e5), making = new Gate(makes, 36e5), asks = new Gate(600, 6e4);
  let ready = false; const who = req => proxy && String(req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || '').split(',').pop().trim() || req.socket.remoteAddress || '?', key = req => String(req.headers['x-key'] || '');
  const send = (res, status, o) => { const b = JSON.stringify(o); res.writeHead(status, { ...HEAD, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(b); };
  const body = async req => { let n = 0; const l = []; for await (const c of req) { n += c.length; if (n > 8192) throw new Refused(413, 'big', 'That is too long.'); l.push(c); } let o; try { o = JSON.parse(Buffer.concat(l).toString() || '{}'); } catch { throw new Refused(400, 'words', 'That could not be read.'); } if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Refused(400, 'words', 'That could not be read.'); return o; };
  /** a wrong code counts, a right one does not */
  const guess = async (ip, f) => { if (codes.over(ip, 0)) throw new Refused(429, 'slow', 'Too many wrong codes. Wait ten minutes and try again.'); try { return await f(); } catch (e) { if (e.why === 'code' || e.why === 'recovery') codes.over(ip); throw e; } };

  // ---- one open page: a stream of lines, each an event
  async function live(req, res, id) {
    let waiting = 0; const out = (event, data) => { if (res.writableEnded || res.destroyed) return; if (res.writableLength > 2e6) return res.destroy(); res.write(JSON.stringify([event, data]) + '\n'); if (event === 'out') res.end(); };
    const early = []; let open = false; const s = await W.enter(id, key(req), (e, d) => open ? out(e, d) : early.push([e, d])), T = s.live.T; if (req.destroyed || res.destroyed) return s.leave();
    res.writeHead(200, { ...HEAD, 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store, no-transform', 'X-Accel-Buffering': 'no' }); open = true; res.on('close', () => { clearInterval(beat); s.leave(); });
    const w = W.get(id), P = T.players; let last = [], me = '', rev = P.rev; const beat = setInterval(() => { if (s.page.closed) return clearInterval(beat); if (res.writableNeedDrain && ++waiting < 40) return; waiting = 0; if (s.live.goal) return out('catching', { from: s.live.from, now: T.t, to: s.live.goal, days: s.live.days }); if (rev !== P.rev) { rev = P.rev; last = []; out('town', ground(T, w)); } out('now', { ...frame(T, last), s: s.live.speed }); mine(); if (++n % 12 === 0) out('news', news(T)); }, 500); let n = 0; const mine = () => { const t = JSON.stringify(P.me(s.page.m.id)); if (t !== me) { me = t; out('me', JSON.parse(t)); } };
    out('town', ground(T, w)); out('world', W.view(id, s.page.m)); for (const e of early) out(...e); out('now', frame(T, last)); out('news', news(T));
  }
  async function answer(req, res) {
    const url = new URL(req.url, 'http://x'), p = url.pathname, m = req.method, ip = who(req); if (m === 'GET' && FILES[p]) { const [f, type] = FILES[p]; res.writeHead(200, { ...HEAD, 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-cache' }); return res.end(await readFile(new URL(f, PAGE))); }
    if (p === '/health') return send(res, 200, { ok: true, ready, worlds: W.all.size, awake: W.live.size }); if (!p.startsWith('/api/')) return send(res, 404, { why: 'nothing', say: 'There is nothing here.' }); if (!ready) throw new Refused(503, 'starting', 'The server is just waking up. Try again in a moment.'); if (asks.over(ip)) throw new Refused(429, 'slow', 'Too many requests. Wait a minute.');
    // a page of another site must not be able to act for somebody here
    if (m !== 'GET' && !/^application\/json/.test(req.headers['content-type'] || '')) throw new Refused(415, 'type', 'That could not be read.');
    if (m === 'POST') {
      const o = await body(req); if (p === '/api/worlds') { if (making.over(ip)) throw new Refused(429, 'slow', 'That is a lot of worlds. Wait an hour before you make another.'); return send(res, 201, await W.create(o.player, o.name)); }
      if (p === '/api/join') return send(res, 200, await guess(ip, () => W.join(o.code, o.player, [key(req), ...(Array.isArray(o.keys) ? o.keys.slice(0, 40) : [])].filter(k => k && typeof k === 'string')))); if (p === '/api/recover') return send(res, 200, await guess(ip, () => W.recover(o.recovery)));
      if (p === '/api/mine') return send(res, 200, (Array.isArray(o.worlds) ? o.worlds : []).slice(0, 40).map(w => { try { return W.view(String(w.id), W.who(String(w.id), String(w.key))); } catch (e) { if (!(e instanceof Refused)) throw e; return { id: String(w.id), gone: e.why, say: e.message }; } }));
      const q = /^\/api\/worlds\/([a-z0-9]{12})\/(settings|quit|delete|do)$/.exec(p); if (q) return send(res, 200, await (q[2] === 'do' ? W.do(q[1], key(req), o) : q[2] === 'settings' ? W.settings(q[1], key(req), o) : q[2] === 'quit' ? W.quit(q[1], key(req)) : W.remove(q[1], key(req))));
    }
    if (m === 'GET') { const q = /^\/api\/worlds\/([a-z0-9]{12})\/(live|person|place|loads)(?:\/(\d{1,5}))?$/.exec(p); if (q) { if (q[2] === 'live') return live(req, res, q[1]); const m = W.who(q[1], key(req)); const l = W.live.get(q[1]); if (!l || l.goal) throw new Refused(409, 'asleep', 'This world is not awake.'); const o = q[2] === 'person' ? person(l.T, +q[3], m.id) : q[2] === 'place' ? place(l.T, +q[3], m.id) : { loads: l.T.players.loads() }; return o ? send(res, 200, o) : send(res, 404, { why: 'nothing', say: 'There is nobody here.' }); } }
    return send(res, 404, { why: 'nothing', say: 'There is nothing here.' });
  }
  const server = http.createServer((req, res) => answer(req, res).catch(e => { if (!(e instanceof Refused)) console.error(req.method, req.url, e); if (res.headersSent) return res.destroy(); send(res, e.status || 500, { why: e.why || 'broken', say: e instanceof Refused ? e.message : 'Something went wrong on the server.' }); }));
  let t = performance.now(); const clock = setInterval(() => { const n = performance.now(); try { W.tick((n - t) / 1000); } catch (e) { console.error('tick', e); } t = n; }, 100);
  await new Promise((ok, bad) => { server.once('error', bad); server.listen(port, ok); });
  // it answers at once and lets nobody in until the server before it has saved
  const opened = store.open().then(() => W.start()).then(() => { ready = true; }); if (dir) await opened;
  /** saves every town before it stops */
  const stop = async () => { clearInterval(clock); ready = false; await opened.catch(() => {}); await W.stop(); await store.close(); server.closeAllConnections(); await new Promise(r => server.close(r)); };
  return { port: server.address().port, W, stop, opened };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const E = process.env, data = E.DATABASE_URL ? { store: new (await import('./pgstore.js')).PgStore(E.DATABASE_URL) } : { dir: E.DATA || fileURLToPath(new URL('../worlds', import.meta.url)) }, s = await serve({ ...data, port: +(E.PORT || 4300), people: +(E.PEOPLE || 460), proxy: E.PROXY === '1' }); console.log(`worlds on http://localhost:${s.port}, kept in ${E.DATABASE_URL ? 'a database' : 'files'}`); s.opened.then(() => console.log('ready'), e => { console.error('the saves cannot be reached:', e.message); process.exit(1); });
  let going = false; for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, async () => { if (going) return; going = true; try { await s.stop(); console.log('all worlds saved'); process.exit(0); } catch (e) { console.error(e); process.exit(1); } });
}
