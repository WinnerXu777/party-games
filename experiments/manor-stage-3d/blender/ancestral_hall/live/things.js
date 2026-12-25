// What a player can do with the things of the hall, driven by objects.json and by the states that live.js keeps (`room.set(thing, value, ms)`).
// It answers the same calls as the Counting House's things.js, so one page or game can use either room:
//
//   const T = await things(room, 'data/objects.json');   const t = T.of(part);   T.actions(t, part) -> ['open', 'take', ...];   T.act(t, 'open', part)
//
// Lit flames shine by themselves (`part.glow`) and T.lights(x, y, z) gives the nearest four as light for `room.others`.
export async function things(room, url) {
  const J = await (await fetch(url)).json(), byId = new Map(J.objects.map(t => [t.id, t])), all = new Map(), gone = new Set(), now = t => room.states.get(t.id) || {};
  for (const p of room.parts.values()) { if (!all.has(p.spec.thing)) all.set(p.spec.thing, []); all.get(p.spec.thing).push(p); }
  const mine = t => all.get(t.id) || [], ms = t => Math.max(0, ...(t.parts || []).map(p => p.ms || 0)), there = p => !p.spec.shown || p.spec.shown.every(v => Object.values(now(byId.get(p.spec.thing))).map(String).includes(v));
  const burns = t => now(t).flame === 'lit' && now(t).whole !== 'broken' && !gone.has(t.id), glow = t => { if (now(t).flame) for (const p of mine(t)) if (p.state.glow !== (burns(t) ? 1.6 : 0)) p.glow(burns(t) ? 1.6 : 0); };
  const along = p => [p, ...p.load.flatMap(along)];                    // a thing takes along what lies on it
  const set = (t, v, quick) => { room.set(t.id, v, quick ? 0 : ms(t)); glow(t); }, values = t => { const s = new Set(); for (const p of t.parts || []) if ((p.state || '') === 'pose') { if (p.poses) Object.keys(p.poses).forEach(v => s.add(v)); else ['0', '1'].forEach(v => s.add(v)); } return [...s].sort(); };
  const missing = (t, v) => Object.entries((t.needs || {})[v] || {}).filter(([id, want]) => !Object.values(now(byId.get(id))).includes(want)).map(([id, want]) => `${byId.get(id).name[0]} ${want}`);
  const T = {
    list: J.objects, of: part => part && byId.get(part.spec.thing), get: id => byId.get(id), now, missing,
    next(t, what) { return what === 'move' ? (v => v[(v.indexOf(String(now(t).pose)) + 1) % v.length])(values(t)) : { open: 'open', shut: 'shut', break: 'broken', mend: 'whole', light: 'lit', 'put out': 'out' }[what]; },
    actions(t) {
      if (gone.has(t.id) || !room.states.has(t.id)) return []; const n = now(t); if (n.whole === 'broken') return ['mend', ...(n.leaf ? [n.leaf === 'open' ? 'shut' : 'open'] : [])];
      return [...(n.leaf ? [n.leaf === 'open' ? 'shut' : 'open'] : []), ...(values(t).length ? ['move'] : []), ...(n.flame ? [n.flame === 'lit' ? 'put out' : 'light'] : []), ...(t.can.includes('lift') ? ['take'] : []), ...(t.can.includes('break') ? ['break'] : [])];
    },
    act(t, what) {
      if (what === 'take') { gone.add(t.id); for (const p of mine(t).flatMap(along)) p.show(false); glow(t); return; }
      if (what === 'put') { gone.delete(t.id); for (const p of mine(t).flatMap(along)) if (!gone.has(p.spec.thing)) p.show(there(p)); glow(t); return; }
      set(t, T.next(t, what));
    },
    start(flames = 'out') { for (const t of J.objects) if (now(t).flame) set(t, flames || now(t).flame, true); },
    lights(x, y, z) { return J.objects.filter(t => t.light && burns(t)).map(t => ({ x: t.light.at[0], y: t.light.at[2] + 0.02, z: -t.light.at[1], w: Math.min(0.26, 0.03 + t.light.watts * 0.0075) })).sort((a, b) => Math.hypot(a.x - x, a.y - y, a.z - z) - Math.hypot(b.x - x, b.y - y, b.z - z)).slice(0, 4); },
    blocked: t => typeof t.blocks === 'object' && !!(now(t).leaf === 'open' ? t.blocks.open : t.blocks.shut),
  };
  return T;
}
