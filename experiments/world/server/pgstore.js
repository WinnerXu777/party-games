// The same store in a Postgres database (Neon), for a server whose disk is wiped when it sleeps. Same functions as FileStore.
// Two servers can be up for a moment, while a new version takes over. Only the one that holds the lease may write, so an old one can never undo what a new one saved.
import pg from 'pg'; import { randomBytes } from 'node:crypto'; import { gunzip as gu } from 'node:zlib'; import { squeeze } from './squeeze.js'; import { promisify } from 'node:util';
const gunzip = promisify(gu), wait = ms => new Promise(r => setTimeout(r, ms));
export class PgStore {
  constructor(url, keep = 3) {
    // some addresses ask for sslmode=require or channel_binding, which this driver reads differently from others; a server on another machine is always checked
    const u = new URL(url), local = ['localhost', '127.0.0.1', '/'].includes(u.hostname || '/'); u.search = ''; this.keep = keep; this.me = randomBytes(8).toString('hex'); this.queue = new Map(); this.big = new Map();
    this.pool = new pg.Pool({ connectionString: u.href, ssl: local ? false : { rejectUnauthorized: true }, max: 3, idleTimeoutMillis: 10e3, connectionTimeoutMillis: 20e3 }); this.pool.on('error', e => console.error('database', e.message));
  }
  /** makes the tables and waits until the server before this one has saved everything and let go; one that says nothing for `patience` is taken for dead */
  async open(patience = 35e3) {
    await this.pool.query('create table if not exists worlds (id text primary key, rules jsonb not null, changed timestamptz not null default now()); create table if not exists towns (world text not null references worlds on delete cascade, n bigint not null, data bytea not null, made timestamptz not null default now(), primary key (world, n)); create table if not exists lease (one boolean primary key default true check (one), holder text)');
    await this.pool.query('insert into lease (one, holder) values (true, null) on conflict do nothing'); const end = Date.now() + patience; let before; for (;;) { const r = await this.pool.query('update lease set holder = $1 where holder is null returning 1', [this.me]); if (r.rowCount) return this; before = (await this.pool.query('select holder from lease')).rows[0].holder; if (Date.now() > end) break; await wait(700); }
    const r = await this.pool.query('update lease set holder = $1 where holder is not distinct from $2 returning 1', [this.me, before]); if (!r.rowCount) return this.open(patience); console.log('the server before this one did not say goodbye'); return this;
  }
  async mine(f) { const c = await this.pool.connect(); try { await c.query('begin'); const r = await c.query('select 1 from lease where holder = $1 for share', [this.me]); if (!r.rowCount) throw new Error('another server has taken over'); const out = await f(c); await c.query('commit'); return out; } catch (e) { await c.query('rollback').catch(() => {}); throw e; } finally { c.release(); } }
  put(id, rules, town = null) {
    const text = JSON.stringify(rules), big = town && JSON.stringify(town), go = async () => { const data = big && await squeeze(big); let left = 3; for (;;) try { return await this.mine(async c => { await c.query('insert into worlds (id, rules) values ($1, $2) on conflict (id) do update set rules = $2, changed = now()', [id, text]); if (!data) return; await c.query('insert into towns (world, n, data) values ($1, (select coalesce(max(n), 0) + 1 from towns where world = $1), $2)', [id, data]); await c.query('delete from towns where world = $1 and n <= (select max(n) from towns where world = $1) - $2', [id, this.keep]); }); } catch (e) { if (--left <= 0 || /taken over/.test(e.message)) throw e; await wait(1500); } };
    const p = (this.queue.get(id) || Promise.resolve()).catch(() => {}).then(go); this.queue.set(id, p); return p;
  }
  async town(id, usable = x => x) { await this.queue.get(id)?.catch(() => {}); for (const { n } of (await this.pool.query('select n from towns where world = $1 order by n desc', [id])).rows) try { const r = await this.pool.query('select data from towns where world = $1 and n = $2', [id, n]); return usable(JSON.parse(await gunzip(r.rows[0].data))); } catch (e) { console.error(`world ${id}, save ${n} cannot be used: ${e.message}`); } return null; }
  async list() { return (await this.pool.query('select rules from worlds')).rows.map(r => r.rules); }
  async remove(id) { await this.queue.get(id)?.catch(() => {}); this.queue.delete(id); await this.mine(c => c.query('delete from worlds where id = $1', [id])); }
  async close() { await Promise.allSettled([...this.queue.values()]); await this.pool.query('update lease set holder = null where holder = $1', [this.me]).catch(e => console.error('lease', e.message)); await this.pool.end(); }
}
