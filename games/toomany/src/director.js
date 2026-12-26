// The house answers how somebody plays. Every scare here is on one phone only and follows from what that player just did: walked off alone, stood about,
// spun round. A long quiet always comes first, and nothing loud follows soon after something loud. The caller says when it may happen at all.
import { wrap } from './house.js';

const QUIET = 26000, LOUD = 60000;
export function createDirector({ now, sound, spook, redraw, floorZ, standable, soft }) {
  let last = now(), loud = now(), alone = 0, stood = 0, echo = 0, walked = false, stalk = null, flash = 0; const turns = [];
  const free = () => now() - last > QUIET, rnd = (a, b) => a + Math.random() * (b - a);
  const gone = () => { spook.on = false; stalk = null; flash = 0; redraw(); }, put = (x, y, eye, f) => { spook.put(x, y, floorZ(x, y), Math.atan2(eye.x - x, eye.y - y), f); redraw(); };
  /* a place to stand at a distance from the eye, between two angles off the line of sight */
  function spot(eye, yaw, d0, d1, a0, a1) { for (let i = 0; i < 24; i++) { const a = yaw + (Math.random() < 0.5 ? -1 : 1) * rnd(a0, a1), d = rnd(d0, d1), x = eye.x + Math.sin(a) * d, y = eye.y + Math.cos(a) * d; if (standable(x, y)) return { x, y }; } return null; }
  return {
    get busy() { return !!stalk || flash > 0; }, log: [],
    rest(ms = 0) { last = Math.max(last, now() + ms - QUIET + 8000); if (stalk || flash) gone(); },                              // something else has just frightened them
    /* own footsteps: while the echo is on, somebody walks half a step behind */
    step(eye, yaw) { if (now() < echo) setTimeout(() => sound.step({ x: eye.x - Math.sin(yaw) * 1.5, y: eye.y - Math.cos(yaw) * 1.5 }, false, 1.3), 250); },
    /* s: { eye, yaw, dt (s), moving, near (metres to the nearest friend), working, on } */
    frame(s) {
      const t = now(), { eye, yaw } = s; turns.push([t, yaw]); while (turns.length && t - turns[0][0] > 650) turns.shift();
      if (flash && t > flash) gone(); if (!s.on) { alone = stood = 0; if (stalk) gone(); return; }
      alone = s.near > 6 ? alone + s.dt : 0; stood = s.moving || s.working ? 0 : stood + s.dt;
      if (walked && !s.moving && t < echo) { echo = 0; setTimeout(() => sound.step({ x: eye.x - Math.sin(yaw) * 1.3, y: eye.y - Math.cos(yaw) * 1.3 }, false, 1.6), 520); setTimeout(() => sound.breath({ side: Math.random() < 0.5 ? -1 : 1 }, 0.5), 1500); last = t; this.log.push('echo'); }      // you stop. It takes one step more
      walked = s.moving;
      if (stalk) {                                                              // it comes nearer each time you have looked at it and looked away
        const a = Math.abs(wrap(Math.atan2(stalk.x - eye.x, stalk.y - eye.y) - yaw)), d = Math.hypot(stalk.x - eye.x, stalk.y - eye.y); if (a < 0.45) stalk.saw += s.dt;
        if (s.moving && stalk.saw > 0.2 || d < 3 || t > stalk.until) { gone(); sound.breath({ side: Math.sin(yaw) > 0 ? 1 : -1 }, 0.7); last = t; return; }
        if (stalk.saw > 0.3 && a > 1.0) { const k = (d - 3.2) / d, x = eye.x + (stalk.x - eye.x) * k, y = eye.y + (stalk.y - eye.y) * k; stalk = { x, y, saw: 0, until: stalk.until + 6000 }; put(x, y, eye, 1); sound.scrape(stalk, 0.6); }
        return;
      }
      if (!free()) return;
      const turned = turns.length > 3 ? Math.abs(turns.reduce((q, v, i) => (i ? q + wrap(v[1] - turns[i - 1][1]) : 0), 0)) : 0;
      if (turned > 1.9 && t - loud > LOUD) { const x = eye.x + Math.sin(yaw) * 2.6, y = eye.y + Math.cos(yaw) * 2.6; if (standable(x, y)) { put(x, y, eye, 1); flash = t + 330; last = loud = t; if (!soft()) sound.sting(0.4); else sound.whisper({ side: 0 }, 0.6, 5); this.log.push('turn'); return; } }
      if (alone > 11 && s.moving && t > echo) { echo = t + 9000; last = t; alone = 0; return; }
      if (stood > 9) { stood = 0; const q = spot(eye, yaw, 9, 13, 0.35, 0.9) || spot(eye, yaw, 6, 9, 0.5, 1.4); if (q) { stalk = { x: q.x, y: q.y, saw: 0, until: t + 22000 }; put(q.x, q.y, eye, 0); sound.scrape(q, 0.4); last = t; this.log.push('stalk'); } }
    }
  };
}
