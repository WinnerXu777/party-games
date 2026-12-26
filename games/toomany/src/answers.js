// Plays answers.json: what an errand answers (docs/manor-horror/antigravity-answers.md).
// Nothing here goes over the network. Every phone plays only what belongs to its own player, and `others` for the loud errands of the rest.
const NEAR = 6, TRIES = 2;                                           // metres: further off, whatever has changed goes back. How often one hold may answer

/* book: the JSON. sound: createSound(). room(): the live room (H.room), or null. soft(): loud shocks are off. place(id): PLACES[id].at. fright(vel, kind): a shock, as the rest of the game knows it */
export function createAnswers({ book, sound, room, soft, place, fright = () => {}, now = () => performance.now() }) {
  let run = null, dim = null, key = '', tries = 0; const later = [], touched = new Map();      // touched: what has been moved, and where the player has to be far from
  const pick = (v, id) => (v && typeof v === 'object' && !Array.isArray(v) && id in v ? v[id] : v);
  const where = (from, me, friend, id) => {
    if (from === 'friend') return friend || at({ behind: 1 }, me); from = pick(from, id); if (!from) return null; if (from === 'place') { const [x, y] = place(id); return { x, y }; }
    if (from.part) { const p = room() && room().part(from.part); if (p) return { x: p.at.x, y: -p.at.z }; const [x, y] = place(id); return { x, y }; } return at(from, me);
  }, at = (f, me) => (f.behind ? { x: me.x - Math.sin(me.yaw) * f.behind, y: me.y - Math.cos(me.yaw) * f.behind } : f);
  const SAY = { step: (a, c) => sound.step(a, c.wood, c.vel), knock: (a, c) => sound.knock(a, c.n, c.vel), whisper: (a, c) => sound.whisper(a, c.vel, c.len), pluck: (a, c) => sound.pluck(c.i, a, c.vel), shock: (a, c) => sound.shock(c.vel, c.kind), fright: (a, c) => fright(c.vel, c.kind), silence: (a, c) => sound.silence(c.s) };
  function cue(c, r, me, friend) {
    if (friend && c.beside) c = { ...c, ...c.beside }; if (soft() && c.soft !== undefined) { if (c.soft === false) return; c = { ...c, ...c.soft }; }
    if (c.sound) return void (SAY[c.sound] || ((a, q) => sound[q.sound](a, q.vel)))(where(c.from, me, friend, r.place), c); if (c.lantern !== undefined) { dim = { t: now(), to: c.lantern, ms: c.ms }; return; }
    const R = room(), v = k => pick(c[k], r.place); if (!R) return; const id = v('part') || v('set'), known = touched.get(id); if (known) known.after = r.after;
    if (c.set) { const s = R.states.get(id); if (!s) return; if (!known) touched.set(id, { was: { ...s }, after: r.after, x: r.x, y: r.y }); R.set(id, c.to, c.ms); return; }
    const p = R.part(id); if (!p) return; if (!known) touched.set(id, { was: { ...p.state }, part: p, after: r.after, x: r.x, y: r.y });
    for (const k of ['turn', 'slide', 'glow']) if (c[k] !== undefined) p[k](v(k), c.ms); if (c.pose) p.pose(c.pose, c.ms); if (c.show !== undefined) p.show(c.show); if (c.move) p.move(...v('move'), c.ms);
  }
  function back(id, ms = 600) { const q = touched.get(id), R = room(); touched.delete(id); if (!R) return; if (!q.part) { for (const v of Object.values(q.was)) R.set(id, v, ms); return; } const p = q.part, w = q.was; p.turn(w.turn, ms); p.slide(w.slide, ms); p.glow(w.glow, ms); p.move(w.x, w.y, w.z, ms); if (p.spec.poses) { const s = R.states.get(p.spec.thing) || {}; p.pose(s.pose || s.leaf || '0', ms); } p.show(w.show); }
  function start(a, id, hold) { const [x, y] = place(id); run = { ...a, place: id, x, y, hold, t: now(), left: a.cues.slice().sort((p, q) => p.at - q.at) }; }
  /* caught in the middle: what turns, slides or is lifted stands where it is, what goes from pose to pose is at its end at once. The rest never comes */
  function stop() {
    if (!run) return; const R = room(), halt = p => { const s = p.state; p.turn(s.turn); p.slide(s.slide); p.move(s.x, s.y, s.z); p.glow(s.glow); };
    if (R) for (const [id, q] of touched) if (q.x === run.x && q.y === run.y) { if (q.part) halt(q.part); else { const poses = [...R.parts.values()].filter(p => p.spec.thing === id); if (poses.some(p => p.spec.poses)) for (const v of Object.values(R.states.get(id))) R.set(id, v); else poses.forEach(halt); } }
    dim = null; run = null;
  }
  const find = e => { const l = e.last && book.last[e.story]; return l && l.task === e.task ? l : book.tasks[e.task]; };
  return {
    get playing() { return run; }, log: [],
    /* in every frame. me: { x, y, yaw }. e: the player's errand that is a hold and is lit just now, or null: { task, story, last, place, p (0 to 1, from the server), holding, quick: it takes 3 s, because they have helped somebody }. friend: { x, y } if a friend's lantern lights it. calm: false while the ghost is within 5 m or listens, the own lantern is out, or a scene runs */
    frame(me, e, friend, calm) {
      if (e) { const k = [e.task, e.place].join(); if (k !== key) { key = k; tries = 0; } }
      if (run && run.hold && (!calm || e && !e.holding && e.p < 0.97)) stop(); if (run && !calm && !run.hold) stop();
      if (!run && calm && e && e.holding && tries < TRIES) { const a = find(e), full = e.quick ? 3000 : friend ? 9000 : 18000; if (a && (1 - e.p) * full <= a.ms) { tries++; start(a, e.place, true); this.log.push(e.task); } }
      if (run) { const t = now() - run.t; while (run.left.length && run.left[0].at <= t) cue(run.left.shift(), run, me, friend); if (t >= run.ms) { if (run.hold) tries = TRIES; run = null; } }
      while (later.length && later[0].t <= now()) { const l = later.shift(); cue(l.c, l, me, null); }
      for (const [id, q] of touched) if (!run && q.after === 'home' || Math.hypot(q.x - me.x, q.y - me.y) > NEAR) back(id);
    },
    /* the last stroke of the own errand: e as above. Gives back how long the answer takes, ms */
    struck(e) { const a = find(e); if (run) stop(); if (!a) return 0; start(a, e.place, false); this.log.push(e.task); return a.ms; },
    /* one of haunts.js: something the room does by itself, at x, y */
    haunt(h, x, y) { if (run) stop(); run = { ...h, place: '', x, y, hold: false, t: now(), left: h.cues.map(c => (c.sound && !c.from ? { ...c, from: { x, y } } : c)).sort((p, q) => p.at - q.at) }; },
    /* whether something has been moved here and has not gone back yet */
    moved(id) { const p = room() && room().part(id); return touched.has(id) || !!p && touched.has(p.spec.thing); },
    /* somebody else has struck a loud errand for the last time */
    heard(task, id) { const a = book.others[task]; if (!a) return; const [x, y] = place(id); for (const c of a.cues) later.push({ t: now() + c.at, c, place: id, x, y, after: 'home' }); later.sort((p, q) => p.t - q.t); },
    /* how much of the own light is left, 0 to 1: one more factor beside dying() */
    light() { if (!dim) return 1; const t = (now() - dim.t) / dim.ms; if (t >= 1) { dim = null; return 1; } return 1 - (1 - dim.to) * Math.min(1, Math.sin(t * Math.PI) * 1.6); }
  };
}
