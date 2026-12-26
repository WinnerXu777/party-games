// What happens to whoever loses. Three parts without a cut: the bridge (how they lost), the dark moment, and one scene of the pool (punishments.js).
// It is made for the one who holds the phone: it is quiet for a long time, it is about them (their colour, their hat, their friends), and it answers when they turn or touch the screen.
// Every picture is a function of the second s of its part, and of what the player does. No fast flashing. soft: no shock, it ends in a whisper and slow dark.
import * as THREE from 'three';
import { LIGHT, EYE, clamp, lerp, wrap } from './house.js';
import { audience } from './cast.js';
import { standIn } from './actors.js';
import { player } from './score.js';

const PI = Math.PI, Q = window.TooManyPunish, KEY = 'toomany.punished', ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, li = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
const kept = { read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* private mode */ } } };
const words = k => Q.words[k][(document.documentElement.lang || 'en').startsWith('zh') ? 1 : 0];

/* A piece of cloth in front of the eyes, painted over the finished picture. up: how much of the view is free, from below; drop: how far it has come down */
function veilOf(H, color) {
  const u = { uC: { value: new THREE.Color(color) }, uDrop: { value: 0 }, uUp: { value: 0 }, uT: { value: 0 }, uLit: { value: 1 }, uThick: { value: 0.8 }, uAsp: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `varying vec2 v; uniform vec3 uC; uniform float uDrop, uUp, uT, uLit, uThick, uAsp;
      float n(vec2 p){ return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5); }
      void main(){ vec2 p = vec2((v.x - 0.5) * uAsp, v.y); float hem = 0.018 * sin(p.x * 9.0 + uT * 1.3) + 0.012 * sin(p.x * 23.0 - uT * 0.9), low = max(1.0 - 1.12 * uDrop, 1.12 * uUp - 0.06) + hem - 0.05 * uUp * cos(p.x * 5.0); if (v.y < low) discard;
        float s = p.x * 15.0 + 0.8 * sin(p.y * 3.1 + uT * 0.7) + p.y * 1.4, f = 0.55 + 0.30 * sin(s) + 0.18 * sin(s * 2.7 + 1.0), breath = 0.06 * sin(uT * 2.1) * (1.0 - distance(v, vec2(0.5, 0.42)));
        float weave = 0.5 + 0.5 * sin(p.x * 620.0) * sin(p.y * 620.0), edge = 1.0 - smoothstep(0.0, 0.018, v.y - low), dirt = 0.86 + 0.14 * n(p * 90.0); vec3 c = uC * (0.16 + 0.55 * f + breath) * dirt * (0.8 + 0.2 * weave) * uLit * (0.55 + 0.75 * exp(-3.5 * dot(v - vec2(0.5, 0.35), v - vec2(0.5, 0.35))));
        gl_FragColor = vec4(pow(max(c, 0.0), vec3(0.4545)) * 0.62, clamp(uThick + 0.12 * (0.5 - f) + 0.2 * edge, 0.0, 1.0)); }` });
  const sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); q.frustumCulled = false; sc.add(q);
  return { u, on: false, paint(r) { if (this.on) { u.uAsp.value = innerWidth / innerHeight; r.render(sc, cam); } }, dispose() { q.geometry.dispose(); m.dispose(); } };
}

/* A few of those who have no face. They share the figure of the game's own Stand-In, so another one costs almost nothing but its drawing */
function crowd(n) {
  const sc = new THREE.Scene(), list = [], none = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); let gone = false;      // none: they throw no shadow on themselves, so they do without the 4 MB each that one would take
  for (let i = 0; i < n; i++) { const g = new THREE.Group(), f = { g, A: null, at: -1, x: 0, y: 0 }; g.visible = false; sc.add(g); list.push(f); standIn().then(A => { if (gone) return; f.A = A; A.shade.off(); A.shade.u.tShadow.value = none; g.add(A.root); }).catch(e => console.warn('one less:', e.message)); }
  return { sc, list, put(f, x, y, z, a, nod = 0, roll = 0, turn = 0, d = 3) { f.x = x; f.y = y; f.g.visible = true; f.g.position.set(x, z, -y); f.g.rotation.y = -a; if (f.A) { f.A.turn(turn, nod); f.A.body.at.head.rotation.z = roll; f.A.body.apart(d); } }, strain(f, w, t) { if (f.A) f.A.strain(w, t); },
    dispose() { gone = true; none.dispose(); for (const f of list) if (f.A) { for (const m of Object.values(f.A.M)) m.dispose(); f.A.shade.rt.dispose(); f.A.body.sk.dispose(); } } };
}

/* g: what createEnding() gets, and why: 'late', 'moved', 'trust' or 'seen'; by: the seat of whom they trusted, or null; ghost, costume(seat): a figure to use and what it wears. id: a scene of the pool; without it the one this phone has not had for longest */
export function createPunishment(g, id) {
  const { H, S, X, theatre, bill } = g, me = H.me, cam = H.view, L = LIGHT.lamp.value, last = kept.read(), again = !!id && false, which = id || Q.pick(last, Math.random), known = !!last[which], fov0 = cam.fov, home = { x: me.x, y: me.y, yaw: cam.yaw }, dim0 = LIGHT.dim.value;
  const mine = g.costume && g.me !== null ? g.costume(g.me) : ['#7a1712', null], veil = veilOf(H, mine[0]), over = H.hooks.over, all = [], ST = { x: 0, y: 6.2, z: 1.02 };
  if (!id) { last[which] = 1 + Math.max(0, ...Object.values(last)); kept.write(last); }
  H.hooks.over = (r, c) => { veil.paint(r); over && over(r, c); };
  /* the night goes on for the others, and the page goes on hearing where they are: until this is over the figures listen only to us */
  const held = [...g.people, g.ghost].filter(Boolean).map(f => { const own = { move: f.move, hide: f.hide, dress: f.dress }; f.move = f.hide = f.dress = () => {}; return { f, own }; }), of = f => held.find(q => q.f === f).own;
  /* ---- the eyes. The page turns cam.yaw when the player drags; what it has turned since the last picture is what they wanted */
  let base = home.yaw, set = null, look = { x: 0, y: 0 }, free = [0, 0]; const at = (x, y, yaw, pitch, z = 1, low = 0) => {
    if (set && !frozen) { look.x += wrap(cam.yaw - set[0]); look.y += cam.pitch - set[1]; } look.x = clamp(look.x, -free[0], free[0]); look.y = clamp(look.y, -free[1], free[1]);
    me.x = x; me.y = y; me.glide = null; me.vx = me.vy = 0; me.walk = 0; me.still = true; me.low = low; base = yaw; cam.yaw = wrap(yaw + look.x); cam.pitch = clamp(pitch + look.y, -1.4, 1.4); cam.vy = cam.vp = 0; const wide = Math.max(0.38 / H.camera.aspect, 0.58) * z, k = i || !BRIDGE[g.why] ? 1 : ss(0, 1.2, s); cam.fov = 2 * Math.atan(lerp(Math.tan(fov0 * PI / 360), wide, k)) * 180 / PI; set = [cam.yaw, cam.pitch];
  };
  const black = k => { theatre.W.black = clamp(k, 0, 1); }, seen = (x, y) => Math.abs(wrap(Math.atan2(x - me.x, y - me.y) - cam.yaw)) < Math.atan(Math.tan(cam.fov * PI / 360) * H.camera.aspect) + 0.16, noise = (s, k) => 0.6 * Math.sin(s * 47 + k) + 0.4 * Math.sin(s * 71 + k * 3);
  const others = k => { for (let i = 1; i < L.length; i++) if (i !== k) L[i].w = 0; }, hide = () => { held.forEach(({ f, own }) => f.on && own.hide()); g.spook.on = false; };
  /* ---- sounds that only this has: hands that clap, one or many */
  let noisy = null; const hands = (side, v, f = 1150) => { const c = S.ctx; if (!c || c.state !== 'running') return; if (!noisy || noisy.sampleRate !== c.sampleRate) { noisy = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noisy.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t = c.currentTime + 0.005, n = c.createBufferSource(), b = c.createBiquadFilter(), a = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); n.buffer = noisy; b.type = 'bandpass'; b.frequency.value = f * (0.8 + 0.5 * Math.random()); b.Q.value = 1.1; a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(v, t + 0.002); a.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); if (p.pan) p.pan.value = clamp(side, -1, 1); n.connect(b); b.connect(a); a.connect(p); p.connect(c.destination); n.start(t, Math.random() * 0.8, 0.12); };
  const ear = (side, v) => S.breath({ side }, v);

  /* ================================================================ the bridges. They begin where the player stands */
  const clear = (() => { for (const o of [0, 0.3, -0.3, 0.6, -0.6, 1, -1, 1.5, -1.5, 2.1, -2.1, 2.7, -2.7, PI]) if ([0.9, 1.4, 1.9, 2.4].every(d => H.standable(home.x + Math.sin(home.yaw + o) * d, home.y + Math.cos(home.yaw + o) * d))) return home.yaw + wrap(o); return home.yaw; })();
  const ahead = (d, side = 0, a = clear) => [home.x + Math.sin(a) * d + Math.cos(a) * side, home.y + Math.cos(a) * d - Math.sin(a) * side], from = (s, t = 1.1) => home.yaw + wrap(clear - home.yaw) * ss(0, t, s), gutter = (s, a, b) => 1 - 0.6 * li(a, b, s) - 0.25 * Math.max(0, Math.sin(s * 9)) * li(a, b, s);
  if (g.why === 'trust' && g.ghost && g.costume && g.by != null) of(g.ghost).dress('', ...g.costume(g.by));
  const FRONT = () => [...g.people].filter(f => f.seat !== g.by).slice(0, 3), face = (f, x, y, a, up, lit) => { if (!f.on) { f.on = true; f.fresh = true; } of(f).move(x, y, a); f.tup = up; f.snuffed = !lit; f.wantLit = lit; if (!lit) L[f.slot].w = 0; };
  const figure = g.ghost || null;
  const BRIDGE = {
    /* the last bell: lights that nobody carries stand in a row before you. They go out one after the other, the farthest first, and somebody stands where the last one was. Your own is the last */
    late: { len: 7.6, cap: s => (s > 1.2 && s < 4.6 ? 'pun_late' : ''), step(s) {
      LIGHT.dim.value = dim0 * (1 - 0.45 * ss(0.2, 0.9, s) - 0.45 * ss(2.2, 2.9, s) - 0.1 * ss(4.2, 4.8, s)); others(0); hide();
      const F = all.crowd.list[0], OUT = [1.7, 3.1, 4.5], D = [7.4, 5.0, 2.9].map(d => { while (d > 1.6 && !H.standable(...ahead(d))) d -= 0.4; return d; }); free = [0.5, 0.2]; set = null; at(home.x, home.y, from(s, 1.4), 0.02 * Math.sin(s * 0.7)); OUT.forEach((t, k) => { const [x, y] = ahead(D[k], k % 2 ? 0.35 : -0.35); L[k + 1].set(x, H.floorZ(x, y) + 1.5, -y, 3.4 * ss(0, 0.8, s) * (s < t - 0.6 ? 1 : gutter(s, t - 0.6, t)) * (1 - ss(t - 0.05, t + 0.12, s))); });
      all.crowd.list.forEach(q => { q.g.visible = false; }); const k = s > OUT[1] + 0.3 ? (s > OUT[2] + 0.5 ? 2 : 1) : 0; if (k) { const [x, y] = ahead(k === 1 ? D[1] : Math.min(D[2], 1.9)); all.crowd.put(F, x, y, H.floorZ(x, y), clear + PI, -0.12, 0.12 * k, 0, D[k]); }
      g.scenes([g.gate && g.gate.sc, all.crowd.sc, s < 7 && g.hand.sc]);
      H.post.uFear.value = 0.25 * ss(2, 6, s); L[0].w *= gutter(s, 4.6, 6.6) * (1 - ss(6.6, 7.1, s)); black(0.35 * ss(4.2, 5, s) + 0.65 * ss(6.7, 7.3, s)); },
      cues: [[0, () => { S.mood(0.6, 0, 0.5); S.gong(null, 1.5); }], [1.7, () => S.puff({ side: -0.2 }, 0.4)], [2.4, () => { S.knock({ side: 0 }, 1, 1.4); X.boom(0.4); S.silence(1.2); }], [3.1, () => { S.puff({ side: 0.2 }, 0.7); S.heart(0.7); }], [4.5, () => S.puff({ side: -0.2 }, 1.1)], [5.2, () => S.rustle(null, 0.5)], [6.6, () => S.puff(null, 1.2)]] },
    /* the ghost stops, and its head turns before the rest of it does */
    moved: { len: 7.4, cap: s => (s > 0.7 && s < 3.2 ? 'pun_moved' : ''), step(s) {
      free = [0.35, 0.2]; const near = ss(4.4, 4.9, s), d = 2.3 - 1.1 * near, [x, y] = ahead(d); at(home.x, home.y, from(s), 0.01, 0.94 - 0.2 * ss(1, 5, s)); hide(); const f = all.crowd.list[0], turn = ss(1.5, 3.4, s) * 1.25, round = ss(3.3, 4.2, s);
      all.crowd.list.forEach(q => { q.g.visible = false; }); all.crowd.put(f, x, y, H.floorZ(x, y), clear + PI * round, 0.05, 0.35 * ss(1.5, 3.4, s) * (1 - round) + 0.16 * round, turn * (1 - round), d); others(0); L[0].w *= gutter(s, 4.2, 6.2) * (1 - ss(6.0, 6.6, s)); H.post.uFear.value = 0.2 + 0.4 * ss(3, 6, s);
      g.scenes([all.crowd.sc, s < 6.6 && g.hand.sc]); black(Math.max(1 - ss(0, 0.5, s), ss(6.1, 6.7, s))); },
      cues: [[0, () => { S.silence(0.15); S.heart(0.9); }], [1.5, () => S.creak(null, 0.5)], [3.3, () => S.rustle(null, 0.8)], [4.4, () => { S.scrape(null, 0.35); }], [5.3, () => { S.rustle({ side: 1 }, 1.2); ear(0.9, 0.9); }], [6.0, () => S.puff(null, 1.3)]] },
    /* whom you took by the hand stops, and nobody is under the cloth */
    trust: { len: 8.2, cap: s => (s > 1.6 && s < 5.4 ? 'pun_trust' : ''), step(s) {
      free = [0.3, 0.2]; at(home.x, home.y, from(s), -0.01, 0.92 - 0.34 * ss(2.4, 6, s)); others(figure ? figure.slot : 0); g.people.forEach(f => f.on && of(f).hide()); g.spook.on = false;
      if (figure) { const go = ss(0, 1.8, s), round = ss(2.2, 3.6, s), [x, y] = ahead(1.25 - 0.12 * ss(3.8, 5.8, s), 0.10 * (1 - ss(2.4, 5, s))); face(figure, x, y, clear + PI * round, 0.55 * ss(2.8, 3.6, s), true); figure.breath = 0.2 * (1 - go); figure.slip(Math.max(0, s - 4.0)); const k = gutter(s, 5.4, 7.0) * (1 - ss(6.9, 7.4, s)); L[0].w *= k; L[figure.slot].w *= k; if (figure.body && s > 5.2) { figure.body.at.head.rotation.z += 0.3 * ss(5.2, 6.6, s); figure.stale = true; } }
      H.post.uFear.value = 0.5 * ss(4, 6.5, s); g.scenes([g.gate && g.gate.sc, figure && figure.sc, s < 7 && g.hand.sc]); black(Math.max(1 - ss(0, 0.5, s), ss(7.0, 7.5, s))); },
      cues: [[0, () => S.mood(0.3, 0, 0.5)], [0.3, () => S.step({ side: 0.2 }, false, 1)], [0.9, () => S.step({ side: 0.2 }, false, 0.9)], [2.0, () => { S.silence(0.4); S.heart(0.8); }], [2.6, () => S.rustle(null, 0.7)], [4.0, () => S.rustle(null, 1.1)], [5.6, () => S.creak(null, 0.4)], [6.9, () => S.puff(null, 1.3)]] },
    /* the veil is pulled from your own eyes, and your friends see what you are */
    seen: { len: 7.8, cap: s => (s > 2.2 && s < 5.6 ? 'pun_seen' : ''), step(s) {
      free = [0.5, 0.2]; at(home.x, home.y, from(s, 0.4), 0, 0.96); veil.on = s < 2.2; veil.u.uT.value = s; veil.u.uDrop.value = 1; veil.u.uUp.value = 1.1 * ss(0.8, 1.9, s) ** 1.5; veil.u.uThick.value = 0.86; veil.u.uLit.value = 1; if (figure && figure.on) of(figure).hide(); g.spook.on = false;
      const l = FRONT(); l.forEach((f, i) => { const side = l.length === 1 ? 0 : (i - (l.length - 1) / 2) * 0.72, back = 0.75 * ss(2.4 + i * 0.25, 3.6 + i * 0.25, s), [x, y] = ahead(1.45 + back + 0.15 * (i % 2), side), out = 4.0 + i * (2 / l.length); face(f, x, y, clear + PI, s < out - 0.5 ? 0.7 : 0, s < out); });
      const slots = l.map(f => f.slot); for (let i = 1; i < L.length; i++) if (!slots.includes(i)) L[i].w = 0; L[0].w *= gutter(s, 5.4, 6.6) * (1 - ss(6.5, 7.0, s)); H.post.uFear.value = 0.3 * ss(3, 6, s); g.scenes([g.gate && g.gate.sc, ...l.map(f => f.sc), s < 7 && g.hand.sc]); black(Math.max(1 - ss(0, 0.4, s), ss(6.6, 7.1, s))); },
      cues: [[0, () => { S.silence(0.2); }], [0.8, () => S.rustle(null, 1.5)], [2.3, () => { S.heart(0.8); S.step({ side: -0.3 }, false, 1); }], [2.8, () => S.step({ side: 0.3 }, false, 1)], [3.2, () => S.step({ side: 0 }, false, 0.8)], ...[0, 1, 2].map(i => [4 + i * 2 / Math.max(1, FRONT().length), () => { if (i < FRONT().length) S.puff({ side: i * 0.5 - 0.4 }, 0.9); }]), [6.5, () => S.puff(null, 1.3)]] }
  };

  /* ================================================================ the dark moment. Somebody breathes at one ear; turn to it, and it is at the other */
  let side = Math.random() < 0.5 ? -1 : 1, breathAt = 0, breaths = 0;
  const DARK = { len: 4.6, dark: true, cap: () => '', step(s) { free = [9, 1]; g.dark(true); hide(); veil.on = false; black(1); H.post.uFear.value = 0; g.scenes([]); L.forEach(l => { l.w = 0; }); PLACE[which](); if (breaths < 3 && s > breathAt) { if (breaths && look.x * side > 0.12 || breaths === 1) side = -side; look.x = 0; ear(side, 1.1 + 0.4 * breaths); breaths++; breathAt = s + 1.45; } },
    cues: [[0, () => { S.silence(0.05); S.heart(0.9); }], [4.1, () => S.heart(0)]] };

  /* ================================================================ the scenes */
  const PLACE = { stage: () => at(ST.x, ST.y, PI, -0.10) };
  /* ---- You take his place. Whoever is not looked at comes nearer */
  function stage() {
    const YARD = [[-2.4, 1.0], [2.2, 1.4], [-0.7, 0.4], [0.9, 2.2], [-3.4, 2.4], [3.6, 0.6], [0.1, 1.7]], n = 6, rows = [[-6.4, -0.2], [-3.2, -0.2], [0, -0.2], [3.2, -0.2], [6.4, -0.2], [-4.8, -3.6], [-1.6, -3.6], [1.6, -3.6], [4.8, -3.6]].map(([x, y]) => ({ x, y })), map = (() => { let m = null; g.front.sc.traverse(o => { const u = o.material && o.material.uniforms; if (u && u.map && u.map.value) m = u.map.value; }); return m; })(), seats = audience(rows, map), C = all.crowd;
    all.push(() => seats.sc.traverse(o => { if (o.isMesh) o.material.dispose(); }));
    const ring = (i, d, close) => { const a = PI + (close ? [-0.30, 0.31, -0.58, 0.60, -0.01, 0.17] : [-0.95, 0.92, -0.5, 0.46, -0.02, 1.5])[i]; return [ST.x + Math.sin(a) * d, ST.y + Math.cos(a) * d]; }, step = [0, 0, 0, 0, 0, 0], due = (i, s) => (s > 5.2 + i * 0.35 ? 1 : 0) + (s > 8.6 + i * 0.3 ? 1 : 0) + (s > 13.6 ? 1 : 0), away = [];
    const DIM = [[7.4, 8.6], [10.6, 11.8]], low = s => DIM.reduce((k, [a, b]) => Math.max(k, ss(a, a + 0.5, s) * (1 - ss(b - 0.4, b + 0.2, s))), 0), QUIET = 15.4, LIFT = 17.4, OPEN = 19.9, END = 20.9, crackle = { at: 0 };
    return { cap: s => (s > 1.0 && s < 4.4 ? 'pun_stage_1' : s > 5.6 && s < 7.6 ? 'pun_stage_2' : s > 21.7 ? 'pun_stage_3' : ''), step(s) {
      g.dark(true); hide(); LIGHT.dim.value = dim0 * lerp(0.55, 0.12, ss(6, 14, s)); const dip = low(s), blind = s > 13.4 && s < LIFT, wail = g.soft ? 0 : ss(OPEN, OPEN + 0.35, s), tear = g.soft ? 0 : 0.8 * li(OPEN + 0.3, END - 0.1, s); free = s < OPEN ? [1.5, 0.35] : [0.1, 0.1]; if (s > LIFT) { look.x *= 0.94; look.y *= 0.94; }
      at(ST.x, ST.y, PI + noise(s, 1) * 0.008 * wail, lerp(-0.12, 0.0, ss(12.5, 14, s)) + noise(s, 2) * 0.008 * wail, 1.02 - 0.20 * ss(14, 20, s) - 0.1 * wail); H.post.uFear.value = 0.12 + 0.25 * ss(8, 14, s) + 0.5 * wail; H.post.uBlack.value = 0;
      /* one light over the boards, so that you see only whoever has come near; and a poor one over the seats */
      const lit = ss(0.3, 1.8, s) * (1 - 0.88 * dip) * (s > QUIET && s < LIFT ? 0.35 : 1); others(-1); L[0].set(0.4, 3.3, -(ST.y + 0.75), 3.0 * lit * (1 - 0.72 * ss(13, 15, s))); L[1].set(-2.6, 2.5, 0.4, 3.2 * lit * (1 - 0.7 * ss(12, 14, s))); L[2].set(2.7, 2.5, 0.2, 3.2 * lit * (1 - 0.7 * ss(12, 14, s))); L[3].set(0, 2.6, 4.2, 2.6 * lit * (1 - ss(11, 13, s))); if (s > LIFT) L[1].set(ST.x - 0.1, 1.95, -(ST.y - 0.25), 0.9 * ss(LIFT + 0.4, LIFT + 1.6, s) * (1 + 0.1 * wail * noise(s, 5)));
      seats.turn(1, { x: ST.x, y: ST.y });
      for (let i = 0; i < n; i++) {                                               // nobody moves while you watch. Their chair is empty when you look again
        const f = C.list[i], want = due(i, s), spot = k => (k === 1 ? YARD[i] : k === 2 ? ring(i, 1.75 + 0.2 * (i % 2)) : ring(i, [0.84, 0.90, 0.98, 1.04, 0.64, 1.35][i], true)); while (step[i] < want && (frozen || dip > 0.85 || blind || !(step[i] ? seen(...spot(step[i])) : seen(...away[i])) && !seen(...spot(step[i] + 1)))) step[i]++;
        const k = step[i]; f.g.visible = k > 0; if (!k) continue; let [x, y] = spot(k); const a = Math.atan2(ST.x - x, ST.y - y), lean = k === 3 ? 0.10 * ss(LIFT + 1.5, OPEN, s) + (i === 4 ? 0.05 : 0.10) * wail : 0; x += Math.sin(a) * lean; y += Math.cos(a) * lean; const z = k > 1 ? H.floorZ(x, y) : 0, close = k === 3; C.put(f, x, y, close ? ST.z + [0.06, 0.02, 0.18, 0.12, 0.10, 0.30][i] + (i === 4 ? 0.07 * wail : 0) : z, a, k < 2 ? -0.35 : close ? 0.12 : -0.05, close ? [0.05, -0.04, 0.02, -0.06, 0, 0.04][i] + 0.42 * ss(LIFT + 1.3, OPEN - 0.5, s) * (1 - 0.8 * wail) : [0.22, -0.18, -0.12, 0.26, 0.10, -0.3][i] * 0.7, 0, Math.hypot(x - ST.x, y - ST.y)); C.strain(f, wail * (i === 4 ? 1 : 0.85), tear * (i % 2 ? 0.7 : 1));
      }
      seats.sc.children.forEach((c, i) => { c.visible = !step.some((k, j) => k > 0 && away[j].i === i); });
      veil.on = s > 12.1 && s < LIFT + 2.0; veil.u.uT.value = s; veil.u.uDrop.value = ss(12.1, 13.2, s) ** 1.4; veil.u.uUp.value = 1.15 * ss(LIFT, LIFT + 1.9, s); veil.u.uThick.value = 0.80; veil.u.uLit.value = 0.25 + 0.75 * lit;
      /* clapping: one pair of hands, then all of them, until nobody has to clap any more */
      if (!frozen && s > 6.2 && s < QUIET && s > crackle.at) { const many = ss(8.2, 11.5, s); hands(many < 0.05 ? wrap(2.2 + look.x) * 0.4 : (Math.random() * 2 - 1) * 0.9, (0.25 + 0.55 * many) * (veil.on ? 0.6 : 1) * (0.6 + 0.4 * Math.random()), veil.on ? 750 : 1150); crackle.at = s + (many < 0.05 ? 0.62 : lerp(0.3, 0.028, many) * (0.6 + 0.8 * Math.random())); }
      if (!frozen && s > 21.6 && s < 23.2 && s > crackle.at) { hands(0, 0.5, 900); crackle.at = s + 0.72; }
      g.scenes([seats.sc, C.sc]); black(Math.max(1 - ss(0.2, 1.4, s), g.soft ? ss(LIFT + 2.2, END, s) : s > END ? 1 : 0)); },
      init() { YARD.slice(0, n).forEach(([x, y], j) => { let b = null; seats.sc.children.forEach((c, i) => { const d = Math.hypot(c.position.x - x, -c.position.z - y); if (!away.some(q => q.i === i) && (!b || d < b.d)) b = { d, i, x: c.position.x, y: -c.position.z }; }); away[j] = Object.assign([b.x, b.y], { i: b.i }); }); },
      cues: [[0.3, () => { S.silence(0.1); S.flare({ side: 0 }, 0.6); }], [2.6, () => S.creak({ side: -0.6 }, 0.3)], [5.4, () => S.rustle({ side: 0.8 }, 0.35)], [7.4, () => S.creak({ side: 0.5 }, 0.5)], [9.4, () => S.creak({ side: -0.8 }, 0.6)], [12.1, () => S.rustle(null, 1.3)], [QUIET, () => { S.silence(0.02); S.heart(0); }], [16.4, () => ear(0.15, 0.5)], [LIFT, () => S.rustle(null, 0.5)], [OPEN - 0.75, () => S.silence(0.02)],
        [OPEN, () => { if (g.soft) S.whisper({ side: 0 }, 1, 12); else { X.scream(1.25); S.sting(1.4); X.boom(1.2); S.cry && S.cry({ side: 0 }, 1.2); } }], [END, () => { S.silence(0.01); if (!g.soft) X.crack(0.8); }]] };
  }
  const SCENE = { stage };

  /* ================================================================ one after the other */
  all.crowd = crowd(6); const now = () => performance.now(), scene = SCENE[which](), info = Q.SCENES.find(q => q.id === which), parts = [...(BRIDGE[g.why] ? [BRIDGE[g.why]] : []), DARK, Object.assign(scene, { len: info.len })]; let i = 0, began = now(), s = 0, frozen = null, quit = false, ended = false, waited = 0, pl = player(parts[0].cues); if (scene.init) scene.init(); theatre.open(''); 
  return {
    what: which, why: g.why, get part() { return i; }, get s() { return s; }, get length() { return parts.reduce((k, p) => k + p.len, 0); }, get look() { return look; },
    step() {
      if (quit) return false; const t = now(); if (frozen !== null) { let q = frozen; i = 0; while (i < parts.length - 1 && q >= parts[i].len) q -= parts[i++].len; s = q; } else {
        s = (t - began) / 1000; const p = parts[i]; if (s >= p.len) { if (p.dark && H.room && H.room.waiting && waited < 4000) { waited += 16; s = p.len - 0.01; } else { if (++i >= parts.length) { i--; return false; } began = t; s = 0; look = { x: 0, y: 0 }; set = null; LIGHT.dim.value = dim0; g.dark(false); pl = player(parts[i].cues); } } pl.step(s); }
      theatre.W.what = ''; theatre.W.red = theatre.W.shake = 0; parts[i].step(s); const c = parts[i].cap(s); bill.say(c ? words(c) : ''); bill.skip(known && (i || s > 2) ? [] : null, false); if (H.post.uDread) H.post.uDread.value = 0; return true;
    },
    skip() { if (known) quit = true; }, get known() { return known; }, freeze(k) { frozen = k; },
    /* the screen stays black; everything else is as it was */
    stop() { if (ended) return; ended = true; S.silence(0.05); S.heart(0); H.hooks.over = over; veil.dispose(); all.crowd.dispose(); all.forEach(f => f()); bill.remove(); theatre.shut(); g.dark(false); LIGHT.dim.value = dim0; if (figure) { figure.slip(0); figure.breath = 0.25; } hide(); held.forEach(({ f, own }) => { f.snuffed = false; Object.assign(f, own); }); for (const l of L) l.w = 0; me.x = home.x; me.y = home.y; me.z = H.floorZ(home.x, home.y); me.low = 0; me.still = false; cam.yaw = home.yaw; cam.pitch = 0; cam.fov = fov0; H.post.uFear.value = 0; H.post.uBlack.value = 1; }
  };
}
