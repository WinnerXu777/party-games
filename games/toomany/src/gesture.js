// What a hand does at a place: wipe, turn, pull, beat. Only numbers here, no page and no three.js, so that test-gesture.js can play them.
// A gesture is made of parts. `done` counts the finished ones, `part` is how far the present one is, 0 to 1; what is done stays done when the finger leaves the glass.
// down, move and up take a point in pixels from the middle of the pad and the time in ms, and give back what has happened: "" | "part" (one more is done) | "rough" (too fast, too early, off the beat: the ghost may hear it) | "all".
export const GESTURES = {
  wipe: { cells: 5, size: 180, need: 0.8, fast: 2.6 },                            // a cloth of cells x cells: so much of it has to be rubbed. fast: pixels in a ms, over which it squeaks
  turn: { inner: 22, fast: 0.021 },                                               // one part is one whole turn, either way round. inner: too near the middle to count. fast: radians in a ms, over which it jams
  pull: { way: 120, hold: 700 },                                                  // down by so many pixels, and held there; let go before, and it snaps back
  beat: { every: 900, slack: 190 },                                               // a stroke belongs so close to the beat
};
const TAU = Math.PI * 2, wrap = a => { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; }, clamp01 = x => Math.max(0, Math.min(1, x));
/* parts: how many are asked for. t0: the moment of the first beat */
export function createGesture(kind, { parts = 1, t0 = 0 } = {}) {
  const G = GESTURES[kind]; if (!G) throw new Error("no such gesture: " + kind);
  let last = null, roughAt = -1e9, turned = 0, from = 0, low = 0, cells = new Set(), beat = -1; const g = { kind, parts, done: 0, part: 0, rough: 0 };
  const next = () => { g.done++; g.part = 0; turned = 0; low = 0; cells = new Set(); return g.done >= parts ? "all" : "part"; };
  const rough = t => { if (t - roughAt < 900) return ""; roughAt = t; g.rough++; return "rough"; };      // not twice for the same slip
  const rub = p => { const k = Math.floor((p.x / G.size + 0.5) * G.cells), l = Math.floor((p.y / G.size + 0.5) * G.cells); if (k >= 0 && l >= 0 && k < G.cells && l < G.cells) cells.add(k + l * G.cells); g.part = clamp01(cells.size / (G.cells * G.cells * G.need)); };
  g.down = (x, y, t) => {
    if (g.done >= parts) return ""; last = { x, y, t }; from = y;
    if (kind === "wipe") { rub(last); return g.part >= 1 ? next() : ""; }
    if (kind !== "beat") return ""; const k = Math.round((t - t0) / G.every), off = Math.abs(t - t0 - k * G.every); if (off > G.slack || k === beat) return rough(t); beat = k; return next();
  };
  g.move = (x, y, t) => {
    if (!last || g.done >= parts) return ""; const a = last, dt = Math.max(1, t - a.t), way = Math.hypot(x - a.x, y - a.y); last = { x, y, t };
    if (kind === "wipe") { for (let i = 1, n = Math.max(1, Math.ceil(way / 12)); i <= n; i++) rub({ x: a.x + (x - a.x) * i / n, y: a.y + (y - a.y) * i / n }); const r = way > 6 && way / dt > G.fast ? rough(t) : ""; return g.part >= 1 ? next() : r; }
    if (kind === "turn") { if (Math.hypot(x, y) < G.inner || Math.hypot(a.x, a.y) < G.inner) return ""; const d = wrap(Math.atan2(y, x) - Math.atan2(a.y, a.x)); if (Math.abs(d) / dt > G.fast) return rough(t); turned += d; g.part = clamp01(Math.abs(turned) / TAU); return g.part >= 1 ? next() : ""; }
    if (kind === "pull") { const k = clamp01((y - from) / G.way); if (k < 1) low = 0; else if (!low) low = t; g.part = k; return g.tick(t); }
    return "";
  };
  /* in every frame: a rope that is held down comes to its end without a move */
  g.tick = t => (kind === "pull" && last && low && t - low >= G.hold ? (last = null, next()) : "");
  g.up = t => { const held = last; last = null; if (kind !== "pull" || !held || g.done >= parts) return ""; const k = g.part; g.part = 0; low = 0; return k > 0.35 ? rough(t) : ""; };
  /* for the drawing of the beat: 1 at the beat, falling to 0 before the next */
  g.pulse = t => { const q = (((t - t0) % G.every) + G.every) % G.every; return kind === "beat" ? 1 - q / G.every : 0; };
  return g;
}
