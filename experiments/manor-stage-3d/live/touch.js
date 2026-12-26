// Touching the things of a room: tap one, see its name and what can be done with it. A demonstration for the walk page, driven by objects.json only
// (docs/manor-horror/objects.md); the game has its own rules, and decides on the server what may happen.
//
//   const T = await touching({ room, url: 'data/objects.json', view, floor, night });   T.tap(camera, x, y)      x and y from -1 to 1
const SAY = { open: ['Open', '打开'], shut: ['Close', '关上'], move: ['Move', '移动'], back: ['Move back', '移回'], strike: ['Strike', '敲'], light: ['Light', '点亮'], out: ['Put out', '熄灭'], take: ['Take', '拿走'], break: ['Break', '打碎'] };
const CSS = '#touch{position:absolute;left:0;right:0;bottom:calc(64px + env(safe-area-inset-bottom));display:none;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;padding:0 12px;pointer-events:none;font:500 17px/1.3 "Alegreya Sans",system-ui,sans-serif;color:#ece4d4}#touch span{background:#0b1019d9;padding:10px 14px;border-radius:6px}#touch button{pointer-events:auto;font:inherit;color:inherit;min-height:44px;padding:8px 16px;border-radius:6px;border:1px solid #5b4a35;background:#2a1c14e6;cursor:pointer}#touch button.all{background:#0b1019d9;border-color:#2a3344}';

export async function touching({ room, url, view, floor, night }) {
  const J = await (await fetch(url)).json(), byId = new Map(), byNode = new Map(), used = []; let now = null;
  for (const t of J.objects) { Object.assign(t, { open: new Set(), shifted: false, gone: false, broken: false, lit: false }); byId.set(t.id, t); for (const p of t.parts) if (room.part(p.node)) byNode.set(p.node, t); }
  const main = t => room.part(t.parts[0].node), swings = q => q.turn || q.slide, leaves = t => t.parts.filter(q => q.state === 'leaf' && swings(q)), poses = t => t.parts.filter(q => q.state !== 'leaf' && q.state !== 'flame' && swings(q)), changed = () => J.objects.some(t => t.open.size || t.shifted || t.gone || t.broken || t.lit);
  const go = (q, on, ms = q.ms || 900) => { const p = room.part(q.node); if (q.turn) p.turn(on ? q.turn : 0, ms); if (q.slide) p.slide(on ? 1 : 0, ms); };
  const first = t => Object.keys(t.needs?.open || {}).map(id => byId.get(id)).find(o => o && !o.gone);      // the box that lies on the lid
  const lamps = () => { const near = J.objects.filter(t => t.lit && !t.gone).map(t => ({ t, at: main(t).at })).sort((a, b) => Math.hypot(a.at.x - view.x, a.at.z + view.y) - Math.hypot(b.at.x - view.x, b.at.z + view.y)); room.others(near.slice(0, 4).map(({ t, at }) => ({ x: at.x, y: at.y + (t.light.strength < 0.3 ? 0.22 : -0.1), z: at.z, w: t.light.strength }))); };
  const actions = (t, node) => {
    if (t.gone || t.broken) return []; const a = [], L = leaves(t), own = L.find(q => q.node === node);
    if (L.length) a.push((own ? t.open.has(own.node) : t.open.size) ? 'shut' : first(t) ? 'first' : 'open'); if (t.can.includes('move')) { if (poses(t).length || !t.on) a.push(t.shifted ? 'back' : 'move'); else if (!t.can.includes('lift')) a.push('take'); } if (t.can.includes('strike') && poses(t).length) a.push('strike');
    if (t.can.includes('light') && night) a.push(t.lit ? 'out' : 'light'); if (t.can.includes('lift') && !t.lit) a.push('take'); if (t.can.includes('break') && (t.shards || t.parts.length > 1)) a.push('break'); return a;
  };
  const act = (t, what, node) => {
    const p = main(t), L = leaves(t), own = L.find(q => q.node === node);
    if (what === 'first') { const o = first(t); o.gone = true; main(o).show(false); }
    if (what === 'open' || what === 'shut') for (const q of own ? [own] : L) { go(q, what === 'open'); t.open[what === 'open' ? 'add' : 'delete'](q.node); }
    if (what === 'move' || what === 'back') { t.shifted = what === 'move'; const P = poses(t); if (P.length) P.forEach(q => go(q, t.shifted)); else if (t.shifted) { const at = p.at, x = at.x - view.x, z = at.z + view.y, d = Math.hypot(x, z) || 1; p.move(0.3 * x / d, 0, 0.3 * z / d, 700); } else p.move(0, 0, 0, 700); }      // pushed away from you
    if (what === 'strike') for (const q of poses(t)) [1, -0.7, 0.45, -0.25, 0.1, 0].forEach((k, i) => setTimeout(() => room.part(q.node).turn(q.turn * k, 260), i * 260));
    if (what === 'light' || what === 'out') { t.lit = what === 'light'; p.glow(t.lit ? t.light.glow : 0, 400); lamps(); }
    if (what === 'take') { t.gone = true; p.show(false); }
    if (what === 'break') {
      t.broken = true; if (!t.shards) { for (const q of t.parts) if (q.state === 'whole') room.part(q.node).show(!!q.shown?.includes('broken')); return; }
      const at = p.at, o = t.on && byId.get(t.on), c = o ? main(o).at : at, away = o ? Math.max(o.size[0], o.size[1]) / 2 + 0.2 : 0.2, far = Math.hypot(at.x - view.x, at.z + view.y) || 1; let k = 0; while (k < far - 0.45 && Math.max(Math.abs(at.x + (view.x - at.x) * k / far - c.x), Math.abs(at.z + (-view.y - at.z) * k / far - c.z)) < away) k += 0.05;      // it falls on your side of the table
      const id = t.shards.find(s => !used.includes(s)) || t.shards[0], s = room.part(id), h = s.spec.pivot, x = at.x + (view.x - at.x) * k / far, z = at.z + (-view.y - at.z) * k / far; used.push(id); p.show(false); s.move(x - h[0], floor(x, -z), z - h[2]).show(true);
    }
  };
  const reset = () => { for (const t of J.objects) { for (const q of t.parts) { const p = room.part(q.node); if (!p) continue; p.home(q.shown?.includes('broken') || t.broken ? 0 : 600); p.show(!q.shown?.includes('broken')); p.glow(0); } t.open.clear(); t.shifted = t.gone = t.broken = t.lit = false; } for (const id of used.splice(0)) room.part(id).home().show(false); room.others([]); };

  const style = document.createElement('style'); style.textContent = CSS; document.head.append(style); const box = document.createElement('div'); box.id = 'touch'; (document.getElementById('live') || document.body).append(box);
  const button = (words, cls, f) => { const b = document.createElement('button'); b.textContent = words; b.className = cls; b.onclick = f; box.append(b); };
  const show = (note = '') => {
    box.textContent = ''; const what = document.createElement('span'); if (now) what.textContent = `${now.t.name[0][0].toUpperCase()}${now.t.name[0].slice(1)} ${now.t.name[1]}`; if (note) what.textContent = note; if (now || note) box.append(what);
    if (now && !note) for (const a of actions(now.t, now.node)) button(a === 'first' ? 'Take the box off first 先拿下箱子' : SAY[a].join(' '), '', () => { act(now.t, a, now.node); if (now.t.gone || now.t.broken) now = null; show(); });
    if (changed()) button('Put everything back', 'all', () => { reset(); now = null; show(); }); box.style.display = box.children.length ? 'flex' : 'none';
  };
  return { list: J.objects, get: id => byId.get(id), actions, act, reset, lamps, tap(camera, x, y) { const hit = room.pick(camera, x, y), id = hit.part?.id, t = id && byNode.get(id); now = t && hit.far < 3.4 ? { t, node: id } : null; show(t && !now ? 'Come closer' : ''); return now && [t.id, id, hit.far]; } };
}
