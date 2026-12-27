// What happens to whoever loses. Three parts without a cut: the bridge (how they lost), the dark moment, and one scene of the pool (punishments.js).
// It is made for the one who holds the phone: it is quiet for a long time, it is about them (their colour, their hat, their friends), and it answers when they turn or touch the screen.
// Every picture is a function of the second s of its part, and of what the player does. No fast flashing. soft: no shock, it ends in a whisper and slow dark.
import * as THREE from 'three';
import { LIGHT, EYE, clamp, lerp, wrap } from './house.js';
import { audience } from './cast.js';
import { standIn } from './actors.js';
import { dead } from './dead.js';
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

/* The bronze glass you look out of, from behind: its frame, its stains, and the prints of your hands. prints: x, y from 0 to 1, how fresh */
function glassOf(H) {
  const u = { uT: { value: 0 }, uAsp: { value: 1 }, uK: { value: 1 }, uP: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0, 0, 0)) } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `varying vec2 v; uniform float uT, uAsp, uK; uniform vec3 uP[6];
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float seg(vec2 p, vec2 a, vec2 b, float r){ vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)) - r; }
      float palm(vec2 p){ float d = length(p * vec2(1.0, 0.85)) - 0.034; for (int i = 0; i < 4; i++) { float a = 0.38 - 0.25 * float(i), l = i == 0 ? 0.078 : i == 3 ? 0.072 : 0.092; d = min(d, seg(p, vec2(sin(a), cos(a)) * 0.047, vec2(sin(a), cos(a)) * l, 0.0085)); } return min(d, seg(p, vec2(-0.034, 0.0), vec2(-0.066, 0.034), 0.0095)); }
      void main(){ float w = min(1.0, uAsp * 1.7); vec2 p = vec2((v.x - 0.5) * uAsp, v.y - 0.5), e = p / vec2(0.5 * uAsp + 0.012, 0.47); float r = pow(pow(abs(e.x), 2.6) + pow(abs(e.y), 2.6), 1.0 / 2.6), st = n(p * 9.0) * 0.6 + n(p * 31.0) * 0.4;
        vec3 c = vec3(0.20, 0.13, 0.05) * (0.25 + 0.75 * st); float a = (0.05 + 0.30 * smoothstep(0.55, 1.0, st) + 0.55 * smoothstep(0.62, 1.0, r + 0.12 * (st - 0.5))) * uK;
        for (int i = 0; i < 6; i++) if (uP[i].z > 0.0) { vec2 q = p - vec2((uP[i].x - 0.5) * uAsp, uP[i].y - 0.5); float d = palm(i % 2 == 0 ? q : vec2(-q.x, q.y)), k = smoothstep(0.004, -0.006, d) * (0.45 + 0.55 * n(q * 260.0)) * uP[i].z, fog = smoothstep(0.10, 0.0, d) * 0.16 * uP[i].z; c = mix(c, vec3(0.42, 0.40, 0.36), clamp(k + fog, 0.0, 1.0)); a = max(a, 0.62 * k + fog); }
        float rim = smoothstep(0.985, 1.0, r); c = mix(c, vec3(0.055, 0.035, 0.018) * (0.5 + st) + vec3(0.10, 0.06, 0.02) * smoothstep(1.03, 1.0, r), rim); gl_FragColor = vec4(c, max(a, rim)); }` });
  const sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); q.frustumCulled = false; sc.add(q);
  return { u, on: false, paint(r) { if (this.on) { u.uAsp.value = innerWidth / innerHeight; r.render(sc, cam); } }, dispose() { q.geometry.dispose(); m.dispose(); } };
}

/* Paper over your face, with two holes to look out of. uIn: how far it has closed; uInk: how much black the brush has put round the holes; uBurn: how much of it the fire has eaten, from below */
const PAPER = `varying vec2 v; uniform float uT, uAsp, uIn, uInk, uBurn, uLit;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
  void main(){ vec2 p = vec2((v.x - 0.5) * uAsp, v.y - 0.54) / (uAsp > 1.0 ? 1.7 : 1.0); float w = min(0.115, uAsp * 0.22), k = mix(3.6, 1.0, uIn) * (1.0 - 0.45 * uInk), rough = (n(p * 38.0) - 0.5) * 0.10 + (n(p * 110.0) - 0.5) * 0.05;
    float e = min(length((p - vec2(-w, 0.0)) / vec2(w * 1.32, 0.135)), length((p - vec2(w, 0.0)) / vec2(w * 1.32, 0.135))) / k + rough; if (e < 1.0) discard;
    float fire = v.y * 0.92 + 0.30 * (n(vec2(p.x * 7.0, p.y * 5.0 - uT * 0.05)) - 0.5) + 0.10 * (n(p * 34.0) - 0.5) - uBurn * 1.35 + 0.12; if (uBurn > 0.0 && fire < 0.0) discard;
    float fib = n(vec2(p.x * 260.0, p.y * 14.0)) * 0.5 + n(vec2(p.x * 18.0, p.y * 210.0)) * 0.5, fold = 0.5 + 0.5 * n(p * 6.0); vec3 c = vec3(0.60, 0.52, 0.38) * (0.55 + 0.30 * fib + 0.25 * fold) * uLit;
    c *= 0.62 + 0.38 * n(p * 3.0 + 4.0); float rib = min(abs(p.x + 0.02 * sin(p.y * 5.0)), abs(abs(p.x) - w * 2.35 - 0.10 * p.y * p.y)); c *= 1.0 - 0.60 * smoothstep(0.020, 0.006, rib); c = mix(c, vec3(0.10, 0.07, 0.045) * uLit, 0.65 * smoothstep(0.50, 0.72, n(p * 4.5 + 9.0) * 0.7 + n(p * 17.0) * 0.3));      // split bamboo behind it, and damp
    float dx = abs(abs(p.x) - w) / w, run = smoothstep(0.62, 0.80, n(vec2(p.x * 75.0, 3.0))) * step(dx, 1.05) * step(p.y, 0.0) * smoothstep(-0.12 - 0.34 * uInk * n(vec2(p.x * 75.0, 8.0)), -0.08, p.y); c = mix(c, vec3(0.015, 0.010, 0.010), 0.9 * run * smoothstep(0.2, 0.8, uInk));      // the ink runs down
    float ink = smoothstep(1.0 + 0.55 * uInk + 0.02, 1.0 + 0.25 * uInk, e + 0.12 * (fib - 0.5)) * step(0.01, uInk); c = mix(c, vec3(0.012, 0.010, 0.010), ink); c *= 0.55 + 0.45 * smoothstep(1.0, 1.10, e);
    if (uBurn > 0.0) { float ch = smoothstep(0.13, 0.02, fire); c = mix(c, vec3(0.02, 0.012, 0.008), ch); c += vec3(1.5, 0.42, 0.06) * smoothstep(0.022, 0.0, fire) * (0.7 + 0.3 * sin(uT * 9.0 + p.x * 40.0)); }
    gl_FragColor = vec4(pow(clamp(c, 0.0, 1.0), vec3(0.8)), 1.0); }`;
function sheetOf(fragmentShader, names) {
  const u = Object.fromEntries(names.map(k => [k, { value: 0 }])), m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader }), sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); q.frustumCulled = false; sc.add(q);
  return { u, on: false, paint(r) { if (this.on) { u.uAsp.value = innerWidth / innerHeight; r.render(sc, cam); } }, dispose() { q.geometry.dispose(); m.dispose(); } };
}
/* somebody's shadow on the paper of a door: it takes light away from what is behind it */
function shadowOf() {
  const u = { uNear: { value: 0 }, uHat: { value: 0 }, uTurn: { value: 0 }, uK: { value: 1 } }, m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, toneMapped: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 v; uniform float uNear, uHat, uTurn, uK; float el(vec2 p, vec2 c, vec2 r){ return (length((p - c) / r) - 1.0) * min(r.x, r.y); }
      void main(){ vec2 p = vec2((v.x - 0.5) * 1.6, v.y * 2.3); float s = mix(1.25, 1.0, uNear), y = p.y, d; p.x /= s; vec2 q = vec2(p.x - uTurn * 0.03, y); d = el(q, vec2(0.0, 1.60), vec2(0.115, 0.15)); d = min(d, el(p, vec2(0.0, 1.22), vec2(0.27, 0.24))); if (y < 1.25) d = min(d, abs(p.x) - 0.22 - 0.10 * (1.25 - y)); d = min(d, max(abs(q.x) - 0.07, abs(y - 1.45) - 0.08));
        if (uHat > 0.5) { d = min(d, el(q, vec2(0.0, 1.72), vec2(0.13, 0.09))); d = min(d, max(abs(q.x) - 0.33, abs(y - 1.70 - 0.05 * abs(q.x)) - 0.018)); } else { float a = abs(q.x); d = min(d, el(q, vec2(0.0, 1.73), vec2(0.12, 0.10))); d = min(d, max(abs(a - 0.05 - 0.55 * pow(max(y - 1.75, 0.0), 1.2)) - 0.012, max(1.75 - y, y - 2.25))); }
        float b = mix(0.13, 0.025, uNear); gl_FragColor = vec4(vec3(1.0 - 0.90 * uK * smoothstep(b, -b * 0.4, d)), 1.0); }` });
  const sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.3), m); q.frustumCulled = false; sc.add(q); return { sc, u, at(x, y, z) { q.position.set(x, z + 1.15, -y); q.rotation.y = 0; }, dispose() { q.geometry.dispose(); m.dispose(); } };
}

/* A few of those who have no face. They share the figure of the game's own Stand-In, so another one costs almost nothing but its drawing */
function crowd(n) {
  const sc = new THREE.Scene(), list = [], none = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); let gone = false;      // none: they throw no shadow on themselves, so they do without the 4 MB each that one would take
  for (let i = 0; i < n; i++) { const g = new THREE.Group(), f = { g, A: null, at: -1, x: 0, y: 0 }; g.visible = false; sc.add(g); list.push(f); standIn().then(async A => { await dead(A.body); if (gone) return; f.A = A; A.shade.off(); A.shade.u.tShadow.value = none; g.add(A.root); }).catch(e => console.warn('one less:', e.message)); }
  return { sc, list, put(f, x, y, z, a, nod = 0, roll = 0, turn = 0, d = 3) { f.x = x; f.y = y; f.g.visible = true; f.g.position.set(x, z, -y); f.g.rotation.y = -a; if (f.A) { f.A.turn(turn, nod); f.A.body.at.head.rotation.z = roll; f.A.body.apart(d); } }, strain(f, w, t) { if (f.A) f.A.strain(w, t); },
    dispose() { gone = true; none.dispose(); for (const f of list) if (f.A) { for (const m of Object.values(f.A.M)) m.dispose(); f.A.shade.rt.dispose(); f.A.body.sk.dispose(); } } };
}

/* g: what createEnding() gets, and why: 'late', 'moved', 'trust' or 'seen'; by: the seat of whom they trusted, or null; ghost, costume(seat): a figure to use and what it wears. id: a scene of the pool; without it the one this phone has not had for longest */
export function createPunishment(g, id) {
  const { H, S, X, theatre, bill } = g, me = H.me, cam = H.view, L = LIGHT.lamp.value, last = kept.read(), which = id || Q.pick(last, Math.random, k => !!(H.room && H.room.part(k))), known = !!last[which], fov0 = cam.fov, home = { x: me.x, y: me.y, yaw: cam.yaw }, dim0 = LIGHT.dim.value;
  const mine = g.costume && g.me !== null ? g.costume(g.me) : ['#7a1712', null], veil = veilOf(H, mine[0]), glass = glassOf(H), paper = sheetOf(PAPER, ['uT', 'uAsp', 'uIn', 'uInk', 'uBurn', 'uLit']), over = H.hooks.over, all = [], ST = { x: 0, y: 6.2, z: 1.02 };
  if (!id) { last[which] = 1 + Math.max(0, ...Object.values(last)); kept.write(last); }
  H.hooks.over = (r, c) => { glass.paint(r); paper.paint(r); veil.paint(r); over && over(r, c); };
  /* the night goes on for the others, and the page goes on hearing where they are: until this is over the figures listen only to us */
  const held = [...g.people, g.ghost].filter(Boolean).map(f => { const own = { move: f.move, hide: f.hide, dress: f.dress }; f.move = f.hide = f.dress = () => {}; return { f, own }; }), of = f => held.find(q => q.f === f).own;
  /* ---- the eyes. The page turns cam.yaw when the player drags; what it has turned since the last picture is what they wanted */
  let base = home.yaw, set = null, look = { x: 0, y: 0 }, free = [0, 0]; const at = (x, y, yaw, pitch, z = 1, low = 0) => {
    if (set && !frozen) { look.x += wrap(cam.yaw - set[0]); look.y += cam.pitch - set[1]; } look.x = clamp(look.x, -free[0], free[0]); look.y = clamp(look.y, -free[1], free[1]);
    me.x = x; me.y = y; me.glide = null; me.vx = me.vy = 0; me.walk = 0; me.still = true; me.low = low; base = yaw; cam.yaw = wrap(yaw + look.x); cam.pitch = clamp(pitch + look.y, -1.4, 1.4); cam.vy = cam.vp = 0; const wide = Math.max(0.38 / H.camera.aspect, 0.58) * z, k = i || !BRIDGE[g.why] ? 1 : ss(0, 1.2, s); cam.fov = 2 * Math.atan(lerp(Math.tan(fov0 * PI / 360), wide, k)) * 180 / PI; set = [cam.yaw, cam.pitch];
  };
  /* the same, for eyes that are not at the height of somebody who stands: z in metres above the ground of the yard */
  const eye = (x, y, z, yaw, pitch, zoom) => { const f = H.floorZ(x, y); at(x, y, yaw, pitch, zoom, f + EYE - z); me.z = f; };
  /* a finger on the glass: { x, y } from 0 to 1, y upwards. onTouch: what the scene does with it */
  let onTouch = null; const touch = e => { if (onTouch && !(e.target.closest && e.target.closest('button'))) onTouch(e.clientX / innerWidth, 1 - e.clientY / innerHeight); }; let down = false; const lift = () => { down = false; }, press = e => { down = true; touch(e); }; window.addEventListener('pointerdown', press, true); window.addEventListener('pointerup', lift, true); window.addEventListener('pointercancel', lift, true);
  /* a thing of the room that is moved, and goes back when it is over */
  const parts0 = new Map(), told = {}, move = (k, to, ms) => { const now = H.room && H.room.states.get(k); if (!now) return; const T = performance.now();
    if (told[k] && told[k].to === to) { if (told[k].by && T > told[k].by) { told[k].by = 0; H.room.set(k, to, 20); } return; }      // a slow phone moves things slower than the scene goes: when its time is over, the thing is there
    if (!parts0.has(k)) parts0.set(k, now.leaf); ms = Math.max(20, ms); told[k] = { to, by: T + ms }; H.room.set(k, to, ms); };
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
  const PLACE = { stage: () => at(ST.x, ST.y, PI, -0.10), coffin: () => eye(40.36, -1.93, 1.2, PI / 2, 0.9), mirror: () => { if (H.family) H.family.open(); eye(-4.4, 26.15, 1.6, -PI / 2, 0); },
    doors: () => { if (H.family) H.family.open(); eye(-10.6, 22.42, 1.62, 0, 0); }, paper: () => eye(41.72, -0.5, 1.86, -PI / 2, 0), lantern: () => { if (H.family) H.family.open(); eye(-8.6, 22.62, 1.62, PI / 2, 0); } };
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
      const lit = ss(0.3, 1.8, s) * (1 - 0.88 * dip) * (s > QUIET && s < LIFT ? 0.35 : 1); others(-1); L[0].set(0.4, 3.3, -(ST.y + 0.75), 3.0 * lit * (1 - 0.72 * ss(13, 15, s))); L[1].set(-2.6, 2.5, 0.4, 3.2 * lit * (1 - 0.7 * ss(12, 14, s))); L[2].set(2.7, 2.5, 0.2, 3.2 * lit * (1 - 0.7 * ss(12, 14, s))); L[3].set(0, 2.6, 4.2, 4.6 * lit * (1 - ss(11, 13, s))); if (s > LIFT) L[1].set(ST.x - 0.1, 1.95, -(ST.y - 0.25), 1.7 * ss(LIFT + 0.4, LIFT + 1.6, s) * (1 + 0.1 * wail * noise(s, 5)));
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
  /* ---- Buried with him. You lie on your back; dragging turns your head on the pillow */
  function coffin() {
    const X0 = 40.36, Y0 = -1.93, Z0 = 1.20, SHUT = 6.4, NAILS = [7.7, 8.5, 9.3, 10.1], COMES = 15.2, TURN = 17.0, OPEN = 20.0, END = 20.9, C = all.crowd, up = new THREE.Vector3(), q0 = new THREE.Quaternion(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), M = new THREE.Matrix4(), O = new THREE.Vector3(); let shaken = -9, answer = 0, there = false, s0 = 0;
    const aim = (q, fx, fy, fz) => { up.set(-1, 0, 0); return q.setFromRotationMatrix(M.lookAt(O, new THREE.Vector3(fx, fy, fz), up)); };
    onTouch = null; const knock = () => { if (s0 < SHUT + 0.6 || s0 > TURN) return; shaken = s0; S.knock({ side: 0 }, 1, 1.3); if (!answer) answer = s0 + 0.95; };
    return { begin() { onTouch = knock; }, cap: s => (s > 1.4 && s < 4.6 ? 'pun_coffin_1' : s > 11.2 && s < 14.2 ? 'pun_coffin_2' : s > 21.5 ? 'pun_coffin_3' : ''), step(s) {
      s0 = s; g.dark(true); hide(); LIGHT.dim.value = dim0 * 0.3; const wail = g.soft ? 0 : ss(OPEN, OPEN + 0.35, s), tear = g.soft ? 0 : 0.85 * li(OPEN + 0.3, END - 0.1, s), turn = ss(TURN, TURN + 1.7, s), shake = Math.exp(-(s - shaken) * 9) * (s >= shaken ? 1 : 0); free = s < TURN ? [1.1, 0.3] : [0, 0]; if (s > TURN) { look.x *= 0.93; look.y *= 0.93; }
      eye(X0, Y0, Z0, PI / 2, 0, 0.98 - 0.12 * turn); H.post.uFear.value = 0.15 + 0.2 * ss(8, 16, s) + 0.5 * wail; H.post.uBlack.value = 0;
      /* the head on the pillow: the picture's up is where your crown is */
      aim(qa, lerp(-0.10, 0.30, ss(SHUT - 1.5, SHUT + 1.5, s)), 0.95, 0); aim(qb, 0.02, -0.04, 1); q0.copy(qa).slerp(qb, turn); const h = new THREE.Quaternion().setFromEuler(new THREE.Euler(look.y + 0.012 * Math.sin(s * 1.5) + 0.02 * shake + 0.008 * wail * noise(s, 2), -look.x + 0.008 * wail * noise(s, 1), 0, 'YXZ')); H.camera.quaternion.copy(q0).multiply(h); H.camera.updateMatrixWorld();
      if (s < 2.4) move('hall.coffin', 'open', 0); else move('hall.coffin', frozen === null || s > SHUT ? 'shut' : 'open', frozen === null ? 4000 : 0);
      /* your lantern lies on your chest and burns down; over the rim there is a poor light while the lid is open */
      const burn = 1 - 0.80 * ss(11, 16.5, s), flick = 0.9 + 0.07 * Math.sin(s * 9.1) + 0.05 * Math.sin(s * 14.7), dip = ss(COMES - 0.4, COMES, s) * (1 - ss(COMES + 0.5, COMES + 1.0, s)); others(-1); L[0].set(X0 + 0.42, Z0 + 0.10, -(Y0 + 0.05), 0.30 * burn * flick * (1 - 0.97 * dip) * (1 - 0.35 * shake)); L[1].set(X0 - 0.1, 2.75, -(Y0 + 0.1), 2.0 * ss(0.3, 1.6, s) * (1 - ss(SHUT - 1.2, SHUT - 0.1, s)));
      if (turn > 0) L[0].set(lerp(X0 + 0.42, X0 + 0.20, turn), Z0 + lerp(0.10, 0.12, turn), -(Y0 + 0.02 * turn), 0.13 * lerp(burn / 0.2, 1, turn) * flick * (1 + 0.15 * wail * noise(s, 5)));
      /* they bend over the rim until it is shut */
      C.list.forEach((f, i) => { f.g.visible = false; if (s < SHUT && i < 3) { const a = [PI, 0, PI / 2][i], lean = [0.80, 0.86, 0.78][i] + 0.03 * Math.sin(s * 0.8 + i) + 0.08 * ss(1.5, 5, s), d = 1.38, x = X0 + [0.10, -0.06, 0][i] - Math.sin(a) * d, y = Y0 - Math.cos(a) * d; C.put(f, x, y, 0.64, a, 0.25, [0.18, -0.2, 0.1][i] * ss(1.5, 4, s), 0, 1); f.g.rotation.set(-lean, -a, 0, 'YXZ'); C.strain(f, 0, 0); } });
      if (s > COMES) there = true; if (there && s > COMES) { const f = C.list[4]; f.g.visible = true; C.put(f, X0 + 1.50, Y0 - 0.42 + 0.05 * wail, Z0 - 0.05, 0, 0.02, 0.04 * Math.sin(s * 1.5), 0.0, 0.6); f.g.rotation.set(0, 0, PI / 2 , 'XYZ'); C.strain(f, wail, tear); }
      if (!frozen && answer && s > answer) { answer = 0; S.knock({ side: 0.9 }, 1, 1.5); }
      g.scenes([C.sc]); black(Math.max(1 - ss(0.2, 1.5, s), g.soft ? ss(OPEN, END + 0.4, s) : s > END ? 1 : 0)); },
      cues: [[0.4, () => { S.silence(0.2); S.rustle(null, 0.5); }], [1.6, () => ear(-0.5, 0.4)], [2.4, () => S.scrape(null, 0.7)], [3.4, () => S.creak(null, 1)], [4.2, () => S.scrape(null, 0.8)], [5.2, () => S.scrape(null, 0.9)], [SHUT, () => { S.knock(null, 1, 2.2); X.boom(0.7); S.heart(0.8); }], ...NAILS.flatMap((t, i) => [[t, () => { S.knock({ side: i % 2 ? 0.7 : -0.7 }, 1, 2); X.crack(0.35); shaken = s0; }]]), ...[11.2, 12.2, 13.0, 13.7].map((t, i) => [t, () => { X.air('lowpass', 420, 90, 0.7, 0.9, 0.5 * (1 - i * 0.2), 0.02, 0.8); }]),
        [14.4, () => { S.silence(0.4); S.heart(0.4); }], [COMES, () => { S.puff({ side: 0.5 }, 0.6); S.heart(0); }], [COMES + 0.9, () => ear(0.9, 1.2)], [TURN + 0.9, () => S.rustle({ side: 0.8 }, 0.4)], [OPEN - 0.9, () => S.silence(0.02)], [OPEN, () => { if (g.soft) S.whisper({ side: 0.8 }, 1.2, 12); else { X.scream(1.3); S.sting(1.3); X.boom(1.2); S.cry && S.cry({ side: 0.5 }, 1.2); } }], [END, () => S.silence(0.01)], [21.4, () => ear(0.9, 1.0)]] };
  }

  /* ---- Behind the mirror. Your body stands before the glass and does what you do, until it does not */
  function mirror() {
    const GX = -4.40, GY = 26.15, GZ = 1.60, OWN = 6.4, NEAR = 7.4, GOES = 9.6, GONE = 13.6, SHAPE = 15.4, OPEN = 19.6, END = 20.5, C = all.crowd, hit = []; let s0 = 0, copy = 0;
    const press = (x, y) => { if (s0 < 1 || s0 > OPEN) return; hit.push([x, y, s0]); if (hit.length > 6) hit.shift(); S.knock({ side: (x - 0.5) * 1.2 }, 1, 0.9); };
    return { begin() { onTouch = press; if (figure && g.costume && g.me !== null) of(figure).dress('', ...g.costume(g.me)); }, cap: s => (s > 1.6 && s < 4.4 ? 'pun_mirror_1' : s > 10.6 && s < 13.4 ? 'pun_mirror_2' : s > 14.4 && s < 17 ? 'pun_mirror_3' : ''), step(s) {
      s0 = s; g.dark(false); LIGHT.dim.value = dim0 * 0.7; g.spook.on = false; const wail = g.soft ? 0 : ss(OPEN, OPEN + 0.35, s), tear = g.soft ? 0 : 0.85 * li(OPEN + 0.3, END - 0.1, s); free = s < OPEN ? [0.5, 0.25] : [0.05, 0.05]; copy += (look.x - copy) * 0.2; if (s > OPEN - 1.5) { look.x *= 0.9; look.y *= 0.9; }
      eye(GX, GY, GZ, -PI / 2 + noise(s, 1) * 0.008 * wail, -0.02 + noise(s, 2) * 0.008 * wail, 1.0); H.post.uFear.value = 0.12 + 0.25 * ss(12, 18, s) + 0.5 * wail; H.post.uBlack.value = 0; others(-1);
      const list = [C.sc], fig = figure || g.people[0]; C.list.forEach(f => { f.g.visible = false; });
      if (fig && s < GONE) {                                                       // your body
        const near = ss(NEAR, NEAR + 1.1, s) * (1 - ss(GOES, GOES + 0.8, s)), go = clamp((s - GOES - 0.5) / 3.0, 0, 1), x = lerp(-5.75, -5.16, near) - 1.6 * go, y = GY - 0.02 - 2.9 * go * go, away = ss(GOES, GOES + 0.9, s), own = ss(OWN, OWN + 0.7, s); face(fig, x, y, PI / 2 + (s < OWN ? -copy * 0.7 : 0) + away * (1.9 + 0.3 * go), s < GOES ? 0.55 : 0.2, true); fig.breath = 0.25;
        if (fig.body && s < GOES + 0.6) { fig.body.at.head.rotation.z += 0.42 * own * (1 - away); fig.stale = true; } list.push(fig.sc);
      } else if (fig && fig.on) of(fig).hide();
      const mates = g.people.filter(f => f !== fig).slice(0, 2); mates.forEach((f, i) => { if (s < GONE + 0.8) {                                                      // they wait for you from the start: to bring them in later makes your body blink
        const go = clamp((s - GOES - 1.6) / 2.6, 0, 1); face(f, -7.0 - 0.45 * i, 25.45 - 0.55 * i - 2.6 * go * go, s < GOES + 1.4 ? 0.9 : PI + 0.3, 0.5, true); list.push(f.sc); } else if (f.on) of(f).hide(); });
      g.people.forEach(f => { if (f !== fig && !mates.includes(f) && f.on) of(f).hide(); if (!f.on) L[f.slot].w = 0; });
      if (fig && fig.on) L[fig.slot].set(fig.x + 0.45, 1.75, -(fig.y + 0.35), 2.6 * ss(0.3, 1.5, s));      // a light that shows you to yourself
      const rest = ss(GONE - 0.5, GONE + 1.2, s); L[0].set(-6.6, 2.3, -27.6, 0.55 * rest * (1 - 0.8 * ss(18.2, 18.6, s))); if (!figure || s >= GONE) for (let i = 1; i < L.length; i++) if (!g.people.some(f => f.on && f.slot === i)) L[i].w = 0;
      /* now the room is empty. Somebody stands at its end, and does not stay there */
      if (s > SHAPE) { const f = C.list[0], k = s > 18.5 ? 2 : s > 17.1 ? 1 : 0, d = [2.9, 1.7, 0.62][k]; C.put(f, GX - d + 0.22 * wail, GY + [0.35, -0.16, 0.0][k], k === 2 ? H.floorZ(GX - d, GY) + 0.02 - 0.13 * wail : H.floorZ(GX - d, GY), PI / 2, k === 2 ? 0.06 : -0.1, [0.1, -0.2, 0.32][k] * (1 - 0.8 * wail), 0, d); C.strain(f, wail, tear); if (k === 2) L[1].set(GX - 0.12, 1.02, -GY, 1.5 * ss(18.7, 19.2, s) * (1 + 0.12 * wail * noise(s, 5))); }
      hit.forEach((q, i) => glass.u.uP.value[i].set(q[0], q[1], Math.max(0, 1 - (s - q[2]) / 9))); glass.on = true; glass.u.uT.value = s;
      const dip = Math.max(...[17.1, 18.5].map(t => ss(t - 0.35, t - 0.02, s) * (1 - ss(t + 0.05, t + 0.5, s)))); g.scenes(list); black(Math.max(1 - ss(0.2, 1.5, s), 0.97 * dip, g.soft ? ss(OPEN, END + 0.4, s) : s > END ? 1 : 0)); },
      cues: [[0.4, () => { S.silence(0.4); S.flare(null, 0.4); }], [OWN, () => { S.silence(0.2); S.creak({ side: 0 }, 0.35); }], [NEAR, () => { S.step({ side: 0 }, true, 1); }], [NEAR + 0.6, () => { S.step({ side: 0 }, true, 1); S.heart(0.6); }], ...[0, 1, 2, 3, 4].map(i => [GOES + 0.7 + i * 0.6, () => S.step({ side: -0.3 - 0.1 * i }, true, 1 - 0.14 * i)]), [GONE - 0.4, () => S.creak({ side: -0.7 }, 0.8)], [GONE + 0.3, () => { S.knock({ side: -0.7 }, 1, 1); S.silence(0.8); S.heart(0.9); }], [SHAPE + 0.3, () => ear(0, 0.4)], [17.1, () => S.creak({ side: 0 }, 0.5)], [18.4, () => { S.silence(0.02); S.heart(0); }], [OPEN, () => { if (g.soft) S.whisper({ side: 0 }, 1.1, 12); else { X.scream(1.3); S.sting(1.3); S.shatter({ side: 0 }, 1.4); X.boom(1.1); } }], [END, () => { S.silence(0.01); }], [21.3, () => S.rustle(null, 1.1)], [22.2, () => ear(0, 0.5)]] };
  }
  /* ---- Nobody opens. Three doors with light behind the paper; and after each knock one more, behind you */
  function doors() {
    const D = [{ x: -10.6, k: 'house.servants.frontDoor', from: 0, to: 6.6 }, { x: -5.3, k: 'house.lady.frontDoor', from: 6.6, to: 12.8 }, { x: 5.3, k: 'house.master.frontDoor', from: 12.8, to: 99 }], BACK = [1.7, 1.3, 0.85], C = all.crowd, sh = shadowOf(), OPENS = 15.6, ROUND = 18.4, OPEN = 20.7, END = 21.6; all.push(() => { sh.dispose(); D.forEach(w => ['leafE.paper', 'leafW.paper'].forEach(p => { const part = H.room && H.room.part(w.k + '.' + p); if (part) part.glow(0); })); }); let s0 = 0, knocked = [-9, -9, -9], mine = 0, answer = 0;
    const knock = () => { const d = D.findIndex(q => s0 >= q.from && s0 < q.to), t = s0 - D[Math.max(0, d)].from; if (d < 0 || t < 0.9 || s0 > OPENS - 0.4) return; S.knock(null, 1, 1.6); mine++; if (knocked[d] < 0) { knocked[d] = s0; answer = s0 + 1.35; } };
    return { begin() { onTouch = knock; }, cap: s => (s > 0.9 && s < 2.6 ? 'pun_doors_1' : s > 3.6 && s < 6.2 ? 'pun_doors_2' : s > 9.8 && s < 12.4 ? 'pun_doors_3' : s > 22.2 ? 'pun_doors_4' : ''), step(s) {
      s0 = s; g.dark(true); hide(); const d = s < D[0].to ? 0 : s < D[1].to ? 1 : 2, q = D[d], t = s - q.from, wail = g.soft ? 0 : ss(OPEN, OPEN + 0.35, s), tear = g.soft ? 0 : 0.85 * li(OPEN + 0.3, END - 0.1, s), round = ss(ROUND, ROUND + 1.5, s); LIGHT.dim.value = dim0 * 0.8;
      if (!frozen && knocked[d] < 0 && t > 2.4 && s < OPENS) knock(); const hit = frozen !== null ? q.from + 2.0 : knocked[d], out = d < 2 ? hit > 0 && s > hit + 2.3 ? ss(hit + 2.3, hit + 2.5, s) : 0 : 1; free = s < ROUND ? [3.0, 0.3] : [0.05, 0.05]; if (s > ROUND) { look.x *= 0.9; look.y *= 0.9; }
      const turned = Math.abs(look.x) > 1.4, X1 = q.x + 0.02 * Math.sin(s), Y1 = 22.42 + 0.10 * ss(0, 1.2, t); eye(X1, Y1, 1.62, PI * round + noise(s, 1) * 0.008 * wail, 0.01 + noise(s, 2) * 0.008 * wail, 1 - 0.1 * ss(1, 5, t)); H.post.uFear.value = 0.12 + 0.05 * d + 0.5 * wail; H.post.uBlack.value = 0;
      D.forEach((w, i) => move(w.k, i === 2 && s > OPENS ? 'open' : 'shut', i === 2 && s > OPENS && frozen === null ? 1900 : 0)); others(-1);
      /* the light behind the paper; somebody stands before it, comes nearer to listen, and puts it out */
      const glow = (d < 2 ? ss(0.2, 1.0, t) : 0) * (1 - out) * (0.94 + 0.05 * Math.sin(s * 8.7)), come = hit > 0 ? ss(hit + 0.5, hit + 1.7, s) : 0; L[0].set(q.x - 0.5, 1.35, -(Y1 - 0.35), 1.1 * ss(0, 1, t) * (1 - 0.45 * round)); L[1].set(q.x + 0.1, 1.75, -22.85, 1.1 * glow); D.slice(0, 2).forEach((w, i) => ['leafE.paper', 'leafW.paper'].forEach(p => { const part = H.room && H.room.part(w.k + '.' + p); if (part) part.glow(i === d ? 0.55 * glow : 0); })); sh.at(q.x + lerp(0.30, -0.04, come), 23.2345, 0.12); sh.u.uNear.value = come; sh.u.uHat.value = d; sh.u.uTurn.value = Math.sin(s * 5.5) * ss(hit + 1.5, hit + 1.8, s) * (hit > 0 ? 1 : 0); sh.u.uK.value = 0.95 * glow;
      /* what knocks behind you. It is there when you look, and nearer the next time */
      const f = C.list[0], far = round > 0 ? 0.66 : BACK[d]; C.list.forEach(c => { c.g.visible = false; }); if (answered() || turned && t > 1 || round > 0) { const z = H.floorZ(q.x, Y1 - far); C.put(f, q.x + (round > 0 ? 0.02 : 0.25), Y1 - far + 0.24 * wail, z + (round > 0 ? 0.06 - 0.17 * wail : 0), 0, round > 0 ? 0.05 : -0.08, 0.34 * (1 - 0.8 * wail) * (round > 0 ? 1 : 0.5), 0, far); C.strain(f, wail, tear); if (turned && !round) L[2].set(q.x - 0.4, 1.7, -(Y1 - far + 0.7), 1.3); if (round > 0) L[2].set(q.x - 0.08, 0.98, -(Y1 - 0.16), 0.75 * ss(ROUND + 0.7, ROUND + 1.6, s) * (1 + 0.12 * wail * noise(s, 5))); }
      function answered() { return s > q.from + 3.4; }
      if (!frozen && answer && s > answer) { answer = 0; S.knock({ side: 0 }, 1, 0.9 + 0.5 * d); X.osc('sine', 120, 60, 0.12, 0.10 + 0.08 * d); }
      const cut = Math.max(...[6.6, 12.8].map(k => ss(k - 0.35, k - 0.05, s) * (1 - ss(k + 0.05, k + 0.55, s)))); g.scenes([d < 2 && glow > 0.02 && sh.sc, C.sc]); black(Math.max(1 - ss(0.2, 1.3, s), cut, g.soft ? ss(OPEN, END + 0.4, s) : s > END ? 1 : 0)); },
      cues: [[0.4, () => { S.silence(0.4); S.heart(0.6); }], [3.9, () => S.whisper({ side: -0.3 }, 0.8, 10)], [5.2, () => S.puff({ side: 0 }, 0.5)], ...[6.3, 6.7, 12.5, 12.9].map(k => [k, () => S.step({ side: 0 }, false, 1.1)]), [10.1, () => S.whisper({ side: 0.3 }, 0.9, 9)], [11.5, () => S.puff({ side: 0 }, 0.5)], [OPENS, () => { S.silence(0.3); S.creak(null, 1.4); }], [OPENS + 1.1, () => S.creak(null, 0.9)], [17.4, () => { S.heart(0); S.silence(0.05); }], [ROUND - 0.1, () => { S.rustle({ side: 0.6 }, 0.9); ear(0.4, 0.7); }], [OPEN - 0.8, () => S.silence(0.02)], [OPEN, () => { if (g.soft) S.whisper({ side: 0 }, 1.1, 12); else { X.scream(1.3); S.sting(1.3); X.boom(1.2); S.cry && S.cry({ side: 0 }, 1.1); } }], [END, () => S.silence(0.01)], [22.0, () => S.knock({ side: 0 }, 1, 1.2)], [23.2, () => S.knock({ side: 0 }, 1, 1.6)]] };
  }

  /* ---- The paper servant. You stand beside the altar table and can only move your eyes. He stands wherever you do not look */
  function servant() {
    const PX = 41.72, PY = -0.50, PZ = 1.86, C = all.crowd, SPOTS = [[38.9, 1.6], [39.3, -1.5], [39.9, 2.6], [40.2, -1.3], [40.55, 1.0], [40.6, -0.75]], IN = 4.6, BRUSH = 9.6, FIRE = 14.6, OPEN = 19.7, END = 20.6; let k = 0, moved = 0; const girl = () => H.room && [H.room.part('hall.paperGirl.body'), H.room.part('hall.paperGirl.head'), H.room.part('hall.paperGirlBanner')].filter(Boolean); let hidden = null; all.push(() => hidden && hidden.forEach(q => q.show(true)));
    return { begin() { hidden = girl(); if (hidden) hidden.forEach(q => q.show(false)); }, cap: s => (s > 1.6 && s < 4.4 ? 'pun_paper_1' : s > 10.2 && s < 13.4 ? 'pun_paper_2' : s > 15.0 && s < 17.6 ? 'pun_paper_3' : ''), step(s) {
      g.dark(true); hide(); LIGHT.dim.value = dim0 * 0.7; const wail = g.soft ? 0 : ss(OPEN, OPEN + 0.35, s), tear = g.soft ? 0 : 0.85 * li(OPEN + 0.3, END - 0.1, s), close = ss(BRUSH - 0.6, BRUSH, s); free = s < BRUSH - 0.8 ? [0.95, 0.3] : s < FIRE ? [0.12, 0.08] : [0.35, 0.2]; if (s > OPEN - 1) { look.x *= 0.9; look.y *= 0.9; }
      eye(PX, PY, PZ, -PI / 2 + 0.34 * (1 - close) + noise(s, 1) * 0.008 * wail, -0.04 + noise(s, 2) * 0.008 * wail, 0.98 - 0.08 * close); H.post.uFear.value = 0.12 + 0.15 * close + 0.5 * wail; H.post.uBlack.value = 0; others(-1);
      const fire = ss(FIRE, FIRE + 1.2, s), burn = li(FIRE + 0.9, OPEN + 0.4, s), flick = 1 + 0.10 * Math.sin(s * 13.1) + 0.07 * Math.sin(s * 21.7); L[0].set(40.4, 2.75, -0.9, 1.5 * ss(0.3, 1.6, s) * (1 - 0.6 * close)); if (fire > 0) L[1].set(PX - 0.34, 0.98 + 0.25 * burn, -PY, 2.3 * fire * flick * (1 - 0.4 * wail)); if (wail > 0 || s > OPEN - 1.2) L[2].set(PX - 0.12, 1.28, -PY, 0.6 * ss(OPEN - 1.2, OPEN, s));
      /* he crosses the hall while you look elsewhere */
      const f = C.list[0]; C.list.forEach(c => { c.g.visible = false; });
      if (s > 2.2 && s < BRUSH - 0.5) { const plan = Math.min(SPOTS.length - 1, Math.floor((s - 2.2) / 1.2)); if (frozen !== null) k = plan; else if (k < plan && s > moved + 0.5 && !seen(...SPOTS[k]) || s > moved + 2.4) { let j = Math.min(k + 1, SPOTS.length - 1); if (j < SPOTS.length - 1 && seen(...SPOTS[j])) j++; if (j !== k) { k = j; moved = s; S.rustle({ side: Math.sin(Math.atan2(SPOTS[k][0] - PX, SPOTS[k][1] - PY) - cam.yaw) }, 0.35); } } const [x, y] = SPOTS[k]; C.put(f, x, y, H.floorZ(x, y), Math.atan2(PX - x, PY - y), -0.05, 0.15, 0, Math.hypot(x - PX, y - PY)); }
      else if (s >= BRUSH - 0.5) { const back = ss(FIRE - 1.0, FIRE, s) * (1 - ss(OPEN - 1.3, OPEN - 0.9, s)), d = 0.66 + 0.75 * back - 0.22 * wail; C.put(f, PX - d, PY + 0.02, H.floorZ(PX - d, PY) - 0.03, PI / 2, 0.05, (0.22 * Math.sin((s - BRUSH) * 0.9) + 0.1) * (1 - wail), 0, d); } C.strain(f, wail, tear);
      const dip = ss(BRUSH - 0.85, BRUSH - 0.55, s) * (1 - ss(BRUSH - 0.4, BRUSH + 0.1, s)), dip2 = ss(OPEN - 1.35, OPEN - 1.2, s) * (1 - ss(OPEN - 1.05, OPEN - 0.7, s)); paper.on = s > 1.2; const u = paper.u; u.uT.value = s; u.uIn.value = ss(1.2, IN, s); u.uInk.value = 0.55 * ss(BRUSH + 0.8, BRUSH + 1.5, s) + 0.45 * ss(BRUSH + 2.3, BRUSH + 3.0, s) - 0.6 * ss(FIRE - 0.9, FIRE + 0.3, s); u.uBurn.value = burn; u.uLit.value = (0.30 + 0.15 * close) * ss(0.3, 1.6, s) * (1 - 0.9 * dip) * (1 - 0.3 * dip2) + 0.35 * fire * flick * (1 - burn * 0.4);
      g.scenes([C.sc]); black(Math.max(1 - ss(0.2, 1.5, s), 0.95 * dip, g.soft ? ss(OPEN, END + 0.4, s) : s > END ? 1 : 0)); },
      cues: [[0.4, () => S.silence(0.5)], [1.6, () => S.flutter ? S.flutter(0.7, 1.6) : S.rustle(null, 1)], [3.2, () => S.rustle(null, 0.8)], [BRUSH - 0.7, () => { S.silence(0.1); S.puff(null, 0.7); S.heart(0.8); }], [BRUSH + 0.8, () => S.rustle({ side: -0.5 }, 0.9)], [BRUSH + 2.3, () => S.rustle({ side: 0.5 }, 0.9)], [BRUSH + 3.2, () => ear(0, 0.7)], [FIRE, () => S.flare({ side: 0 }, 1.2)], ...Array.from({ length: 16 }, (_, i) => [FIRE + 0.7 + i * 0.29, () => { X.crack(0.05 + 0.10 * Math.random()); if (i % 4 === 0) X.air('bandpass', 500, 900, 0.8, 1.2, 0.10 + 0.012 * i, 0.2, 0.6); }]), [OPEN - 1.2, () => S.heart(0)], [OPEN, () => { if (g.soft) S.whisper({ side: 0 }, 1.1, 12); else { X.scream(1.3); S.sting(1.3); X.boom(1.2); S.cry && S.cry({ side: 0 }, 1.1); } }], [END, () => S.silence(0.01)], [21.4, () => S.puff(null, 0.8)]] };
  }

  /* ---- The lantern that goes out. You light it by holding a finger on the glass; if you do not, it lights itself after a while. Each time he is nearer, until he is not there any more */
  function lantern() {
    const LX = -8.6, LY = 22.62, AWAY = [11, 7.0, 3.9, 1.75, 0], C = all.crowd, OPEN = 19.9, END = 20.8, ON = [2.2, 5.6, 8.8, 11.8, 14.8], STAY = [2.0, 1.9, 1.7, 1.4, 99]; let n = -1, lit = false, since = 0, held = 0, was = 0;
    const plan = s => { let j = -1; ON.forEach((t, i) => { if (s >= t) j = i; }); return [j, j >= 0 && s < ON[j] + STAY[j], j < 0 ? 0 : ON[j]]; };
    return { cap: s => (n < 0 && s > 0.8 && !lit ? 'pun_lantern_1' : !lit && n >= 0 && n < 3 && s - since > 0.5 ? 'pun_lantern_2' : s > 21.6 ? 'pun_lantern_3' : ''), step(s) {
      const dt = Math.max(0, s - was); was = s; hide(); LIGHT.dim.value = dim0 * 0.10; const wail = g.soft ? 0 : ss(OPEN, OPEN + 0.35, s), tear = g.soft ? 0 : 0.85 * li(OPEN + 0.3, END - 0.1, s), round = ss(17.4, 18.9, s);
      if (frozen !== null) [n, lit, since] = plan(s); else if (!lit) { held = down ? held + dt : Math.max(0, held - dt * 2); const late = s >= ON[n + 1]; if (n < 4 && s - since > 0.9 && (held > 0.7 && s > ON[n + 1] - 1.3 || late)) { lit = true; n++; since = s; held = 0; S.flare({ side: 0.4 }, 1); S.pluck && n < 4 && S.pluck(1, null, 0.4); } } else if (n < 4 && s > ON[n] + STAY[n] && s - since > 0.9) { lit = false; since = s; held = 0; S.puff({ side: 0.4 }, 1); }
      const t = s - since, up = lit ? ss(0, 0.35, t) * (n === 0 ? 1 : 0.92 + 0.08 * Math.sin(s * 11)) : 0, spark = !lit && held > 0.05 ? 0.10 * (0.6 + 0.4 * Math.sin(s * 37)) : 0; g.dark(!lit); free = s < 17.2 ? [2.4, 0.3] : [0.05, 0.05]; if (s > 17.2) { look.x *= 0.9; look.y *= 0.9; }
      eye(LX, LY, 1.62, PI / 2 + PI * round + noise(s, 1) * 0.008 * wail, -0.02 + noise(s, 2) * 0.008 * wail, 1 - 0.03 * n); H.post.uFear.value = 0.10 + 0.05 * Math.max(0, n) + 0.5 * wail; H.post.uBlack.value = 0; others(-1); L[0].set(LX + 0.45 * Math.cos(PI * round), 1.30, -(LY - 0.32), (3.6 - 0.45 * Math.max(0, n)) * up * (1 - 0.8 * round) + spark);
      const f = C.list[0]; C.list.forEach(c => { c.g.visible = false; }); if (n >= 0 && n < 4 && lit) { const d = AWAY[n], x = LX + d, y = LY + 0.05; C.put(f, x, y, H.floorZ(x, y), -PI / 2, -0.08, [0, 0.12, 0.25, 0.4][n], 0, d); C.strain(f, 0, 0); L[1].set(x - 0.75, 1.45, -(y - 0.25), [3.0, 2.0, 1.1, 0.35][n] * up); }
      /* he is not there. He is behind you */
      if (round > 0) { const d = 0.64 - 0.22 * wail; C.put(f, LX - d, LY + 0.02, H.floorZ(LX - d, LY) + 0.01 - 0.10 * wail, PI / 2, 0.05, 0.36 * (1 - 0.8 * wail), 0, d); C.strain(f, wail, tear); L[2].set(LX - 0.15, 0.98, -LY, 1.5 * ss(18.1, 19.0, s) * (1 + 0.12 * wail * noise(s, 5))); }
      g.scenes([C.sc, round < 0.3 && g.hand.sc]); black(Math.max(1 - ss(0.1, 0.9, s), lit || n < 0 && s < 0.9 ? 0 : 0.55, g.soft ? ss(OPEN, END + 0.4, s) : s > END ? 1 : 0)); },
      cues: [[0.3, () => { S.silence(0.3); S.heart(0.6); }], [4.9, () => ear(0, 0.3)], [8.0, () => S.step({ side: 0 }, false, 0.8)], [8.4, () => S.step({ side: 0 }, false, 0.9)], [11.0, () => S.step({ side: 0 }, false, 1.2)], [11.3, () => S.step({ side: 0 }, false, 1.3)], [13.6, () => { S.heart(1); ear(0, 0.9); }], [15.2, () => { S.silence(0.4); S.heart(0); }], [17.0, () => ear(-0.9, 1.1)], [17.3, () => S.rustle({ side: 0.7 }, 0.6)], [OPEN - 0.8, () => S.silence(0.02)], [OPEN, () => { if (g.soft) S.whisper({ side: 0 }, 1.1, 12); else { X.scream(1.3); S.sting(1.3); X.boom(1.2); S.cry && S.cry({ side: 0 }, 1.1); } }], [END, () => { S.silence(0.01); }], [21.4, () => S.puff(null, 1.2)]] };
  }
  const SCENE = { stage, coffin, mirror, doors, paper: servant, lantern };

  /* ================================================================ one after the other */
  all.crowd = crowd(6); const now = () => performance.now(), scene = SCENE[which](), info = Q.SCENES.find(q => q.id === which), parts = [...(BRIDGE[g.why] ? [BRIDGE[g.why]] : []), DARK, Object.assign(scene, { len: info.len })]; let i = 0, began = now(), s = 0, frozen = null, quit = false, ended = false, waited = 0, pl = player(parts[0].cues); if (scene.init) scene.init(); theatre.open(''); 
  return {
    what: which, why: g.why, get part() { return i; }, get s() { return s; }, get length() { return parts.reduce((k, p) => k + p.len, 0); }, get look() { return look; },
    step() {
      if (quit) return false; const t = now(); if (frozen !== null) { let q = frozen; const was = i; i = 0; while (i < parts.length - 1 && q >= parts[i].len) q -= parts[i++].len; s = q; if (i !== was && parts[i].begin) parts[i].begin(); } else {
        s = (t - began) / 1000; const p = parts[i]; if (s >= p.len) { if (p.dark && H.room && H.room.waiting && t - (waited = waited || t) < 4000) { s = p.len - 0.01; } else { if (++i >= parts.length) { i--; return false; } began = t; s = 0; look = { x: 0, y: 0 }; set = null; LIGHT.dim.value = dim0; g.dark(false); pl = player(parts[i].cues); onTouch = null; if (parts[i].begin) parts[i].begin(); } } pl.step(s); }
      glass.on = paper.on = false; theatre.W.what = ''; theatre.W.red = theatre.W.shake = 0; parts[i].step(s); const c = parts[i].cap(s); bill.say(c ? words(c) : ''); bill.skip(known && (i || s > 2) ? [] : null, false); if (H.post.uDread) H.post.uDread.value = 0; return true;
    },
    skip() { if (known) quit = true; }, get known() { return known; }, freeze(k) { frozen = k; },
    /* the screen stays black; everything else is as it was */
    stop() { if (ended) return; ended = true; S.silence(0.05); S.heart(0); H.hooks.over = over; veil.dispose(); glass.dispose(); paper.dispose(); window.removeEventListener('pointerdown', press, true); window.removeEventListener('pointerup', lift, true); window.removeEventListener('pointercancel', lift, true); parts0.forEach((was, k) => H.room && H.room.set(k, was, 20)); all.crowd.dispose(); all.forEach(f => f()); bill.remove(); theatre.shut(); g.dark(false); LIGHT.dim.value = dim0; if (figure) { figure.slip(0); figure.breath = 0.25; } hide(); held.forEach(({ f, own }) => { f.snuffed = false; Object.assign(f, own); }); for (const l of L) l.w = 0; me.x = home.x; me.y = home.y; me.z = H.floorZ(home.x, home.y); me.low = 0; me.still = false; cam.yaw = home.yaw; cam.pitch = 0; cam.fov = fov0; H.post.uFear.value = 0; H.post.uBlack.value = 1; }
  };
}
