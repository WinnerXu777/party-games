// Plays the pool of ../haunts.js: what the rooms do by themselves. It only decides when; answers.js moves the parts and makes the sounds.
import { wrap } from './house.js';

const BACK = 1.9, LOOK = 0.42, SETTLE = 3500, HELD = 700;            // radians off the middle of the picture; ms in the room before anything may happen, and how long the player must stand so

/* pool: haunts.js. answers: createAnswers(). part(id): a part of the live room, or null. soft(): loud shocks are off. quiet(): ms since the last shock. gap: ms between two shocks. memory: { read(), write(o) }, what this phone has played on which night */
export function createHaunting({ pool, answers, part, soft, quiet, gap, memory, now = () => performance.now(), random = Math.random }) {
  let tonight = null, last = {}, night = 0, begun = 0, before = -1e9, room = '', since = 0, held = null, heldAt = 0; const played = [];
  function draw() { last = memory.read() || {}; night = 1 + Math.max(0, ...Object.values(last)); tonight = pool.pool(last, random); }
  function start(h, x, y) { played.push(h.id); last[h.id] = night; memory.write(last); before = now(); answers.haunt({ ...h, cues: h.kind === 'loud' && soft() ? h.soft : h.cues }, x, y); }
  return {
    played, get tonight() { return tonight; }, force(id) { const h = pool.HAUNTS.find(q => q.id === id), p = h && part(h.at); if (p) start(h, p.at.x, -p.at.z); return !!p; },      // force: for tests and pictures
    /* in every frame of the search. me: { x, y, yaw }. area: the area of tasks.js. calm: nothing else happens to this player just now. Gives back the scare that has begun, or null */
    frame(me, area, calm) {
      if (!tonight) draw(); const t = now(); if (!begun) begun = t; if (area !== room) { room = area; since = t; held = null; } if (!calm || answers.playing) { held = null; return null; }
      if (t - begun < pool.FIRST || t - before < pool.GAP || t - since < SETTLE) return null;
      const fit = h => {
        if (h.room !== room || played.includes(h.id) || h.kind === 'loud' && !soft() && (quiet() < gap || t - begun < pool.FIRST_LOUD)) return false; const p = part(h.at); if (!p || answers.moved(h.at)) return false;
        const x = p.at.x, y = -p.at.z; if (Math.hypot(x - me.x, y - me.y) > h.near) return false; const a = Math.abs(wrap(Math.atan2(x - me.x, y - me.y) - me.yaw)); return h.turned ? a > BACK : a < LOOK;
      }, h = tonight.find(fit) || null;
      if (h !== held) { held = h; heldAt = t; } if (!h || t - heldAt < HELD) return null; const p = part(h.at); held = null; start(h, p.at.x, -p.at.z); return h;
    }
  };
}
