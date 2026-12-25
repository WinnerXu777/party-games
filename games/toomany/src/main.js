// One Too Many: the page. The rules are in ../engine.js, the words in ../words.js, the house in house.js, the people in cast.js, the sounds in sound.js.
import * as THREE from 'three';
import { createHouse, LIGHT, EYE, clamp, wrap, lerp, reduce } from './house.js';
import { operaStage } from './opera-stage.js';
import { figure, gateDoor, placeCards, sleeve, audience, stranger, cloth, paper, halo, picture } from './cast.js';
import { createSound } from './sound.js';
import { createDirector } from './director.js';
import { createBreath } from './breath.js';

const E = window.GameEngine, P = E.PLACE, W = window.TooManyWords, L = window.PGLang, $ = id => document.getElementById(id), body = document.body;
const under = (big, k) => (T(k) === big ? '' : T(k));     // in Chinese the small word under a big character would only repeat it
const T = (k, v) => (L ? L.t(W[k][0], v) : W[k][0].replace(/\{(\w+)\}/g, (m, x) => (v && x in v ? v[x] : m)));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), wait = ms => new Promise(r => setTimeout(r, ms)), rnd = (a, b) => a + Math.random() * (b - a);
const q = new URLSearchParams(location.search), sound = createSound();
let house, game = null, v = null, me = null, crew = [], people = [], ghost = null, gate, cards, cloak, front, spook, hand;
let raised = false, phase = '', phaseAt = 0, target = null, darkUntil = 0, sent = '', sentAt = 0, busy = false, inside = false, slipsOpen = true, over = false, soft = false;
const now = () => performance.now(), name = i => (game ? game.names[i] : ''), nameOf = i => (L && L.get() === 'zh' ? name(i) : name(i)), mineOut = () => !!v && me !== null && v.out[me] || now() < darkUntil;

/* ---------------------------------------------------------------- the picture of the house */
try { house = createHouse({ canvas: $('c'), scene: operaStage }); } catch (e) { $('fsay').textContent = T('noGl'); $('meter').hidden = true; throw e; }
const H = house, cam = H.view, my = H.me;
const door = { shut: true, x0: -2.1, y0: -11.42, x1: 2.1, y1: -11.1 }; H.gates.push(door, { shut: true, x0: 9.95, y0: 0.5, x1: 11, y1: 3 }, { shut: true, x0: -11, y0: 0.5, x1: -9.95, y1: 3 });
function handLantern() {                                                          // the lantern you carry yourself, at the lower right of the picture, above the button that raises it
  const sc = new THREE.Scene(), g = new THREE.Group(), glow = paper(), dark = cloth('#1c120c'); sc.add(g);
  const add = (geo, m, x, y, z) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.frustumCulled = false; g.add(k); return k; };
  add(new THREE.SphereGeometry(0.085, 22, 16), glow, 0, -0.17, 0).scale.set(1, 1.15, 1); const air = halo(0.95); air.position.y = -0.17; g.add(air); add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14), dark, 0, -0.065, 0); add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14), dark, 0, -0.275, 0); add(new THREE.CylinderGeometry(0.0025, 0.0025, 0.07, 5), dark, 0, -0.03, 0); const pole = add(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 6), dark, 0.06, 0, 0.33); pole.rotation.x = Math.PI / 2; pole.rotation.z = -0.18;
  let up = 0, sway = 0; const f = new THREE.Vector3(), at = new THREE.Vector3();
  return { sc, step(dt, t) {
    up += ((raised ? 1 : 0) - up) * (1 - Math.exp(-dt / 0.13)); sway += (H.input.x * 0.12 - sway) * Math.min(1, dt * 4); const tall = clamp(1.25 - H.camera.aspect, 0, 0.7);
    f.set(0.33 - 0.16 * tall, lerp(-0.30, 0.10, up) + 0.012 * Math.sin(my.stride * Math.PI / 0.78) * my.walk, -0.78); at.copy(f).applyMatrix4(H.camera.matrixWorld); g.position.copy(at); g.rotation.set(0, -cam.yaw, 0.05 * Math.sin(t * 1.6) + sway, 'YXZ');
    const lit = !mineOut(), gut = 0.93 + 0.05 * Math.sin(t * 8.3) + 0.04 * Math.sin(t * 14.9), dip = dying(); glow.uniforms.glow.value = lit ? 1.1 * gut * dip : 0; air.visible = lit; air.material.opacity = 0.8 * dip;
    LIGHT.lamp.value[0].set(at.x, at.y - 0.17, at.z, lit ? 5.2 * gut * dip * (1 + 0.5 * up) : 0); g.updateMatrixWorld(true);
  } };
}
let gutter = 0; const dying = () => { const d = now() - gutter; return d < 1500 ? 0.12 + 0.88 * Math.abs(Math.sin(d / 47) * Math.sin(d / 131)) : 1; };        // the flame nearly dies for a moment

/* ---------------------------------------------------------------- saying things */
let sayTimer = 0; const lines = [];
function say(text, ms = 4200) { $('say').textContent = text; $('say').classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => $('say').classList.remove('on'), ms); }
const PARTS = { gate: [1, 'partGate'], seats: [2, 'partSeats'], drum: [3, 'partTunes'], last: [4, 'partLast'] };
function task(main, small) { const t = $('task'), q = PARTS[phase], h = main ? (q && game ? `<em>${T('part', { i: q[0] })}${T(q[1])}</em>` : '') + esc(main) + (small ? `<small>${esc(small)}</small>` : '') : ''; if (t._h !== h) { t._h = h; t.innerHTML = h; } t.hidden = !main; }
const quiet = on => body.classList.toggle('quiet', !!on);

/* ---------------------------------------------------------------- the guest book */
const SCRAWL = ['彡冫爿亍', '丬乂廴彳', '匸冂卩丨'];
const goals = () => `<div class="goals"><h2>${T('goal')}</h2><p>${T('goal1')}</p><p>${T('goal2')}</p><p>${T('goal3')}</p><p>${T('goal4')}</p><p>${T('goal5')}</p></div>`;                 // what the group is here to do, and what it can lose
function bookPage(o) {
  const li = v.names.map((n, i) => `<li><b>${esc(name(i))}</b><span>${T(o.end ? 'gone' : v.signed[i] ? 'arrived' : 'notYet')}</span></li>`).join('');
  const odd = o.odd === false ? '' : `<li class="odd ${o.read ? 'read' : ''}"><b>${esc(o.odd || SCRAWL[(v.n + (me || 0)) % 3])}</b><span>${T(o.end ? 'gone' : 'arrived')}</span></li>`;
  $('book').innerHTML = `<div class="page"><h1>名册<small>${under('名册', 'bookTitle')}</small></h1><p class="lead">${o.lead}</p>${o.goals ? goals() : ''}${o.goals === 'only' ? '' : `<ol>${li}${odd}</ol>`}${o.button ? `<button class="btn main" id="sign">${o.button}</button>` : ''}${o.fine ? `<p class="fine">${o.fine}</p>` : ''}</div>`;
  $('book').hidden = false; $('book').classList.remove('gone'); $('book').classList.toggle('clear', !!o.clear);
}
const shutBook = () => { $('book').classList.add('gone'); setTimeout(() => { if ($('book').classList.contains('gone')) $('book').hidden = true; }, 900); };
async function wake() { await sound.start(); try { if (localStorage.getItem('toomany.sound') === 'off') { sound.setOn(false); $('snd').setAttribute('aria-pressed', 'false'); } } catch { /* private mode */ } }

/* ---------------------------------------------------------------- learning by doing: each hint stays until it has been done */
let learn = 9, learnAt = 0, saidAt = 0, from = null;
function lessons() {
  if (learn > 3 || scene || phase !== 'gate') return; if (!from) from = { x: my.x, y: my.y, yaw: cam.yaw, turned: 0 }; from.turned = Math.max(from.turned, Math.abs(wrap(cam.yaw - from.yaw)));
  const done = [Math.hypot(my.x - from.x, my.y - from.y) > 0.8, from.turned > 0.5, raised, gap({ x: 0, y: -12.6 }, my.x, my.y) < 2][learn]; if (done && learnAt && now() - learnAt > 900) { learn++; learnAt = 0; if (learn > 3) { $('say').classList.remove('on'); return; } }
  if (!learnAt || now() - saidAt > 5000) { if (!learnAt) learnAt = now(); saidAt = now(); say(T(['walkHint', 'lookHint', 'raiseHint', 'followHint'][learn]), 5400); }
  [['stick', 0], ['raise', 2]].forEach(([id, k]) => $(id).classList.toggle('show', learn === k));
}
/* A golden mark over the place where you are needed, or at the edge of the picture on the side you have to turn to. */
const way = $('way'), wv = new THREE.Vector3();
function wayTo() {
  if (!v || me === null || scene || !inside || over || mineOut()) return null; const q = v.out.findIndex((o, i) => o && i !== me && !v.away[i]), f = q >= 0 && people.find(z => z.seat === q);
  if (live(f)) return { x: f.x, y: f.y, z: f.z + 2.2, near: 1.9 }; if (phase === 'gate') return { x: 0, y: -12.6, z: 1.9, near: 1.3 };
  if (phase === 'drum') { const j = v.jobs; return j.hear === me ? { ...P.zither, z: 2.2, near: P.zither.r - 0.2 } : j.beat === me ? { ...P.drum, z: 2.6, near: P.drum.r - 0.2 } : { x: 0, y: 1.6, z: 1.7, near: my.y > 1.6 ? 5.4 : 3 }; } return null;
}
function showWay() {
  const q = wayTo(), d = q ? gap(q, my.x, my.y) : 0; way.hidden = !q || d < q.near; if (way.hidden) return;
  wv.set(q.x, q.z, -q.y).project(H.camera); const side = wrap(Math.atan2(q.x - my.x, q.y - my.y) - cam.yaw), off = wv.z > 1 || Math.abs(wv.x) > 0.86, x = off ? (side > 0 ? 0.88 : -0.88) : wv.x, y = off ? 0 : clamp(wv.y, -0.35, innerHeight < 500 ? 0 : 0.5);
  way.style.transform = `translate(${((x + 1) / 2 * innerWidth).toFixed(1)}px, ${((1 - y) / 2 * innerHeight).toFixed(1)}px)`; way.dataset.to = off ? (side > 0 ? 'right' : 'left') : 'down'; way.lastElementChild.textContent = Math.max(1, Math.round(d)) + ' m';
}

/* ---------------------------------------------------------------- the frame */
let still = 0, moodAt = 0, nextOdd = now() + 40000, awayFrom = null;
const live = f => f && f.on, gap = (a, x, y) => Math.hypot(a.x - x, a.y - y);
function frame(dt, t) {
  const eye = { x: my.x, y: my.y }; sound.listener(my.x, my.y, cam.yaw); H.camera.updateMatrixWorld(true);
  if (my.sit) { cam.yaw = clamp(wrap(cam.yaw), -0.95, 0.95); my.low += (0.36 - my.low) * Math.min(1, dt * 3); } else my.low += (0 - my.low) * Math.min(1, dt * 3);
  for (const f of people) if (live(f)) { f.lit = !(v.out[f.seat] || now() < darkUntil); f.seated += ((v.taken[f.seat] ? 1 : 0) - f.seated) * Math.min(1, dt * 4); if (f.step(dt, t, H.floorZ, eye) && f.walk > 0.25) sound.step(f, f.z > 0.3, 0.8); }
  if (live(ghost)) { ghost.lit = ghost.wantLit && now() >= darkUntil; if (ghost.step(dt, t, H.floorZ, eye) && ghost.walk > 0.15 && v.hunting) sound.step(ghost, ghost.z > 0.3, 1.3); }
  hand.step(dt, t); if (gate) { doorLamps(); gate.step(dt); } if (cards) cards.step(eye); cloak.step(dt); if (scene) scene(now() - sceneAt, dt);
  const u = H.post, copyNear = live(ghost) ? gap(ghost, my.x, my.y) : 99, dark = mineOut();
  u.uFear.value += (clamp((dark ? 0.75 : 0) + (copyNear < 3 && phase !== 'last' ? 0.22 : 0), 0, 1) - u.uFear.value) * Math.min(1, dt * 1.5); LIGHT.dim.value += ((dark ? 1.9 : 1) - LIGHT.dim.value) * Math.min(1, dt * 0.8);
  if (now() > moodAt && !scene) { moodAt = now() + 900; const base = { book: 0.1, gate: 0.2, seats: 0.35, drum: 0.5, last: 0.7 }[phase] || 0.15; sound.mood(clamp(base + (dark ? 0.35 : 0), 0, 1), copyNear < 5.5 || spook.on || dark ? 0 : 1); sound.heart(Math.max(dark ? 0.8 : phase === 'last' ? 0.35 : 0, creeping())); }
  oddities(eye); hunted(eye, dt); hushed(dt); hold(); context(); lessons(); showWay(); send();
}
function doorLamps() {
  if (phase !== 'gate' || !v) return; let k = 0; const at = P.doorstep, on = (x, y, r) => r && x >= at.x0 && x <= at.x1 && y >= at.y0 && y <= at.y1;
  const lit = v.names.map((_, i) => { if (v.away[i]) return true; if (i === me) return on(my.x, my.y, raised); const f = people.find(z => z.seat === i); return !!(live(f) && on(f.tx, f.ty, f.tup)); });
  lit.forEach(b => { if (b) k++; }); gate.lamps.forEach((l, i) => { l.to = i < k ? 1 : 0; }); if (k === v.n && !gate.all) { gate.all = true; say(T('gateOne'), 3000); } if (k < v.n) gate.all = false;
}
/* ---- the hunt: it comes for you while nobody looks. Its steps can be heard, and the heart beats when it is close and out of sight. */
let director = null, sawIt = false, shutAt = 0;
const creeping = () => { if (!v || !v.hunting || !live(ghost) || v.gone[me]) return 0; const d = gap(ghost, my.x, my.y), a = Math.abs(wrap(Math.atan2(ghost.x - my.x, ghost.y - my.y) - cam.yaw)); return a > 0.6 && d < 6.5 ? clamp(1.15 - d / 6.5, 0, 1) : 0; };
function hunted(eye, dt) {
  if (!v || !v.hunting && phase !== 'last' || me === null) return; const others = people.filter(live), near = Math.min(99, ...others.map(f => gap(f, eye.x, eye.y)));
  if (!director) director = createDirector({ now, sound, spook, redraw: drawList, floorZ: H.floorZ, standable: H.standable, soft: () => soft });
  const at = (p, r) => gap(p, eye.x, eye.y) < r; director.frame({ eye, yaw: cam.yaw, dt, moving: my.walk > 0.25, near, working: my.sit || playing || phase === 'drum' && (at(P.drum, P.drum.r) || at(P.zither, P.zither.r)), on: !scene && !mineOut() && !v.gone[me] && now() > doorBusy && !(live(ghost) && gap(ghost, eye.x, eye.y) < 5) });
  if (!sawIt && live(ghost) && !scene && !v.gone[me] && gap(ghost, eye.x, eye.y) < 13 && Math.abs(wrap(Math.atan2(ghost.x - eye.x, ghost.y - eye.y) - cam.yaw)) < 0.45) { sawIt = true; say(T('huntOn'), 6000); }
  if (!door.shut && !scene && now() > doorBusy + 1500 && eye.y > -9.4 && others.length === v.names.filter((_, i) => i !== me && !v.away[i] && !v.gone[i]).length && others.every(f => f.ty > -9.4)) { door.shut = true; gate.to = 0; const last = others.every(f => f.ty > eye.y); setTimeout(() => sound.creak({ x: 0, y: -11.2 }, last ? 2 : 1), 200); setTimeout(() => { sound.gong({ x: 0, y: -11.2 }, 0.5); sound.knock({ x: 0, y: -11.2 }, 1, 2); say(T('shutGate'), 4500); }, 2700); }
}
function caught() {                                                               // it stands in front of you, and then it is dark
  if (navigator.vibrate) navigator.vibrate([120, 30, 260]); if (director) director.rest(20000); if (soft) { sound.whisper({ side: 0 }, 0.9, 9); return say(T(v.strokes[me] === 1 ? 'strokeLast' : 'caught'), 5500); }
  sound.sting(0.9); play(t => { my.still = true; if (t < 620) { face(0.68 - 0.16 * t / 620); H.post.uFear.value = 1; } else if (t < 1300) { spook.on = false; LIGHT.lamp.value[1].w = 0; drawList(); black(1); } else { black(clamp(1 - (t - 1300) / 900, 0, 1)); if (t > 2200) { endScene(); setTask(); setSlips(); if (!v.gone[me]) say(T(v.strokes[me] === 1 ? 'strokeLast' : 'caught'), 5500); } } });
}
/* How much of the house has gone quiet, 0 to 1. It begins a long way off, so that you feel it before you know what it is: the music thins, the picture dims, then only a heart is left. */
let hush = 0; const breath = createBreath({ now });
function hushed(dt) {
  const near = v && v.hunting && me !== null && !v.gone[me] && live(ghost) ? gap(ghost, my.x, my.y) : 99, to = v && v.sniff ? 1 : clamp((9.5 - near) / 7.5, 0, 0.9); hush += (to - hush) * Math.min(1, dt * (to > hush ? 0.9 : 0.55)); sound.thin(1 - hush); sound.song(phase === 'show' || phase === 'dark' || phase === 'over' || playing ? 0 : 1);
  if (!scene && !over) black(0.46 * hush * hush); breath.learn(hush < 0.3 && !my.walk && !ptr.size && !raised && stick.id === null && !tilt.on);
}
/* It listens beside you. The ring closes while you keep still; one tremble is a warning, the second is heard. */
const holding = { on: false, at: 0, warned: 0, bad: 0, finger: null, x: 0, y: 0, sent: false, seen: 0 };
function hold() {
  const h = holding, el = $('hold'), ms = v && v.sniff && !scene ? v.sniff : 0, line = el.querySelector('p');
  if (!ms) { if (h.on) { h.on = false; el.hidden = true; body.classList.remove('holding'); } return; }
  if (!h.on) { Object.assign(h, { on: true, at: now(), warned: 0, bad: 0, finger: null, sent: false, byHand: breath.sensor }); h.seen++; el.hidden = false; el.className = h.byHand ? '' : 'finger'; body.classList.add('holding'); line.textContent = T(h.byHand ? 'hold' : 'holdFinger'); setRaise(false); if (director) director.rest(15000); sound.heart(1); setTimeout(() => sound.breath({ side: my.x % 1 > 0.5 ? 1 : -1 }, 1.1), 900); }
  const t = now() - h.at - E.HUNT.grace, k = clamp(t / ms, 0, 1); $('ring').style.strokeDashoffset = String(1 - k); if (t < 0) return;
  const shaking = h.byHand ? breath.level > breath.limit : h.finger === null; if (!shaking) { h.bad = 0; el.classList.toggle('warn', now() - h.warned < 700); return; }
  if (!h.bad) h.bad = now(); el.classList.add('warn'); if (!h.warned) { h.warned = now(); line.textContent = T('tremble'); sound.creak({ side: 0.4 }, 0.5); } else if (now() - h.warned > 1100 && now() - h.bad > 250 && !h.sent) { h.sent = true; send(true); }
}
{ const el = $('hold'), up = e => { if (e.pointerId === holding.finger) holding.finger = null; }; el.addEventListener('pointerdown', e => { e.preventDefault(); if (holding.finger !== null) return; try { el.setPointerCapture(e.pointerId); } catch { /* synthetic */ } holding.finger = e.pointerId; holding.x = e.clientX; holding.y = e.clientY; }); el.addEventListener('pointermove', e => { if (e.pointerId === holding.finger && Math.hypot(e.clientX - holding.x, e.clientY - holding.y) > 16) holding.finger = null; }); ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, up)); }
function life() {                                                                 // what is left of every name
  const el = $('life'), on = !!v.strokes && (v.hunting || phase === 'last') && !scene; el.hidden = !on; if (!on) return;
  const h = v.names.map((_, i) => (v.away[i] ? '' : `<span class="${v.gone[i] ? 'gone' : v.out[i] ? 'dark' : ''}" aria-label="${esc(T('strokes', { name: name(i), n: v.strokes[i] }))}"><b style="color:${crew[i].color}">${esc(name(i))}</b>${[0, 1, 2].map(k => `<i class="${k < v.strokes[i] ? '' : 'off'}"></i>`).join('')}</span>`)).join(''); if (el._h !== h) { el._h = h; el.innerHTML = h; }
}
/* Tell the server where we are: four times a second while we move, at once when the lantern goes up or down. */
function send(tremble) {
  if (!game || me === null || !inside || over) return; const p = { x: +my.x.toFixed(2), y: +my.y.toFixed(2), a: +cam.yaw.toFixed(2), r: raised && !mineOut() ? 1 : 0, h: +Math.atan(Math.tan(cam.fov * Math.PI / 360) * H.camera.aspect).toFixed(2), s: tremble ? 1 : 0 }, key = JSON.stringify(p), t = now(), flip = sent && !sent.includes(`"r":${p.r},`);
  if (tremble) { sent = ''; sentAt = t; game.room.where(p); return; }
  if (key === sent ? t - sentAt < 2500 : !flip && t - sentAt < 250) return; sent = key; sentAt = t; game.room.where(p);
  try { sessionStorage.setItem('toomany.at', JSON.stringify({ code: game.room.code, game: game.room.snapshot.game, x: p.x, y: p.y, a: p.a })); } catch { /* private mode */ }
}
function heard(kind, d) {                                                         // where everybody else stands
  if (kind !== 'where' || !house || !v) return; const seen = new Set();
  for (const [seat, x, y, a, r] of d.f) { const f = people.find(z => z.seat === seat); if (!f || v.away[seat] || v.gone[seat] && !v.gone[me]) continue; seen.add(seat); if (!f.on) { f.fresh = true; f.on = true; } f.move(x, y, a); f.tup = r; }
  for (const f of people) if (f.on && !seen.has(f.seat)) f.hide();
  if (over) return; if (d.g && v.copyAs !== null && phase !== 'over') { const [x, y, a, r, lit] = d.g; if (!ghost.on) { ghost.fresh = true; ghost.on = true; } ghost.move(x, y, a); ghost.tup = r; ghost.wantLit = !!lit; ghost.tagged = !!lit; if (v.gone[me]) ghost.dress('✕', '#d8d2c4'); else ghost.dress(name(v.copyAs), crew[v.copyAs].color); } else if (ghost.on) ghost.hide();
  drawList();
}
function drawList() {
  H.live.length = 0; if (gate) H.live.push(gate.sc); if (cards) H.live.push(cards.sc); if (cloak.on) H.live.push(cloak.sc); for (const f of people) if (f.on) H.live.push(f.sc); if (ghost.on) H.live.push(ghost.sc); if (front.on) H.live.push(front.sc); if (spook.on) H.live.push(spook.sc); H.live.push(hand.sc);
}

/* ---------------------------------------------------------------- what you can do here: the buttons over the joystick */
let doKey = '';
function buttons(key, html, wire) { if (key === doKey) return; doKey = key; $('do').innerHTML = html; if (wire) wire(); }
const act = a => { if (game && !busy) game.act(me, a); };
function context() {
  if (!v || me === null || scene || !inside || v.gone && v.gone[me]) return buttons('', ''); const out = v.out[me], look = (p, r) => gap(p, my.x, my.y) < 0.9 || Math.abs(wrap(Math.atan2(p.x - my.x, p.y - my.y) - cam.yaw)) < r, note = k => buttons(k, `<div class="card" style="padding:8px 16px">${T(k)}</div>`);
  if (!out) for (const f of people) if (live(f) && v.out[f.seat] && gap(f, my.x, my.y) < E.REACH * 0.95) return buttons('relight' + f.seat, `<button class="btn main" id="b1">${esc(T('relight', { name: name(f.seat) }))}</button>`, () => { $('b1').onclick = () => act({ type: 'relight', target: f.seat }); });
  if (v.hunting && target) {                                                      // blow out a lantern you do not trust
    if (!target.on || target.seat >= 0 && v.out[target.seat]) target = null; else if (gap(target, my.x, my.y) > E.HUNT.blow - 0.3) return note('tooFar');
    else return buttons('snuff' + target.slot, `<div class="card"><p>${esc(T('ask', { name: target.name }))}</p><div class="row"><button class="btn main" id="b1">${T('blow')}</button><button class="btn" id="b2">${T('leave')}</button></div></div>`, () => { $('b1').onclick = () => { act({ type: 'snuff', who: target === ghost ? 'copy' : target.seat }); target = null; }; $('b2').onclick = () => { target = null; }; });
  }
  if (phase === 'seats' || phase === 'last' && !target) {
    if (v.taken[me]) return buttons('stand', `<button class="btn" id="b1">${T('stand')}</button>`, () => { $('b1').onclick = () => act({ type: 'stand' }); });
    let best = null, bd = 0.95; P.tables.forEach((_, table) => E.SIDES.forEach(side => { const s = E.seatSpot({ table, side }), d = gap(s, my.x, my.y); if (d < bd) { bd = d; best = { table, side }; } }));
    if (best) return buttons('sit' + best.table + best.side, `<button class="btn main" id="b1">${T('sit')}</button>`, () => { $('b1').onclick = () => act(Object.assign({ type: 'sit' }, best)); });
    if (phase === 'seats' && P.front.some(f => gap(f, my.x, my.y) < 1.6)) return buttons('front', `<div class="card" style="padding:8px 16px">${T('frontRow')}</div>`);
  }
  if (phase === 'drum' && v.jobs) {
    if (v.jobs.hear === me && gap(P.zither, my.x, my.y) < P.zither.r - 0.1) return v.hunting && out ? note('darkHands') : v.hunting && !look(P.zither, 0.8) ? note('faceZither') : buttons('listen' + playing, playing ? '' : `<button class="btn main" id="b1">${T('listen')}</button>`, () => { if ($('b1')) $('b1').onclick = () => act({ type: 'listen' }); });
    if (v.jobs.beat === me && gap(P.drum, my.x, my.y) < P.drum.r - 0.1) return v.hunting && out ? note('darkHands') : v.hunting && !look(P.drum, 0.8) ? note('faceDrum') : buttons('beat' + v.got + '/' + v.round, `<div class="dots">${Array.from({ length: v.need }, (_, i) => `<i class="${i < v.got ? 'on' : ''}"></i>`).join('')}</div><div class="row"><button class="btn pad" id="b0"><b>鼓</b>${under('鼓', 'drum')}</button><button class="btn pad" id="b1"><b>板</b>${under('板', 'clapper')}</button></div>`, () => { [0, 1].forEach(b => { $('b' + b).onpointerdown = e => { e.preventDefault(); act({ type: 'beat', b }); }; $('b' + b).onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') act({ type: 'beat', b }); }; }); });
  }
  if (phase === 'last') {
    if (!target && gap(P.drum, my.x, my.y) < P.drum.r - 0.1) return buttons('gong', `<button class="btn pad" id="b1"><b>锣</b>${under('锣', 'gong')}</button>`, () => { $('b1').onclick = () => act({ type: 'gong' }); });
    if (target && !target.on) target = null;                             // you may ask about anyone you can see, however far they walk
    if (target) return buttons('ask' + target.slot, `<div class="card"><p>${esc(T('ask', { name: target.name }))}</p><div class="row"><button class="btn main" id="b1">${T('blow')}</button><button class="btn" id="b2">${T('leave')}</button></div></div>`, () => { $('b1').onclick = () => { act({ type: 'mark', who: target === ghost ? 'copy' : target.seat }); target = null; }; $('b2').onclick = () => { target = null; }; });
    if (v.mark !== null) { const k = v.marked.filter(Boolean).length, n = v.away.filter(x => !x).length; return buttons('marked' + k, `<div class="card"><p>${T('lastWait', { k, n })}</p><button class="btn" id="b1">${T('change')}</button></div>`, () => { $('b1').onclick = () => act({ type: 'unmark' }); }); }
  }
  buttons('', '');
}
function tapFigure(x, y) {                                                        // which figure is under the finger
  if (phase !== 'last' && !v.hunting || scene || v.mark !== null || me === null || v.out[me] && v.hunting || v.gone[me]) return; const p = new THREE.Vector3(); let best = null, bd = 1e9;
  for (const f of people.concat(ghost)) { if (!live(f) || v.hunting && f !== ghost && v.out[f.seat]) continue; const pt = h => { p.set(f.x, f.z + h, -f.y).project(H.camera); return p.z < 1 ? [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight] : null; }, a = pt(0), b = pt(2.2); if (!a || !b) continue; const h = Math.abs(a[1] - b[1]), w = Math.max(26, h * 0.24); if (Math.abs(x - (a[0] + b[0]) / 2) < w && y > Math.min(a[1], b[1]) - 24 && y < Math.max(a[1], b[1]) + 14) { const d = gap(f, my.x, my.y); if (d < bd) { bd = d; best = f; } } }
  target = best;
}

/* ---------------------------------------------------------------- small wrong things, on this phone only */
let spookSeen = 0;
function oddities(eye) {
  if (spook.on && !scene && !(director && director.busy)) {                                                       // it is gone as soon as you look straight at it, or come nearer
    const a = Math.abs(wrap(Math.atan2(spook.x - eye.x, spook.y - eye.y) - cam.yaw)), d = gap(spook, eye.x, eye.y); if (a < 0.20) spookSeen += 1; if (spookSeen > 14 || d < 5 || now() > spook.until) { spook.on = false; if (spookSeen > 14) { sound.breath({ side: Math.random() < 0.5 ? -1 : 1 }, 0.35); } drawList(); }
  }
  if (scene || !v || me === null || director && director.busy || now() < nextOdd || !['seats', 'drum', 'last', 'alone'].includes(phase)) return; nextOdd = now() + rnd(32000, 60000);
  const side = Math.random() < 0.5 ? -1 : 1, behind = { x: my.x - Math.sin(cam.yaw) * 1.6, y: my.y - Math.cos(cam.yaw) * 1.6 }, pickOne = Math.floor(rnd(0, 6));
  if (v.out[me]) return void (Math.random() < 0.6 ? sound.whisper({ side }, 0.7, 10) : sound.breath({ side }, 0.8));
  if (pickOne === 0) sound.knock({ side }, 2, 0.8); else if (pickOne === 1) sound.scrape(behind, 0.9); else if (pickOne === 2) { gutter = now(); sound.puff({ side }, 0.25); } else if (pickOne === 3) sound.whisper({ side }, 0.35, 6);
  else { const spots = [[-9, 7], [9.2, 7.6], [-3.1, 9.3], [3.1, 9.3], [-9.4, -8.5], [9.4, -8.5], [0, 6], [-9.3, 0], [9.3, 0]].filter(([x, y]) => { const d = Math.hypot(x - eye.x, y - eye.y), a = Math.abs(wrap(Math.atan2(x - eye.x, y - eye.y) - cam.yaw)); return d > 6.5 && d < 14 && a > 0.32 && a < 1.0; }); if (spots.length) { const [x, y] = spots[Math.floor(rnd(0, spots.length))]; spook.put(x, y, H.floorZ(x, y), Math.atan2(eye.x - x, eye.y - y), 1); spook.until = now() + 9000; spookSeen = 0; drawList(); } else nextOdd = now() + 3000; }
}

/* ---------------------------------------------------------------- the big moments. A scene is a function of the milliseconds since it began. */
let scene = null, sceneAt = 0, cues = [];
function play(f) { scene = f; sceneAt = now(); cues = []; doKey = '?'; }
const cue = (ms, t, f) => { if (t >= ms && !cues.includes(ms)) { cues.push(ms); f(); } };
const black = x => { H.post.uBlack.value = x; }, ahead = d => ({ x: my.x + Math.sin(cam.yaw) * d, y: my.y + Math.cos(cam.yaw) * d });
function endScene() { scene = null; black(0); LIGHT.murder.value = 0; front.on = false; spook.on = false; quiet(false); my.still = my.sit = false; drawList(); H.dropLit(); }
function face(d = 0.62) { const a = ahead(d); spook.put(a.x, a.y, my.z + EYE - 1.60 * 1.0 - my.low, cam.yaw + Math.PI, 2); spook.on = true; drawList(); LIGHT.lamp.value[1].set(a.x - Math.sin(cam.yaw) * 0.45, my.z + 0.95, -(a.y - Math.cos(cam.yaw) * 0.45), 0.9); }

function showScene(late) {                                                        // the front row, as it was that night
  target = null; quiet(true); my.still = true; my.sit = true; if (late > 9000) return endScene(); H.wantLit(2); const st = { x: 0, y: 6.5 }; task('');
  play(t => {
    t += late; cue(0, t, () => { sound.silence(0.4); sound.heart(0); }); cue(500, t, () => { H.glide(my.x, my.y, clamp(Math.atan2(0 - my.x, 7 - my.y), -0.7, 0.7), 900); sound.clap(st, 1.2); }); cue(1100, t, () => sound.clap(st, 1.4)); cue(1500, t, () => sound.clap(st, 1.6));
    cue(1900, t, () => { front.on = true; drawList(); sound.gong(st, 2.2); sound.overture(st, 4.2); }); if (t > 1900 && t < 9000) LIGHT.murder.value = clamp((t - 1900) / 160, 0, 1);
    cue(6500, t, () => sound.silence(0.02)); if (t > 6900) front.turn(clamp((t - 7000) / 1500, 0, 1), { x: my.x, y: my.y }); cue(7000, t, () => sound.creak(st, 0.35));
    cue(9000, t, () => { LIGHT.murder.value = 0; front.on = false; drawList(); black(1); darkUntil = now() + 2600; sound.gong(st, 0.5); if (!soft) sound.sting(0.5); }); cue(9700, t, () => sound.whisper({ side: my.x > 0 ? -1 : 1 }, 0.9, 8)); if (t > 10500) black(clamp(1 - (t - 10500) / 900, 0, 1));
  });
}
function darkScene(late) {                                                        // every lantern goes out; it knocks once for every guest
  target = null; quiet(true); task(''); if (late > 8000) return endScene(); darkUntil = now() + 9000 - late; say(T('allDark'), 2600); sound.puff(null, 1);
  let faceAt = Infinity;                                                          // half a second from the moment it is really on the screen, however slow the phone is
  play(t => {
    t += late; cue(0, t, () => { sound.silence(0.3); sound.heart(1); }); black(clamp(t / 500, 0, 0.55)); cue(1500, t, () => say(T('darkCount'), 2400));
    for (let i = 0; i < v.guests; i++) cue(2300 + i * 850, t, () => { const last = i === v.guests - 1; sound.knock(last ? { side: 0 } : { side: [-1, 1, -0.6, 0.6][i % 4] }, 1, last ? 1.5 : 1); });
    const f = 2300 + v.guests * 850 + 500; cue(f - 200, t, () => sound.silence(0.02)); if (!soft) { cue(f + 300, t, () => { faceAt = t; my.still = true; black(0); face(); sound.sting(1); if (navigator.vibrate) navigator.vibrate([200, 40, 200]); }); const k = (t - faceAt) / 520; if (k > 0 && k < 1) { face(0.66 - 0.16 * k); H.post.uFear.value = 1; } if (k >= 1) cue(-1, t, () => { spook.on = false; LIGHT.lamp.value[1].w = 0; drawList(); black(1); }); } else cue(f + 300, t, () => { sound.whisper({ side: 1 }, 0.8, 9); black(1); });
  });
}
async function lastBook() { bookPage({ clear: true, lead: T('lastBook') }); await wait(1400); const li = document.querySelector('#book .odd'); if (li && v.copyAs !== null) { li.querySelector('b').textContent = name(v.copyAs); li.classList.add('read'); sound.whisper({ side: 1 }, 0.4, 5); } await wait(3600); shutBook(); say(T('twice', { name: name(v.copyAs) }), 5000); await wait(6500); if (phase === 'last' && v.triesLeft > 1) say(T('lastStake'), 5000); }
async function theEnd(replay) {
  over = true; const r = v.result; target = null; task(''); quiet(true); darkUntil = 0; sound.heart(0);
  if (r.closed) return closing(replay);
  const lost = v.gone.findIndex(Boolean), line = r.won && lost >= 0 ? T('wonSome', { name: name(lost) }) : r.won ? T(v.tags.indexOf('plum') % v.n === me ? 'wonOne' : 'wonLine') : r.gone === me ? T('lostMine') : T('lostLine', { k: v.n }), title = r.won ? T('wonTitle') : T('lostTitle', { n: v.guests });
  if (!replay) {
    if (r.won) { if (live(ghost)) { ghost.wantLit = false; sound.puff(ghost, 1.4); } sound.silence(0.05); await wait(1500); if (!soft) { play(t => { cue(0, t, () => { sound.sting(1); if (navigator.vibrate) navigator.vibrate(300); }); if (t < 420) face(0.7 - t / 3000); else { spook.on = false; LIGHT.lamp.value[1].w = 0; black(1); drawList(); } }); } await wait(1300); }
    else { darkUntil = now() + 60000; sound.puff(null, 1); sound.silence(0.2); await wait(1800); sound.creak({ x: 0, y: -11 }, 1); await wait(2600); sound.knock({ side: 0 }, v.guests, 1); await wait(600 + v.guests * 420); }
    bookPage({ clear: true, end: true, lead: title, odd: r.won ? false : name(r.gone !== null ? r.gone : r.wears[me === null ? 0 : me]), read: true, fine: line }); black(r.won ? 0 : 0.7); await wait(4600);
  }
  finish(r, title, line);
}
function finish(r, title, line) {
  shutBook(); body.classList.add('ending', 'idle'); $('end').hidden = false; H.pause && H.pause(); sound.setOn(false);
  const details = v.names.map((_, a) => `<p>${esc(T('onPhone', { a: name(a), b: name(r.wears[a]) }))}</p>`).join('');
  const row = (n, odd) => `<li class="${odd ? 'odd read' : ''}"><b>${esc(n)}</b><span>${T('gone')}</span></li>`, twice = r.won ? null : r.gone !== null ? r.gone : r.wears[me === null ? 0 : me];
  $('verdict').innerHTML = `<h1>${esc(title)}</h1><p>${esc(line)}</p><div class="page"><ol>${v.names.map((_, i) => row(name(i))).join('')}${twice === null ? '' : row(name(twice), true)}</ol></div>`;
  window.PGFinish.show($('fin'), { game, title, together: { won: r.won, line }, details, quiet: true });
}

/* The closing gong was struck and everybody sits: the lights come up once more, softly. It bows to the front row and leaves by the right-hand door. */
async function closing(replay) {
  if (!replay) {
    const d = { x: 2.62, y: 10.0 }, seat = [-0.9, 0.9, -2.4, 2.4][me === null ? 0 : me % 4]; my.still = true; H.wantLit(3);
    await new Promise(done => play(t => {
      if (t < 1500) black(clamp(t / 1300, 0, 1)); cue(1500, t, () => { my.sit = true; my.x = seat > 0 ? 1.6 : -1.6; my.y = Math.abs(seat) > 1 ? -2.6 : -1.6; cam.yaw = Math.atan2(-my.x, 8.4); cam.pitch = 0; H.glide(my.x, my.y, cam.yaw, 10); people.forEach(f => { f.on = false; }); if (!ghost.on) { ghost.on = true; } ghost.fresh = true; ghost.move(0, 6.6, Math.PI); ghost.tup = 0; ghost.wantLit = true; ghost.tagged = false; ghost.dress(' ', '#8d8677'); front.on = true; front.turn(0, my); drawList(); });
      if (t > 2300 && t < 14500) { black(clamp(1 - (t - 2300) / 1800, 0, 1)); LIGHT.murder.value = clamp((t - 2300) / 2600, 0, 0.62); }
      cue(3600, t, () => say(T('closed1'), 4200)); if (t > 4600 && t < 8400) ghost.bow = Math.sin(clamp((t - 4600) / 3800, 0, 1) * Math.PI); cue(8400, t, () => { ghost.bow = 0; });
      if (t > 8600 && t < 12600) { const k = clamp((t - 8600) / 3600, 0, 1); ghost.move(d.x * k, 6.6 + (d.y - 6.6) * k, Math.atan2(d.x, d.y - 6.6)); } cue(9400, t, () => say(T('closed2'), 3600));
      cue(12400, t, () => { ghost.hide(); front.on = false; drawList(); sound.puff({ x: 2.6, y: 10 }, 0.4); }); if (t > 14500) black(clamp((t - 14500) / 1500, 0, 1)); cue(16200, t, done);
    }));
  }
  finish(v.result, T('closedTitle'), T('closedLine'));
}

/* ---------------------------------------------------------------- the tune, heard and seen by the listener only */
let heldOff = false, playing = false, doorBusy = 0, tookAt = -1e9, lowAt = 0;
async function playTune() {
  playing = true; const el = $('tune'), b = el.querySelector('b'), s = el.querySelector('span'), beat = 640, tunes = v.tunes || [], r = v.round; el.hidden = false; H.live.length || 0;
  for (let k = 0; k < tunes.length; k++) { if (phase !== 'drum' || v.round !== r) break; s.textContent = tunes.length > 1 ? T(k ? 'rightDoor' : 'leftDoor') : T('onlyTune'); b.textContent = ''; await wait(900); sound.tune(tunes[k], tunes.length > 1 ? (k ? 0.95 : -0.95) : 0, beat / 1000); for (const n of tunes[k]) { b.classList.remove('pop'); void b.offsetWidth; b.textContent = n ? '板' : '鼓'; b.classList.add('pop'); await wait(beat); } await wait(500); }
  el.hidden = true; playing = false; doKey = '?';
}

/* ---------------------------------------------------------------- every change that comes from the server */
function setSlips() {
  const el = $('slips'), on = phase === 'seats' && v.clues.length > 0 && !scene && now() > doorBusy; el.hidden = !on; if (!on) return;
  const f = c => T(c === 'mum' ? 'mum' : c === 'plum' ? 'plum' : c === 'orchid' ? 'orchid' : 'bamboo');
  const text = c => { const n = name(c.about); return c.kind === 'tag' ? T('clueTag', { name: n, flower: f(c.flower) }) : c.kind === 'side' ? { stage: T('sideStage', { name: n }), gate: T('sideGate', { name: n }), drums: T('sideDrums', { name: n }), strings: T('sideStrings', { name: n }) }[c.side] : c.step > 0 ? T('clueRight', { name: n, n: c.step, flower: f(c.flower) }) : T('clueLeft', { name: n, n: -c.step, flower: f(c.flower) }); };
  el.classList.toggle('shut', !slipsOpen); const h = `<b>${T('slips')}<span>${T(slipsOpen ? 'close' : 'open')}</span></b>${v.clues.map(c => `<p>${esc(text(c))}</p>`).join('')}<i>${T('slipLead')}</i>`; if (el._h !== h) { el._h = h; el.innerHTML = h; }
}
function setTask() {
  if (scene || !v) return; if (now() < doorBusy) return task(''); if (v.gone && v.gone[me]) return task(T('goneTask')); if (v.phase === 'gate') return task(T('gateTask'), T('gateRule'));
  if (phase === 'seats') return v.taken[me] ? task(T('seated')) : task(T('seatTask'), T('seatRule'));
  if (phase === 'drum' && me !== null) { const j = v.jobs, r = T('round', { i: v.round + 1, n: v.rounds }) + ' '; return j.hear === me ? task(r + T('hearTask'), T(v.tunes && v.tunes.length > 1 ? 'hearHow' : 'hearHow2')) : j.beat === me ? task(r + T('beatTask'), T('beatHow', { n: v.need })) : task(r + T('watchTask'), T('watchHow')); }
  if (phase === 'last') return task(T('lastTask'), T(v.triesLeft < 2 ? 'lastHint2' : 'lastHint')); task('');
}
function enter(p, late) {                                                         // a new part of the night. late: ms since it began, for a phone that comes in half way
  const was = phase; phase = p; phaseAt = now() - late; nextOdd = Math.max(nextOdd, now() + 25000);
  if (p !== 'gate' && p !== 'book' && door.shut && !was) { door.shut = false; gate.open = gate.to = 1; gate.lamps.forEach(l => { l.to = 1; }); }
  if (p === 'gate' && was === 'book') { shutBook(); body.classList.remove('idle'); learn = 0; learnAt = 0; from = null; }
  if (p === 'drum' || p === 'last') { if (scene) endScene(); my.still = my.sit = false; }
  if (p === 'drum' && v.options.hunt) { clearTimeout(lowAt); setTimeout(() => { if (phase === 'drum') say(T('incense'), 5000); }, 1500); lowAt = setTimeout(() => { if (phase === 'drum') { say(T('incenseLow'), 5000); sound.gong({ x: 0, y: 8 }, 0.5); } }, Math.max(0, (game.clockLeft && game.clockLeft() || E.HUNT.incense) - 60000)); }
  if (p === 'show') showScene(late); if (p === 'dark') darkScene(late); if (p === 'last' && was === 'dark') lastBook(); if (p === 'over') theEnd(!was);
}
function refresh(events, first) {
  v = game.view(); me = game.watching ? null : game.me; crew = game.crew || v.names.map((_, i) => ({ color: ['#EE4F3C', '#3E9BF3', '#F6C318', '#22A56C'][i] })); soft = v.options.scares === 'soft';
  if (!people.length) { let slot = 1; people = v.names.map((_, i) => i).filter(i => i !== me).slice(0, me === null ? 4 : 3).map(i => { const f = figure(slot++); f.seat = i; return f; }); ghost = figure(4); ghost.flicker = false; ghost.seat = -1; gate = gateDoor(v.guests); const fl = v.tags.map((g, i) => ({ x: P.tables[i].x, y: P.tables[i].y, big: W[g][1], small: W[g][0] })); cards = placeCards(fl.concat(P.front.map(f => ({ x: f.x, y: f.y, big: W.keptBig[0], small: T('kept'), red: true })))); drawList(); }
  people.forEach(f => f.dress(name(f.seat), crew[f.seat].color)); $('raise').classList.toggle('dead', me !== null && v.out[me]);
  if (v.phase === 'book' && !first) bookNow(); if (v.phase !== phase && inside) { const left = game.clockLeft ? game.clockLeft() : null, full = { show: 11000, dark: 9000 }[v.phase]; enter(v.phase, first && full && left !== null ? Math.max(0, full - left) : 0); }
  if (inside) for (const e of events || []) event(e);
  if ((phase === 'seats' || phase === 'last') && me !== null) { const s = v.taken[me]; if (s && !my.sit) { const p = E.seatSpot(s); my.sit = my.still = true; H.glide(p.x, p.y, clamp(Math.atan2(-p.x, 7 - p.y), -0.6, 0.6), 900); sound.scrape(p, 0.6); H.wantLit(2); setTimeout(() => { if (my.sit && phase === 'seats') sound.scrape({ x: my.x + rnd(-1, 1), y: my.y - 1.8 }, 0.9); }, rnd(5000, 9000)); } else if (!s && my.sit && !scene) { my.sit = my.still = false; } }
  if (heldOff && !v.sniff && !v.out[me]) { say(T('passed'), 3200); sound.step({ x: my.x - Math.sin(cam.yaw) * 3, y: my.y - Math.cos(cam.yaw) * 3 }, false, 1.4); setTimeout(() => sound.step({ x: my.x - Math.sin(cam.yaw) * 5, y: my.y - Math.cos(cam.yaw) * 5 }, false, 1.4), 620); } heldOff = !!v.sniff;
  setSlips(); setTask(); life(); doKey = '?'; if (v.gone && me !== null) body.classList.toggle('ghostly', v.gone[me]);
}
function event(e) {
  const mine = e.seat === me, f = people.find(z => z.seat === e.seat) || null;
  if (e.type === 'signed' && !mine) sound.pluck(2, { side: 0 }, 0.4);
  if (e.type === 'doorOpens') { doorBusy = now() + 5200; task(''); setTimeout(() => { setSlips(); setTask(); }, 5300); say(T('gateOpens'), 3600); sound.silence(0.3); const l = gate.lamps[gate.lamps.length - 1]; gate.lamps.forEach(x => { if (x !== l) x.to = 1; }); setTimeout(() => { l.to = 1; sound.flare({ x: 0, y: -11.4 }, 1); }, 1100); setTimeout(() => sound.step({ x: my.x, y: my.y - 1.5 }, false, 2), 2100); setTimeout(() => sound.step({ x: my.x, y: my.y - 1.0 }, false, 2.4), 2700); setTimeout(() => { gate.to = 1; sound.creak({ x: 0, y: -11.2 }, 1.3); }, 3000); setTimeout(() => { door.shut = false; }, 4600); }
  if (e.type === 'sat' && !mine && f) sound.scrape(f, 0.5);
  if (e.type === 'wrongSeats') { say(T('wrongSeats', { right: e.right, of: e.of }), 5500); sound.gong({ x: 0, y: 8 }, 0.8); }
  if (e.type === 'taken' || e.type === 'snuffWrong') tookAt = now(); if (e.type === 'lanternOut') { sound.puff(mine ? null : f, 1.2); if (mine) { raised = false; if (navigator.vibrate) navigator.vibrate(120); setTimeout(() => { if (v.out[me]) sound.breath({ side: 1 }, 0.9); }, 4000); setTimeout(() => { if (v.out[me]) sound.whisper({ side: -1 }, 0.8, 12); }, 11000); } setTimeout(() => { if (v.out[e.seat]) say(mine ? T('outMine') : T('outOther', { name: name(e.seat) }), 6000); }, now() - tookAt < 900 ? 7500 : phase === 'seats' ? 3200 : 600); }
  if (e.type === 'taken') { if (mine) caught(); else { if (f) { sound.breath(f, 1.4); sound.puff(f, 1.6); } if (!soft) sound.sting(0.18); setTimeout(() => { if (v.out[e.seat]) say(T('caughtOther', { name: name(e.seat) }), 5500); }, 400); } if (ghost.on) ghost.hide(); drawList(); }
  if (e.type === 'gone') { sound.gong({ x: 0, y: 8 }, 1.2); setTimeout(() => say(T(mine ? 'goneMine' : 'goneOther', { name: name(e.seat) }), 8000), mine && !soft ? 2400 : 900); if (mine) { raised = false; } }
  if (e.type === 'snuffed') { if (ghost.on) { sound.puff(ghost, 1.8); ghost.hide(); drawList(); } sound.whisper({ side: 1 }, 0.7, 10); say(T('snuffed', { by: name(e.by) }), 5000); }
  if (e.type === 'snuffWrong') { sound.gong({ x: 0, y: 8 }, 0.5); setTimeout(() => say(T('snuffWrong', { name: name(e.seat) }), 5500), 700); }
  if (e.type === 'burnt') say(T('burnt'), 5000);
  if (e.type === 'relit') { sound.flare(mine ? null : f, 0.9); if (mine) say(T('relit', { by: name(e.by) })); }
  if (e.type === 'allDark') { darkUntil = now() + 6000; say(T('allDark'), 5000); sound.whisper({ side: -1 }, 0.9, 14); }
  if (e.type === 'listen') { if (mine) playTune(); else if (v.door !== null) { setTimeout(() => { cloak.start(v.door); sound.scrape({ x: v.door ? 2.6 : -2.6, y: 10 }, 0.25); }, 1200); } }
  if (e.type === 'beat') { if (e.b) sound.clap(mine ? null : P.drum, mine ? 1.1 : 2.2); else sound.drum(mine ? null : P.drum, mine ? 1 : 1.8); }
  if (e.type === 'gong') { sound.gong(mine ? null : P.drum, e.standing ? 0.12 : 2.4); if (e.standing) say(T('gongDead'), 5000); }
  if (e.type === 'tuneRight' && e.round === 1) { setTimeout(() => { if (phase === 'drum') say(T('tooMany', { n: v.n - v.away.filter(Boolean).length }), 5000); }, 9000); setTimeout(() => { if (phase === 'drum') say(T('tooMany2'), 5000); }, 15000); }
  if (e.type === 'tuneRight' && e.round < 3) { setTimeout(() => { say(T(e.round === 1 ? 'stage1' : 'stage2'), 5200); sound.clap({ x: 0, y: 6 }, 1.2); }, 700); } if (e.type === 'tuneWrong') setTimeout(() => say(T('tuneWrong'), 3200), 200);
  if (e.type === 'blewWrong') { say(T('blewWrong', { name: name(e.seat) }), 4000); sound.sting(0.35); if (e.left > 0) setTimeout(() => say(T('lastTry'), 5000), 4300); }
  if (e.type === 'away') say(T('left', { name: name(e.seat) })); if (e.type === 'back' && !mine) say(T('came', { name: name(e.seat) }));
}
function bookNow() {
  if (inside && phase !== 'book') return; const done = me === null || v.signed[me];
  bookPage({ goals: true, lead: T('bookLead'), button: done ? '' : T('sign'), fine: done ? T('signed') : T('bookExtra') + ' ' + T('warn') + ('DeviceMotionEvent' in window && DeviceMotionEvent.requestPermission ? ' ' + T('motionNote') : '') });
  if ($('sign')) $('sign').onclick = async () => { $('sign').disabled = true; breath.ask(); wake(); goIn(true); game.act(me, { type: 'sign' }); sound.pluck(0, null, 0.8); };
}
function goIn(silent) { inside = true; $('front').classList.add('gone'); if (!silent) body.classList.remove('idle'); if (me !== null && v.away[me]) game.act(me, { type: 'back' }); if (v.phase !== phase) { const left = game.clockLeft ? game.clockLeft() : null, full = { show: 11000, dark: 9000 }[v.phase]; enter(v.phase, full && left !== null ? Math.max(0, full - left) : 0); } setSlips(); setTask(); }

/* ---------------------------------------------------------------- hands: look, walk, raise, tap */
const ptr = new Map(); let lastMove = 0;
$('c').addEventListener('pointerdown', e => { try { $('c').setPointerCapture(e.pointerId); } catch { /* synthetic */ } ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: now() }); cam.vy = cam.vp = 0; });
$('c').addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (tilt.on) return; const k = cam.fov * Math.PI / 180 / innerHeight * 1.15; cam.yaw = wrap(cam.yaw - dx * k); cam.pitch = clamp(cam.pitch + dy * k, -1.3, 1.3); cam.vy = -dx * k * 30; cam.vp = dy * k * 30; lastMove = now(); });
const lift = e => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); if (now() - lastMove > 90) cam.vy = cam.vp = 0; if (e.type === 'pointerup' && Math.hypot(p.x - p.x0, p.y - p.y0) < 12 && now() - p.t < 450) tapFigure(p.x, p.y); };
$('c').addEventListener('pointerup', lift); $('c').addEventListener('pointercancel', lift);
const keys = new Set(); addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(k)) { keys.add(k); if (k.startsWith('arrow')) e.preventDefault(); } if (k === 'r' || k === 'e') setRaise(true); }); addEventListener('keyup', e => { const k = e.key.toLowerCase(); keys.delete(k); if (k === 'r' || k === 'e') setRaise(false); }); addEventListener('blur', () => { keys.clear(); setRaise(false); });
const st = $('stick'), knob = st.querySelector('i'), stick = { id: null, cx: 0, cy: 0, x: 0, y: 0 }, SR = 44;
const push = e => { let dx = e.clientX - stick.cx, dy = e.clientY - stick.cy; const m = Math.hypot(dx, dy); if (m > SR) { dx *= SR / m; dy *= SR / m; } stick.x = dx / SR; stick.y = dy / SR; knob.style.transform = `translate(${dx}px,${dy}px)`; };
st.addEventListener('pointerdown', e => { e.preventDefault(); try { st.setPointerCapture(e.pointerId); } catch { /* synthetic */ } stick.id = e.pointerId; const r = st.getBoundingClientRect(); stick.cx = r.left + r.width / 2; stick.cy = r.top + r.height / 2; push(e); st.classList.add('on'); }); st.addEventListener('pointermove', e => { if (e.pointerId === stick.id) push(e); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => st.addEventListener(t, e => { if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; st.classList.remove('on'); }));
function setRaise(on) { on = on && !(v && me !== null && v.out[me]); if (on && v && v.gone && v.gone[me]) return; if (raised === on) return; raised = on; $('raise').classList.toggle('on', on); $('raise').setAttribute('aria-pressed', String(on)); if (house && inside) send(); }
const rb = $('raise'); rb.addEventListener('pointerdown', e => { e.preventDefault(); try { rb.setPointerCapture(e.pointerId); } catch { /* synthetic */ } setRaise(true); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => rb.addEventListener(t, () => setRaise(false))); rb.addEventListener('contextmenu', e => e.preventDefault());
const steer = dt => { let x = stick.x, y = stick.y; if (keys.has('w')) y = -1; if (keys.has('s')) y = 1; if (keys.has('a')) x = -1; if (keys.has('d')) x = 1; H.input.x = x; H.input.y = y; if (keys.has('arrowleft')) cam.yaw -= 1.6 * dt; if (keys.has('arrowright')) cam.yaw += 1.6 * dt; if (keys.has('arrowup')) cam.pitch = Math.min(1.3, cam.pitch + dt); if (keys.has('arrowdown')) cam.pitch = Math.max(-1.3, cam.pitch - dt); if (!ptr.size && !reduce && !tilt.on) { cam.yaw = wrap(cam.yaw + cam.vy * dt); cam.pitch = clamp(cam.pitch + cam.vp * dt, -1.3, 1.3); const f = Math.pow(0.02, dt); cam.vy *= f; cam.vp *= f; } };
/* look around by moving the phone */
const tilt = { on: false, y0: null, base: 0, e: new THREE.Euler(), q: new THREE.Quaternion(), z: new THREE.Vector3(0, 0, 1), q1: new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)) };
const onTilt = ev => { if (ev.alpha == null) return; const r = x => x * Math.PI / 180, so = r((screen.orientation && screen.orientation.angle) || 0); tilt.e.set(r(ev.beta), r(ev.alpha), -r(ev.gamma), 'YXZ'); tilt.q.setFromEuler(tilt.e).multiply(tilt.q1).multiply(new THREE.Quaternion().setFromAxisAngle(tilt.z, -so)); const u = new THREE.Euler().setFromQuaternion(tilt.q, 'YXZ'); if (tilt.y0 === null) { tilt.y0 = u.y; tilt.base = cam.yaw; } cam.yaw = wrap(tilt.base - (u.y - tilt.y0)); cam.pitch = clamp(u.x, -1.3, 1.3); };
if ('DeviceOrientationEvent' in window && matchMedia('(pointer:coarse)').matches) $('tilt').hidden = false;
$('tilt').onclick = async () => { if (tilt.on) { tilt.on = false; removeEventListener('deviceorientation', onTilt); } else { try { if (DeviceOrientationEvent.requestPermission && (await DeviceOrientationEvent.requestPermission()) !== 'granted') return; } catch { return; } tilt.on = true; tilt.y0 = null; addEventListener('deviceorientation', onTilt); } $('tilt').setAttribute('aria-pressed', String(tilt.on)); };
$('snd').onclick = async () => { if (!sound.ready) await sound.start(); sound.setOn(!sound.on); $('snd').setAttribute('aria-pressed', String(sound.on)); try { localStorage.setItem('toomany.sound', sound.on ? 'on' : 'off'); } catch { /* private mode */ } };
$('how').textContent = '?'; $('how').setAttribute('aria-label', T('how')); $('how').onclick = () => { if (!v || scene || over || phase === 'book' || !inside) return; bookPage({ goals: 'only', lead: T('goalTip'), clear: true, button: T('gotIt') }); $('sign').onclick = shutBook; };
$('slips').onclick = () => { slipsOpen = !slipsOpen; setSlips(); }; $('slips').onkeydown = e => { if (e.key === 'Enter') $('slips').onclick(); };
addEventListener('pointerup', () => { if (inside && !over && sound.on && !sound.ready) sound.start(); });      // a phone may stop the sound (a call, the lock screen); the next touch brings it back
document.addEventListener('visibilitychange', () => (document.hidden ? sound.pause() : sound.resume()));
const fixed = () => { $('raise').textContent = T('raise'); $('tilt').textContent = T('tilt'); if (!house._ready) $('fsay').textContent = T('loading'); }; fixed(); if (L) L.onChange(() => { fixed(); if (game) refresh([], false); });

/* ---------------------------------------------------------------- begin */
const fonts = document.fonts ? Promise.race([Promise.all(['400 100px "Ma Shan Zheng"', '600 60px "Noto Serif SC"'].map(f => document.fonts.load(f, '梅兰竹菊虚席留座'))).catch(() => {}), wait(3500)]) : null;
async function load(place) {
  if (place) { my.x = place.x; my.y = place.y; cam.yaw = place.a || 0; }
  try { const maps = await Promise.all(['calm', 'scare'].map(k => picture(`img/face-${k}.webp`))); await fonts; cloak = sleeve(); front = audience(P.front, maps[0]); spook = stranger(maps); hand = handLantern(); await H.begin(x => { $('meter').firstElementChild.style.width = 100 * x + '%'; }); } catch (e) { console.error(e); $('fsay').textContent = T('broken'); $('meter').hidden = true; throw e; }
  setTimeout(async () => { for (const n of operaStage.nodes) for (const u of [operaStage.pics(n.id), operaStage.depths(n.id)]) { try { await (await fetch(u, { priority: 'low' })).blob(); } catch { /* it is asked for again when somebody walks there */ } } for (const id of ['courtyard', 'court_w', 'court_e', 'path']) fetch(operaStage.lit(id), { priority: 'low' }).catch(() => {}); }, 2500);     // the whole house, while they are still at the gate
  H.hooks.step = s => { sound.step(null, s === 'wood', 0.7); if (director) director.step({ x: my.x, y: my.y }, cam.yaw); }; H.hooks.frame = (dt, t) => { steer(dt); frame(dt, t); }; house._ready = true;
}
const SPOTS = { book: [[-0.7, -14.6], [0.7, -14.6], [-0.7, -15.5], [0.7, -15.5]] };
const inRoom = window.RoomShell.boot('toomany', async g => {
  game = g; g.onError = m => say(m, 3500); v = g.view(); const seat = g.watching ? 0 : g.me; let at = null; try { const s = JSON.parse(sessionStorage.getItem('toomany.at') || 'null'); if (s && s.code === g.room.code && s.game === g.room.snapshot.game) at = s; } catch { /* private mode */ }
  const atGate = v.phase === 'book' || v.phase === 'gate'; if (!at) { const [x, y] = SPOTS.book[seat % 4]; at = atGate ? { x, y, a: 0 } : { x: x * 2, y: -9 - (seat >> 1), a: 0 }; }
  await load(at); refresh([], true); g.subscribe(ev => refresh(ev, false)); g.room.onEvent(heard); H.run();
  if (v.phase === 'over') { inside = true; $('front').classList.add('gone'); return enter('over', 0); }
  if (me === null) { $('front').classList.add('gone'); wake(); return goIn(); }
  if (v.phase === 'book') { $('front').classList.add('gone'); bookNow(); }
  else { $('meter').hidden = true; $('fsay').textContent = T('back'); const b = document.createElement('button'); b.className = 'btn main'; b.textContent = T('goIn'); b.onclick = () => { b.disabled = true; breath.ask(); wake(); goIn(); }; $('fsay').after(b); }
});
if (!inRoom) {
  $('meter').hidden = true; $('fsay').innerHTML = `<p>${T('needRoom')}</p>`; const a = document.createElement('a'), b = document.createElement('button'); a.className = 'btn main'; a.href = '../../lobby/?game=toomany'; a.textContent = T('toRoom'); b.className = 'btn'; b.textContent = T('alone'); $('fsay').after(a, b);
  b.onclick = async () => { b.remove(); a.remove(); wake(); $('meter').hidden = false; $('fsay').textContent = T('loading'); me = 0; v = { n: 1, names: [''], guests: 2, out: [false], away: [false], gone: [false], taken: [null], clues: [], phase: 'alone', copyAs: null, options: {}, tags: E.FLOWERS }; ghost = figure(4); await load({ x: 0, y: -14.6, a: 0 }); door.shut = false; gate = gateDoor(2); gate.to = 1; cards = placeCards(P.front.map(f => ({ x: f.x, y: f.y, big: W.keptBig[0], small: T('kept'), red: true }))); phase = 'alone'; inside = true; drawList(); $('front').classList.add('gone'); body.classList.remove('idle'); H.run(); say(T('walkHint'), 6000); task(T('aloneTask')); };
}
window.__toomany = { get v() { return v; }, get me() { return me; }, get phase() { return phase; }, play, endScene, get people() { return people; }, get ghost() { return ghost; }, get scene() { return !!scene; }, get sceneT() { return scene ? now() - sceneAt : -1; }, get playing() { return playing; }, get inside() { return inside; }, get spook() { return spook; }, get front() { return front; }, get cloak() { return cloak; }, H, LIGHT, setRaise, tapFigure, stick, face, sound, get game() { return game; }, get director() { return director; }, get door() { return door; }, breath, holding, get hush() { return hush; } };
