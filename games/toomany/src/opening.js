// The opening: through the gate, across the yard, and the old stage lights itself. Every picture is a function of f, the second of the approved film (72 s long).
// f runs with the clock, except in the three places where the puppet waits for the player's own hand (MOVES).
// What it needs of the house and of the people is only this: places and a way to look (H.me, H.view), figures with move(x, y, a) and tup (lantern up), a gate with lamps. New rooms and new figures
// can take their place as long as they keep that; the way through the yard is in WAY and TRACK, the cloth in theatre.js.
import { LIGHT } from './house.js';
import { clamp, lerp, ss } from './puppets.js';
import { SEAT, SHEET } from './theatre.js';
import { legend, search, hunt, inBlood } from './acts.js';
import { createRules, EACH } from './rules.js';

const S0 = 14.2, DARK = 62.7, FACE = 64, LUNGE = 67.3, TITLE = 68.7, RULES = 71.2, HOLD = 71.3, END = 72, SHORT = 59.95;      // RULES: on the first night the film stands still here for the rule pictures (rules.js)
export const FILM = { S0, DARK, FACE, LUNGE, TITLE, HOLD, END, SHORT };
/* [second, x, y]: how you walk, between the incense and the tables, and how the friends walk beside you before they spread out into the yard */
const WAY = [[3, 0, -15.2], [7.4, 0, -14.5], [9.6, 0.55, -9.6], [10.7, 1.05, -7.2], [12.1, 0.5, -3.9], [13.2, SEAT.x, SEAT.y]];
const TRACK = [[[3, -1.0, -13.1], [7.2, -1.0, -13.0], [8.6, -0.8, -10.6], [11, -3.3, -6.6], [90, -3.3, -6.6]], [[3, 1.05, -13.3], [7.5, 1.05, -13.2], [9, 1.7, -10.6], [11.2, 3.4, -6.4], [90, 3.4, -6.4]], [[3, 0.30, -12.35], [6.9, 0.30, -12.3], [8.0, -0.2, -10.4], [10.6, 5.6, -6.8], [90, 5.6, -6.8]]];
/* the player's own moves: from a to b of the film the puppet does what the hand does; the prompt is there from `from` to `to` */
export const MOVES = [{ kind: 'walk', a: S0 + 21.95, b: S0 + 23.05, from: S0 + 21.6, to: S0 + 23.3 }, { kind: 'lift', a: S0 + 27.8, b: S0 + 30.0, from: S0 + 27.0, to: S0 + 30.4 }, { kind: 'turn', a: S0 + 33.15, b: S0 + 33.6, from: S0 + 32.9, to: S0 + 34.4 }];
const LINES = [['tale_1', 0.9, 4.5], ['tale_2', 5.0, 9.6], ['tale_3', 10.5, 13.5], ['tale_4', 14.9, 18.1], ['tale_5', 19.0, 21.7], ['tale_6', 22.0, 24.35], ['tale_7', 25.5, 30.3], ['tale_8', 31.9, 36.0], ['tale_9', 38.8, 41.0], ['tale_10', 41.4, 45.4], ['tale_11', 45.9, 48.2]].map(([k, a, b]) => [k, S0 + a, S0 + b]);
const along = (t, ks) => { if (t <= ks[0][0]) return ks[0].slice(1); for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const k = (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]); return ks[i].slice(1).map((v, j) => lerp(ks[i - 1][j + 1], v, k)); } return ks.at(-1).slice(1); };
/* the same, but without corners */
const smooth = (t, ks) => { const w = 0.55; let x = 0, y = 0; for (let i = -3; i <= 3; i++) { const p = along(t + i * w / 3, ks); x += p[0] / 7; y += p[1] / 7; } return [x, y]; };

/* The hand on the glass. Anywhere on the screen is good enough: whoever has never held this game should not have to aim. */
function hands() {
  const down = new Map(), keys = new Set(); let turned = 0; const S = { taps: 0, walk: { x: 0, y: 0, m: 0 }, held: false, get turned() { return turned; }, fresh() { turned = 0; } }, pad = () => ({ x: 77, y: innerHeight - 87 });
  const look = () => {
    let x = 0, y = 0; for (const p of down.values()) { const c = pad(), on = Math.hypot(p.x0 - c.x, p.y0 - c.y) < 75, vx = (p.x - (on ? c.x : p.x0)) / 40, vy = (p.y - (on ? c.y : p.y0)) / 40; if (Math.hypot(vx, vy) > Math.hypot(x, y)) { x = vx; y = vy; } }
    if (keys.has('a') || keys.has('arrowleft')) x = -1; if (keys.has('d') || keys.has('arrowright')) x = 1; if (keys.has('w') || keys.has('arrowup')) y = -1; if (keys.has('s') || keys.has('arrowdown')) y = 1; const m = Math.hypot(x, y), k = m > 1 ? 1 / m : 1; S.walk = { x: x * k, y: y * k, m: m < 0.2 ? 0 : Math.min(1, m * 1.3) }; S.held = keys.has(' ') || [...down.values()].some(p => p.x0 > innerWidth * 0.5); };
  const on = e => { if (e.target.closest && e.target.closest('button')) return; S.taps++; down.set(e.pointerId, { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }); look(); }, mv = e => { const p = down.get(e.pointerId); if (!p) return; turned += Math.abs(e.clientX - p.x); p.x = e.clientX; p.y = e.clientY; look(); }, up = e => { down.delete(e.pointerId); look(); };
  const kd = e => { const k = e.key.toLowerCase(); keys.add(k); if (k === 'arrowleft' || k === 'arrowright') turned += 60; look(); }, ku = e => { keys.delete(e.key.toLowerCase()); look(); }, l = [['pointerdown', on], ['pointermove', mv], ['pointerup', up], ['pointercancel', up], ['keydown', kd], ['keyup', ku]]; l.forEach(([n, f]) => addEventListener(n, f, true));
  S.off = () => l.forEach(([n, f]) => removeEventListener(n, f, true)); return S;
}

/* g: { H, theatre, bill, score, t(key, values), gate, people, front, hand, extras(), colours: the four puppets, which: the question at the end, players, night: 0..2, soft, watching, wait: ms, from: second of the film, seen(): called once when it is over here } */
export function createOpening(g) {
  const { H, theatre, bill, t } = g, me = H.me, cam = H.view, tan0 = Math.tan(cam.fov * Math.PI / 360), names = inBlood(g.which), own = hands(), lampAt = i => (i < g.players ? 4.5 + i * 0.3 : 6.2); let f = g.from || 0, last = performance.now(), wall = 0, told = false, out = 0, outAt = 0, beat = 0, frozen = false, late = [0, 0], rt = 0, taps = 0; const rules = g.night ? null : createRules(), ruling = () => !!rules && !out && f >= RULES && f < HOLD && rt < rules.length; const there = () => H.ranked().slice(0, 2).every(r => { const a = H.assets.get(r.n.id); return a && a.ready; });      // the film waits for its pictures, before it begins and before the stage lights up, 3 s each time
  const waited = {};
  g.score.seek(f); own.fresh(); theatre.open(''); H.ahead(SEAT);
  const tall = () => theatre.tall(H.camera.aspect), wide = k => { cam.fov = 2 * Math.atan(k) * 180 / Math.PI; };
  function run(dt) {                                                                // how far the film goes in dt seconds
    beat += dt; const m = MOVES.find(m => f >= m.a - 1e-6 && f < m.b), next = MOVES.find(m => f < m.a); if (!m) { f = Math.min(f + dt, next ? next.a : 1e9); if (MOVES.some(q => q.a === f)) { own.fresh(); beat = 0; } return; }
    const k = m.kind, alone = g.watching || (waited[k] || 0) >= g.wait / 1000, go = alone ? 1 : k === 'walk' ? own.walk.m : k === 'lift' ? (own.held ? 1 : 0) : 0; if (go < 1) waited[k] = (waited[k] || 0) + dt * (1 - go);
    f = Math.min(m.b, f + dt * go); if (k === 'turn' && !alone) f = Math.max(f, Math.min(m.b, m.a + (m.b - m.a) * own.turned / 110));
  }
  function yard() {
    const [x, y] = smooth(f, WAY), [x2, y2] = smooth(f + 0.05, WAY), sp = Math.hypot(x2 - x, y2 - y) / 0.05, low = ss(12.9, 13.9, f), face = Math.atan2(SHEET.x - x, SHEET.y - y) * ss(8, 9.5, f); me.x = x; me.y = y; me.glide = null; me.vx = me.vy = 0; me.stride = (y + 20) * 0.9; me.walk = clamp(sp / 2.6) * 0.8; cam.yaw = face + 0.03 * Math.sin(f * 0.7) * (1 - ss(12.4, 13.8, f)); cam.pitch = 0.02 * (1 - ss(12, 13.6, f)); wide(lerp(tan0, tall(), ss(12.2, 14.1, f)));
    H.post.uBlack.value = 1 - ss(3, 4.2, f); if (g.gate) { g.gate.lamps.forEach((l, i) => { l.to = f >= lampAt(i) ? 1 : 0; if (f > lampAt(i) + 0.5) l.v = 1; }); g.gate.open = g.gate.to = clamp((f - 6.7) / 2.0); }
    g.people.forEach((p, i) => { const k = TRACK[i % 3], [a, b] = along(f, k), [c, d] = along(f + 0.06, k), mv = Math.hypot(c - a, d - b) / 0.06; if (!p.on) { p.on = true; p.fresh = true; } p.move(a, b, mv > 0.2 ? Math.atan2(c - a, d - b) : 0); p.tup = f > 4.0 + i * 0.28 && f < 6.8 ? 1 : 0; p.lit = true; });
    g.hand.sc.position.y = -0.9 * low; { const L = LIGHT.lamp.value[0]; L.y -= 0.9 * low; L.w *= 1 - 0.5 * ss(12.8, 13.8, f); } g.scenes([g.gate && g.gate.sc, ...g.extras(), g.front.sc, theatre.hung, ...g.people.map(p => p.sc), low < 1 && g.hand.sc]);
  }
  function stage() {
    const s = f - S0, r = s - 23, p = theatre.W, a = s < 18.6 ? legend(s) : s < 31.5 ? search(s, g.colours, t('you'), ss(21.6, 21.9, s) * (1 - ss(24.2, 24.4, s)) + ss(27.0, 27.4, s) * (1 - ss(30.2, 30.6, s))) : hunt(r, g.colours, names);
    if (g.people.some(q => q.on)) g.people.forEach(q => q.hide()); me.x = SEAT.x; me.y = SEAT.y; me.walk = 0; me.vx = me.vy = 0; cam.yaw = cam.pitch = 0; wide(tall()); H.post.uBlack.value = 0; p.zoom = 1 + 0.035 * ss(0, 46, s); p.black = f < SHORT + 0.35 && g.from >= SHORT ? 1 - (f - SHORT) / 0.35 : s > 48.2 ? ss(48.2, 48.42, s) : 0; p.shake = s > 37.95 && s < 38.3 || s > 12.75 && s < 13.05 || s > 24.42 && s < 24.7 ? 7 * Math.sin(s * 90) : 0;
    theatre.show(wall, a, frozen); { const L = LIGHT.lamp.value[0]; L.y -= 0.9; L.w *= lerp(0.5, 1, clamp(a.lamp)); } g.scenes([]);
  }
  function behind() {                                                               // it has come close to the cloth, on your side of the light
    const p = theatre.W, t = f - 23; me.x = SEAT.x; me.y = SEAT.y; g.scenes([]); p.zoom = 1; p.shake = 0; p.black = 0; H.post.uBlack.value = 1; if (f < FACE || f >= LUNGE + 0.42 || g.soft && f >= LUNGE) { p.what = ''; p.red = 0; p.black = 1; return; }
    const lit = t < 41.5 ? [0, 0.5, 0.1, 0, 0.7, 0.3, 1][Math.floor((t - 41) * 14)] ?? 1 : 0.92 + 0.08 * Math.sin(t * 17), q = 0.92 * ss(42.0, 44.1, t) ** 1.3 + (t > 44.3 ? 0.08 : 0), m = 0.35 * ss(43.0, 44.2, t) + 0.65 * ss(44.3, 44.4, t), z = 1 + 0.06 * ss(41, 44.3, t) + 1.9 * ss(44.3, 44.5, t) ** 2, j = t > 44.3 ? 16 : 1.2 * q;
    if (t > 44.52) theatre.scare((t - 44.52) / 0.2, t); else theatre.push(q, m, lit, z, j * Math.sin(t * 81), j * Math.cos(t * 67));
  }
  function rule() {                                                                 // whoever has read a picture taps for the next one
    const p = theatre.W; me.x = SEAT.x; me.y = SEAT.y; me.walk = 0; me.vx = me.vy = 0; cam.yaw = cam.pitch = 0; wide(tall()); H.post.uBlack.value = 0; p.zoom = 1; p.shake = p.black = p.red = 0; const a = rules.at(rt); theatre.show(wall, a, frozen); { const L = LIGHT.lamp.value[0]; L.y -= 0.9; L.w *= lerp(0.5, 1, a.lamp); } g.scenes([]);
  }
  function words() {
    if (ruling()) { bill.hush(false); bill.move(null); bill.title(0, '', '', '', 0); const q = rt % EACH; return bill.say(q < EACH - 0.4 ? t('rule_' + (1 + Math.floor(rt / EACH)) + (q < EACH / 2 - 0.4 ? 'a' : 'b') + (g.players > 3 && rt > EACH * 1.5 - 0.4 ? '_more' : '')) : ''); }
    bill.hush(f >= FACE && f < TITLE);
    const l = LINES.find(([, a, b]) => f >= a && f < b - 0.3), n = k => t('n' + k), text = f > 0.5 && f < 3.2 ? t('tale_hear') : f > 4.4 && f < 5.7 ? t('tale_came', { n: n(g.players) }) : f > 6.35 && f < 8.1 ? t('tale_lamps', { n: n(g.players + 1) }) : l && f >= S0 ? t(l[0]) : ''; bill.say(text, f < 3.6);
    const m = MOVES.find(m => f >= m.from && f < m.to), in01 = m ? clamp((f - m.a) / (m.b - m.a)) : 0; bill.move(m && !g.watching ? m.kind : null, m && m.kind === 'walk' ? { x: f < m.b ? own.walk.x : 0, y: f < m.b ? own.walk.y : 0 } : in01, beat, m && (m.kind === 'walk' ? own.walk.m > 0 : m.kind === 'lift' ? own.held : own.turned > 12) || in01 >= 1);
    bill.title(f - TITLE, '多一个人', t('title') === '多一个人' ? '' : t('title'), t('night' + (g.night + 1)), 1 - ss(HOLD, END - 0.05, f));
  }
  return {
    get f() { return f; }, get over() { return out > 0 && f >= END; }, MOVES,
    /* once for every picture, after the people, the lantern and the gate have been moved. Returns false when the yard can be shown again */
    step() {
      const n = performance.now(), dt = frozen ? 0 : (n - last) / 1000; last = n; wall += dt; if (!frozen) { if (!out) { const k = f < 3 || f >= SHORT ? 0 : 1; if ((f < 3 || f > 12.9 && f < S0 || f >= SHORT && f < SHORT + 0.1) && late[k] < 3 && !there()) late[k] += dt; else if (f < HOLD && f + dt >= RULES && rules && rt < rules.length) { f = Math.max(f, RULES); if (own.taps > taps && rt % EACH > 0.8) rt = (Math.floor(rt / EACH) + 1) * EACH; else rt += dt; taps = own.taps; } else run(dt); if (f >= HOLD) { f = HOLD; if (!told) { told = true; g.seen(); } } } else if (f >= TITLE + 1) f += dt; else if (n - outAt > 450) return false; if (out && f >= END) return false; g.score.step(f); }
      me.still = true; if (f < S0) yard(); else if (f < DARK) stage(); else if (ruling()) rule(); else behind(); if (f < 3) { theatre.W.black = 1; } else if (f < S0) { theatre.W.black = 0; theatre.W.what = ''; } if (out && f < TITLE + 1) theatre.W.black = Math.max(theatre.W.black, (n - outAt) / 400); words(); if (out && f < TITLE + 1) { bill.say(''); bill.move(null); } H.post.uFear.value = 0; if (f >= S0 && f < DARK || ruling()) theatre.lens(H.camera, theatre.W.shake); return true;
    },
    /* the whole team has skipped, or the time is up */
    leave() { if (!out) { out = 1; outAt = performance.now(); } }, freeze(at, q = 0) { frozen = at !== null; if (frozen) { f = at; rt = q; g.score.seek(at); } last = performance.now(); },
    stop() { own.off(); H.ahead(null); bill.remove(); theatre.shut(); g.hand.sc.position.y = 0; cam.fov = 2 * Math.atan(tan0) * 180 / Math.PI; cam.pitch = 0; H.post.uBlack.value = 0; me.still = false; me.walk = 0; g.people.forEach(p => p.hide()); }
  };
}
