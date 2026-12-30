// Shapes the parts of the city away from the picture, so that walking stays smooth while a street gets its fine version.
import { collect, forget } from '../canal-street/kit.js';
import { notes, boat } from './kit.js';
import { figure } from './figures.js';
import { net } from './walk.js';
import { CHUNKS, BOATS } from './city.js';
/** the shapes of one piece as plain arrays, ready to be handed over */
const pack = made => Object.fromEntries(Object.entries(made.shapes).filter(([, m]) => m.f.length).map(([k, m]) => [k, { k: m.k, p: m.p.slice(0, m.k * 3), n: m.n.slice(0, m.k * 4), t: m.t.slice(0, m.k * 2), c: m.c.slice(0, m.k * 4), f: m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f) }]));
const piece = (i, near) => pack(collect(near, CHUNKS[i].seed, CHUNKS[i].make));
const ship = i => pack(collect(true, 80 + i, () => { const b = BOATS[i]; boat(b.l, 1.35, { load: b.load }); }));
/** answers one question: what stands where (notes), a piece, or a boat */
export function answer({ what, i, near, spec, fine, goals }) {
  if (what === 'figure') return { m: figure(spec, fine) };
  if (what === 'ways') return net(notes, goals);
  if (what === 'notes') { forget(); notes.on = true; for (const c of CHUNKS) collect(false, c.seed, c.make); notes.on = false; return { ...notes }; }
  return what === 'boat' ? ship(i) : piece(i, near);
}
if (typeof document === 'undefined') self.onmessage = e => { const out = answer(e.data); self.postMessage({ id: e.data.id, out }, e.data.what === 'notes' ? [] : e.data.what === 'ways' ? [out.z.buffer, ...out.goals.map(g => g.way.buffer)] : Object.values(out).flatMap(m => [m.p.buffer, m.n.buffer, m.t.buffer, m.c.buffer, m.f.buffer, ...(m.q ? [m.q.buffer, m.j.buffer] : [])])); };
