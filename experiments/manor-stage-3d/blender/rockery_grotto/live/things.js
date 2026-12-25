// What a player can do with the things of the grotto, driven by objects.json and by the states that live.js keeps (`room.set(thing, value, ms)`).
// It answers the same calls as the things.js of the Counting House and the Ancestral Hall, so one page or game can use any of the rooms:
//
//   const T = await things(room, 'data/objects.json');   const t = T.of(part);   T.actions(t) -> ['open', 'take', ...];   T.act(t, 'open')
//
// Lit flames shine by themselves (`part.glow`) and T.lights(x, y, z) gives the nearest four as light for `room.others`.
// New here: T.shove(t, dx, dz) for what stands loose and has no second place of its own (stools, river lamps); 'put back' brings it home.
export async function things(room, url) {
  const J = await (await fetch(url)).json(), byId = new Map(J.objects.map(t => [t.id, t])), all = new Map(), gone = new Set(), away = new Set(), now = t => room.states.get(t.id) || {};
  for (const p of room.parts.values()) { if (!all.has(p.spec.thing)) all.set(p.spec.thing, []); all.get(p.spec.thing).push(p); }
  const mine = t => all.get(t.id) || [], ms = t => Math.max(0, ...(t.parts || []).map(p => p.ms || 0)), there = p => !p.spec.shown || p.spec.shown.every(v => Object.values(now(byId.get(p.spec.thing))).map(String).includes(v));
  const flame = p => p.spec.state === 'flame' || !mine(byId.get(p.spec.thing)).some(q => q.spec.state === 'flame'), burns = t => now(t).flame === 'lit' && now(t).whole !== 'broken' && !gone.has(t.id), glow = t => { if (now(t).flame) for (const p of mine(t)) if (flame(p)) { const v = !burns(t) ? 0 : p.spec.state === 'flame' ? 1.6 : 0.22; if (p.state.glow !== v) p.glow(v); } };      // a flame, or the paper round it
  const along = p => [p, ...p.load.flatMap(along)];                    // a thing takes along what lies on it
  const set = (t, v, quick) => { room.set(t.id, v, quick ? 0 : ms(t)); glow(t); }, poses = t => (t.parts || []).some(p => p.state === 'pose'), loose = t => t.can.includes('move') && !poses(t);
  const missing = (t, v) => Object.entries((t.needs || {})[v] || {}).filter(([id, want]) => !Object.values(now(byId.get(id))).map(String).includes(want)).map(([id, want]) => `the ${byId.get(id).name[0]} has to be ${{ 0: 'in place', 1: 'off' }[want] || want}`);
  const T = {
    list: J.objects, of: part => part && byId.get(part.spec.thing), get: id => byId.get(id), now, missing, parts: mine, loose,
    next(t, what) { return what === 'move' || what === 'put back' ? (String(now(t).pose) === '1' ? '0' : '1') : { open: 'open', shut: 'shut', break: 'broken', mend: 'whole', light: 'lit', 'put out': 'out' }[what]; },
    actions(t) {
      if (gone.has(t.id) || !room.states.has(t.id)) return []; const n = now(t); if (n.whole === 'broken') return ['mend'];
      return [...(n.leaf ? [n.leaf === 'open' ? 'shut' : 'open'] : []), ...(poses(t) ? [String(n.pose) === '1' ? 'put back' : 'move'] : loose(t) ? [away.has(t.id) ? 'put back' : 'move'] : []), ...(n.flame ? [n.flame === 'lit' ? 'put out' : 'light'] : []), ...(t.can.includes('lift') ? ['take'] : []), ...(t.can.includes('break') ? ['break'] : [])];
    },
    act(t, what) {
      if (what === 'take') { gone.add(t.id); for (const p of mine(t).flatMap(along)) p.show(false); glow(t); return; }
      if (what === 'put') { gone.delete(t.id); for (const p of mine(t).flatMap(along)) if (!gone.has(p.spec.thing)) p.show(there(p)); glow(t); return; }
      if (loose(t) && what === 'put back') { T.shove(t, 0, 0); return; }
      set(t, T.next(t, what));
    },
    shove(t, dx, dz) { dx || dz ? away.add(t.id) : away.delete(t.id); for (const p of mine(t)) if (!p.under || p.under.spec.thing !== t.id) p.move(dx, 0, dz, 700); },
    shoved: t => away.has(t.id),
    start(flames = 'out') { for (const t of J.objects) if (now(t).flame) set(t, flames || now(t).flame, true); },
    lights(x, y, z) { return J.objects.filter(t => t.light && burns(t)).map(t => { const q = (mine(t).find(flame) || mine(t)[0]).at; return { x: q.x, y: q.y + 0.02, z: q.z, w: Math.min(0.26, 0.03 + t.light.watts * 0.0075) }; }).sort((a, b) => Math.hypot(a.x - x, a.y - y, a.z - z) - Math.hypot(b.x - x, b.y - y, b.z - z)).slice(0, 4); },
    blocked: t => typeof t.blocks === 'object' && !!t.blocks[now(t).leaf ?? now(t).pose],
  };
  return T;
}
