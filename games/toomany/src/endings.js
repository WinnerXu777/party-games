// How the night ends. First what this phone sees of it, in the house: you walk out and the lamps are counted, or you stay behind the gate, or you sit in the front row, or somebody knocks in the dark.
// Then the old stage lights itself once more and shows what really happened (truth.js). Every picture is a function of the second s of its part.
// Of a figure it needs move(x, y, a), tup, lit, and unmask(k, bare): k 0..1 how far the head has come off, bare: hide the sash and the name. An older figure without unmask is helped by shed().
import * as THREE from 'three';
import { LIGHT, EYE } from './house.js';
import { clamp, lerp, ss } from './puppets.js';
import { SEAT } from './theatre.js';
import { acts, lastAct } from './truth.js';
import { player } from './score.js';

const OUT = -15.35, PI = Math.PI;
/* the figures of cast.js: hat, veil and head come off, and a stump stays */
export function shed(f, k, bare) {
  if (f.unmask) return f.unmask(k, bare); let c = f.shed; if (!c) { const body = f.g.children.find(x => x.children && x.children.length > 6); if (!body) return; const l = body.children, top = [l[2], l[l.length - 2], l[l.length - 1]], neck = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.06, 0.05, 20), l[1].material.clone()); neck.material.uniforms.c.value.set('#5d0d09'); Object.assign(neck.material.uniforms, { uLamp: LIGHT.lamp, uMurder: LIGHT.murder, uDim: LIGHT.dim }); neck.position.y = 1.565; neck.frustumCulled = false; body.add(neck); c = f.shed = { top, at: top.map(m => m.position.clone()), neck, sash: l[1] }; }
  c.neck.visible = k > 0; c.sash.visible = !bare; f.tagged = bare ? false : undefined; c.top.forEach((m, i) => { m.visible = !bare; m.position.copy(c.at[i]); m.position.y -= k * (i ? 1.68 : 1.5); m.position.z = c.at[i].z - 0.42 * k; m.rotation.set(-0.5 * k, 0, 0.35 * k); });
}

/* Which ending this phone gets. here: who took part to the end */
export function ending(r, me, here) {
  const out = here.filter(i => !r.left.includes(i)), odd = out.filter(i => r.haunted.includes(i))[0], had = r.haunted.length ? r.haunted[r.haunted.length - 1] : null, nobody = !out.length || r.why === 'dark' || r.why === 'both' || r.why === 'time' && !r.won;
  const yard = r.why === 'dark' || r.why === 'both' ? 'dark' : nobody ? 'seat' : me !== null && r.left.includes(me) ? 'stay' : odd === undefined ? 'home' : odd === me ? 'you' : 'odd';
  return { yard, last: nobody ? 'full' : odd !== undefined ? 'ghost' : r.ever.some(Boolean) || r.haunted.length ? 'win' : 'quiet', out, odd: odd === undefined ? null : odd, had };
}

/* g: { H, theatre, bill, S, X, t, gate, people, spook, front, hand, scenes(list), here: seats, me, names, leathers, result, soft, green(seat), dark(on), done() } */
export function createEnding(g, what) {
  const { H, theatre, bill, t, S, X } = g, my = H.me, cam = H.view, L = LIGHT.lamp.value, e = Object.assign(ending(g.result, g.me, g.here), what ? { yard: what } : {}), ST = { x: 0, y: 5 }, GATE = { x: 0, y: -11 }, tan0 = Math.tan(cam.fov * PI / 360), fov = k => { cam.fov = 2 * Math.atan(k) * 180 / PI; };
  const at = (x, y, yaw, pitch = 0) => { my.x = x; my.y = y; my.z = 0; my.glide = null; my.vx = my.vy = 0; my.still = true; cam.yaw = yaw; cam.pitch = pitch; cam.vy = cam.vp = 0; }, black = k => { theatre.W.black = clamp(k); };
  const walkers = e.out.filter(i => i !== g.me), mates = walkers.filter(i => i !== e.odd).concat(e.odd !== null && e.odd !== g.me ? [e.odd] : []).map(i => g.people.find(f => f.seat === i)).filter(Boolean), show = f => { if (!f.on) { f.on = true; f.fresh = true; } return f.sc; }, unlit = f => { L[f.slot].w = 0; f.snuffed = true; };
  const put = (f, x, y, a, up) => { f.move(x, y, a); f.x = x; f.y = y; f.a = a; f.tup = up; f.snuffed = false; }, gate = open => { if (g.gate) g.gate.open = g.gate.to = open; }, lamps = (list, green = []) => g.gate && g.gate.lamps.forEach((l, i) => { l.v = l.to = list[i] || 0; if (green[i] && list[i] > 0.05 && l.mt && l.mt.uniforms.c) l.mt.uniforms.c.value.set('#58d070'); });
  const spot = [[-1.05, -12.75], [1.05, -12.85], [0.02, -12.35]], lampAt = [6.3, 6.95, 7.6];
  /* ---- walking out, and the lamps over the gate. s 0 to 12.2 */
  function walkOut(s) {
    const odd = e.yard === 'odd' ? mates[mates.length - 1] : null, you = e.yard === 'you', ghost = odd || you, n = e.out.length, on = n - (ghost ? 1 : 0), k = ss(4.2, 5.6, s), g9 = ss(8.9, 9.05, s), fall = clamp((s - 9.75) / 0.42) ** 2; g.dark(ghost && s > 10.75);
    if (s < 4.2) { const y = lerp(-7.2, -13.9, clamp((s + 0.3) / 4.5)), side = 1.0 * ss(-9.6, -7.8, y); at(0.12 * Math.sin(s) + side, y, PI); my.stride = -y; my.walk = 0.7; mates.forEach((f, i) => { const [x, d] = [[-0.8, 2.6], [0.75, 3.2], [0.05, 4.4]][i]; put(f, x, y - d, PI, 0); f.walk = 1; }); fov(tan0); }
    else { at(0, lerp(-13.9, OUT, k), PI * (1 - k)); my.stride = 13.9 + k * 1.45; my.walk = 0.4 * Math.sin(k * PI); fov(tan0 * lerp(1, 0.92, k)); mates.forEach((f, i) => { const [x, y] = f === odd ? spot[2] : spot[i % 3]; put(f, x, y, PI, s > 5.8 + i * 0.1 ? 1 : 0); f.walk = 0; }); }
    gate(1); lamps(g.gate ? g.gate.lamps.map((_, i) => (i < on ? ss(lampAt[i] ?? 8.2, (lampAt[i] ?? 8.2) + 0.12, s) : i === on && ghost ? ss(8.9, 9.02, s) : 0)) : [], g.gate ? g.gate.lamps.map((_, i) => ghost && i === on) : []); black(1 - ss(0, 0.7, s)); H.post.uFear.value = 0;
    if (odd) { if (g9 > 0) g.green(odd.seat); shed(odd, fall); }
    if (you) { if (g9 > 0) g.green(g.me); mates.forEach(f => { f.tup = s > 9.2 ? 1 : f.tup; if (s > 9.1) { const q = 0.5 * ss(9.1, 9.7, s); put(f, f.x, f.y + q, PI, 1); } }); my.low = 1.45 * fall; cam.pitch = 0.42 * ss(9.8, 10.3, s); g.tilt = 1.25 * fall + (fall >= 1 ? 0.10 * Math.exp(-(s - 10.17) * 6) * Math.sin((s - 10.17) * 26) : 0); }      // it is your own head that comes off
    if (!ghost) {                                                                  // everybody is here. The house shuts its gate, and the front row looks after you
      const q = ss(8.4, 9.4, s); mates.forEach((f, i) => { put(f, [-1.9, 1.9, -2.6][i], -13.2, PI, 0); }); if (s < 8.4) mates.forEach((f, i) => put(f, ...spot[i % 3], PI, s > 5.8 ? 1 : 0)); fov(tan0 * lerp(0.92, 0.42, q)); g.front.turn(ss(9.3, 10.4, s), { x: 0, y: OUT }); gate(1 - ss(9.9, 11.7, s)); if (s > 8.4 && g.gate) { const x = n; if (g.gate.lamps[x]) g.gate.lamps[x].v = g.gate.lamps[x].to = s > 10.9 && s < 11.6 ? [0.4, 0, 0.9, 0.2, 1][Math.floor((s - 10.9) * 7.1)] ?? 0 : 0; }
      black(Math.max(1 - ss(0, 0.7, s), ss(11.85, 12.1, s))); g.scenes([g.gate && g.gate.sc, s > 8.4 && g.front.sc, ...mates.map(show), s < 9 && g.hand.sc]); if (s > 8.9) for (const [i, x] of [[1, -4.6], [2, -2.2], [3, 2.2], [4, 4.6]]) L[i].set(x, 1.8, 2.6, 15 * ss(8.9, 9.5, s)); L[0].w *= 1 - 0.75 * q; return;
    }
    g.scenes([g.gate && g.gate.sc, ...mates.map(show), g.hand.sc]);
    if (s > 10.75) { lamps([]); mates.forEach(unlit); L[0].w = 0; black(0.62); const a = s > 11.45 && s < 11.62, b = s > 11.95 && s < 12.12 && !g.soft; g.scenes([]);
      if ((a || b) && !g.soft) { black(0); H.post.uFear.value = 0.8; g.tilt = 0; my.low = 0; at(0, OUT, 0); const d = a ? 1.35 : 0.88; if (odd) { shed(odd, 1, true); put(odd, 0, OUT + d, PI, 0); odd.snuffed = true; g.scenes([g.gate && g.gate.sc, show(odd)]); } else { g.spook.put(0, OUT + d * 0.75, EYE - 1.60, PI, 2); g.scenes([g.gate && g.gate.sc, g.spook.sc]); } L[0].set(0.1, 1.35, -OUT - 0.1, 5.4); }
      if (s > 12.12) black(1); }
  }
  /* ---- the gate shuts, and you are on the wrong side. 0 to 8.6 */
  function stay(s) {
    const turn = ss(6.7, 7.15, s); at(0, -8.7, PI * (1 - turn)); my.walk = 0; fov(tan0 * 0.82); gate(1 - ss(1.2, 5.6, s)); lamps([]); mates.forEach((f, i) => { put(f, [-0.42, 0.40, 0.02][i], lerp([-12.6, -13.4, -11.8][i], [-16.2, -17, -15.6][i], clamp(s / 5)), PI, 0); f.walk = 0.7; }); g.dark(s > 6.35); black(Math.max(1 - ss(0, 0.8, s), s > 7.75 ? 1 : 0)); H.post.uFear.value = 0.2; const l = [g.gate && g.gate.sc, ...mates.map(show), s < 6.4 && g.hand.sc];
    if (s > 6.4) { L[0].w = 0; if (s > 7.1 && s < 7.75) { const d = 0.80 - 0.22 * (s - 7.1) / 0.65; g.spook.put(0.01 * Math.sin(s * 70), -8.7 + d, EYE - 1.60, PI, g.soft ? 1 : 2); l.push(g.spook.sc); L[0].set(0.1, 1.0, 8.7 - 0.15, 1.5); H.post.uFear.value = 1; } } g.scenes(l);
  }
  /* ---- the incense is out: your seat was kept for you. 0 to 8.4 */
  function seat(s) {
    const pan = ss(2.7, 4.6, s); at(0.75, -1.15, lerp(0, 1.35, pan), 0.02); my.low = 0.36; fov(tan0); g.dark(false); H.post.uFear.value = 0.25; g.front.turn(clamp((s - 5.2) / 1.3), { x: 0.75, y: -1.15 }); black(Math.max(1 - ss(1.0, 1.9, s), s > 7.6 ? 1 : 0)); L[0].set(0.95, 1.55, 0.75, 3.6 * (s > 7.1 ? 0.35 + 0.65 * Math.abs(Math.sin(s * 31)) : 1)); g.people.forEach(f => f.on && f.hide()); g.scenes([g.front.sc, theatre.hung]);
  }
  /* ---- no light is left. It knocks once for every guest, and once more. */
  const knocks = g.here.length + 1, DK = 1.5 + knocks * 0.8;
  function dark(s) { const f = DK + 0.8; g.dark(true); my.still = true; H.post.uFear.value = 0.6; g.people.forEach(q => q.on && q.hide()); black(clamp(s / 0.5) * 0.72); L[0].w = 0; const l = [];
    if (s > f && s < f + 0.62 && !g.soft) { black(0); const d = 0.66 - 0.16 * (s - f) / 0.62, x = my.x + Math.sin(cam.yaw) * d, y = my.y + Math.cos(cam.yaw) * d; cam.pitch = 0; g.spook.put(x, y, my.z + EYE - 1.60 - my.low, cam.yaw + PI, 2); L[1].set(x - Math.sin(cam.yaw) * 0.45, my.z + 0.95, -(y - Math.cos(cam.yaw) * 0.45), 0.9); H.post.uFear.value = 1; l.push(g.spook.sc); } if (s >= f + 0.62) black(1); g.scenes(l); }

  const steps = (n, gap, from = 0.2) => Array.from({ length: n }, (_, i) => [from + i * gap, () => { S.step({ side: i % 2 ? 0.15 : -0.15 }, false, 1); }]), scream = v => () => { X.scream(v); if (g.soft) S.whisper({ side: 0 }, 0.9, 8); else S.sting(1.3); X.boom(0.9); };
  const count = e.out.map((_, i) => i).slice(0, e.out.length - (e.yard === 'home' ? 0 : 1)).map(i => [lampAt[i] ?? 8.2, () => { S.clap(ST, 1.2); S.flare({ side: i * 0.4 - 0.5 }, 0.8); }]);
  const YARD = {
    home: { len: 12.2, step: walkOut, cap: s => (s > 0.8 && s < 3.4 ? t('out') : s > 5.7 && s < 8 ? t('count') : s > 9.2 && s < 11.6 ? t(g.result.left.length ? 'oneLess' : 'allOut') : ''), cues: [[0.1, () => S.mood(0.25, 1, 0.6)], [0.4, () => S.creak(GATE, 0.5)], ...steps(9, 0.47), ...count, [8.5, () => { S.silence(0.8); S.mood(0.35, 0, 1); }], [9.4, () => S.breath({ side: 0.6 }, 0.35)], [9.9, () => S.creak(GATE, 1.3)], [10.95, () => S.flare(GATE, 0.5)], [11.7, () => { S.knock(GATE, 1, 1.8); S.gong(GATE, 0.7); }]] },
    odd: { len: 12.4, step: walkOut, cap: s => (s > 0.8 && s < 3.4 ? t('out') : s > 5.7 && s < 8.3 ? t('count') : ''), cues: [[0.1, () => S.mood(0.25, 1, 0.6)], [0.4, () => S.creak(GATE, 0.5)], ...steps(9, 0.47), ...[0, 1, 2, 3].map(i => [1.0 + i * 0.8, () => S.pluck([7, 8, 9, 7][i], null, 0.6)]), ...count, [8.2, () => { S.silence(0.4); S.heart(0.8); }], [8.9, () => { S.gong(ST, 1.3); S.pluck(0, ST, 1.2); S.pluck(1, ST, 1); }], [9.3, () => X.riser(1.4, 0.5)], [9.75, () => X.crack(0.9)], [10.16, () => { S.knock(ST, 1, 1.8); S.scrape(ST, 0.8); }], [10.72, () => { S.puff(null, 1.4); S.heart(1); }], [11.44, () => { if (!g.soft) S.sting(0.55); X.crack(0.8); }], [11.94, scream(1)], [12.35, () => { X.crack(1.5); S.silence(0.01); S.heart(0); }]] },
    stay: { len: 8.6, step: stay, cap: s => (s > 1.4 && s < 5.4 ? t('stay') : ''), cues: [[0.1, () => S.mood(0.4, 0, 0.6)], [1.2, () => S.creak(GATE, 1.4)], [3.4, () => S.creak(GATE, 1.2)], ...[0, 1, 2, 3, 4, 5].map(i => [0.4 + i * 0.6, () => S.step({ x: 0, y: -13 }, false, 1 - i * 0.12)]), [5.6, () => { S.knock(GATE, 1, 2); X.boom(0.5); S.silence(0.3); }], [6.3, () => S.puff(null, 1.4)], [6.45, () => { S.heart(1); S.breath({ side: 0.3 }, 1); }], [7.1, scream(1)], [7.75, () => { S.silence(0.01); S.heart(0); X.crack(1); }]] },
    seat: { len: 8.4, step: seat, cap: s => (s > 1.6 && s < 5.4 ? t('seat') : ''), cues: [[0, () => { S.silence(0.4); S.heart(0); S.puff(null, 1); }], [1.4, () => S.gong(ST, 1.4)], [1.9, () => S.overture(ST, 3.0)], [5.15, () => S.silence(0.02)], [5.3, () => S.creak({ x: 3, y: 0 }, 0.6)], [6.4, () => S.breath({ side: 0.6 }, 0.8)], [7.6, () => { if (g.soft) S.whisper({ side: 1 }, 0.8, 8); else { X.scream(0.5); S.sting(0.8); } X.boom(1); }]] },
    dark: { len: DK + 2.3, step: dark, cap: s => (s > 0.8 && s < DK - 0.4 ? t('dark') : ''), cues: [[0, () => { S.silence(0.3); S.heart(1); S.puff(null, 1); }], ...Array.from({ length: knocks }, (_, i) => [1.5 + i * 0.8, () => S.knock(i === knocks - 1 ? { side: 0 } : { side: [-1, 1, -0.6, 0.6][i % 4] }, 1, i === knocks - 1 ? 1.5 : 1)]), [DK + 0.3, () => { S.silence(0.02); S.heart(0); }], [DK + 0.8, scream(1.1)]] }
  };
  YARD.you = Object.assign({}, YARD.odd, { cap: s => (s > 0.8 && s < 3.4 ? t('out') : s > 5.7 && s < 8.3 ? t('count') : s > 9.0 && s < 10.7 ? t('lampMore') : '') });

  /* ---- the stage */
  const say = c => { const v = Object.assign({}, c[1]); v.thing = v.task ? t('thing_' + v.task) : ''; return t(c[0], v); }, play = acts(g.result, g.leathers, g.names, g.here, 3), had = e.last === 'full' ? e.had : e.last === 'ghost' ? e.odd : e.had !== null && g.result.left.includes(e.had) ? e.had : null, last = lastAct(e.last, g.result, g.leathers, g.here, had);
  const parts = [YARD[e.yard]], stage = (a, cap, first) => ({ len: a.len, on: true, cap, cues: a.cues.map(([s, f]) => [s, () => f(S, X, ST)]).concat(first ? [[0, () => { S.flare(ST, 1.5); S.drum(ST, 1.4); S.mood(0.3, 0, 1); }]] : [[0, () => S.flare(ST, 0.9)]]), step(s, wall, frozen) { at(SEAT.x, SEAT.y, 0); my.low = 0; my.walk = 0; g.dark(false); fov(theatre.tall(H.camera.aspect)); g.people.forEach(f => f.on && f.hide()); H.post.uFear.value = 0; const p = a.at(s); black(0); theatre.W.shake = p.red > 0.44 && s < 3 ? 7 * Math.sin(s * 90) : 0; theatre.show(wall, p, frozen); L[0].w *= lerp(0.5, 1, clamp(p.lamp)); L[0].y -= 0.9; g.scenes([]); } });
  const wait = { len: 0.8, step() { at(SEAT.x, SEAT.y, 0); my.low = 0; g.people.forEach(f => f.on && f.hide()); black(1); g.scenes([]); }, cap: () => '', cues: [[0.4, () => S.clap(ST, 1.4)]] }; parts.push(wait); play.forEach((a, i) => parts.push(stage(a, () => say(a.cap), i === 0))); const nm = had === null ? '' : g.names[had];
  parts.push(stage(last, s => (e.last === 'full' ? (s < 3.5 ? t('houseFull') : t('newGuests')) : e.last === 'ghost' ? t('stillFace', { name: nm }) : e.last === 'quiet' ? t('quietNight') : had !== null ? t('stillFace', { name: nm }) : t('youWin')), !play.length));
  let i = 0, began = performance.now(), last0 = began, wall = 0, s = 0, frozen = null, quit = false, seen = false; let came = began; let pl = player(parts[0].cues); theatre.open(''); H.ahead(SEAT);
  return {
    what: what || e.yard, parts, get part() { return i; }, get s() { return s; },
    step() {
      const n = performance.now(); wall += (n - last0) / 1000; last0 = n; g.tilt = 0;
      if (!seen && frozen === null) {                                                // a new place: it stays dark until its pictures have arrived, 4 s at most
        parts[i].step(0, wall, true); black(1); if (quit) return false; if (!H.ranked().slice(0, H.quality.layers).every(r => { const a = H.assets.get(r.n.id); return a && a.ready; }) && n - came < 4000) return true; seen = true; began = n;
      }
      if (frozen === null) { s = (n - began) / 1000; if (quit) return false; if (s >= parts[i].len) { if (++i >= parts.length) return false; began = n; s = 0; pl = player(parts[i].cues); my.low = 0; if (parts[i] === wait) { seen = false; came = n; } } pl.step(s); } else { let q = frozen; i = 0; while (i < parts.length - 1 && q >= parts[i].len) q -= parts[i++].len; s = q; }
      const p = parts[i]; if (!p.on) { theatre.W.what = ''; theatre.W.red = theatre.W.shake = 0; } p.step(s, wall, frozen !== null); bill.say(p.cap(s)); theatre.W.zoom = 1; if (g.tilt) H.camera.rotation.z = g.tilt; if (theatre.W.shake) theatre.lens(H.camera, theatre.W.shake); return true;
    },
    skip() { quit = true; }, freeze(at) { frozen = at; last0 = performance.now(); },
    stop() { H.ahead(null); bill.remove(); theatre.shut(); g.dark(false); my.low = 0; my.still = false; fov(tan0); g.spook.on = false; g.people.forEach(f => { shed(f, 0); f.snuffed = false; f.hide(); }); H.post.uFear.value = 0; H.post.uBlack.value = 0; }
  };
}
