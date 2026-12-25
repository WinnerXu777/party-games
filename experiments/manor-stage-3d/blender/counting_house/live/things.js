// What a player can do with the things of a room, driven by objects.json (docs/manor-horror/objects.md) and the parts of ../../../live/live.js.
//
//   const T = await things(room, 'data/objects.json');   const t = T.of(part);   T.actions(t, part) -> ['open', 'take', ...];   T.act(t, 'open', part)
//
// open/shut moves one leaf (the one touched, or all of them), move goes to the next position, break swaps the thing for its pieces, take makes it vanish, put brings it back.
const up = v => [v[0], v[2], -v[1]];                                  // objects.json has z up, three.js y up

export async function things(room, url) {
  const J = await (await fetch(url)).json(), byId = new Map(), byNode = new Map(), all = new Map();
  for (const t of J.objects) { byId.set(t.id, t); t.now = { open: new Set(), pose: 0, broken: false, gone: false, lit: false }; for (const p of t.parts || []) byNode.set(p.node, p); }
  for (const p of room.parts.values()) { const t = byId.get(p.spec.thing); if (t) { if (!all.has(t)) all.set(t, []); all.get(t).push(p); } }
  const leaves = t => (t.parts || []).filter(p => p.state === 'leaf'), poses = t => (t.parts || []).filter(p => p.state === 'pose'), flames = t => (t.parts || []).filter(p => p.state === 'flame'), pieces = t => new Set(t.broken || []);
  const burns = t => t.now.lit && !t.now.broken && !t.now.gone;       // what breaks or is taken away goes out
  const visible = t => { const lost = pieces(t), fire = new Set(flames(t).map(f => f.node)), only = new Set(t.whole || []); for (const p of all.get(t) || []) { const id = p.id; p.show(t.now.gone ? false : lost.has(id) ? t.now.broken : fire.has(id) ? burns(t) : t.now.broken ? only.size > 0 && !only.has(id) : true); if (fire.size) p.glow(burns(t) ? 0.5 : 0); } };
  const leaf = (t, q, on) => { const p = room.part(q.node); if (!p) return; t.now.open[on ? 'add' : 'delete'](q.node); if (q.turn) p.turn(on ? q.turn : 0, q.ms); if (q.slide) p.slide(on ? 1 : 0, q.ms); };
  const shift = (t, n, quick) => {                                    // every position is described from the first one, so go there and on
    for (const q of poses(t)) { const p = room.part(q.node), to = n ? q.to[n - 1] : null, ms = quick ? 0 : q.ms; if (!p) continue; const go = () => { if (!to) return; p.spec.pivot.splice(0, 3, ...up(to.hinge)); if (to.axis) p.spec.hinge = { axis: up(to.axis) }; if (to.turn) p.turn(to.turn, ms); if (to.slide) p.move(...up(to.slide), ms); }; if (t.now.pose) { for (const k of ['turn']) p[k](0, ms); p.move(0, 0, 0, ms); if (ms) setTimeout(go, ms + 30); else go(); } else go(); }
    t.now.pose = n;
  };
  const steps = t => Math.max(0, ...poses(t).map(p => p.to.length)) + 1;
  const T = {
    list: J.objects, of: part => part && byId.get(part.spec.thing), get: id => byId.get(id), visible,
    actions(t, part) {
      if (t.now.gone) return []; if (t.now.broken) return ['mend']; const a = [], own = part && byNode.get(part.id), L = leaves(t); if (L.length) { const open = own && own.state === 'leaf' ? t.now.open.has(own.node) : L.some(q => t.now.open.has(q.node)); a.push(open ? 'shut' : 'open'); }
      if (poses(t).length) a.push('move'); if (flames(t).length) a.push(t.now.lit ? 'put out' : 'light'); if (t.can.includes('lift')) a.push('take'); if (t.can.includes('break')) a.push('break'); return a;
    },
    act(t, what, part) {
      const own = part && byNode.get(part.id), N = t.now;
      if (what === 'open' || what === 'shut') for (const q of own && own.state === 'leaf' ? [own] : leaves(t)) leaf(t, q, what === 'open');
      else if (what === 'move') shift(t, (N.pose + 1) % steps(t)); else if (what === 'light' || what === 'put out') { N.lit = what === 'light'; visible(t); }
      else { if (what === 'take') N.gone = true; if (what === 'put') N.gone = false; if (what === 'break') N.broken = true; if (what === 'mend') N.broken = false; visible(t); }
    },
    // the light of everything that burns, nearest to `eye` first, for room.others(): a hanging lantern gives more than a candle
    lights: eye => J.objects.filter(burns).flatMap(t => flames(t).map(f => { const at = room.part(f.node).at; return { x: at.x, y: at.y, z: at.z, w: /lantern/.test(t.id) ? 0.45 : 0.12, far: at.distanceTo(eye) }; })).sort((a, b) => a.far - b.far),
    start() { for (const t of J.objects) { for (const q of leaves(t)) if (q.start === 'open') { const p = room.part(q.node); t.now.open.add(q.node); if (p && q.turn) p.turn(q.turn); if (p && q.slide) p.slide(1); } const n = Math.max(0, ...poses(t).map(q => +q.start || 0)); if (n) shift(t, n, true); } },
    blocked: t => typeof t.blocks === 'object' ? (leaves(t).some(q => t.now.open.has(q.node)) ? t.blocks.open : t.blocks.shut) : !!t.blocks,
  };
  return T;
}
