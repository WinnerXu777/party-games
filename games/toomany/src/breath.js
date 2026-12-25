// Holding your breath. When it stands beside you, the hand that holds the phone must not tremble. Phones without a motion sensor (or without leave to
// use it), and phones that lie on a table, ask for a finger held still on the screen instead.
const G = 'DeviceMotionEvent';
export function createBreath({ now }) {
  let armed = false, felt = 0, a0 = null, sum = 0, n = 0, winAt = 0, level = 0, quick = 0, peak = 0, peakAt = 0; const usual = [];
  const rms = [];
  function onMotion(e) {
    const a = e.acceleration && e.acceleration.x != null ? e.acceleration : e.accelerationIncludingGravity; if (!a || a.x == null) return; const t = now(), v = [a.x, a.y, a.z];
    if (!a0) a0 = v; let d = 0; for (let i = 0; i < 3; i++) { a0[i] += (v[i] - a0[i]) * 0.08; d += (v[i] - a0[i]) ** 2; }       // what is left after taking away the slow part: gravity, or a sensor that is a little off
    quick += (d - quick) * 0.3; if (Math.sqrt(quick) > peak || t - peakAt > 400) { peak = Math.sqrt(quick); peakAt = t; }                       // a jerk: over a few samples, so that a tap on the glass is not one. Turning the phone is not counted
    const r = e.rotationRate; if (r && r.alpha != null) d += ((r.alpha ** 2 + r.beta ** 2 + r.gamma ** 2) / 400) * 0.25;
    felt = t; sum += d; n++; if (t - winAt > 350) { level = Math.sqrt(sum / n); sum = n = 0; winAt = t; rms.push([t, level]); while (rms.length > 40) rms.shift(); }
  }
  return {
    /* call it from a tap: iPhones ask the player for leave only then */
    async ask() { if (armed || !(G in window)) return; try { const M = window[G]; if (M.requestPermission && (await M.requestPermission()) !== 'granted') return; armed = true; addEventListener('devicemotion', onMotion); } catch { /* it stays with the finger */ } },
    /* while nothing is happening: how much this hand trembles by itself */
    learn(calm) { if (!calm || !rms.length || now() - felt > 500) return; const l = rms[rms.length - 1]; if (usual.length && usual[usual.length - 1][0] === l[0]) return; usual.push(l); if (usual.length > 60) usual.shift(); },
    get usual() { if (!usual.length) return 0.18; const s = usual.map(x => x[1]).sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; },
    get limit() { return Math.min(1.5, Math.max(0.55, this.usual * 2.2)); },
    /* the hardest jerk of the last moments, in metres per second squared: walking about gives 1 to 4, a real start 6 and more, a shake 12 and more */
    get jerk() { return armed && now() - felt < 600 && now() - peakAt < 400 ? peak : 0; }, get feels() { return armed && now() - felt < 2000; },
    /* a real hand is never as quiet as a table */
    get sensor() { return armed && now() - felt < 600 && this.usual > 0.012; },
    get level() { return now() - felt < 600 ? level : 0; }, feed: onMotion, arm() { armed = true; }
  };
}
