// The portraits follow you with their eyes. For the game: every phone turns them towards its own player, so everybody feels looked at.
//
//   import { stare } from '.../eyes.js';   const look = stare(room, objects);      room from live.js, objects = objects.json (house axes: x east, y north, z up)
//   look([x, y, z], ms);                                                           in every frame: the player's eye in house axes, and the time since the last frame
//
// In objects.json the irises of a portrait are one part with a `gaze`: `at` the point between the eyes, `right` and `up` on the picture, `reach` how far they may slide to the left, right, up and down, `ball` the radius of the eyeball they seem to sit on. All in metres.
// They move like eyes, not like a compass: a short jump whenever you have gone far enough, a little late, and never two portraits in the same frame. That also saves the phone work, because every movement of a part makes live.js draw the shadows anew.
const LATE = 170, JUMP = 90, LEAST = 0.0006;                        // ms between two jumps of one portrait, length of a jump, and the smallest one worth making (m)

export function stare(room, objects) {
  const E = objects.objects.flatMap(o => o.parts).filter(p => p.gaze && room.part(p.node)).map((p, i) => ({ part: room.part(p.node), ...p.gaze, x: 0, y: 0, wait: i * 45 })), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], fit = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const aim = (e, eye) => {                                         // where the irises have to be for somebody at `eye`
    let p = eye; const on = e.part.under; if (on) { const m = on.own.clone().invert().elements, [a, b, c] = [eye[0], eye[2], -eye[1]], t = k => m[k] * a + m[4 + k] * b + m[8 + k] * c + m[12 + k]; p = [t(0), -t(2), t(1)]; }      // the picture may hang crooked or stand open: seen from the picture, the player has moved
    const d = p.map((v, k) => v - e.at[k]), n = [e.up[1] * e.right[2] - e.up[2] * e.right[1], e.up[2] * e.right[0] - e.up[0] * e.right[2], e.up[0] * e.right[1] - e.up[1] * e.right[0]], out = dot(d, n), far = Math.hypot(...d); if (Math.abs(out) < 0.02 || out < 0) return [0, 0];      // behind the picture
    return [fit(e.ball * dot(d, e.right) / far, -e.reach[0], e.reach[1]), fit(e.ball * dot(d, e.up) / far, -e.reach[3], e.reach[2])];
  };
  const go = (e, [x, y], ms) => { Object.assign(e, { x, y }); const v = k => e.right[k] * x + e.up[k] * y; e.part.move(v(0), v(2), -v(1), ms); };      // move() takes east, up, south
  return (eye, ms = Infinity) => {
    if (ms === Infinity) { for (const e of E) go(e, aim(e, eye), 0); return; }                                                   // at once, for a picture
    let free = true; for (const e of E) { e.wait -= ms; if (e.wait > 0 || !free || e.part.gone) continue; const to = aim(e, eye); if (Math.hypot(to[0] - e.x, to[1] - e.y) < LEAST) continue; go(e, to, JUMP); e.wait = LATE; free = false; }
  };
}

// A portrait can weep blood, slowly. The game switches it on once and it stays: that is the state "1" of `living.portrait2.tears` (any of the six), and room.set('living.portrait2.tears', '1') shows its end at once.
//
//   import { weep } from '.../eyes.js';   const cry = weep(room, objects);
//   cry('living.portrait2', ms);          in every frame, with the time since the game switched it on. All phones that call it with the same time see the same; after WEEPS it costs nothing, and a phone that joins late begins where the others are.
//
// First blood rises behind the lower lids, then a drop runs down from each eye, by fits and starts, and leaves its track. The eyes go on following the player meanwhile. In objects.json `runs` says for each piece what it does: `rise`, `path`, `from`.
export const WEEPS = 26000;                                         // ms from the first blood to the last drop
const WELL = 4000, HOP = 0.0018;                                    // ms in which the eyes fill; how far a drop goes at a time (m), so that the shadows are drawn anew a few times a second and not in every frame
export function weep(room, objects) {
  const L = {}; for (const o of objects.objects) for (const p of o.parts) { const part = p.runs && room.part(p.node); if (!part) continue; const q = { part, ...p.runs, at: '' }; if (q.path) { q.long = [0]; q.path.forEach((c, i) => i && q.long.push(q.long[i - 1] + Math.hypot(...c.map((v, k) => v - q.path[i - 1][k])))); } (L[o.id] ||= []).push(q); }
  return (portrait, ms) => {
    const all = L[`${portrait}.tears`]; if (!all) return false; const well = Math.min(1, Math.max(0, ms / WELL)), f = Math.min(1, Math.max(0, (ms - WELL) / (WEEPS - WELL))), way = Math.min(1, f - 0.022 * Math.sin(f * 2 * Math.PI * 5));      // it stops and runs on
    for (const q of all) {
      const now = q.rise ? (ms > 0 ? Math.round(well * 12) : '') : q.path ? (well < 1 ? '' : f >= 1 ? 'end' : Math.round(way * q.long.at(-1) / HOP)) : way >= q.from; if (now === q.at) continue; q.at = now;
      if (q.rise) { q.part.show(now !== ''); q.part.move(...[q.rise[0], q.rise[2], -q.rise[1]].map(v => v * (well - 1)), 0); }
      else if (q.path) { q.part.show(now !== ''); if (now === '') continue; const s = f >= 1 ? q.long.at(-1) : way * q.long.at(-1); let i = 1; while (i < q.long.length - 1 && q.long[i] < s) i++; const t = Math.min(1, Math.max(0, (s - q.long[i - 1]) / (q.long[i] - q.long[i - 1]))), c = k => q.path[i - 1][k] + (q.path[i][k] - q.path[i - 1][k]) * t - q.path.at(-1)[k]; q.part.move(c(0), c(2), -c(1), 0); }
      else q.part.show(now);
    }
    return ms < WEEPS;                                               // false when nothing will move any more
  };
}
export default (room, objects, eye, { weeps } = {}) => { stare(room, objects)(eye); if (weeps) { const cry = weep(room, objects); for (const [id, ms] of Object.entries(weeps)) cry(id, ms); } };
