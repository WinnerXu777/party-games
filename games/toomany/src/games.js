// The little games a hand plays at a place, beside the four gestures of gesture.js: recall, echo, order, choose, match, watch, cover, hide.
// Only rules here, no page: gameart.js draws them, pad.js gives them the finger, and test-games.js plays them. Points are units from the middle of the pad (it is 200 wide), times are ms.
// down, move, up and tick give back what has happened: "" | "part" (one round is done; the server knows how many are asked for) | "miss" (wrong, once more; nobody has heard it) | "rough" (the ghost may hear it) | "ping" (one of the things sounds, g.hit says which).
export const GAMES = {
  recall: { of: 6, r: 54, near: 27, look: 1900, dark: 700, lives: 2 },            // six things to look at, then the light goes, and one of them has changed
  echo: { long: [2, 3, 4], short: 300, wide: 720, lead: 600, idle: 4000, end: 1600, lives: 2 },             // a rhythm: so many knocks, with short and wide gaps
  order: { of: 4, long: [2, 3, 4], every: 520, lead: 500, idle: 4500, lives: 2 },                           // things that sound one after the other
  choose: { of: 5, r: 52, near: 26, hold: 600, tell: 1700, lives: 3 },            // one is the right one: it trembles a little now and then. hold a hand on it
  match: { of: 4, y: 48, lives: 2 },                                             // whose shadow is it
  watch: { need: 1300, away: [1500, 2700], creak: 600, look: 1200 },              // go on only while nobody looks. It creaks before the head turns
  cover: { pulls: 3, way: 62, turn: 7000, fast: 2.4 },                            // the cloth comes down in so many pulls, before somebody in the mirror has turned round
  hide: { need: 6000, shadow: [0.3, 0.72], still: 16, back: 2 },                  // hold it shut until it has passed. While it stands before the crack the hand has to be still
};
export const isGame = k => k in GAMES;
/* the places of the things on the pad */
export const ring = (n, r) => Array.from({ length: n }, (_, i) => [r * Math.sin(i / n * Math.PI * 2), -r * Math.cos(i / n * Math.PI * 2)]);
export const row = n => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * 40);
export function createGame(kind, { t0 = 0, rnd = Math.random } = {}) {
  const G = GAMES[kind]; if (!G) throw new Error("no such game: " + kind);
  const g = { kind, done: 0, part: 0, rough: 0, misses: 0, phase: "", since: t0, hit: -1, hitAt: -1e9, held: false }, int = n => Math.floor(rnd() * n), to = (phase, t) => { g.phase = phase; g.since = t; }, shuffled = n => { const l = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = int(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const won = t => { g.done++; g.part = 0; g.misses = 0; begin(t); return "part"; }, rough = () => { g.rough++; g.misses = 0; return "rough"; }, wrong = () => (++g.misses >= G.lives ? rough() : "miss"), ping = (i, t) => { g.hit = i; g.hitAt = t; return "ping"; };
  const nearest = (l, x, y, most) => { let b = -1, d = most; l.forEach(([u, v], i) => { const q = Math.hypot(u - x, v - y); if (q < d) { d = q; b = i; } }); return b; }, NONE = () => "", rules = { down: NONE, move: NONE, up: NONE, tick: NONE }; let begin = () => {};

  if (kind === "recall") {
    const places = ring(G.of, G.r); begin = t => { g.items = places.map(() => ({ look: int(4), turn: int(4) })); g.odd = int(G.of); g.how = int(3); to("look", t); };
    /* what lies at place i just now: null when it is gone */
    g.shows = i => { const q = g.items[i]; return g.phase !== "find" || i !== g.odd ? q : g.how === 0 ? null : g.how === 1 ? { look: (q.look + 2) % 4, turn: q.turn } : { look: q.look, turn: (q.turn + 2) % 4 }; };
    rules.tick = t => { if (g.phase === "look" && t - g.since >= G.look) to("dark", t); else if (g.phase === "dark" && t - g.since >= G.dark) to("find", t); return ""; };
    rules.down = (x, y, t) => { if (g.phase !== "find") return ""; const i = nearest(places, x, y, G.near); if (i < 0) return ""; if (i === g.odd) return won(t); to("look", t); return wrong(); };
  }
  if (kind === "echo") {
    begin = t => { const n = G.long[Math.min(g.done, G.long.length - 1)], gaps = Array.from({ length: n - 1 }, () => int(2)); if (n > 2 && gaps.every(q => q === gaps[0])) gaps[int(n - 1)] ^= 1; g.gaps = gaps; g.at = [0]; gaps.forEach(q => g.at.push(g.at[g.at.length - 1] + (q ? G.wide : G.short))); g.mine = []; g.told = 0; to("show", t + G.lead); };
    const again = t => { g.mine = []; g.told = 0; to("show", t + G.lead); };
    rules.tick = t => {
      if (g.phase === "show") { if (g.told < g.at.length && t - g.since >= g.at[g.told]) return ping(g.told++, t); if (g.told >= g.at.length && t - g.since >= g.at[g.at.length - 1] + 350) to("play", t); return ""; }
      if (!g.mine.length) { if (t - g.since > G.idle) again(t); } else if (t - g.mine[g.mine.length - 1] > G.end) { again(t); return wrong(); } return "";
    };
    /* the hand may be slower or faster than the knocking: only short and wide have to be told apart */
    const same = () => { const d = g.gaps.map((_, i) => g.mine[i + 1] - g.mine[i]), s = d.filter((_, i) => !g.gaps[i]), w = d.filter((_, i) => g.gaps[i]); return !s.length || !w.length || Math.min(...w) > Math.max(...s) * 1.2; };
    rules.down = (x, y, t) => { if (g.phase !== "play") return ""; g.mine.push(t); if (g.mine.length < g.at.length) return ping(g.mine.length - 1, t); if (same()) return won(t); again(t); return wrong(); };
  }
  if (kind === "order") {
    const places = row(G.of), again = t => { g.mine = 0; g.told = 0; to("show", t + G.lead); }; begin = t => { const n = G.long[Math.min(g.done, G.long.length - 1)]; g.list = []; while (g.list.length < n) { const i = int(G.of); if (i !== g.list[g.list.length - 1]) g.list.push(i); } again(t); };
    rules.tick = t => { if (g.phase === "show") { if (g.told < g.list.length && t - g.since >= g.told * G.every) return ping(g.list[g.told++], t); if (g.told >= g.list.length && t - g.since >= g.list.length * G.every) to("play", t); } else if (t - g.since > G.idle) again(t); return ""; };
    rules.down = (x, y, t) => { if (g.phase !== "play" || Math.abs(y) > 80) return ""; const i = nearest(places.map(q => [q, 0]), x, 0, 24); if (i < 0) return ""; if (i !== g.list[g.mine]) { again(t); return wrong(); } g.since = t; if (++g.mine >= g.list.length) { g.hit = i; g.hitAt = t; return won(t); } return ping(i, t); };
  }
  if (kind === "choose") {
    const places = ring(G.of, G.r); let on = -1, from = 0; begin = t => { g.right = int(G.of); g.tried = []; g.look = shuffled(4).concat(int(4)); to("find", t); }; const off = () => { on = -1; g.on = -1; g.part = 0; };  g.on = -1;
    g.trembles = t => { const q = (t - t0) % G.tell; return q >= 0 && q < 380 ? q / 380 : 0; };
    const lay = (x, y, t) => { const i = nearest(places, x, y, G.near); if (i === on) return; off(); if (i >= 0 && !g.tried.includes(i)) { on = g.on = i; from = t; } };
    rules.down = (x, y, t) => { lay(x, y, t); return ""; }; rules.move = (x, y, t) => { if (g.held) lay(x, y, t); return ""; }; rules.up = () => { off(); return ""; };
    rules.tick = t => { if (on < 0) return ""; g.part = Math.min(1, (t - from) / G.hold); if (g.part < 1) return ""; const i = on; off(); if (i === g.right) return won(t); g.tried.push(i); return wrong(); };
  }
  if (kind === "match") {
    begin = t => { const a = int(32), l = [a]; while (l.length < G.of) { const b = l[int(l.length)] ^ (1 << int(5)); if (!l.includes(b)) l.push(b); } g.men = shuffled(G.of).map(i => l[i]); g.right = int(G.of); g.shade = g.men[g.right]; to("find", t); };
    rules.down = (x, y, t) => { if (y < 8 || t - g.since < 350) return ""; const i = nearest(row(G.of).map(q => [q, 0]), x, 0, 24); if (i < 0) return ""; if (i === g.right) return won(t); const r = wrong(); begin(t); return r; };
  }
  if (kind === "watch") {
    let last = t0, wait = 0; const away = () => { wait = G.away[0] + rnd() * (G.away[1] - G.away[0]); }; begin = t => { g.part = 0; if (!g.phase) { to("away", t); away(); } last = t; g.burnt = false; };
    rules.down = (x, y, t) => { last = t; g.burnt = false; return ""; };
    rules.tick = t => {
      const dt = Math.max(0, Math.min(100, t - last)); last = t; if (g.phase === "away" && t - g.since >= wait) { to("creak", t); return "ping"; } if (g.phase === "creak" && t - g.since >= G.creak) to("look", t); else if (g.phase === "look" && t - g.since >= G.look) { to("away", t); away(); }
      if (!g.held || g.burnt) return ""; if (g.phase === "look") { if (t - g.since < 180) return ""; g.burnt = true; g.part = 0; return rough(); } g.part = Math.min(1, g.part + dt / G.need); return g.part >= 1 ? won(t) : "";
    };
    /* how far the head is turned to you, 0 to 1 */
    g.turned = t => (g.phase === "look" ? 1 : g.phase === "creak" ? 0.25 * Math.min(1, (t - g.since) / G.creak) : Math.max(0, 1 - (t - g.since) / 250) * (g.seen ? 1 : 0)); const tick = rules.tick; rules.tick = t => { if (g.phase === "look") g.seen = true; return tick(t); };
  }
  if (kind === "cover") {
    let last = null, way = 0, base = 0; begin = t => { base = way = 0; last = null; to("turn", t); }; const show = () => { g.part = Math.min(1, (base + Math.min(G.way, way)) / (G.pulls * G.way)); };
    g.turned = t => Math.max(0, Math.min(1, (t - g.since) / G.turn)); rules.down = (x, y, t) => { last = [y, t]; way = 0; return ""; };
    rules.move = (x, y, t) => { if (!last) return ""; const d = y - last[0], v = d / Math.max(1, t - last[1]); last = [y, t]; if (d > 6 && v > G.fast) { last = null; base += Math.min(G.way, way) * 0.5; way = 0; show(); g.since -= 700; return "miss"; } way = Math.max(0, way + d); show(); return g.part >= 1 ? won(t) : ""; };
    rules.up = () => { if (last) base += Math.min(G.way, way); way = 0; last = null; show(); return ""; }; rules.tick = t => { if (g.turned(t) < 1) return ""; begin(t); g.part = 0; return rough(); };
  }
  if (kind === "hide") {
    let last = t0, at = null; begin = t => { g.part = 0; last = t; at = null; to("hold", t); }; g.near = () => g.part > G.shadow[0] && g.part < G.shadow[1]; const lost = () => { const n = g.near(); at = null; if (n) { g.part = 0; g.held = false; return rough(); } return ""; };
    rules.down = (x, y, t) => { at = [x, y]; last = t; return ""; }; rules.up = lost; rules.move = (x, y) => { if (!at) return ""; if (!g.near()) { at = [x, y]; return ""; } return Math.hypot(x - at[0], y - at[1]) > G.still ? lost() : ""; };
    rules.tick = t => { const dt = Math.max(0, Math.min(100, t - last)); last = t; if (!at) { g.part = Math.max(0, g.part - G.back * dt / G.need); return ""; } g.part = Math.min(1, g.part + dt / G.need); return g.part >= 1 ? (g.held = false, won(t)) : ""; };
  }
  g.down = (x, y, t) => { g.held = true; return rules.down(x, y, t); }; g.move = (x, y, t) => rules.move(x, y, t); g.up = t => { const h = g.held; g.held = false; return h || kind === "hide" ? rules.up(t) : ""; }; g.tick = t => rules.tick(t);
  /* without a finger: a round is done with a key */
  g.skip = t => won(t); g.pulse = () => 0; begin(t0); return g;
}
