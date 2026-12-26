// The catch: what you took for a friend steps close, the cloth slides off its face, and there is no face. Its lantern dies. Then nobody stands in front of you, and opens his mouth.
// Three of them, in turn: `whole` as above; `sudden`, which begins when it is already too late, and is over in four seconds; `turned`: it stands with its back to you, and turns round. Which one comes has nothing to do with
// what caught you (the ghost, the wind, a friend's breath), nor with whom, so a scream proves nothing.
// Everything is a function of the second s, as in endings.js. Make it early, it has to fetch what is under the cloth. Call step(s) from a scene, after the figures have taken their own step, and stop() at the end; then it can be used again. The sound of the whole catch is one file (SOUND), which belongs to `whole`; the others come in later.
import { LIGHT, clamp } from './house.js';

const PI = Math.PI, DARK = 5.8, SLIP = 2.35, OPENS = 0.35, ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, li = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
const KINDS = ['whole', 'sudden', 'turned'], TAIL = 3.4, SHORT = 0.9, ROUND = 3.1, LONG = 4.1;      // s: from the dark to the end; the lit part of `sudden`; when the one with its back to you turns, and how long its lit part is
export const SOUND = 'people/v2/catch.mp3';
/* g: { H, ghost: figure() already dressed as whoever it copies, spook: stranger(), redraw(): puts together what is drawn, from the .on of the figures, dark(on): every lantern is out (as in endings.js), soft: loud shocks are off } */
export async function createCatch(g) {
  const { H, ghost, spook, soft } = g, me = H.me, cam = H.view, L = LIGHT.lamp.value, on = (a, d) => [x0 + Math.sin(a) * d, y0 + Math.cos(a) * d], lit = { whole: DARK, sudden: SHORT, turned: LONG }, tail = soft ? 0.7 : TAIL; let kind = 'whole', waits = []; await ghost.slip(0.001); ghost.slip(0);
  let part = '', yaw, x0, y0, fov; const begin = () => { fov = cam.fov; x0 = me.x; y0 = me.y; yaw = cam.yaw; for (const o of [0, 0.35, -0.35, 0.7, -0.7, 1.2, -1.2, 1.8, -1.8, 2.5, -2.5, PI]) if ([0.9, 1.25, 1.6].every(d => H.standable(...on(cam.yaw + o, d)))) { yaw = cam.yaw + o; break; } };      // it needs a place to stand: you are turned to where there is one, while it is dark
  const noise = (s, k) => Math.sin(s * 61 + k) * 0.6 + Math.sin(s * 97 + k * 3) * 0.4, look = (y, p, z) => { cam.yaw = yaw + y; cam.pitch = p; cam.fov = fov * z; cam.vy = cam.vp = 0; me.x = x0; me.y = y0; me.vx = me.vy = 0; me.still = true; }, bend = (b, nod, roll, turn = 0) => { b.neck.rotation.set(nod * 0.45, turn * 0.4, roll * 0.5); b.head.rotation.set(nod * 0.55, turn * 0.6, roll * 0.5); };
  const show = p => { if (p === part) return; if (!part) begin(); part = p; g.dark(p === 'nobody'); ghost.on = p === 'friend'; spook.on = p === 'nobody'; if (p === 'friend') ghost.fresh = true; g.redraw(); };
  /* it stands with its back to you, and you go nearer. Then it turns round, all at once */
  function turned(s) {
    show('friend'); const near = ss(0.5, 3.0, s), far = room(2.3), d = far + (Math.min(far, 1.0) - far) * near, round = ss(ROUND, ROUND + 0.28, s), [x, y] = on(yaw, d), dies = s > LONG - 0.6 ? Math.max(0, 1 - 0.75 * li(LONG - 0.6, LONG - 0.1, s) - 0.6 * Math.abs(Math.sin(s * 31)) * li(LONG - 0.6, LONG - 0.3, s)) : 1;
    look(0.02 * Math.sin(s * 1.1), -0.01 + 0.004 * Math.sin(s * 1.9), 0.9 - 0.42 * near); ghost.fresh = true; ghost.move(x, y, yaw + PI * round); ghost.tup = 0.6; ghost.wantLit = true; ghost.breath = 0.25 * (1 - ss(1.6, 2.2, s)); ghost.slip(DARK - SLIP);
    if (ghost.body) { const b = ghost.body.at, tilt = 0.30 * ss(1.8, 3.0, s) * (1 - round); b.head.rotation.z += tilt; ghost.stale = true; } L[0].w *= dies; L[ghost.slot].w *= dies; return s > LONG - 0.08 ? 1 : 1 - ss(OPENS, OPENS + 0.4, s);
  }
  const room = d => { while (d > 0.9 && !H.standable(...on(yaw, d))) d -= 0.15; return d; };
  return { SOUND, get kind() { return kind; }, get END() { return lit[kind] + tail; },
    /* which one comes: any whole number. Gives back how long it takes, s */
    pick(n) { kind = KINDS[n % KINDS.length]; return lit[kind] + tail; },
    /* its sounds, from s = 0. Gives back a function that stops them */
    sounds(sound) {
      const later = (ms, f) => waits.push(setTimeout(f, ms)), from = DARK - lit[kind]; let off = () => {}; if (kind === 'whole') off = sound.file(SOUND, soft ? DARK : 0); else if (kind === 'sudden') off = sound.file(SOUND, soft ? SHORT : 0, false, from);
      else { later(500, () => sound.breath(null, 0.35)); later(1700, () => sound.creak(null, 0.35)); later(ROUND * 1000 - 500, () => sound.silence(0.2)); later(ROUND * 1000, () => sound.rustle(null, 1.2)); if (!soft) later(LONG * 1000, () => { off = sound.file(SOUND, 0, false, DARK); }); }
      return () => { waits.forEach(clearTimeout); waits = []; off(); };
    },
    stop() { if (!part) return; part = ''; g.dark(false); cam.fov = fov; cam.pitch = 0; ghost.slip(0); ghost.breath = 0.25; ghost.hide(); spook.strain(0, 0); spook.on = false; for (const l of L) l.w = 0; H.post.uBlack.value = 0; me.still = false; g.redraw(); },
    step(t) {
      const s = t + DARK - lit[kind], open = 1 - ss(OPENS, OPENS + 0.25, t); if (!part) show(s < DARK ? 'friend' : 'nobody');      // s: where in the whole catch it is. They all end the same way
      for (let i = 1; i < L.length; i++) if (i !== ghost.slot) L[i].w = 0; H.post.uFear.value = 0.1 + 0.6 * ss(2.4, 4.4, s); let black = open;      // no other light than theirs
      if (s < DARK && kind === 'turned') black = turned(t);
      else if (s < DARK) {                                                              // the friend
        show('friend'); const push = ss(0.2, 4.6, s), near = ss(0.5, 1.8, s), [x, y] = on(yaw - 0.06 + 0.02 * near, 1.58 - 0.66 * near), dies = s > DARK - 0.75 ? Math.max(0, 1 - 0.75 * li(DARK - 0.75, DARK - 0.1, s) - 0.6 * Math.abs(Math.sin(s * 31)) * li(DARK - 0.8, DARK - 0.5, s)) : 1;
        look(0.055 - 0.035 * push + 0.004 * Math.sin(s * 1.3), -0.02 + 0.015 * push + 0.004 * Math.sin(s * 1.9), 0.80 - 0.36 * push); ghost.move(x, y, yaw + PI - 0.04); ghost.tup = 0.75; ghost.wantLit = true; ghost.breath = 0.25 + 0.55 * ss(0.6, 1.5, s) * (1 - ss(1.7, 2.0, s)) - 0.25 * ss(1.7, 2.0, s); ghost.slip(Math.max(0, s - SLIP));      // it stops breathing first
        if (ghost.body) { const b = ghost.body.at, tilt = ss(4.7, 5.8, s); b.head.rotation.z += 0.40 * tilt; b.neck.rotation.z += 0.12 * tilt; ghost.stale = true; } L[0].w *= dies; L[ghost.slot].w *= dies; if (s > DARK - 0.08) black = 1;
      } else {                                                                     // nobody
        show('nobody'); const k = s - DARK; let d = 1.05, roll = 0.30, nod = -0.18, w = 0, wail = 0, tear = 0, z = 0.62; if (k > 0.55 && k < 1.15) w = 0.8 * (Math.sin(k * 60) > -0.4 ? 1 : 0.15); else if (k >= 1.30 && k < 2.95) { wail = Math.pow(ss(1.55, 2.45, k), 1.3); tear = 0.75 * li(2.45, 2.75, k); d = 0.60 - 0.10 * ss(1.3, 2.4, k) - 0.14 * li(2.45, 2.9, k) ** 2; roll = 0.12 + 0.10 * ss(1.3, 2.2, k); nod = 0.04; w = 0.9 * (1 + 0.15 * Math.sin(k * 47)); z = 0.72; } if (soft) w = 0;
        const q = wail * (0.6 + 1.2 * tear), [x, y] = on(yaw, d); look(noise(s, 1) * 0.006 * q, 0.012 + noise(s, 2) * 0.006 * q, z); spook.put(x, y, me.z + 0.12 - (me.low || 0), yaw + PI, 2); spook.strain(wail, tear); if (spook.body) { bend(spook.body.at, nod + 0.10 * wail, roll + 0.06 * noise(s, 3) * q, 0.07 * noise(s, 4) * q); spook.g.updateMatrixWorld(true); }
        L[0].w = L[ghost.slot].w = 0; L[1].set(x - Math.sin(yaw) * 0.45, me.z + 0.95, -(y - Math.cos(yaw) * 0.45), 0.9 * w); if (!w) black = 1;      // lit from below, and only for moments
      }
      H.post.uBlack.value = black; return s < DARK + tail;
    } };
}
