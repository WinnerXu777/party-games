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
export default (room, objects, eye) => stare(room, objects)(eye);
