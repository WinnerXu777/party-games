// Where worlds are kept while nobody is in them. Files here; a database only has to offer the same functions:
//   open(); close(); town(id, usable) -> object or null; put(id, rules, town?); list() -> [rules]; remove(id). The database is in pgstore.js
// Who may enter (rules) changes often and is small; the town is big and is kept three times, the newest last.
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises'; import { gunzip as gu } from 'node:zlib'; import { squeeze } from './squeeze.js'; import { promisify } from 'node:util'; import { join } from 'node:path';
const gunzip = promisify(gu), OK = /^[a-z0-9]{6,32}$/;
export class FileStore {
  constructor(dir, keep = 3) { this.dir = dir; this.keep = keep; this.queue = new Map(); this.n = 0; }
  async open() { return this; } async close() { await Promise.allSettled([...this.queue.values()]); }
  path(id, f = '') { if (!OK.test(id)) throw new Error('not the name of a world'); return join(this.dir, id, f); }
  async write(file, data) { const part = `${file}.${++this.n}.part`; await writeFile(part, data); await rename(part, file); }
  /** one after the other for each world, so that an older save never lands on a newer one */
  put(id, rules, town = null) { const text = JSON.stringify(rules), big = town && JSON.stringify(town), go = async () => { await mkdir(this.path(id), { recursive: true }); if (big) { const old = await this.saves(id), n = (old.at(-1) || 0) + 1; await this.write(this.path(id, `town-${n}.gz`), await squeeze(big)); for (const k of old.slice(0, Math.max(0, old.length + 1 - this.keep))) await rm(this.path(id, `town-${k}.gz`), { force: true }); } await this.write(this.path(id, 'rules.json'), text); }; const p = (this.queue.get(id) || Promise.resolve()).catch(() => {}).then(go); this.queue.set(id, p); return p; }
  async saves(id) { return (await readdir(this.path(id)).catch(() => [])).map(f => +(/^town-(\d+)\.gz$/.exec(f)?.[1] || 0)).filter(Boolean).sort((a, b) => a - b); }
  async rules(id) { try { return JSON.parse(await readFile(this.path(id, 'rules.json'), 'utf8')); } catch { return null; } }
  /** the newest save that can be read. `usable` may refuse one, then the one before is tried */
  async town(id, usable = x => x) { await this.queue.get(id)?.catch(() => {}); for (const n of (await this.saves(id)).reverse()) try { return usable(JSON.parse(await gunzip(await readFile(this.path(id, `town-${n}.gz`))))); } catch (e) { console.error(`world ${id}, save ${n} cannot be used: ${e.message}`); } return null; }
  async list() { const out = []; for (const id of await readdir(this.dir).catch(() => [])) if (OK.test(id)) { const r = await this.rules(id); if (r) out.push(r); } return out; }
  async remove(id) { await this.queue.get(id)?.catch(() => {}); this.queue.delete(id); await rm(this.path(id), { recursive: true, force: true }); }
}
