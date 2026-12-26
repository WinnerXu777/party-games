// What somebody sees who has lost, whatever the reason: a task unfinished at the last bell, a hand that was cold, a veil pulled off, a step while it passed.
// This is one plain scene, so that the rules can be played. The pool of them comes from the thread that builds the scares, with the same shape:
//   createPunishment(g) gives { step(), skip(), stop() }. step() draws the moment and gives back false when the scene is over; it ends in black. g is what the endings get (endings.js), but g.result is null, because the night still runs for the others, and
//   there is also g.why ('late', 'moved', 'trust', 'seen'), g.by (whose hand it was), g.line (why, in words), g.words(...), g.ghost, g.costume(seat) and g.lamp(x, y, z).
// At most PUNISH.ms (engine.js) long, because the end of the night waits for it.
import { EYE } from './house.js';
import { clamp, ss } from './puppets.js';

export function createPunishment(g) {
  const { H, S, soft } = g, my = H.me, cam = H.view, x = my.x, y = my.y, yaw0 = cam.yaw, from = performance.now(), done = new Set(), cue = (s, t, f) => { if (s >= t && !done.has(t)) { done.add(t); f(); } }, black = k => { H.post.uBlack.value = clamp(k); }; let over = false;
  const stop = () => { over = true; g.spook.on = false; g.dark(true); black(1); H.post.uFear.value = H.post.uDread.value = 0; S.heart(0); S.silence(0.05); g.scenes([]); };
  return { stop, skip: stop, step() {
    if (over) return false; const s = (performance.now() - from) / 1000; if (s > 12.5) { stop(); return false; }
    my.x = x; my.y = y; my.vx = my.vy = 0; my.glide = null; my.still = true; cam.vy = cam.vp = 0; cam.pitch = 0; const behind = { side: 0 };
    cue(s, 0, () => { g.scenes([g.hand.sc]); S.silence(0.4); g.words(g.line); }); cue(s, 4, () => g.words()); cue(s, 0.8, () => S.breath({ side: 0.6 }, 0.5)); cue(s, 2.2, () => { g.dark(true); S.puff(null, 1); }); for (let i = 0; i < 9; i++) cue(s, +(3 + i * 0.62).toFixed(2), () => { S.step(behind, false, 0.9 + i * 0.12); S.heart(1); });      // something comes up from behind
    cam.yaw = yaw0 + Math.PI * ss(8.7, 9.7, s); H.post.uFear.value = 0.3 + 0.6 * ss(2, 9, s); black(Math.max(1 - ss(0, 0.7, s), s > 11.1 ? 1 : 0)); cue(s, 8.6, () => S.breath(behind, 1.4));
    cue(s, 9.8, () => { if (!soft) S.scrape(behind, 1.2); }); if (s > 9.8 && s < 11.1) { const d = 1.1 - 0.5 * (s - 9.8) / 1.3; g.spook.put(x + Math.sin(cam.yaw) * d, y + Math.cos(cam.yaw) * d, (my.z || 0) + EYE - 1.60, cam.yaw + Math.PI, soft ? 1 : 2); g.spook.on = true; g.scenes([g.spook.sc]); g.lamp(x + Math.sin(cam.yaw) * 0.2, y + Math.cos(cam.yaw) * 0.2, (my.z || 0) + 1.0); }      // you turn round, and it is there
    return true;
  } };
}
