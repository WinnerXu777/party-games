// One Too Many: the page. The rules are in ../engine.js, the words in ../words.js, the house in house.js, the people in cast.js, the sounds in sound.js.
import * as THREE from 'three';
import { createHouse, LIGHT, LAMPS, EYE, clamp, wrap, lerp, reduce } from './house.js';
import { operaStage } from './opera-stage.js';
import { createTaken } from './taken.js';
import { raise as raiseDead } from './dead.js';
import { figure, gateDoor, placeCards, audience, stranger, cloth, paper, halo, picture } from './cast.js';
import { createSound } from './sound.js';
import { createDirector } from './director.js';
import { createBreath } from './breath.js';
import { createTheatre, SEAT } from './theatre.js';
import { createPlaybill } from './playbill.js';
import { createOpening, FILM } from './opening.js';
import { createLesson } from './rules.js';
import { filmSounds, player, openingScore } from './score.js';
import { crew as puppets, leather } from './acts.js';
import { createEnding } from './endings.js';
import { createPunishment } from './punish.js';
import { createMinimap } from './minimap.js';
import { createApproach } from './approach.js';
import { createCalm } from './calm.js';
import { createPad } from './pad.js';
import { createBall } from './ball.js';
import { placeOf as soundsOf } from './places.js';
import { signs, finds, thing, burner, fires, decor, inCloset, signPicture } from './props.js';
import { createCloset } from './closet.js';
import { createBar, places, meant } from './gate.js';
import { createAnswers } from './answers.js';
import { createHaunting } from './haunting.js';
import book from './answers.json';
import { lastLine } from './last.js';
import { createLastPage, nightOf, keep, kept } from './lastpage.js';
import { createHatch } from './hatch.js';
import { step as trail, lighter, closed, only } from './trail.js';
import { check, checking } from './check.js';
import { guest, ICONS } from './icons.js';

const E = window.GameEngine, P = E.PLACE, K = window.TooManyTasks, S = window.TooManyScares, N = window.TooManyPapers, W = window.TooManyWords, L = window.PGLang, $ = id => document.getElementById(id), body = document.body;
const under = (big, k) => (T(k) === big ? '' : T(k));     // in Chinese the small word under a big character would only repeat it
const T = (k, v) => (L ? L.t(W[k][0], v) : W[k][0].replace(/\{(\w+)\}/g, (m, x) => (v && x in v ? v[x] : m)));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), wait = ms => new Promise(r => setTimeout(r, ms)), rnd = (a, b) => a + Math.random() * (b - a);
const WEAR = window.TooManyOutfits;
const q = new URLSearchParams(location.search), sound = createSound();
let house, game = null, v = null, me = null, crew = [], people = [], ghost = null, gate, cards, front, spook, hand, faces, marks, things, incense, hearth, about = null, box;
let raised = false, phase = '', phaseAt = 0, darkUntil = 0, sent = '', sentAt = 0, inside = false, over = false, soft = false;
const now = () => performance.now(), real = i => (game ? game.names[i] : ''), wear = i => WEAR.outfit(v.outfits[i], v.n < 5), costume = i => [crew[i].cloth, wear(i).hat], wearName = i => T(wear(i).word), name = i => (!game || !v ? '' : v.phase === 'over' ? real(i) : wearName(i)),      // name: what the others may call somebody. Until the night is over that is only an outfit
   mineOut = () => !!v && me !== null && v.out[me] && !catching || now() < darkUntil;

const zh = () => !!L && L.get() === 'zh'; let skew = 0; const serverNow = () => Date.now() + skew, left = () => (v ? Math.max(0, v.ends - serverNow()) : 0), clock = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };      // the night runs on the server's time

/* ---------------------------------------------------------------- the picture of the house */
try { house = createHouse({ canvas: $('c'), scene: operaStage }); } catch (e) { $('fsay').textContent = T('noGl'); $('meter').hidden = true; throw e; }
const H = house, cam = H.view, my = H.me;
let wept = 0; const door = { shut: true, x0: -2.1, y0: -11.42, x1: 2.1, y1: -11.1 }; const east = { shut: true, x0: 9.95, y0: 0.5, x1: 11, y1: 3 }; const back = { shut: true, x0: -3.6, y0: 10.35, x1: 3.6, y1: 10.9 }; let loaded = false, caveTold = false; const side = { shut: true, x0: 44.3, y0: 6.95, x1: 45.8, y1: 7.6 }, mouth = { shut: true, x0: 47.9, y0: 7.4, x1: 48.3, y1: 9.4 }; let deskTold = false, cellarTold = 0, climbing = 0; const hatch = createHatch(K.HATCH.down.at, 1.02);      // the way over the bridge to the Ancestral Hall: loaded, once this phone has the rooms there
H.gates.push(door, east, back, side, mouth, { shut: true, x0: -11, y0: 0.5, x1: -9.95, y1: 3 });
const lampAt = new THREE.Vector3(), green = {}, greenOf = i => i !== null && green[i] > now(), paperOf = i => (greenOf(i) ? '#3dff6a' : '#ff8a35');
const shiver = {}, tremor = i => (shiver[i] > now() ? clamp(0.62 + 0.30 * Math.sin(now() / 31 + i * 2) + 0.24 * Math.sin(now() / 19 + i) + 0.16 * Math.sin(now() / 11), 0.18, 1.1) : 1);      // near the ghost a living flame trembles. One that burns on without a movement belongs to somebody who is no longer alive
function handLantern() {                                                          // the lantern you carry yourself, at the lower right of the picture, above the button that raises it
  const sc = new THREE.Scene(), g = new THREE.Group(), glow = paper(), dark = cloth('#1c120c'); sc.add(g);
  const add = (geo, m, x, y, z) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.frustumCulled = false; g.add(k); return k; };
  add(new THREE.SphereGeometry(0.085, 22, 16), glow, 0, -0.17, 0).scale.set(1, 1.15, 1); const air = halo(0.95); air.position.y = -0.17; g.add(air); add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14), dark, 0, -0.065, 0); add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14), dark, 0, -0.275, 0); add(new THREE.CylinderGeometry(0.0025, 0.0025, 0.07, 5), dark, 0, -0.03, 0); const pole = add(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 6), dark, 0.06, 0, 0.33); pole.rotation.x = Math.PI / 2; pole.rotation.z = -0.18;
  /* the second part of a task: the thing is in both hands, and the lantern hangs low */
  const load = new THREE.Group(); sc.add(load); let held = '', low = 0; const carry = kind => { if (kind === held) return; held = kind; while (load.children.length) load.remove(load.children[0]); if (kind) { thing(kind, load, faces); load.traverse(o => { o.frustumCulled = false; }); } }, L = new THREE.Vector3();
  /* With a wall or a table close in front of you it is drawn nearer to the eye and smaller by as much: that looks exactly the same, but it does not sink into the wall. Its light stays where it was */
  let near = 1; const clear = p => { const c = H.camera.position, r = 0.14 / 0.8; for (let k = 0.3; k < 1 + r; k += 0.1) if (H.solid(lerp(c.x, p.x, k), -lerp(c.z, p.z, k))) return clamp(k - 0.1 - r, 0.24, 1); return 1; };
  let up = 0, sway = 0; const f = new THREE.Vector3(), at = new THREE.Vector3();
  return { sc, step(dt, t) {
    const t0 = v && v.task && v.task.carries && phase === 'search' && !scene ? v.task.thing : ''; if (t0 && !v.haunted || t0) carry(t0); else if (low < 0.03) carry(''); low += ((t0 ? 1 : 0) - low) * Math.min(1, dt * 3); load.visible = low > 0.03;
    if (load.visible) { L.set(-0.13, -0.40 + 0.16 * low + 0.010 * Math.sin(my.stride * Math.PI / 0.78) * my.walk, -0.62).applyMatrix4(H.camera.matrixWorld); load.position.copy(L); load.rotation.set(-0.35, -cam.yaw + 0.25, 0.03 * Math.sin(t * 1.3), 'YXZ'); load.scale.setScalar(0.62); load.updateMatrixWorld(true); }
    up += ((raised ? 1 : 0) - up) * (1 - Math.exp(-dt / 0.13)); sway += (H.input.x * 0.12 - sway) * Math.min(1, dt * 4); const tall = clamp(1.25 - H.camera.aspect, 0, 0.7);
    f.set(0.33 - 0.16 * tall, lerp(-0.30 - 0.10 * low, 0.10, up) + 0.012 * Math.sin(my.stride * Math.PI / 0.78) * my.walk, -0.78); at.copy(f).applyMatrix4(H.camera.matrixWorld); near += (clear(at) - near) * Math.min(1, dt * 14); g.scale.setScalar(near); g.position.copy(at).sub(H.camera.position).multiplyScalar(near).add(H.camera.position); g.rotation.set(0, -cam.yaw, 0.05 * Math.sin(t * 1.6) + sway, 'YXZ');
    const lit = !mineOut(), gut = 0.93 + 0.05 * Math.sin(t * 8.3) + 0.04 * Math.sin(t * 14.9), dip = dying() * tremor(me) * answers.light(); glow.uniforms.glow.value = lit ? 1.1 * gut * dip : 0; air.visible = lit; air.material.opacity = (H.room ? 0.3 : 0.8) * dip;
    LIGHT.lamp.value[0].set(at.x, at.y - 0.17, at.z, lit ? 5.2 * gut * dip * (1 + 0.5 * up) * (1 - 0.45 * low) : 0); g.updateMatrixWorld(true); lampAt.copy(at); glow.uniforms.c.value.set(paperOf(me));
  } };
}
let gutter = 0; const dying = () => { const d = now() - gutter; return d < 1500 ? 0.12 + 0.88 * Math.abs(Math.sin(d / 47) * Math.sin(d / 131)) : 1; };        // the flame nearly dies for a moment

/* ---------------------------------------------------------------- saying things */
let sayTimer = 0, sayUntil = 0;
function say(text, ms = 4200, passing = false) { $('say').classList.remove('slip'); if (!passing && phase === 'search' && text !== T('kin') && !saidLog.includes(text) && !['story_', 'clue_'].some(k => W[k + toldPart] && T(k + toldPart) === text)) { saidLog.unshift(text); saidLog.length = Math.min(saidLog.length, 3); } $('say').textContent = text; $('say').classList.add('on'); clearTimeout(sayTimer); sayUntil = now() + ms; sayTimer = setTimeout(() => $('say').classList.remove('on'), ms); }      // passing: only good for this moment, the notebook does not keep it
function task(top, main, ...small) { const t = $('task'), [part, time, late] = [].concat(top), h = main ? `<em${late ? ' class="late"' : ''}>${part ? `<span>${esc(part)}</span>` : ''}${time ? `<i>${esc(time)}</i>` : ''}</em><b>${esc(main)}</b>` + small.filter(Boolean).map(x => `<small>${esc(x)}</small>`).join('') : ''; if (t._h !== h) { t._h = h; t.innerHTML = h; } t.hidden = !main; }
const quiet = on => body.classList.toggle('quiet', !!on);

/* ---------------------------------------------------------------- the guest book */
const SCRAWL = ['彡冫爿亍', '丬乂廴彳', '匸冂卩丨'];
const goals = () => `<div class="goals">${['goal1', 'goal2', 'goal3', 'goal4', 'goal7', 'goal5', 'goal6'].map(k => `<p>${T(k)}</p>`).join('')}</div>`;                 // the whole game in seven sentences
function bookPage(o) {
  const li = v.names.map((n, i) => `<li><b>${esc(real(i))}</b><span class="${v.signed[i] ? 'in' : ''}">${T(v.signed[i] ? 'arrived' : 'notYet')}</span></li>`).join('');
  const odd = o.odd === false ? '' : `<li class="odd ${o.read ? 'read' : ''}"><b>${esc(o.odd || SCRAWL[(v.n + (me || 0)) % 3])}</b><span>${T('arrived')}</span></li>`;
  $('book').innerHTML = `<div class="page">${o.goals ? `<h1 class="plain">${T('how')}</h1>` : `<h1>名册<small>${under('名册', 'bookTitle')}</small></h1>`}<p class="lead">${o.lead}</p>${o.goals ? goals() : `<ol class="${v.n > 5 ? 'many' : ''}">${li}${odd}</ol>`}${o.button ? `<button class="btn main" id="sign">${o.button}</button>` : ''}${o.fine ? `<p class="fine">${o.fine}</p>` : ''}</div>`;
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
/* A golden mark over the place where you are needed, or at the edge of the picture on the side you have to turn to. It never shows where an errand is: finding that is the game. Only when a step leads on to another place, it leads there. */
const way = $('way'), wv = new THREE.Vector3();
function wayTo() {
  if (!v || me === null || scene || !inside || over || mineOut()) return null; const c = asks().filter(a => a.seat !== me && !v.out[a.seat]).sort((a, b) => b.until - a.until)[0], d = c && (c.region === region() ? c : K.door(region(), c.region)); if (d && gap(d, my.x, my.y) > 2.2) return { x: d.x, y: d.y, z: H.floorZ(d.x, d.y) + 2.2, near: 2.2, name: c.name };      // where somebody has asked for help
  const q = v.haunted ? -1 : v.out.findIndex((o, i) => o && i !== me && !v.away[i]), f = q >= 0 && people.find(z => z.seat === q);
  const through = (p, r) => { const d = r === region() ? null : K.door(region(), r); return d ? { x: d.x, y: d.y, z: H.floorZ(d.x, d.y) + 2.0, near: 0.5 } : p; };      // the next door on the way there
  if (live(f)) return through({ x: f.x, y: f.y, z: f.z + 2.2, near: 1.9 }, E.regionOf(f)); if (phase === 'gate' || phase === 'home') return through({ x: 0, y: phase === 'home' ? -9.6 : -12.6, z: 1.9, near: 1.3 }, 'stage');
  const e = phase === 'search' && v.errand; if (e && e.at && !e.ask) return through({ x: e.at[0], y: e.at[1], z: e.at[2] + 0.5, near: 2 }, E.regionOf({ x: e.at[0], y: e.at[1] })); return null;      // a step that has moved on: one knows where to go with it
}
function showWay() {
  const q = wayTo(), d = q ? gap(q, my.x, my.y) : 0; way.hidden = !q || d < q.near; if (way.hidden) return;
  wv.set(q.x, q.z, -q.y).project(H.camera); const side = wrap(Math.atan2(q.x - my.x, q.y - my.y) - cam.yaw), off = wv.z > 1 || Math.abs(wv.x) > 0.86, x = off ? (side > 0 ? 0.88 : -0.88) : wv.x, y = off ? 0 : clamp(wv.y, -0.35, innerHeight < 500 ? 0 : 0.5);
  way.style.transform = `translate(${((x + 1) / 2 * innerWidth).toFixed(1)}px, ${((1 - y) / 2 * innerHeight).toFixed(1)}px)`; way.dataset.to = off ? (side > 0 ? 'right' : 'left') : 'down'; way.lastElementChild.textContent = (q.name ? q.name + ' ' : '') + Math.max(1, Math.round(d)) + ' m';
}

/* ---- the map, and asking for help */
let map = null, calledAt = 0; const region = () => E.regionOf(my), asks = () => (v && v.hunting ? v.asks.map((a, seat) => a && a.until > serverNow() && !v.away[seat] ? { seat, x: a.x, y: a.y, until: a.until, region: E.regionOf(a), name: name(seat), color: crew[seat].color } : null).filter(Boolean) : []);
/* the fire of this part of the house, or the door on the way to the next one */
const fireNear = () => { const r = region(), f = Object.values(K.FLAMES).find(f => f.region === r); return f ? { x: f.at[0], y: f.at[1] } : K.door(r, r === 'apothecary' ? 'grotto' : 'stage') || null; }, fireHere = () => Object.keys(K.FLAMES).find(k => gap({ x: K.FLAMES[k].at[0], y: K.FLAMES[k].at[1] }, my.x, my.y) < K.FLAMES[k].r - 0.1);
const CLOSETS = K.TASKS.mirror.on, searching = () => phase === 'search' && !!v.errand && K.TASKS[v.errand.task].steps[v.errand.step] === 'open';
const mapWord = () => $('map').setAttribute('aria-label', T(map && map.big ? 'mapSmall' : 'mapBig'));
/* you have found the thing of your errand and nobody lights it, or you stand in the dark: this is when somebody should come */
const stuck = () => { const e = v.errand; return v.out[me] || !!e && K.TASKS[e.task].steps[e.step] !== 'open' && (K.TASKS[e.task].prop ? v.props : spotsNow(e).map(id => ({ place: id }))).some(z => here(z.place)); };
function mapping() {
  const on = inside && !!v && me !== null && !scene && !over && ['search', 'home', 'gate'].includes(phase); if ($('map').hidden === on) { $('map').hidden = !on; body.classList.toggle('map', on); if (!on && map) map.setBig(false); } if (!map) { map = createMinimap({ button: $('map'), H, K, t: T, onSize: big => { mapWord(); if (big) notes(false); } }); mapWord(); }
  if (on) { map.step(now(), { me: { x: my.x, y: my.y, a: cam.yaw }, region: region(), asks: asks(), open: to => (K.REGIONS[to].from || 0) <= v.watch, closets: searching() ? CLOSETS.filter(id => K.PLACES[id].region === region()).map(id => ({ x: K.PLACES[id].at[0], y: K.PLACES[id].at[1], done: v.opened.includes(id) })) : [], fires: v.out[me] && v.hunting ? [fireNear()].filter(Boolean) : [], gate: phase === 'search' ? null : K.door(region(), 'stage') || { x: 0, y: phase === 'home' ? -9.6 : -12.6 } }); $('map').classList.toggle('called', now() - calledAt < 5000 && calledAt > 0); }
  const b = $('ask'), can = on && phase === 'search' && now() >= doorBusy; b.hidden = !can; if (!can) return; const a = v.asks[me], s = a ? Math.max(0, Math.ceil((a.again - serverNow()) / 1000)) : 0, w = s ? T('waitS', { n: s }) : T('ask'); if (b._w !== w) { b._w = w; b.innerHTML = `${ICONS.ask}<span>${esc(w)}</span>`; } b.disabled = !!s; stuck.now = !s && stuck(); b.classList.toggle('show', stuck.now);
}
$('ask').addEventListener('click', () => { send(); act({ type: 'ask' }); });
/* where the thing of an errand can be just now. One that has moved on is where the errand says */
const spotsNow = e => (e.at ? [placeOf(e.task, e.at[0], e.at[1])] : K.TASKS[e.task].on);

/* ---------------------------------------------------------------- the frame */
let moodAt = 0, nextOdd = now() + 40000;
const live = f => f && f.on, gap = (a, x, y) => Math.hypot(a.x - x, a.y - y), toward = p => Math.abs(wrap(Math.atan2(p.x - my.x, p.y - my.y) - cam.yaw));
function lampOf(f) { if (!f.paper) { f.sc.traverse(o => { const u = o.material && o.material.uniforms; if (u && u.glow && !u.alpha && !f.paper) f.paper = u.c.value; }); } return f.paper; }
function frame(dt, t) {
  const eye = { x: my.x, y: my.y }; sound.listener(my.x, my.y, cam.yaw); H.camera.updateMatrixWorld(true); my.low += ((my.sit ? 0.36 : 0) - my.low) * Math.min(1, dt * 3);
  for (const f of people) if (live(f)) { f.lit = !(v.out[f.seat] || now() < darkUntil || f.snuffed); const c = lampOf(f); if (c) c.set(paperOf(f.seat)); const foot = f.step(dt, t, H.floorZ, eye); if (shiver[f.seat] > now() && f.lit) { const k = tremor(f.seat); LIGHT.lamp.value[f.slot].w *= k; if (f.L) f.L.lamp.uniforms.glow.value *= k; } if (foot && f.walk > 0.25) sound.step(f, f.z > 0.3, 0.8); }
  if (live(ghost)) { ghost.lit = ghost.wantLit && now() >= darkUntil; if (ghost.step(dt, t, H.floorZ, eye) && ghost.walk > 0.15 && v.hunting) sound.step(ghost, ghost.z > 0.3, 1.3); }
  hand.step(dt, t); if (gate) { doorLamps(); gate.step(dt); } if (cards) cards.step(eye); if (about) about.step(dt, t, eye, cam.yaw); if (v && !film) nearby(eye); for (const q of lying.values()) q.step(dt, t, eye, cam.yaw); if (marks) { marks.step(dt, t, H.camera); things.step(dt, t, eye); incense.set(v.hunting ? left() / v.long : 1); incense.step(dt, t); fireLight(hearth.step(t, eye)); } if (scene) scene(sceneTime(), dt, t);
  const u = H.post, near = live(ghost) ? gap(ghost, my.x, my.y) : 99, dark = mineOut(); u.uFear.value += (clamp((dark ? 0.75 : 0) + (near < 3 && v.hunting ? 0.22 : 0) + (v && v.haunted ? 0.16 : 0), 0, 1) - u.uFear.value) * Math.min(1, dt * 1.5); LIGHT.dim.value += ((dark ? 1.9 : 1) - LIGHT.dim.value) * Math.min(1, dt * 0.8);
  if (now() > moodAt && !scene) { moodAt = now() + 900; const late = v && v.hunting ? clamp(1 - left() / 90000, 0, 1) : 0, base = { book: 0.1, gate: 0.2, search: 0.38 + 0.09 * (v && v.watch || 0), home: 0.6, choice: 0.75, fall: 0.8 }[phase] || 0.15; sound.mood(clamp(base + 0.25 * late + (dark ? 0.35 : 0), 0, 1), near < 5.5 || spook.on || dark ? 0 : 1); sound.heart(hush > 0.12 ? 0 : Math.max(dark ? 0.8 : phase === 'choice' ? 0.5 : late > 0.6 ? 0.35 : 0)); }
  eastward(); atBar(); oddities(eye); hunted(eye, dt); startled(); hushed(dt); hold(); working(); carrying(dt); rolling(dt); answering(); haunted(); hints(); context(); holdOn(); calling(); lessons(); showWay(); mapping(); timer(); send(); calmed(); scattered();
}
/* the screen clears itself while you search, but never while there is something to read or to press at the top */
const calm = createCalm({ body, now });
function calmed() {
  const m = my, r = region(); sound.place(phase === 'search' && !scene ? soundsOf(r, K.area(r, m.x, m.y)) : 'stage');
  calm.step({ stay: !!at || pad.on, may: phase === 'search' && !scene && !over && !helpOpen && !setsOpen && !notesOpen && !(map && map.big) && left() > 30000 && now() - calledAt > 8000, near: hush, news: [$('task').querySelector('b')?.textContent, v && v.out.join(), v && v.watch, stuck.now, room, at].join('|') });
}
/* as soon as this phone has the other rooms, the family house and the way over the east bridge are open to it. The Counting House and the cellar open with the second watch, the rockery and the Apothecary at midnight */
function eastward() {
  if (!loaded || !v || !v.wide || !['dark', 'search', 'home'].includes(phase)) return; const free = phase === 'search' && !scene && now() - phaseAt > 9000 && now() > sayUntil + 6000;
  if (east.shut) east.shut = false; if (back.shut) { back.shut = false; H.family.open(); } if (v.weeps && H.family) { if (!wept) wept = now(); H.family.weep(now() - wept); }
  if (side.shut && v.watch > 0) { side.shut = false; H.desk.open(); drawList(); } if (mouth.shut && v.watch > 1) { mouth.shut = false; H.cave.open(); H.cure.open(); }
  if (!mouth.shut && !caveTold && free) { caveTold = true; say(T('grottoOpen'), 6000); sound.creak({ x: 48, y: 8.5 }, 1.2); }
  else if (!side.shut && mouth.shut && !deskTold && free) { deskTold = true; say(T('deskOpen'), 6000); sound.creak({ x: 45, y: 7.2 }, 1.2); }
  else if (deskTold && !cellarTold && free) { cellarTold = 1; say(T('cellarOpen'), 6000); sound.lid({ x: 0, y: 7.2 }, 1.2); }
}
async function beyond() {                                                         // a phone that cannot have them stays quiet, and the night is played in the courtyard
  for (; phase === 'book' || !phase;) await wait(500); await wait(1500); if (gone) return;      // before the book is signed there is only the courtyard
  try { loaded = await H.further(); } catch (e) { console.warn('the rooms beyond the bridge did not load', e); } if (loaded && me !== null && v.phase !== 'over') act({ type: 'far' });
}
/* The nearest fire of the house throws light with the lantern that otherwise belongs to the scenes (number 1), whenever no scene needs it */
let fireOn = false; function fireLight(q) {
  const l = LIGHT.lamp.value[1]; if (scene || catching || trial || spook.on || front.on || !q) { if (fireOn) { fireOn = false; l.w = 0; } return; } fireOn = true; l.set(q.x, q.z + 0.22, -q.y, 2.2 * q.k);
}
function doorLamps() {
  if (phase !== 'gate' || !v) return; let k = 0; const at = P.doorstep, on = (x, y, r) => r && x >= at.x0 && x <= at.x1 && y >= at.y0 && y <= at.y1;
  v.names.forEach((_, i) => { if (v.away[i]) { k++; return; } const f = i === me ? null : people.find(z => z.seat === i); if (i === me ? on(my.x, my.y, raised) : live(f) && on(f.tx, f.ty, f.tup)) k++; });
  gate.lamps.forEach((l, i) => { l.to = i < k ? 1 : 0; }); if (k === v.n && !gate.all) { gate.all = true; say(T('gateOne'), 3000); } if (k < v.n) gate.all = false;
}
/* ---- the hunt: it comes for you while nobody looks. Its steps can be heard, and the heart beats when it is close and out of sight. */
let director = null, sawIt = false;
function hunted(eye, dt) {
  if (!v || !v.hunting || me === null) return; if (!asked && !live(ghost)) prepare(); const others = people.filter(live), near = Math.min(99, ...others.map(f => gap(f, eye.x, eye.y)));
  if (!director) director = createDirector({ now, sound, spook, redraw: drawList, floorZ: H.floorZ, standable: H.standable, soft: () => soft });
  director.frame({ eye, yaw: cam.yaw, dt, moving: my.walk > 0.25, near, working: mineNow().length > 0, on: !scene && !mineOut() && now() > doorBusy && quietFor() > 12000 && !(live(ghost) && gap(ghost, eye.x, eye.y) < 5) });
  if (!sawIt && live(ghost) && !scene && !v.haunted && gap(ghost, eye.x, eye.y) < 13 && toward(ghost) < 0.45) { sawIt = true; say(T('huntOn'), 6000); }
  if (!door.shut && !scene && now() > doorBusy + 1500 && eye.y > -9.4 && others.length === v.names.filter((_, i) => i !== me && !v.away[i]).length && others.every(f => f.ty > -9.4)) { door.shut = true; gate.to = 0; setTimeout(() => sound.creak({ x: 0, y: -11.2 }, others.every(f => f.ty > eye.y) ? 2 : 1), 200); setTimeout(() => { sound.gong({ x: 0, y: -11.2 }, 0.5); sound.knock({ x: 0, y: -11.2 }, 1, 2); say(T('shutGate'), 4500); }, 2700); }
}
let shockAt = -1e9; const quietFor = () => now() - shockAt, jolt = p => { if (navigator.vibrate) navigator.vibrate(p); else if (!reduce && $('c').animate) { const k = Math.min(5, 1.5 + [].concat(p)[0] / 30); $('c').animate([0, k, -k * 0.6, k * 0.3, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 180 }); } };      // an iPhone cannot buzz: there the picture gives a small start
const shock = (vel, kind) => { shockAt = now(); if (director) director.rest(20000); if (soft) sound.whisper({ side: 0 }, 0.8, 8); else { sound.shock(vel, kind); if (!breath.feels) jolt([120, 30, 260]); } };      // no buzzing when the hand is being felt: the phone would shake itself
/* It stands in front of you, and then it is dark. The wind and a friend's breath do the same, so that a scream proves nothing; only the words afterwards differ. */
function frightened(owned) {
  const after = () => { black(0); endScene(); setTask(); if (!owned) say(T('outMine'), 6000); }; if (director) director.rest(20000); sound.silence(0.02);
  if (caught) {                                                                    // the catch (taken.js): the same for everybody, whether it was the ghost, the wind or a friend's breath, so that a scream proves nothing
    const c = caught, end = c.pick(S.mix(v.seed, me, 'catch') + caughtOften++) * 1000, off = c.sounds(sound); ghost.dress('', ...costume(v.copyAs === null ? people[0].seat : v.copyAs)); stop = () => { catching = null; off(); c.stop(); };
    play(t => { if (catching) { my.still = true; if (c.step(t / 1000)) return; catching(); black(1); my.still = true; } if (owned) youAre(t - end, after); else { black(clamp(1 - (t - end - 700) / 900, 0, 1)); if (t > end + 1700) after(); } }); catching = stop; quiet(true); return;
  }
  play(t => {
    my.still = true; if (!soft) { if (t < 420) black(clamp(t / 90, 0, 1)); cue(420, t, () => { face(0.70); shock(1, 0); }); if (t >= 420 && t < 1050) { black(0); face(0.68 - 0.20 * (t - 420) / 630 + 0.008 * Math.sin(t * 0.4)); H.post.uFear.value = 1; } } else cue(0, t, () => sound.whisper({ side: 0 }, 0.9, 9));
    cue(1050, t, () => { spook.on = false; LIGHT.lamp.value[1].w = 0; drawList(); black(1); sound.silence(0.05); });
    if (!owned) { if (t > 1700) black(clamp(1 - (t - 1700) / 900, 0, 1)); cue(2700, t, after); return; }
    youAre(t - 1300, after);
  });
}
/* the night is not lost for whoever reads this */
function youAre(t, after) { black(1); my.still = true; cue(600, t, () => words(T('youAre'))); cue(3000, t, () => words(T('youAre'), T('youAre2'))); cue(5600, t, () => words(T('youAre'), T('youAre2'), T('youAre3'))); cue(800, t, () => sound.whisper({ side: -1 }, 0.8, 12)); cue(3200, t, () => sound.whisper({ side: 1 }, 0.8, 12)); cue(9500, t, () => { words(); after(); }); }
/* The catch has to fetch what is under the cloth, so it is made ready as soon as the hunt begins. Until it is there, or if it cannot be loaded, the face of before does */
let caught = null, catching = null, asked = false, caughtOften = 0;
function prepare() { if (asked || me === null) return; asked = true; ghost.dress('', ...costume(people[0].seat)); const X = filmSounds(sound); X.soft = soft; caught = createTaken({ H, ghost, spook, sound, X, redraw: drawList, dark: on => { darkUntil = on ? now() + 60000 : 0; }, shock: () => shock(1, 0), soft }); }
function words(...l) { const el = $('words'); el.hidden = !l.length; el.innerHTML = l.map((x, i) => `<p class="${i === l.length - 1 ? 'new' : ''}">${esc(x)}</p>`).join(''); }
/* How much of the house has gone quiet, 0 to 1. It begins a long way off, so that you feel it before you know what it is: the music thins, the picture dims, then only a heart is left. */
/* how near it is, from 0 to 1: the music of the ghost, the picture and your heart all follow it */
/* A start of fright. A hard shake counts at any time; right after a shock a smaller start is enough. A phone that feels nothing takes a sudden pull at the picture instead, and only right after a shock.
   Walking, turning and lifting the lantern never count. What it means is decided in engine.js: the ghost comes, and holding still saves you. */
const START = { shake: 12, start: 5.5, ms: 2200, pull: 1.0, pullMs: 1300 }; let yawThen = 0, shockSeen = -1e9;
function startled() {
  if (shockAt !== shockSeen) { shockSeen = shockAt; yawThen = cam.yaw; } if (!v || !v.hunting || me === null || over || film || v.sniff || v.out[me] || now() - flinchSent < 4000) return; const t = quietFor(), fresh = t > 120 && t < START.ms;
  if (breath.feels ? breath.jerk > (fresh ? START.start : START.shake) : t > 120 && t < START.pullMs && Math.abs(wrap(cam.yaw - yawThen)) > START.pull) { flinchSent = now(); act({ type: 'flinch' }); }
}
let flinchSent = -1e9, hush = 0, beatAt = 0, troupe = null, flinchAt = -1e9; const breath = createBreath({ now });
function hushed(dt) {
  const on = v && v.hunting && me !== null && !v.haunted, d = on && live(ghost) ? gap(ghost, my.x, my.y) : 99, still = !!(v && v.sniff), comes = on && !v.out[me] && v.flinch > serverNow() ? 0.62 + 0.3 * clamp((now() - flinchAt) / 3500, 0, 1) : 0, to = still ? 1 : Math.max(comes, clamp((7.4 - d) / 5.7, 0, 0.95)); hush += (to - hush) * Math.min(1, dt * (comes ? 3.5 : to > hush ? 1.5 : 0.6)); if (hush < 0.01 && !to) hush = 0; sound.thin(clamp(1 - hush * 2.2, 0, 1)); sound.song(phase === 'over' || phase === 'choice' || phase === 'fall' || scene ? 0 : 1);
  const u = H.post, room = sound.room; u.uDread.value = scene && !peeking || over ? 0 : hush; u.uShake.value = reduce ? 0 : soft ? 0.4 : 1; u.uBeat.value *= Math.exp(-dt * 5.5); if (room && (!troupe || troupe.ctx !== room.ctx)) { troupe = createApproach(room); troupe.ctx = room.ctx; }
  if (room) { troupe.setSoft(soft); troupe.step(room.ctx.currentTime, scene && !peeking || over ? 0 : hush, still && !scene, live(ghost) ? Math.sin(Math.atan2(ghost.x - my.x, ghost.y - my.y) - cam.yaw) : 0); }
  if (hush > 0.12 && !over && now() > beatAt) { beatAt = now() + lerp(1050, 430, hush); u.uBeat.value = 1; if (room) troupe.beat(room.ctx.currentTime, 0.25 + 0.6 * hush); }
  breath.learn(hush < 0.3 && !my.walk && !ptr.size && !raised && stick.id === null && !tilt.on);
}
/* It listens beside you. The ring closes while you keep still; one tremble is a warning, the second is heard. */
const tough = ms => clamp((ms - E.GATE.easy) / (E.GATE.worst - E.GATE.easy), 0, 1);      // how hard a trial at the gate is, from how long it lasts
const holding = { on: false, at: 0, warned: 0, bad: 0, finger: null, x: 0, y: 0, sent: false, seen: 0 };
function hold() {
  if (v && v.sniff && scene && peeking) endScene(); const h = holding, el = $('hold'), late = phase === 'fall' && trial && !trial.over ? trial : null, ms = late ? v.bar.trial : v && v.sniff && !scene ? v.sniff : 0, line = el.querySelector('p');
  if (!ms) { if (h.on) { h.on = false; el.hidden = true; el.style.transform = ''; body.classList.remove('holding'); } return; }
  if (!h.on) { Object.assign(h, { on: true, at: late ? now() - (serverNow() - late.t0) : now(), warned: 0, bad: 0, finger: null, sent: false, byHand: breath.sensor }); h.seen++; el.hidden = false; el.className = h.byHand ? '' : 'finger'; body.classList.add('holding'); line.textContent = T(h.byHand ? 'hold' : late ? 'holdFollow' : 'holdFinger'); setRaise(false); if (director) director.rest(15000); setTimeout(() => sound.breath({ side: my.x % 1 > 0.5 ? 1 : -1 }, 1.1), 900); }
  const t = now() - h.at - (late ? E.GATE.grace : E.HUNT.grace), k = clamp(t / ms, 0, 1), svg = el.querySelector('svg'); $('ring').style.strokeDashoffset = String(1 - k); if (late && !h.byHand) { const q = Math.max(0, t) / 1000, far = Math.min(1, q / 2) * lerp(0.7, 1.3, tough(ms)), X = Math.min(innerWidth * 0.3, 118) * far * Math.sin(q * lerp(0.9, 1.55, tough(ms)) + 0.5 * Math.sin(q * 1.9)), Y = -70 * far * Math.sin(q * lerp(1.1, 2.0, tough(ms))); const r = svg.getBoundingClientRect(); svg.style.translate = `${X.toFixed(1)}px ${Y.toFixed(1)}px`; h.lost = h.finger === null || Math.hypot(h.x - r.x - r.width / 2, h.y - r.y - r.height / 2) > 46; } else { svg.style.translate = ''; h.lost = h.finger === null; } if (t < 0 || late && k >= 1) return;
  const shaking = h.byHand ? breath.level > breath.limit * (late ? lerp(1.1, 0.65, tough(ms)) : 1) : h.lost; if (!shaking) { h.bad = 0; el.classList.toggle('warn', now() - h.warned < 700); return; }
  if (!h.bad) h.bad = now(); el.classList.add('warn'); if (!h.warned) { h.warned = now(); line.textContent = T('tremble'); sound.creak({ side: 0.4 }, 0.5); } else if (now() - h.warned > 1100 && now() - h.bad > 250 && !h.sent) { h.sent = true; send(true); }
}
{ const el = $('hold'), up = e => { if (e.pointerId === holding.finger) holding.finger = null; }; el.addEventListener('pointerdown', e => { e.preventDefault(); if (holding.finger !== null) return; try { el.setPointerCapture(e.pointerId); } catch { /* synthetic */ } holding.finger = e.pointerId; holding.x = e.clientX; holding.y = e.clientY; }); el.addEventListener('pointermove', e => { if (e.pointerId !== holding.finger) return; if (trial && !trial.over) { holding.x = e.clientX; holding.y = e.clientY; } else if (Math.hypot(e.clientX - holding.x, e.clientY - holding.y) > 16) holding.finger = null; }); ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, up)); }
/* The question mark: what to do now, for the errand you have. The night goes on behind it. */
let helpOpen = false;
function help() {
  const el = $('help'), on = helpOpen && !!v && !over && !scene && !v.sniff; el.hidden = !on; body.classList.toggle('helping', on); $('how').setAttribute('aria-expanded', String(on)); $('how').innerHTML = on ? ICONS.shut : '?'; if (!on) return; const e = v.errand, p = (...l) => l.map(x => `<p>${esc(x)}</p>`).join(''), out = me !== null && v.out[me]; let h = '';
  if (phase === 'gate') h = p(T('helpGate'), T('helpWalk')); else if (phase === 'home') h = p(T('helpHome')); else if (phase === 'choice') h = p(T('helpGate1'), T('helpGate2'), T('helpGate3'), T('helpGate4'));
  else if (phase === 'search' && e) { const t = K.TASKS[e.task], step = t.steps[e.step]; h = `<h2>${esc(step === 'open' || !t.prop ? T('find', { thing: T('thing_' + e.task) }) : verbLine(e.task, step, e.step))}</h2><p class="story">${esc(T('story_' + v.task.story + '_' + (v.task.part + 1)))}</p>` + (out ? p(T('helpOut')) : `<div class="sign"><img alt="" src="${signPicture(ICON(e.task, e.step), crew[me].color)}"><p>${esc(T('helpSign'))}</p></div>` + p(T('help_' + (step === 'strike' ? t.carry ? 'carry' : t.within ? 'both' : t.hand || step : step)), T(v.haunted ? 'helpEvil' : v.out.some((o, i) => o && !v.away[i]) ? 'helpLight' : 'helpGhost'), T('helpAsk'))); }
  else if (phase === 'search' && v.task && !v.task.story) h = `<h2>${esc(v.task.clue ? T('clue_' + v.task.clue) : T('seekTask'))}</h2>` + (out ? p(T('helpOut')) : p(T('helpSeek'), T('helpSeek2'), T(v.haunted ? 'helpEvil' : 'helpGhost')));
  else if (phase === 'search' && v.task) h = `<h2>${esc(T(v.task.done ? 'taskDone' : 'taskWait'))}</h2>` + p(T(v.task.done ? 'taskDone2' : 'taskWait2'), T(v.haunted ? 'helpEvil' : 'helpGhost')); else h = p(T('helpWalk'));
  if (!h.startsWith('<h2>')) h = `<h2>${esc(T('helpNow'))}</h2>` + h; if (v.n > 4) h += `<div class="cast">${worn().map(i => `<span class="${i === me ? 'me' : ''}">${guest(wear(i), { size: 26 })}${esc(wearName(i))}${i === me ? ' ' + esc(T('thatsYou')) : ''}</span>`).join('')}</div>`;      // more than four: whose lantern is whose
  if (el._h !== h) { el._h = h; $('helptext').innerHTML = h; }
}

/* The notebook at the top left. The first page is the same for everybody: the task and its next step, the story so far, the papers one has read and the last words. The second page holds what this phone has seen the others do,
   and for a converted player, first, what they want now. It always opens at the first page, so that a glance over the shoulder shows nothing. */
let notesOpen = false, leaf = 1; const saidLog = [], seenLog = [];
function saw(word, seat, x, y, again) {                                           // something that somebody else did near by. again: not a second time within a minute at the same place
  if (seat === me || seat === null || scene || E.regionOf({ x, y }) !== region() || gap({ x, y }, my.x, my.y) > 9) return; const place = 'area_' + K.area(region(), x, y), t = now(); if (again && seenLog.some(q => q.word === word && q.seat === seat && q.place === place && t - q.t < 60000)) return;
  seenLog.unshift({ word, seat, place, t, at: clock(left()) }); seenLog.length = Math.min(seenLog.length, 10);
}
function notes(on = notesOpen) {
  const el = $('notes'), yes = on && !!v && !over && !scene && !v.sniff && ['search', 'home'].includes(phase) && !!v.task; if (!yes) leaf = 1; notesOpen = yes; el.hidden = !yes; body.classList.toggle('noting', yes); $('note').setAttribute('aria-expanded', String(yes)); $('note').innerHTML = yes ? ICONS.shut : ICONS.note; if (!yes) return;
  const p = (x, k) => `<p${k ? ` class="${k}"` : ''}>${esc(x)}</p>`, h2 = x => `<h2>${esc(x)}</h2>`, t = v.task, e = v.errand; let h = '';
  if (leaf === 1) {
    if (!t.story) h = h2(t.clue ? T('clue_' + t.clue) : T('seekTask')) + (room ? p(T('seekWhere', { place: T('area_' + room) }), 'now') : ''); else {
      const all = K.STORIES[t.story].parts.flat().length, verb = e && K.TASKS[e.task].steps[e.step], it = e && T('thing_' + e.task); h = h2(T('noteStep', { n: Math.min(all, all - t.left + 1), of: all }));
      h += e ? p(verb === 'open' || !K.TASKS[e.task].prop ? T('find', { thing: it }) : it, 'now') + (W['where_' + e.task] && verb !== 'open' && !K.TASKS[e.task].prop ? p(T('where_' + e.task)) : '') + p(verb === 'open' ? T('seek') : verbLine(e.task, verb, e.step)) : p(T(t.done ? 'taskDone' : 'taskWait'), 'now');
      h += h2(T('noteStory')) + p(T('clue_' + t.story)) + Array.from({ length: t.part + 1 }, (_, i) => p(T('story_' + t.story + '_' + (i + 1)))).join('');
    }
    if (readBy().length) h += h2(T('papersRead', { n: readBy().length, all: N.PIECES })) + readBy().map((q, i) => `<p>${paperHtml(i + 1)}${tipHtml(q)}</p>`).join(''); if (saidLog.length) h += h2(T('noteSaid')) + saidLog.map(x => p(x)).join('');
  } else {
    if (v.haunted) h = h2(T('noteGoal')) + p(T('goalAll')) + (v.kin ? p(T('goalKin')) + p(T('goalKin2')) : p(T('goalOne'))) + p(T('goalSeen')) + p(T('goalOwn')) + p(T('helpEvil'));
    h += h2(T('noteOthers')) + (seenLog.length ? seenLog.map(q => `<p><u>${q.at}</u>${esc(T(q.word, { name: name(q.seat), place: T(q.place) }))}</p>`).join('') : p(T('noteNone')));
  }
  $('leaf').textContent = T(leaf === 1 ? 'leaf' : 'leafBack'); if (el._h !== h) { el._h = h; $('notetext').innerHTML = h; }
}

/* ---- the clock and the names */
let warned = 0;
function timer() {
  if (setsOpen) sets(); if (notesOpen) notes();
  if (!v || scene || !['search', 'home', 'choice'].includes(phase)) return; const s = Math.ceil(left() / 1000); if (s !== timer.s) { timer.s = s; setTask(); life(); help(); if (phase === 'bar' && s < 6 && s > 0) sound.clap({ side: 0 }, 0.7); }
  if (phase === 'search') { const w = s <= 30 ? 2 : s <= 60 ? 1 : 0; if (w > warned) { say(T(w === 2 ? 'incenseLast' : v.watch === E.WATCH.last && v.task && !v.task.done ? 'incenseUndone' : 'incenseLow'), 6000); sound.gong({ x: 0, y: 8 }, w === 2 ? 0.8 : 0.5); } warned = w; }
}
const worn = () => v.names.map((_, i) => i).sort((a, b) => v.outfits[a] - v.outfits[b]);      // everybody in the order of what they wear, so that the order tells nobody's name
function life() {                                                                 // who is here, and whose lantern burns
  const el = $('life'), on = ['search', 'home', 'choice'].includes(phase) && !scene; el.hidden = !on; if (!on) return;
  const few = v.n < 4, h = worn().map(i => (v.away[i] || v.missing[i] ? '' : `<span class="${v.out[i] ? 'dark ' : ''}${i === me ? 'me' : ''}" role="img" aria-label="${esc(name(i))}">${guest(wear(i), { lamp: !v.out[i], size: few ? 31 : 35 })}${few ? esc(name(i)) : ''}</span>`)).join(''); el.classList.toggle('crowd', !few); if (el._h !== h) { el._h = h; el.innerHTML = h; }
}
/* Tell the server where we are: four times a second while we move, at once when the lantern goes up or down. */
function send(tremble) {
  if (!game || me === null || !inside || over || film || asleep || phase === 'choice') return; const p = { x: +my.x.toFixed(2), y: +my.y.toFixed(2), a: +cam.yaw.toFixed(2), r: raised && !mineOut() ? 1 : 0, h: +Math.atan(Math.tan(cam.fov * Math.PI / 360) * H.camera.aspect).toFixed(2), s: tremble ? 1 : 0 }, key = JSON.stringify(p), t = now(), flip = sent && !sent.includes(`"r":${p.r},`);
  if (tremble) { sent = ''; sentAt = t; game.room.where(p); return; }
  if (key === sent ? t - sentAt < 2500 : !flip && t - sentAt < 250) return; sent = key; sentAt = t; game.room.where(p);
  try { sessionStorage.setItem('toomany.at', JSON.stringify({ code: game.room.code, game: game.room.snapshot.game, x: p.x, y: p.y, a: p.a })); } catch { /* private mode */ }
}
let seen = [], aimed = null, scent = [], offers = [], calls = null, room = '', callAt = 0;                                          // seen: the signs in somebody's light just now. offers: tasks near by that nobody has yet; calls: where the thing one has heard of can be heard, room: its room, after a while
function heard(kind, d) {                                                         // where everybody else stands, and what the lanterns show
  if (kind !== 'where' || !house || !v || film || phase === 'choice' || phase === 'fall') return; const here = new Set(); if (d.t) { const k = d.t - Date.now(); skew = !skew || Math.abs(k - skew) > 1500 ? k : skew + (k - skew) * 0.1; }
  for (const [seat, x, y, a, r] of d.f) { const f = people.find(z => z.seat === seat); if (!f || v.away[seat]) continue; here.add(seat); if (!f.on) { f.fresh = true; f.on = true; } f.move(x, y, a); f.tup = r; }
  for (const f of people) if (f.on && !here.has(f.seat)) f.hide(); if (over) return;
  if (catching) { /* it is busy with you */ } else if (d.g && v.copyAs !== null && v.hunting) { const [x, y, a, r, lit] = d.g; if (!ghost.on) { ghost.fresh = true; ghost.on = true; } ghost.move(x, y, a); ghost.tup = r; ghost.wantLit = !!lit; ghost.tagged = !!lit; ghost.dress('', ...costume(v.copyAs)); } else if (ghost.on) ghost.hide();
  const e = d.e || {}; seen = (e.m || []).map(([id, who, k, x, y, z, p, wet, step]) => ({ id, who, task: E.KINDS[k], x, y, z, p, wet, step })); for (const z of seen) if (z.p > 0.1 && z.p < 1) saw('sawWork', z.who, z.x, z.y, true); aimed = e.p || null; things.prints(e.k || [], H.floorZ); dropped(e.t || []); if (e.c && e.c[2] !== cracked) { cracked = e.c[2]; sound.shatter({ x: e.c[0], y: e.c[1] }, 0.35); }      // muffled: only somebody near hears it
  offers = e.b || []; calls = e.h || null; if ((e.w || '') !== room) { room = e.w || ''; setTask(); }
  things.glimmer(e.s || []); scent = e.s || []; (e.v || []).forEach(i => { shiver[i] = now() + 700; }); painted(); aiming(); drawList();
}
/* what somebody has lost where something was broken: a thread in their color, or a bit of their headdress. It fits more than one */
let cracked = 0; const found = {};
function dropped(list) {
  things.drops(list.map(([id, x, y, what]) => ({ id, x, y, z: H.floorZ(x, y), what, color: what.startsWith('hue_') ? WEAR.HUES[+what[4]].cloth : '' }))); for (const [id, x, y, what] of list) if (!found[id] && gap({ x, y }, my.x, my.y) < 3.2 && !scene && !v.haunted) { found[id] = 1; const [kind, k] = what.split('_'); say(kind === 'hue' ? T('drop_thread', { color: T('hue_' + WEAR.HUES[k].id) }) : T('drop_' + WEAR.HATS[k]), 6500); }
}
/* letters and pages that tell the story (papers.js). Only its own phone learns which of them a player has read, and what they told */
const plot = k => T(k + (!v || v.tale === 'master' ? '' : '_' + v.tale)); let papers = null, reading = null;
const readBy = () => (v && v.papers) || [], unreadHere = q => q.from <= v.watch && !readBy().some(k => k.id === q.id), sheetNear = () => (phase === 'search' && papers && !v.out[me] && readBy().length < N.PIECES && papers.find(q => unreadHere(q) && E.regionOf(q) === region() && gap(q, my.x, my.y) < N.NEAR)) || null;
const paperHtml = k => { const kind = N.KINDS[v.tale][k - 1]; return `<b>${esc(T('paper_' + kind))}</b>${esc(T('paper_' + v.tale + '_' + k))}`; };
/* the last line of a paper, in another hand: about the reader's own task (engine.js tip) */
const tipText = q => (q.k === 'begin' ? T('tip_begin', { place: T('area_' + q.area) }) : q.k === 'closet' ? T('tip_closet', { thing: T('thing_' + q.task), place: T('closet_' + q.place) }) : q.k === 'choice' ? T('tip_' + q.story, { it: T('pick_' + q.story + '_' + q.pick) }) : q.k === 'warn' ? T('warn_' + q.n) : ''), tipHtml = q => { const t = tipText(q); return t ? `<i>${esc(t)}</i>` : ''; };
function scattered() {
  if (!papers && v && v.seed !== undefined) papers = N.tonight(v.seed); if (!papers || !things) return;
  things.papers(phase === 'search' && me !== null && readBy().length < N.PIECES ? papers.filter(q => unreadHere(q) && gap(q, my.x, my.y) < 9 && E.regionOf(q) === region()).map(q => ({ ...q, z: H.floorZ(q.x, q.y) })) : []);
  if (reading && !reading.shown) { const l = readBy(), k = l.findIndex(q => q.id === reading.id) + 1; if (k) { reading.shown = true; const el = $('paper'); el.className = N.KINDS[v.tale][k - 1]; el.innerHTML = paperHtml(k) + tipHtml(l[k - 1]) + `<small>${esc(T('paperOf', { n: k, all: N.PIECES }))}</small>`; el.scrollTop = 0; el.hidden = false; sound.rustle(null, 0.8); } }
  if (reading && (scene || v.sniff || phase !== 'search' || gap(reading, my.x, my.y) > 1.6)) putAway();
}
function read(id) { reading = { id, x: my.x, y: my.y }; act({ type: 'read', id }); }
function putAway() { reading = null; $('paper').hidden = true; }
$('paper').addEventListener('click', putAway);
/* what is painted where: signs in somebody's light, and a small golden seal on everything that has been finished */
const ICON = (task, step) => { const t = K.TASKS[task], w = t.steps[step]; return w === 'strike' ? t.carry === 'flame' ? 'flame' : t.carry ? 'carry' : t.within ? 'both' : t.hand || 'once' : w; }, doneAt = new Map();
function painted() {
  if (!marks) return; const busy = !!at && (pad.on || !!held); marks.set('s', seen.map(z => ({ dim: z.who !== me ? (busy ? 0.18 : 1) : pad.on ? 0.02 : 1, id: z.id, x: z.x, y: z.y, z: z.z + (K.TASKS[z.task].prop && z.step ? 0.52 : 0), color: crew[z.who].color, icon: ICON(z.task, z.step), p: z.p, wet: z.wet, mine: z.who === me, size: z.who === me ? 0.72 : 0.6 })));
  marks.set('b', v.hunting ? offers.map(k => { const [x, y, z] = K.PLACES[K.STORIES[k].begin].at; return { id: k, x, y, z, color: '#efe3c4', icon: 'hand', p: taking ? clamp((now() - taking) / E.WAKE.hand, 0, 1) : 0, mine: true, size: 0.5 }; }) : []);
  marks.set('u', pad.on ? [] : usable().filter(q => !seen.some(z => gap(z, q.x, q.y) < 0.6)).map(q => ({ id: q.id, x: q.x, y: q.y, z: q.z, color: '#efe3c4', icon: q.icon, p: 0, size: 0.42, dim: gap(q, my.x, my.y) < 3 ? 0.9 : 0.5 })));
  for (const z of v.done) if (!doneAt.has(z.id)) doneAt.set(z.id, now()); const clear = z => now() - doneAt.get(z.id) > 1600 && !seen.some(q => gap(q, z.x, z.y) < 0.7);      // the seal comes when the sign has faded, and never lies on another sign
  marks.set('d', v.hunting ? v.done.filter(clear).map(z => ({ id: z.id, x: z.x, y: z.y, z: z.z, color: '#d9a441', icon: 'done', p: 0, size: 0.30 })) : []); things.set(v.hunting ? v.props.map(z => ({ id: z.id, prop: z.prop, x: z.x, y: z.y, z: K.PLACES[z.place].at[2], p: (seen.find(q => q.id === z.id) || { p: 0 }).p, stand: true })) : []);
}
const mineNow = () => seen.filter(z => z.who === me);
/* a lantern held out at somebody, or at you */
function aiming() {                                                              // two lanterns on the ghost send it away. On a friend the ring stays empty
  const el = $('aim'), a = aimed && !scene && phase === 'search' && !(aimed[1] === 0 && now() < sayUntil) ? aimed : null; if (phase === 'choice') return; el.hidden = !a; if (!a) return; el.querySelector('p').textContent = T('aimAt', { name: a[0] === 'ghost' ? name(v.copyAs) : name(a[0]) }) + (v.n > 2 && a[1] === 0 ? (zh() ? '。' : '. ') + T('aimMore') : ''); $('aimring').style.strokeDashoffset = String(1 - a[1]);
}
let ball = null;
function drawList() {
  H.live.length = 0; if (peeking) return void H.live.push(box.sc); if (gate) H.live.push(gate.sc); if (bar && ['home', 'choice', 'fall'].includes(phase)) H.live.push(bar.sc); if (cards) H.live.push(cards.sc); if (about) H.live.push(about.sc); for (const q of lying.values()) H.live.push(q.sc); if (!side.shut) H.live.push(hatch.sc); if (incense) H.live.push(incense.sc, things.sc, hearth.sc); if (ball) H.live.push(ball.sc); for (const f of people) if (f.on) H.live.push(f.sc); if (ghost.on) H.live.push(ghost.sc); if (front.on) H.live.push(front.sc); if (spook.on) H.live.push(spook.sc); if (marks) H.live.push(marks.sc); H.live.push(hand.sc);
}

/* ---------------------------------------------------------------- what you can do here: the buttons over the joystick */
let doKey = '', litSince = 0;
const act = a => { if (game) game.act(me, a); };
const btn = (a, text, small, wait, kind = 'main') => `<button class="btn ${kind}" data-do='${JSON.stringify(a)}'${wait ? ' disabled' : ''}>${esc(text)}${small ? `<small>${esc(small)}</small>` : ''}</button>`;
$('do').addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (!b || b.disabled) return; const a = JSON.parse(b.dataset.do); if (a.type === 'climb') climb(a.way); else if (a.type === 'read') read(a.id); else if (a.type === 'look') lookInto(a.id); else if (a.type === 'hand') byHand(a.place, a.task); else act(a); });
/* a hand on something that somebody of the house left undone: the button is held for two seconds. The keyboard's own click stands for the whole of it */
let taking = 0, takes = ''; const offer = () => offers.find(k => here(K.STORIES[k].begin)) || '';
$('do').addEventListener('pointerdown', e => { const b = e.target.closest('[data-take]'); if (!b) return; e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch { /* synthetic */ } taking = now(); takes = b.dataset.take; b.classList.add('held'); sound.rustle(null, 0.5); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => $('do').addEventListener(t, () => { taking = 0; document.querySelectorAll('#do .held').forEach(b => b.classList.remove('held')); }));
$('do').addEventListener('contextmenu', e => e.preventDefault());
$('do').addEventListener('click', e => { const b = e.target.closest('[data-take]'); if (b && !e.detail) grip(b.dataset.take); });
const grip = k => act(k.startsWith('fire:') ? { type: 'kindle', id: k.slice(5) } : { type: 'take', story: k });
function holdOn() {
  if (!taking) return; const fire = takes.startsWith('fire:'); if (scene || !v.hunting || (fire ? !v.out[me] || 'fire:' + fireHere() !== takes : offer() !== takes)) { taking = 0; return; } painted(); if (now() - taking < (fire ? E.FLAME.hand : E.WAKE.hand)) return;
  taking = 0; send(); grip(takes);
}
/* through the trapdoor, one way or the other: a moment in the dark, and you stand on the other side */
/* everything that can be opened, close enough to be seen: it carries a small pale sign, the same on every phone, whether there is something in it or not. (Winner stood before the trapdoor and did not know that one can go down.) */
const usable = () => {
  if (!v || !v.hunting || scene || me === null || v.out[me] && side.shut) return []; const r = region(), l = v.out[me] ? [] : CLOSETS.filter(id => !v.opened.includes(id)).map(id => ({ id, x: K.PLACES[id].at[0], y: K.PLACES[id].at[1], z: K.PLACES[id].at[2], region: K.PLACES[id].region, icon: 'open' }));
  if (!side.shut) for (const k of ['down', 'up']) l.push({ id: k, way: k, x: K.HATCH[k].at[0], y: K.HATCH[k].at[1], z: k === 'down' ? 1.02 + 0.55 : H.floorZ(...K.HATCH[k].at) + 1.5, region: K.HATCH[k].region, icon: k }); return l.filter(q => q.region === r && gap(q, my.x, my.y) < 6.5);
};
/* a gate that is still barred says so, instead of looking like one that cannot be found out */
const barred = () => [side, mouth].some(d => d.shut && gap({ x: (d.x0 + d.x1) / 2, y: (d.y0 + d.y1) / 2 }, my.x, my.y) < 2.4);
const nearHatch = () => (side.shut || climbing ? null : ['down', 'up'].find(k => K.HATCH[k].region === region() && gap({ x: K.HATCH[k].at[0], y: K.HATCH[k].at[1] }, my.x, my.y) < K.HATCH.r)) || null;
function climb(way) {
  if (climbing || nearHatch() !== way) return; climbing = now(); const h = K.HATCH[way], black = document.createElement('div'); black.style.cssText = 'position:fixed;inset:0;z-index:4;background:#050304;opacity:0;transition:opacity .4s;pointer-events:none'; body.appendChild(black); sound.lid(null, 1); setTimeout(() => sound.creak(null, 0.6), 300); requestAnimationFrame(() => { black.style.opacity = 1; });
  setTimeout(() => { if (phase === 'search' || phase === 'home') { my.x = h.to[0]; my.y = h.to[1]; my.vx = my.vy = 0; my.glide = null; cam.yaw = h.face; cam.pitch = 0; send(); } }, 480); setTimeout(() => { black.style.opacity = 0; climbing = 0; if (way === 'down' && cellarTold < 2) { cellarTold = 2; say(T('noSignal'), 4000); } }, 1000); setTimeout(() => black.remove(), 1500);
}
const closetWords = id => T(id.startsWith('chest') ? 'openChest' : id.startsWith('robes') ? 'openRobes' : 'openJudge'), here = (id, less = 0.1) => gap({ x: K.PLACES[id].at[0], y: K.PLACES[id].at[1] }, my.x, my.y) < K.PLACES[id].r - less;
function context() {
  if (phase === 'choice' && !scene) return; if (pad.on) return show(''); if (!v || me === null || scene || !inside || !v.hunting || v.sniff || now() < doorBusy) return show(''); let h = '', more = ''; const out = v.out[me], e = v.errand;
  const f = !out && people.find(f => live(f) && v.out[f.seat] && gap(f, my.x, my.y) < E.REACH * 0.95), shut = !out && Object.keys(K.PLACES).find(id => K.PLACES[id].closet && !v.opened.includes(id) && here(id));
  const hit = !out && mineNow().find(z => K.TASKS[z.task].steps[z.step] === 'strike' && here(placeOf(z.task, z.x, z.y)));
  if (f) h += btn({ type: 'relight', target: f.seat }, T('relight', { name: name(f.seat) }));
  const fire = out && fireHere(); if (fire) h += `<button class="btn main take" data-take="fire:${fire}" style="--ms:${E.FLAME.hand}ms">${esc(T('kindle'))}<small>${esc(T('kindleHold'))}</small></button>`;
  const k = !out && v.task && !v.task.story && offer(); if (k) h += `<button class="btn main take" data-take="${k}" style="--ms:${E.WAKE.hand}ms">${esc(T('takeIt'))}<small>${esc(T('takeHold'))}</small></button>`;
  const asks = e && e.ask && !out && mineNow().some(z => here(placeOf(z.task, z.x, z.y)));      // the choice before the last step: nothing else may be pressed by mistake
  if (hit && !(e && e.ask)) { const id = placeOf(hit.task, hit.x, hit.y); if (id) h += btn({ type: 'hand', place: id, task: hit.task }, T(btnWord(hit.task, hit.step))); }
  if (shut && !asks) h += btn({ type: 'touch', place: shut }, closetWords(shut)); const way = nearHatch(); if (way) h += btn({ type: 'climb', way }, T(way === 'down' ? 'goDown' : 'goUp')); const into = !out && !h && !asks && cupboard(); if (into) h += btn({ type: 'look', id: into.id }, T(into.type === 'hole' ? 'lookHole' : 'lookInto'));
  if (!v.stoked && gap(P.burner, my.x, my.y) < P.burner.r - 0.1) more = btn({ type: 'stoke' }, T('stoke'), T('stokeFor', { n: E.STOKE / 1000 }), 0, '');
  if (asks) { const s = Math.max(0, Math.ceil((e.wait - serverNow()) / 1000)), q = 'pick_' + v.task.story + '_'; h += `<p class="ask">${esc(T(s ? 'askWrong' : 'ask_' + v.task.story))}</p>` + e.ask.map(i => btn({ type: 'answer', pick: i }, T(q + i), s ? T('waitS', { n: s }) : '', s, '')).join(''); }
  const page = !reading && sheetNear(); if (page) h += btn({ type: 'read', id: page.id }, T('readIt'), '', 0, '');
  if (!h && barred()) h = `<p class="ask">${esc(T('barred'))}</p>`;
  show(h + (v.haunted ? evil(more) : more));
}
/* the hands of the haunted. The words are kept dull, in case somebody looks over a shoulder */
function evil(more) {
  const wait = k => Math.max(0, Math.ceil((v.ready[k] - serverNow()) / 1000)), l = [], add = (a, k, word, tip) => { const s = k ? wait(k) : 0; l.push(btn(a, T(word), s ? T('waitS', { n: s }) : tip, s, 'evil')); };
  const f = people.find(f => live(f) && !v.out[f.seat] && gap(f, my.x, my.y) < E.HARM.blowReach - 0.15 && Math.abs(wrap(Math.atan2(my.x - f.x, my.y - f.y) - f.a)) > 1.25); if (f) add({ type: 'blow', target: f.seat }, 'blow', 'doBlow', T('blowTip', { name: name(f.seat) }));
  const near = z => gap(z, my.x, my.y) < K.PLACES[z.place].r - 0.1; if (v.breaks && v.props.some(near)) add({ type: 'wipe' }, 'wipe', 'doBreak', T('breakTip')); else if (v.breaks && scent.some(([x, y]) => gap({ x, y }, my.x, my.y) < 1.5)) add({ type: 'wipe' }, 'wipe', 'doBreak', T('secretTip')); else if (v.breaks && v.done.some(near)) add({ type: 'wipe' }, 'wipe', 'doWipe', T('wipeTip'));
  if (v.lies && Object.keys(K.TASKS).some(k => K.TASKS[k].steps[0] !== 'open' && !K.TASKS[k].like && K.TASKS[k].on.some(id => here(id) && !v.done.some(z => z.place === id)))) add({ type: 'lie' }, 'lie', 'doLie', T('lieTip'));
  if (!v.burnt && gap(P.burner, my.x, my.y) < P.burner.r - 0.1) add({ type: 'burn' }, null, 'doBurn', T('burnTip')); add({ type: 'call' }, 'call', 'doCall', T('callTip')); return `<div class="harm">${more}${l.join('')}</div>`;
}
const show = h => { if (h !== doKey) { doKey = h; $('do').innerHTML = h; } };
/* a word of help the first times */
const told = {}; const once = (k, text, ms) => { if (!told[k]) { told[k] = 1; say(text, ms); } };
function hints() {
  if (!v || !v.hunting || scene || me === null || v.haunted || v.sniff || now() < doorBusy || now() < sayUntil) return; const t = now() - Math.max(phaseAt, doorBusy, takenAt);
  if (!v.task.story) { if (t > 26000) once('s', T('helpSeek'), 7500); return; }
  const z = mineNow().find(z => gap(z, my.x, my.y) < 3.4), c = z && K.STORIES[v.task.story].parts[v.task.part].indexOf(K.like(z.task)) + 1, note = c ? 'note_' + v.task.story + '_' + (v.task.part + 1) + '_' + c : ''; if (note && W[note]) once(note, T(note), 5500);      // what this person of the house did here
  if (t > 9000) once('a', T('first1'), 6000); if (t > 18000) once('b', T('first2'), 6000); if (v.task.waits) once('w' + v.watch, T('taskWait2'), 6000); if (v.task.carries) once('c', T('carrying'), 6000);
  if (!v.out[me] && stuck()) { if (!litSince) litSince = now(); else if (now() - litSince > 2600) { litSince = now() + 9000; once('l', T('needLight'), 5500); } } else if (litSince < now()) litSince = 0;
}

/* ---- the step under your hands. `at` is the place of your own sign while you stand before it, `held` a quiet step that is going well just now */
let at = '', held = null, padShut = -1e9, rubAt = 0;
const pad = createPad({ el: $('pad'), now, still: reduce, words: k => (W[k] ? T(k) : ''), onShut: () => { padShut = now(); },
  onPart: j => { jolt(20); act({ type: 'touch', place: j.place }); }, onRough: j => { jolt(70); sound.scrape(null, 0.8); act({ type: 'touch', place: j.place, rough: true }); },
  onRub: j => { if (now() - rubAt < 650) return; rubAt = now(); if (j.hand === 'wipe' || j.hand === 'cover') sound.rustle(null, 0.16); else if (j.hand === 'turn' || j.hand === 'pull') sound.scrape(null, 0.14); },
  onPing: (j, i) => (PING[j.set] || PING.paper)(i), onMiss: () => { jolt(35); sound.scrape(null, 0.3); } });
/* what the things of the little games sound like. Only this phone hears them */
const PING = { drum: () => sound.drum(null, 0.7), wood: () => sound.knock(null, 1, 0.8), bell: i => (pad.job.hand === 'echo' ? sound.bell(null, 0.8) : sound.pluck([6, 7, 9, 10][i], null, 0.8)), string: i => sound.pluck([1, 3, 4, 7][i], null, 0.8), stone: i => sound.pluck([6, 8, 9, 10][i], null, 0.6), bead: i => { sound.clap(null, 0.5); sound.pluck([3, 4, 6, 7][i], null, 0.25); }, tablet: i => { sound.flare(null, 0.4); sound.pluck([0, 1, 3, 4][i], null, 0.5); }, hole: i => sound.pluck([5, 6, 8, 9][i], null, 0.6), paper: () => sound.creak(null, 0.35) };
function byHand(place, task) { const hand = K.TASKS[task].hand; if (!hand) { jolt(40); return act({ type: 'touch', place }); } setRaise(false); sound.rustle(null, 0.3); pad.open({ task, hand, place, set: K.TASKS[task].set }); }
const slip = k => { say(T(k), 2600, true); $('say').classList.add('slip'); sound.scrape(null, 0.35); jolt(40); };
const pictures = {}, picOf = (task, step) => { const k = ICON(task, step) + crew[me].color; return pictures[k] || (pictures[k] = signPicture(ICON(task, step), crew[me].color)); };
function working() {
  const free = !!v && phase === 'search' && !scene && me !== null && !v.out[me] && !v.sniff && !(v.errand && v.errand.ask), z = free ? mineNow().find(z => { const id = placeOf(z.task, z.x, z.y); return id && gap(z, my.x, my.y) < K.PLACES[id].r; }) : null, id = z ? placeOf(z.task, z.x, z.y) : '';
  if (id !== at) { at = id; setTask(); }
  if (pad.on) { if (z) pad.seen = now(); if (!free || !here(pad.job.place, -0.05) || now() - pad.seen > 1500) pad.shut(); else pad.step(z ? z.p : 0); }
  const verb = z && K.TASKS[z.task].steps[z.step], hold = !!verb && !['open', 'strike', 'reach'].includes(verb), a = z ? toward(z) : 0, pose = hold && (verb === 'still' ? my.walk < 0.05 : verb === 'raise' ? raised && a < 0.6 : verb === 'back' ? a > 2.3 : !raised && a < 0.35);
  if (!free) held = null; else if (pose) { if (!held || held.id !== z.id) held = { id: z.id, x: z.x, y: z.y, r: K.PLACES[id].r, verb, since: now() }; held.last = now(); held.p = z.p; }
  else if (held && now() - held.last > 300) { const h = held, gone = gap(h, my.x, my.y) >= h.r; held = null; if ((z && z.id === h.id || gone) && h.last - h.since > 900 && h.p > 0.05) slip(gone ? 'slip_far' : 'slip_' + h.verb); }
  const el = $('work'), on = hold && a > 0.45 && (pose || z.p > 0.02); if (el.hidden === !!on) el.hidden = !on; if (on) { el.classList.toggle('stop', !pose); $('workring').style.strokeDashoffset = String(1 - z.p); const src = picOf(z.task, z.step), im = el.querySelector('img'); if (im.src !== src) im.src = src; }      // the ring on the thing itself is out of sight, as when you have your back to it
}
/* something in both hands: whoever hurries spills it. `spilt` is how near that is, 0 to 1; the gauge shows it */
let spilt = 0, spiltAt = 0;
function carrying(dt) {
  const e = v && phase === 'search' && !scene && me !== null && !v.out[me] && v.errand, what = e && e.step && e.at ? K.TASKS[e.task].carry : '', el = $('carry'); if (el.hidden === !!what) el.hidden = !what; if (!what) { spilt = 0; return; }
  spilt = clamp(spilt + dt * (my.walk > 0.72 ? (my.walk - 0.6) * 1.9 : -0.9), 0, 1); el.style.setProperty('--p', spilt.toFixed(3)); el.classList.toggle('near', spilt > 0.45); const w = T(spilt > 0.45 ? 'carrySlow' : 'carry_' + what); if (el._w !== w) { el._w = w; el.querySelector('span').textContent = w; } if (el._i !== what) { el._i = what; el.querySelector('img').src = picOf(e.task, e.step); }
  if (spilt >= 1 && now() - spiltAt > 2500) { spiltAt = now(); spilt = 0; act({ type: 'spill' }); }
}
/* the ball of the errand horse_ball, only on the phone of whoever looks for it */
let rolled = 0;
function rolling(dt) {
  if (!ball) return; const e = v && phase === 'search' && me !== null && v.errand && K.TASKS[v.errand.task].steps[0] === 'reach' ? v.errand : null; if (e) { const [x, y] = e.at || K.PLACES[K.TASKS[e.task].on[0]].at; ball.set({ x, y }); } else ball.set(null);
  const d = ball.step(dt); if (d && (rolled += d) > 0.55) { rolled = 0; sound.knock(ball.p, 1, 0.22); }
}
/* a step is done: for a moment there is nothing but that, and then the next one */
function stamp(late) {
  pad.shut(); held = null; stampUntil = now() + late + 1700; setTimeout(() => { if (phase !== 'search' || scene) return; task(['', clock(left())], T(v.task.done ? 'taskDone' : v.task.waits ? 'taskWait' : 'nextOne')); jolt(30); const el = $('stamp'); el.hidden = true; void el.offsetWidth; el.hidden = false; }, late); setTimeout(() => { $('stamp').hidden = true; stampUntil = 0; setTask(); }, late + 1700);
}
/* a finger on the thing itself: it works like the button, or says what is missing */
function tapped(x, y) {
  if (!ownThing(x, y)) opens(x, y);
}
const onGlass = (x, y, l) => { let best = null, far = 90; for (const q of l) { wv.set(q.x, q.z, -q.y).project(H.camera); if (wv.z > 1) continue; const d = Math.hypot((wv.x + 1) / 2 * innerWidth - x, (1 - wv.y) / 2 * innerHeight - y); if (d < far) { far = d; best = q; } } return best; };
function opens(x, y) {
  if (!v || phase !== 'search' || scene || v.sniff || v.errand && v.errand.ask || pad.on || now() < doorBusy) return; const q = onGlass(x, y, usable()); if (!q) return;
  if (q.way ? nearHatch() !== q.way : !here(q.id)) { sound.knock(null, 1, 0.15); return say(T('closer'), 1800, true); } if (q.way) climb(q.way); else act({ type: 'touch', place: q.id });
}
function ownThing(x, y) {
  const e = v && v.errand; if (!e || phase !== 'search' || scene || me === null || v.out[me] || v.sniff || e.ask || pad.on || now() < doorBusy) return false; const t = K.TASKS[e.task], verb = t.steps[e.step];
  const l = (verb === 'open' ? CLOSETS.filter(id => !v.opened.includes(id)) : t.prop ? v.props.filter(q => q.prop === K.like(e.task)).map(q => q.place) : spotsNow(e)).filter(id => K.PLACES[id].region === region() && gap({ x: K.PLACES[id].at[0], y: K.PLACES[id].at[1] }, my.x, my.y) < 7);
  const q = onGlass(x, y, l.map(id => ({ id, x: K.PLACES[id].at[0], y: K.PLACES[id].at[1], z: K.PLACES[id].at[2] }))), best = q && q.id; if (!best) return false;
  if (!here(best)) { sound.knock(null, 1, 0.15); say(T('closer'), 1800, true); return true; } if (verb === 'open') { act({ type: 'touch', place: best }); return true; } if (verb !== 'strike') { say(verbLine(e.task, verb, e.step), 3200, true); return true; }
  const z = mineNow().find(z => placeOf(z.task, z.x, z.y) === best); if (z) byHand(best, z.task); return true;
}

/* the thing of the clue makes itself heard, once somebody has looked for it long enough */
const SOUNDS = { son: a => sound.breath(a, 1), cook: a => sound.clap(a, 0.5), porter: a => sound.bell(a, 0.8), lady: a => sound.rustle(a, 1), nanny: a => sound.creak(a, 0.9), maid: a => { for (const i of [0, 1, 2]) setTimeout(() => sound.pluck(9, a, 0.35), i * 700); }, carpenter: a => sound.knock(a, 3, 0.9), clerk: a => { for (const i of [0, 1, 2, 3]) setTimeout(() => sound.clap(a, 0.4), i * 330); }, stagehand: a => sound.drum(a, 0.6), doctor: a => sound.breath(a, 1),
  seeds_boy: a => sound.rustle(a, 0.9), seeds_nanny: a => sound.creak(a, 0.9), seeds_cook: a => sound.clap(a, 0.4), seeds_steward: a => sound.rustle(a, 1), seeds_sweeper: a => { for (const i of [0, 1, 2]) setTimeout(() => sound.rustle(a, 0.8), i * 800); }, seeds_daughter: a => sound.scrape(a, 0.7), seeds_gatekeeper: a => { for (const i of [0, 1]) setTimeout(() => sound.pluck(9, a, 0.35), i * 900); }, seeds_brother: a => { sound.clap(a, 0.5); setTimeout(() => sound.clap(a, 0.3), 650); }, seeds_mother: a => sound.bell(a, 0.4), seeds_laundress: a => { for (const i of [0, 1, 2]) setTimeout(() => sound.pluck(8, a, 0.3), i * 500); } };
function calling() { if (!calls || scene || !v.task || !v.task.clue || v.sniff || now() < callAt) return; callAt = now() + 6500; SOUNDS[v.task.clue]({ x: calls[0], y: calls[1] }); }

/* ---------------------------------------------------------------- small wrong things, on this phone only */
let spookSeen = 0;
/* somewhere at the edge of what you see, as far off as the room allows, with nothing in between */
function corner(eye) {
  let best = null, far = 3.3; for (let i = 0; i < 40; i++) {
    const a = cam.yaw + (Math.random() < 0.5 ? -1 : 1) * rnd(0.34, 0.85), d = rnd(3.4, 12), at = k => [eye.x + Math.sin(a) * k, eye.y + Math.cos(a) * k]; if (d <= far || !H.standable(...at(d))) continue;
    let free = true; for (let k = 0.6; k < d && free; k += 0.25) free = H.standable(...at(k)); if (free) { best = at(d); far = d; }
  } return best;
}
function oddities(eye) {
  if (spook.on && !scene && !(director && director.busy)) {                       // it is gone as soon as you look straight at it, or come nearer
    const a = toward(spook), d = gap(spook, eye.x, eye.y); if (a < 0.20) spookSeen += 1; if (spookSeen > 14 || d < spook.shy || now() > spook.until) { spook.on = false; if (spookSeen > 14) { sound.breath({ side: Math.random() < 0.5 ? -1 : 1 }, 0.35); } drawList(); }
  }
  if (scene || !v || me === null || director && director.busy || now() < nextOdd || !['search', 'alone'].includes(phase)) return; nextOdd = now() + rnd(26000, 48000);
  const side = Math.random() < 0.5 ? -1 : 1, behind = { x: my.x - Math.sin(cam.yaw) * 1.6, y: my.y - Math.cos(cam.yaw) * 1.6 }, pickOne = Math.floor(rnd(0, 7));
  if (v.out[me]) return void (Math.random() < 0.6 ? sound.whisper({ side }, 0.7, 10) : sound.breath({ side }, 0.8));
  if (pickOne === 0) sound.knock({ side }, 2, 0.8); else if (pickOne === 1) sound.scrape(behind, 0.9); else if (pickOne === 2) { gutter = now(); sound.puff({ side }, 0.25); } else if (pickOne === 3) sound.whisper({ side }, 0.35, 6); else if (pickOne === 4) { if (E.regionOf(eye) === 'stage') sound.lid({ x: 9.3 * side, y: 9.6 }, 1.6); else sound.lid({ side }, 0.6); }
  else { const spots = [[-9, 7], [9.2, 7.6], [-3.1, 9.3], [3.1, 9.3], [-9.4, -8.5], [9.4, -8.5], [0, 6], [-9.3, 0], [9.3, 0]].filter(([x, y]) => { const d = Math.hypot(x - eye.x, y - eye.y), a = toward({ x, y }); return d > 6.5 && d < 14 && a > 0.32 && a < 1.0; }); if (E.regionOf(eye) !== 'stage') { spots.length = 0; const q = corner(eye); if (q) spots.push(q); } if (spots.length) { const [x, y] = spots[Math.floor(rnd(0, spots.length))]; spook.put(x, y, H.floorZ(x, y), Math.atan2(eye.x - x, eye.y - y), 1); spook.until = now() + 9000; spook.shy = Math.min(5, gap(spook, eye.x, eye.y) - 1); spookSeen = 0; drawList(); } else nextOdd = now() + 3000; }
}

/* ---------------------------------------------------------------- the big moments. A scene is a function of the milliseconds since it began. */
let scene = null, sceneAt = 0, cues = [], peeking = false, frozen = null; const sceneTime = () => (frozen === null ? now() - sceneAt : Math.min(frozen, now() - sceneAt));      // frozen: tests stop a moment to take its picture
function play(f) { pad.shut(); if (catching) catching(); if (peeking) unpeek(); scene = f; sceneAt = now(); cues = []; show(''); task('', ''); help(); $('life').hidden = $('aim').hidden = true; }
const cue = (ms, t, f) => { if (t >= ms && !cues.includes(ms)) { cues.push(ms); f(); } };
const black = x => { H.post.uBlack.value = x; }, ahead = d => ({ x: my.x + Math.sin(cam.yaw) * d, y: my.y + Math.cos(cam.yaw) * d });
let peekFov = 0; const unpeek = () => { if (peeking && box) { box.close(); if (peekFov) cam.fov = peekFov; } peekFov = 0; peeking = false; if (H && H.room) H.room.group.visible = true; body.classList.remove('peek'); };
function endScene() { if (catching) catching(); scene = null; unpeek(); words(); black(0); LIGHT.murder.value = 0; LIGHT.lamp.value[1].w = 0; front.on = false; spook.on = false; quiet(false); my.still = my.sit = false; drawList(); H.dropLit(); setTask(); life(); }
function face(d = 0.62) { const a = ahead(d); spook.put(a.x, a.y, my.z + EYE - 1.60 - my.low, cam.yaw + Math.PI, 2); spook.on = true; drawList(); LIGHT.lamp.value[1].set(a.x - Math.sin(cam.yaw) * 0.45, my.z + 0.95, -(a.y - Math.cos(cam.yaw) * 0.45), 0.9); }

/* You put your head into a closet. What is in there is drawn from tonight's pool (scares.js); most of the time it is nothing. A shock is preceded by silence. */
let dull = 0, looks = 0; const unsearched = () => CLOSETS.filter(id => !v.opened.includes(id)).length;
/* the closets of the other rooms (haunts.js LOOKS). Only this phone knows of them: nothing is hidden there for an errand, they open once, and the ghost hears nothing */
const looked = new Set();
function cupboard() { const p = { x: my.x, y: my.y }, k = K.area(E.regionOf(p), p.x, p.y); return Q.LOOKS.find(l => { if (l.room !== k || looked.has(l.id)) return false; const q = H.room && H.room.part(l.at); return !!q && Math.hypot(q.at.x - my.x, -q.at.z - my.y) < l.r && toward({ x: q.at.x, y: -q.at.z }) < (l.type === 'hole' ? 1.3 : 0.9); }) || null; }
function lookInto(id) { const l = Q.LOOKS.find(q => q.id === id); if (!l || looked.has(id) || scene) return; looked.add(id); if (H.room && l.set) H.room.set(l.set, 'open', 700); peek(id, null, false, l.type, l.type !== 'hole' ? null : S.rand(S.mix(v.seed, id, me))() < 0.7 && (soft || quietFor() > S.LOUD_GAP) ? 'eye' : 'far'); }
const met = new Set();                                                           // what this phone has found in closets tonight: nothing that frightens comes twice
function peek(place, prop, mine, as = null, only = null) {
  const type = as || (place.startsWith('chest') ? 'chest' : place.startsWith('robes') ? 'robes' : 'judge'), kind = only || prop || S.inside(v.seed, place, looks++, { quiet: soft ? 0 : quietFor(), dull, met }), loud = !soft && (only ? !!box.hit(only) : !prop && S.INSIDE[kind].loud), hit = 1100 + box.hit(kind) * 1000, end = 1100 + box.length(kind) * 1000, side = Math.random() < 0.5 ? -1 : 1, X = filmSounds(sound), yaw = cam.yaw, wide = cam.fov;
  if (kind !== 'nothing') met.add(kind); dull = loud ? 0 : dull + 1; if (type === 'hole') sound.rustle(null, 0.4); else { sound.rustle(null, type === 'robes' || type === 'judge' ? 1.1 : 0.3); if (type === 'chest' || type === 'cupboard') { sound.lid && sound.lid(null, 0.7); sound.creak(null, 0.6); } } if (director) director.rest(9000);
  let out = false; const back = () => { if (out) { cam.yaw = yaw; cam.fov = wide; } }, c1 = x => clamp(x, 0, 1);
  play((t, dt, clockT) => {
    if (t < 180) return black(t / 180); const u = t - 180, s = u / 1000, i = s - 1.1; if (v.sniff && out) { back(); return endScene(); }
    if (!peeking && !out) { peeking = true; peekFov = wide; if (H.room && type !== 'hole') H.room.group.visible = false;      // or a wall that is nearer than the closet stands in front of it
      const p = type === 'hole' && H.room && H.room.part(K.PLACES[place] ? place : 'master.peephole.rim'); body.classList.add('peek'); box.open(type, kind, { seed: v.seed % 1000, room: p ? { x: p.at.x - 0.16, y: p.at.y, z: p.at.z, yaw: -Math.PI / 2, floor: H.floorZ(p.at.x - 1, -p.at.z) } : null }); drawList(); my.still = true; }
    /* there was nothing in it. You take your head out, and turn round */
    if (kind === 'behind' && i > 1.55 && !out) { out = true; unpeek(); body.classList.add('peek'); drawList(); my.still = true; }
    if (out) { const a = c1((i - 1.62) / 0.50), k = a * a * (3 - 2 * a), h = i - box.hit('behind'), n = Math.sin(u * 0.041) * 0.6 + Math.sin(u * 0.067) * 0.4; cam.yaw = wrap(yaw + side * Math.PI * k + (h > 0 ? 0.008 * n : 0)); cam.pitch = h > 0 ? 0.006 * n : 0; cam.vy = cam.vp = 0; cam.fov = lerp(wide, Math.min(wide, 66), k);
      if (k > 0.45) { const d = 0.54 - 0.08 * c1(h / 0.4), x = my.x + Math.sin(yaw + Math.PI) * d, y = my.y + Math.cos(yaw + Math.PI) * d; if (!spook.on) { spook.on = true; spook.put(x, y, my.z + EYE - 1.60 - my.low, yaw, 2); drawList(); } spook.put(x, y, my.z + EYE - 1.60 - my.low, yaw, 2); spook.strain(c1(h / 0.22), 0.8 * c1((h - 0.15) / 0.6)); LIGHT.lamp.value[1].set(my.x + Math.sin(yaw + Math.PI) * 0.12, my.z + 1.0, -(my.y + Math.cos(yaw + Math.PI) * 0.12), 0.8); }
    } else { cam.fov = box.fov(H.camera.aspect); box.step(H.camera, s, clockT); }
    black(c1(Math.max(1 - s / 0.25, i > 1.35 && kind === 'behind' ? (out ? 1 - (i - 1.58) / 0.12 : (i - 1.38) / 0.14) : 0, (u - end + (loud ? 60 : 260)) / (loud ? 60 : 260))));
    if (loud) { cue(500, u, () => sound.silence(0.5)); cue(hit - 700, u, () => { sound.silence(0.02); sound.heart(0); }); cue(hit, u, () => { shock(1, 0); X.scream(1.2); X.boom(1); }); if (u > hit) H.post.uFear.value = 1; }
    if (kind === 'who' || kind === 'gone') { const d = kind === 'who' ? [900, 1850] : [1200]; d.forEach(m => cue(1100 + m, u, () => sound.puff({ side: 0.4 }, 0.7))); cue(1100 + 1450, u, () => sound.breath({ side: kind === 'who' ? 0 : side }, 0.7)); }
    else if (kind === 'back') { cue(2200, u, () => sound.silence(0.3)); cue(2500, u, () => sound.creak({ side: 0 }, 0.25)); cue(3300, u, () => sound.puff({ side: 0.4 }, 0.9)); } else if (kind === 'splinters') cue(1150, u, () => sound.shatter({ side: 0 }, 0.5)); else if (kind === 'behind') cue(1100 + 1300, u, () => sound.rustle({ behind: 0.5, side }, 0.5));
    cue(end, u, () => { spook.strain(0, 0); back(); endScene(); if (!only) say(T(prop === 'splinters' ? 'splinters' : prop ? (mine ? 'foundMine' : 'foundOther') : searching() && unsearched() ? 'emptyLeft' : 'empty', { n: unsearched() }), prop === 'splinters' ? 4500 : 2600); });
  });
}
/* ---------------------------------------------------------------- the opening: the way in and the shadow play on the old stage (opening.js) */
let theatre, yardFront, film = null; const Y = window.TooManyTale; Y.join(W, L);
const FROM = [[-0.45, -9.2], [0.45, -9.2], [-1.3, -9.7], [1.3, -9.7], [-0.45, -10.2], [0.45, -10.2], [-2.1, -9.4], [2.1, -9.4]];              // where everybody stands when the last picture of the opening fades
const others = () => v.names.map((_, i) => i).filter(i => i !== me && !v.away[i]).slice(0, 3);
function tale(from) {
  const mine = me === null ? 0 : me, X = filmSounds(sound), o = others(), show = l => { H.live.length = 0; l.forEach(s => { if (s) H.live.push(s); }); }; X.soft = soft; quiet(true); if (ghost.on) ghost.hide(); door.shut = false;
  const bill = createPlaybill({ t: T, onSkip: () => act({ type: 'skip' }) });
  film = createOpening({ H, theatre, bill, t: T, gate, people: people.filter(f => !v.away[f.seat]).slice(0, 3), front: yardFront, hand, scenes: show, extras: () => [about && about.sc, incense && incense.sc, hearth && hearth.sc], colours: puppets(crew[mine].color, o.map(i => crew[i].color)), which: T('which'), players: v.n, night: v.options.level || 0, soft, watching: me === null, wait: Y.wait,
    from, score: player(openingScore(sound, X, v.names.map((_, i) => 4.5 + i * 0.3).concat(6.2))), seen: () => { if (me !== null && phase === 'tale') act({ type: 'skip' }); } });
  film.X = X; play(() => { bill.skip(v.skipped && me !== null ? v.skipped.map((x, i) => x || v.away[i]) : null, me !== null && v.skipped && v.skipped[me]); if (!film.step()) begin(); });
}
/* the film is over, and every lamp goes out */
function begin() {
  film.stop(); film.X.hush(); film = null; gate.lamps.forEach(l => { l.v = l.to = 1; }); const [x, y] = FROM[me || 0]; my.x = x; my.y = y; cam.yaw = 0; endScene(); sound.mood(0.5, 1, 1.5); sleep();
}
/* They sat down together, and each of them wakes up somewhere else (engine.js WAKE). It stays dark until the house has let them go, and until this phone has the room and its pictures: the place is taken up early, so that they are fetched. A phone without the other rooms wakes up in the courtyard.
   to: where a page that has been loaded again was before; it only waits for the rooms, and nothing is said */
let asleep = false;
function sleep(to = null) {
  let up = 0, at = ''; const far = q => q.y > 10.3 || q.x > 9.9; asleep = true; quiet(true); shutGate();
  const lie = q => { const k = [q.x, q.y].join(); if (k === at) return; at = k; my.x = q.x; my.y = q.y; my.vx = my.vy = 0; my.glide = null; cam.yaw = q.a || 0; cam.pitch = 0; };
  play(t => {
    my.still = true; const q = to || me !== null && v.start || null, there = !q || !far(q) || loaded; if (q && there && !up) lie(q); black(up ? 1 - clamp((now() - up) / 1500, 0, 1) : 1);
    if (to) cue(300, t, () => words(T('wakeAgain'))); else { cue(300, t, () => { words(T('wake_1')); sound.puff(null, 0.9); }); cue(2700, t, () => { words(T('wake_1'), T('wake_2')); sound.breath({ side: 0.6 }, 0.6); }); cue(9000, t, () => words(T('wake_1'), T('wake_2'), T('wake_3'))); }
    if (!up && phase !== 'dark' && t > (to ? 600 : 5400) && (there && !(H.room && H.room.waiting && t < 20000) || t > E.WAKE.again)) { if (!there) { const [x, y] = FROM[me || 0]; lie({ x, y }); } up = now(); words(); asleep = false; if (!to) sound.creak({ side: -0.5 }, 0.5); }
    if (up && now() - up > 1500) { endScene(); story(); }
  });
}
const shutGate = () => { door.shut = true; if (gate) gate.to = gate.open = 0; };

/* ---------------------------------------------------------------- how it ends, and what really happened */
const list = a => a.map(name).join(zh() ? '、' : ', ');
function verdict() {
  const r = v.result, bad = r.haunted.filter(i => !r.left.includes(i)), home = me !== null && !r.left.includes(me);
  const [title, line] = bad.length ? [T('endMany'), T('endManyLine', { name: [...(bad.includes(me) ? [zh() ? '你' : 'You'] : []), ...bad.filter(i => i !== me).map(name)].join(zh() ? '、' : ', ') })] : r.why === 'both' ? [T('endBoth'), T('endBothLine')] : r.why === 'time' ? [T('endTime'), T('endTimeLine')] : r.left.length ? [me === null || home ? T('endSome') : T('endStay'), T('endSomeLine', { name: list(r.left) })] : [T('endWon'), T('endWonLine', { n: v.away.filter(x => !x).length })];
  return { title, line };
}
/* What this phone sees of the end, and then the truth on the old stage (endings.js). what: only for the test page */
let closing = null;
/* what a scene that takes over the whole phone may use: the endings, and the punishments (result: null, the night still runs) */
const sceneTools = (result, bill, X) => ({ H, theatre, bill, S: sound, X, t: T, gate, people, spook, front: yardFront, hand, scenes: l => { H.live.length = 0; l.forEach(s => { if (s) H.live.push(s); }); }, here: v.names.map((_, i) => i).filter(i => !v.away[i]), me, names: v.names.map((_, i) => name(i)), leathers: crew.map(c => leather(c.color)), result, soft, green: i => { green[i] = now() + 1200; }, dark: on => { darkUntil = on ? now() + 60000 : 0; } });
function finale(r, done, what) {
  const X = filmSounds(sound), bill = createPlaybill({ t: T, onSkip: () => closing && closing.skip() }); X.soft = soft; quiet(true); door.shut = false; front.on = spook.on = false; H.post.uBlack.value = 0;
  closing = createEnding(sceneTools(r, bill, X), what);
  play(t => { if (t > 1500) bill.skip([], false); if (!closing.step()) { closing.stop(); X.hush(); scene = null; closing = null; black(1); done(); } });
}
/* the last page (lastpage.js): the reveal, then everything to talk over. d: a night that this phone has kept. stage: whether the old stage can play it once more */
let page = null; const again = async () => { const y = body.scrollTop; $('end').hidden = true; body.classList.remove('ending', 'lp'); H.run(); await new Promise(done => finale(v.result, done)); H.stop(); $('end').hidden = false; body.classList.add('ending', 'lp'); sound.setOn(false); body.scrollTop = y; };
function lastPage(d, { reveal, stage, shown }) {
  const own = k => T(k + (d.tale === 'master' ? '' : '_' + d.tale)), wearing = i => WEAR.outfit(d.outfits[i], d.n < 5), h = d.me === null || d.away[d.me] ? null : d.r.how[d.me], home = h && d.r.out[d.me], whole = ['home', 'lost'].includes(E.ENDS[h]);
  page = createLastPage({ el: $('verdict'), d, t: T, zh, wear: wearing, word: i => T(wearing(i).word), now: serverNow, reveal, stage: stage ? again : null, shown, pieces: N.PIECES, paper: k => `<b>${esc(T('paper_' + N.KINDS[d.tale][k - 1]))}</b>${esc(T('paper_' + d.tale + '_' + k))}`,
    mine: () => (h ? T('mine_' + h) + (whole ? '' : (zh() ? '' : ' ') + T(home ? 'mine_home' : 'mine_stay')) : ''), closing: () => [`${own('plot_end')} ${own('plot_end2')}${d.tale === 'seeds' ? ' ' + T('plot_end3_seeds') : ''}`, ...(d.me === null || !d.task ? [] : [lastLine(T, d.task)])] });
}
async function theEnd(replay) {
  over = true; body.classList.add('idle'); task('', ''); quiet(true); sound.heart(0); show(''); const r = v.result, w = verdict(); if (ghost && ghost.on) ghost.hide(); $('life').hidden = $('aim').hidden = $('hold').hidden = true; if (film) { film.stop(); film.X.hush(); film = null; }
  const d = nightOf(v, me, game.room.code); keep(d); mute(false); shutBook(); black(0); body.classList.add('ending', 'idle'); $('end').hidden = false; sound.setOn(false); H.stop();      // nobody sees the house now, and the page may stay open for long
  lastPage(d, { reveal: true, stage: !replay, shown: () => window.PGFinish.show($('fin'), { game, title: w.title, together: { won: r.won, line: w.line }, quiet: true }) });
}
/* The server has forgotten the room (it was started again, or everybody has been away for long): the phone still has the page */
window.PGKeep = code => (kept(code) ? '../toomany/?night=' + encodeURIComponent(code) : null);
function oldNight(d) { over = true; $('front').hidden = true; body.classList.add('ending', 'idle'); $('end').hidden = false; lastPage(d, { reveal: false, stage: false, shown: () => { $('fin').innerHTML = `<p style="text-align:center">${esc(T('lp_kept'))}</p><a class="btn main" style="width:100%" href="../../lobby/?game=toomany">${esc(T('lp_lobby'))}</a>`; } }); }

/* ---------------------------------------------------------------- every change that comes from the server */
let doorBusy = 0, stampUntil = 0, pv = null, toldOut = false;      // toldOut: this phone has said once what a dark lantern means
/* the words for a step: of this errand and this step of it, or of the errand, or of the kind of step */
const verbLine = (task, verb, step) => { const k = 'verb_' + verb + '_' + task; return T(step && W[k + '_' + step] ? k + '_' + step : W[k] ? k : 'verb_' + verb, { thing: T('thing_' + task) }); };
const btnWord = (task, step) => { const k = 'btn_strike_' + task; return step && W[k + '_' + step] ? k + '_' + step : W[k] ? k : 'btn_strike'; };
/* one instruction at a time: while you look for a thing its name and where it is, and as soon as you stand before it what to do there */
function setTask() {
  if (scene || !v || over || now() < stampUntil && phase === 'search') return; if (now() < doorBusy) return task('', ''); if (phase === 'gate') return task('', T('gateTask'), T('gateRule')); const short = left() < 60000, top = [T('watch_' + v.watch), clock(left()), short];
  if (phase === 'home') return task(['', clock(left()), short], T('homeTask'), T('homeRule')); if (phase === 'choice') return task(['', clock(left()), left() < 10000], T('gate_prompt'), me === null ? '' : v.haunted ? T(v.kin ? 'gate_kin' : 'gate_lone') : T(v.task && !v.task.done ? 'gate_unfinished' : 'gate_ready')); if (phase !== 'search' || me === null || !v.task) return task('', ''); 
  if (!v.task.story) return task(top, v.task.clue ? T('clue_' + v.task.clue) : T('seekTask'), room ? T('seekWhere', { place: T('area_' + room) }) : T('seekTask'));
  { const all = K.STORIES[v.task.story].parts.flat().length; if (v.errand) top[0] = T('noteStep', { n: Math.min(all, all - v.task.left + 1), of: all }); }
  const e = v.errand; if (!e) return task(top, T(v.task.done ? 'taskDone' : 'taskWait'), T(v.task.done ? 'taskDone2' : 'taskWait2')); let main = '', small = []; { const t = K.TASKS[e.task], verb = t.steps[e.step], how = verbLine(e.task, verb, e.step), it = T('thing_' + e.task), cut = zh() ? how.indexOf('。') + 1 : how.indexOf('. ') + 1; if (verb === 'open') { main = T('find', { thing: it }); small = [T('seek')]; } else if (t.prop || at || e.at) { main = cut ? how.slice(0, cut).trim() : how; small = [e.until ? T('hurry', { n: Math.max(0, Math.ceil((e.until - serverNow()) / 1000)) }) : cut ? how.slice(cut).trim() : '']; } else { main = T(v.task.story && K.STORIES[v.task.story].parts[v.task.part].indexOf(K.like(e.task)) === 0 ? 'findFirst' : 'find', { thing: it }); small = [T('where_' + e.task)]; } }      // first: the story has just named another thing, which comes later
  task(top, main, ...small);                                                      // the same for somebody who is no longer human: what they want now stands in the notebook, on the second page
}
let toldPart = '', takenAt = 0;
function story() {                                                                // the clue, then what one's task is about, said when a new part of it begins
  if (!v || phase !== 'search' || me === null || !v.task || v.task.waits || v.task.done || scene || film || asleep) return; const t = v.task, k = t.story ? t.story + '_' + (t.part + 1) : t.clue; if (!k || k === toldPart) return;
  if (!t.story && !toldPart) { toldPart = k; return; }      // the first clue already stands at the top
  const first = !toldPart, taken = !!t.story && !toldPart.startsWith(t.story + '_'), gone = !t.story && !first; toldPart = k; if (taken) { takenAt = now(); say(T('taskYours'), 2800); sound.seal(null, 1); } if (gone) say(T('seekGone'), 3600);
  setTimeout(() => { if (phase === 'search' && !scene && toldPart === k) say(T((t.story ? 'story_' : 'clue_') + k), 7500); }, taken ? 3200 : gone ? 4000 : first && !t.story ? 1800 : 7500);
}
const mute = on => { if (window.RoomShell && RoomShell.secret) RoomShell.secret(on); };
function enter(p, first) {                                                        // a new part of the night. first: this phone comes in half way
  const was = phase; phase = p; phaseAt = now(); mute(p !== 'book');      // no laughing animals from the waiting room while the night runs
  nextOdd = Math.max(nextOdd, now() + 25000);
  if (p !== 'gate' && p !== 'book' && !was) { door.shut = p !== 'tale'; gate.open = gate.to = p === 'tale' ? 1 : 0; gate.lamps.forEach(l => { l.to = 1; }); }
  if (p === 'gate' && was === 'book') { shutBook(); body.classList.remove('idle'); learn = 0; learnAt = 0; from = null; }
  if (p === 'tale') { shutBook(); body.classList.remove('idle'); learn = 0; learnAt = 0; from = null; const gone = (serverNow() - (v.began || serverNow())) / 1000, start = v.options.level ? FILM.SHORT : 0; tale(start + (gone > 2 ? gone : 0)); }
  if (was === 'tale' && film) film.leave();
  if (p === 'dark' && !film) { const at = () => (now() < doorBusy ? setTimeout(at, 100) : ['dark', 'search'].includes(phase) && !film && sleep()); setTimeout(at, 50); }
  if ((p === 'search' || p === 'home') && !was && resume && me !== null) { sleep(resume); } if (was) resume = null;
  if (p === 'search' && me !== null && was !== 'search') { const s = T(v.n > 3 ? 'tonightYou_more' : 'tonightYou', { who: wearName(me) }), at = () => (scene || film || now() < sayUntil + 600 ? setTimeout(at, 500) : phase === 'search' && say(s, 6000)); setTimeout(at, 11500); }
  if (p === 'home') { if (scene) endScene(); door.shut = true; gate.to = gate.open = 0; if (was) { say(T('gate_bell'), 6000); sound.bell({ x: 0, y: -11 }, 2); sound.gong({ x: 0, y: -11 }, 1.6); setTimeout(() => sound.gong({ x: 0, y: -11 }, 1.2), 1600); } drawList();
    people.forEach(f => { if (v.missing[f.seat]) f.hide(); }); if (v.doomed) lose('late', first || !was); else { const l = v.names.map((_, i) => i).filter(i => v.missing[i]); if (l.length && was) setTimeout(() => phase === 'home' && say(T('missing', { name: list(l) }), 7000), 6400); } }
  if (v.doomed && (p === 'choice' || p === 'fall')) { if (!scene) lose('late', true); return; }      // they have lost already, and wait in the dark
  body.classList.toggle('choosing', p === 'choice'); body.classList.toggle('crowd', v.names.length > 4); body.classList.toggle('fate', p === 'fall'); if (p === 'choice') { if (scene) endScene(); gather(); teach(); } else if (lesson) lesson.end(); if (p === 'fall') rise(first || !was); if (p === 'over') { const end = () => { if (losing && !first) return setTimeout(end, 300); if (scene) endScene(); theEnd(first || !was); }; end(); }
}
function refresh(events, first) {
  pv = v; v = game.view(); me = game.watching ? null : game.me; if (!house._ready && v.phase === 'over') return;      // the page was loaded again after the night: it shows the last page and needs no house
  crew = v.names.map((_, i) => ({ color: wear(i).ui, cloth: wear(i).cloth })); soft = v.options.scares === 'soft';
  if (!people.length) { let slot = 1; people = v.names.map((_, i) => i).filter(i => i !== me).map(i => { const f = figure(slot++); f.seat = i; f.free = H.standable; f.solid = H.solid; return f; }); ghost = figure(LAMPS - 1); ghost.free = H.standable; ghost.solid = H.solid; ghost.flicker = false; ghost.seat = -1; gate = gateDoor(v.guests); furnish(v.seed, v.n); }
  if (!bar) bar = createBar(); people.forEach(f => f.dress(v.phase === 'over' ? real(f.seat) : '', ...costume(f.seat)));      // no name over anybody's head before the end
  $('raise').classList.toggle('dead', me !== null && v.out[me]); painted(); story();
  if (v.bar && v.bar.fate === 'stays' && trial && !trial.over) heardMe();
  if (v.phase === 'book' && !first) bookNow(); if (inside && !first && pv && v.fright > pv.fright && v.phase !== 'over') frightened(v.haunted && !pv.haunted); if (v.phase !== phase && inside) enter(v.phase, first);
  if (inside && !over) { for (const e of events || []) event(e); }
  if (heldOff && !v.sniff && !(me !== null && v.out[me])) { say(T('passed'), 3200); const back = d => ({ x: my.x - Math.sin(cam.yaw) * d, y: my.y - Math.cos(cam.yaw) * d }); sound.step(back(3), false, 1.4); setTimeout(() => sound.step(back(5), false, 1.4), 620); } heldOff = !!v.sniff; if (v.flinch && !(pv && pv.flinch === v.flinch)) { flinchAt = now(); setTimeout(() => say(T(v.called ? 'unanswered' : 'flinched'), 4500), scene ? 1500 : 0); } setTask(); life(); help(); if (phase === 'choice' && inside && !scene) { stand(); chips(); } if (v.kin && pv && !pv.kin && phase === 'search') { const tell = () => (scene ? setTimeout(tell, 800) : phase === 'search' && say(T('kin'), 6000)); tell(); } body.classList.toggle('haunted', !!v.haunted);
}
/* ---- what an errand answers (answers.js, answers.json) */
const answers = createAnswers({ book, sound, room: () => H && H.room, soft: () => soft, place: id => K.PLACES[id].at, fright: (vel, kind) => shock(vel, kind), now }), strokes = {};
/* what the rooms do by themselves (../haunts.js, haunting.js). Not while anything else happens to you, nor beside what you came for */
const Q = window.TooManyHaunts, memory = { read() { try { return JSON.parse(localStorage.getItem('toomany.haunts')); } catch { return null; } }, write(o) { try { localStorage.setItem('toomany.haunts', JSON.stringify(o)); } catch { /* then every night is the first */ } } };
const haunting = createHaunting({ pool: Q, answers, part: id => (H && H.room && H.room.part(id)) || null, soft: () => soft, quiet: () => quietFor(), gap: S.LOUD_GAP, memory, now });
function haunted() {
  if (!v || phase !== 'search' || me === null || asleep || film) return; const eye = { x: my.x, y: my.y, yaw: cam.yaw }, busy = mineNow().some(z => gap(z, my.x, my.y) < K.PLACES[placeOf(z.task, z.x, z.y) || 'drum'].r + 0.6);
  const calm = !scene && !v.out[me] && !v.sniff && hush < 0.05 && !spook.on && !busy && !(director && director.busy) && !(live(ghost) && gap(ghost, my.x, my.y) < 8) && quietFor() > 12000 && now() > doorBusy;
  const h = haunting.frame(eye, K.area(E.regionOf(my), my.x, my.y), calm); if (h) { nextOdd = Math.max(nextOdd, now() + h.ms + 9000); if (director) director.rest(h.ms + 8000); if (h.kind === 'loud') moodAt = now() + 2600; }
}
const placeOf = (task, x, y) => K.spotsOf(task).find(id => gap({ x: K.PLACES[id].at[0], y: K.PLACES[id].at[1] }, x, y) < 0.3), ending = t => !!t && t.part === 2 && t.left === 1;
function answering() {
  const holds = z => !['open', 'strike', 'reach'].includes(K.TASKS[z.task].steps[z.step]), z = v && phase === 'search' && !(v.errand && v.errand.ask) ? mineNow().find(holds) : null, place = z && placeOf(z.task, z.x, z.y); let e = null, friend = null;
  if (place) {
    const verb = K.TASKS[z.task].steps[z.step], a = toward(z), pose = verb === 'still' ? my.walk < 0.05 : verb === 'raise' ? raised && a < 0.6 : verb === 'back' ? a > 2.3 : !raised && a < 0.35;
    e = { task: z.task, story: v.task && v.task.story, last: ending(v.task), place, p: z.p, quick: v.owed, holding: pose && gap(z, my.x, my.y) <= K.PLACES[place].r }; friend = people.find(f => live(f) && f.lit && gap(f, z.x, z.y) < (f.tup ? E.NIGHT.raised : E.NIGHT.light)) || null;
  }
  answers.frame({ x: my.x, y: my.y, yaw: cam.yaw }, e, friend, !!v && phase === 'search' && !scene && me !== null && !v.out[me] && !v.sniff && !(live(ghost) && gap(ghost, my.x, my.y) < 5));
}
/* the last stroke: `strike` and `mark` arrive together. Gives back how long the seal and its line have to wait */
const answerOf = k => K.TASKS[k].ends || K.like(k);
function struck(e, mine) {
  if (e.type === 'strike') { strokes[e.seat] = e; return 0; } const s = strokes[e.seat]; delete strokes[e.seat]; if (!s || gap(s, e.x, e.y) > 0.3) return 0; const place = placeOf(s.task, s.x, s.y);
  if (!mine) { answers.heard(answerOf(s.task), place); return 0; } return answers.struck({ task: answerOf(s.task), story: pv && pv.task && pv.task.story, last: ending(pv && pv.task), place });
}
let heldOff = false;
/* tonight's things: the same on every phone, from the seed of the night. Those of the other parts of the manor (scares.js FAR) are only made when you are near them, and given back when you have left */
let tonight = {}; const lying = new Map(), blood = (line, who) => T(line, { name: name(who) || '?' });
function forget(k) { lying.get(k).dispose(); lying.delete(k); }
function nearby(eye) {
  for (const k in tonight) {
    const [x0, y0, x1, y1] = K.REGIONS[k].box, d = Math.hypot(Math.max(x0 - eye.x, 0, eye.x - x1), Math.max(y0 - eye.y, 0, eye.y - y1)), has = lying.has(k); if (has ? d < 6 : d >= 2.5 || !loaded) continue;
    if (has) forget(k); else { const l = tonight[k]; for (const q of l) if (q.at[2] === null) q.at[2] = H.floorZ(q.at[0], q.at[1]); lying.set(k, decor(l, blood)); } drawList(); return;      // one part in one picture
  }
}
function furnish(seed, n) {
  const clues = [...Object.values(K.STORIES).map(s => K.PLACES[s.begin].at), ...K.STARTS], l = S.tonight(seed, n); about = decor(l, blood); for (const k of lying.keys()) forget(k); tonight = {}; for (const k in S.FAR) tonight[k] = S.tonightIn(k, seed, n, clues);
  marks = signs(); things = finds(faces); incense = burner(P.burner); hearth = fires(Object.values(K.FLAMES).map(({ at: [x, y, z] }) => ({ x, y, z }))); ball = createBall({ toward: (a, b) => window.TooManyGround.toward('house', a, b), floorZ: H.floorZ }); cards = placeCards(P.front.map(f => ({ x: f.x, y: f.y, big: W.keptBig[0], small: T('kept'), red: true }))); drawList(); window.__toomany.tonight = l;
}
function event(e) {
  const mine = e.seat === me, f = people.find(z => z.seat === e.seat) || null, near = e.x !== undefined ? { x: e.x, y: e.y } : f;
  if (e.type === 'signed' && !mine) sound.pluck(2, { side: 0 }, 0.4);
  if (e.type === 'doorOpens') { doorBusy = now() + 5200; task('', ''); setTimeout(setTask, 5300); say(T('gateOpens'), 3600); sound.silence(0.3); const l = gate.lamps[gate.lamps.length - 1]; gate.lamps.forEach(x => { if (x !== l) x.to = 1; }); setTimeout(() => { l.to = 1; sound.flare({ x: 0, y: -11.4 }, 1); }, 1100); setTimeout(() => sound.step({ x: my.x, y: my.y - 1.5 }, false, 2), 2100); setTimeout(() => sound.step({ x: my.x, y: my.y - 1.0 }, false, 2.4), 2700); setTimeout(() => { gate.to = 1; sound.creak({ x: 0, y: -11.2 }, 1.3); }, 3000); setTimeout(() => { door.shut = false; }, 4600); }
  if (e.type === 'opened') { const [x, y] = K.PLACES[e.place].at; if (!mine) e.place.startsWith('chest') ? sound.lid({ x, y }, 1.3) : sound.rustle({ x, y }, 1.3); else if (!scene) { const p = e.found && v.props.find(z => z.place === e.place); peek(e.place, e.bust ? 'splinters' : p ? p.prop : null, !!p && !!pv && !!pv.errand && pv.errand.step === 0 && !!v.errand && v.errand.step > 0 && v.errand.task === pv.errand.task); } }
  const late = e.type === 'strike' || e.type === 'mark' ? struck(e, mine) : 0;
  if (e.type === 'strike') { const at = mine ? null : near, k = mine ? 1 : 1.7, b = K.like(e.task), h = K.TASKS[e.task].hand; if (K.TASKS[e.task].carry) sound.rustle(at, k * 0.6); else if (b === 'drum') sound.drum(at, k); else if (e.task === 'gong') sound.gong(at, k * 1.2); else if (e.task === 'zither') sound.pluck([1, 4, 7][Math.floor(rnd(0, 3))], at, k); else if (e.task === 'abacus') { for (const i of [0, 1, 2]) setTimeout(() => sound.clap(at, k * (0.5 - i * 0.12)), i * 75); } else if (e.task === 'sluice') sound.scrape(at, k); else if (e.task === 'chimes') sound.pluck([6, 8, 10][Math.floor(rnd(0, 3))], at, k); else if (e.task === 'bells') sound.bell(at, k * 1.4); else if (e.task === 'bell') { sound.bell(at, k * 1.4); sound.gong(at, k * 0.35); } else if (['wipe', 'recall', 'choose', 'match', 'watch', 'cover', 'hide'].includes(h)) sound.rustle(at, k * 0.5); else if (h === 'turn') sound.scrape(at, k * 0.5); else if (h === 'pull') sound.creak(at, k * 0.4); else sound.knock(at, 1, k); }
  if (e.type === 'onward' && mine) { jolt(30); sound.seal(null, 0.5); if (K.TASKS[e.task].carry) spilt = 0; } if (e.type === 'again') { if (K.TASKS[e.task].carry === 'cup') sound.shatter(near, 0.6); else sound.rustle(near, 1); if (mine) { jolt(70); say(T('again_' + (K.TASKS[e.task].carry || 'both')), 4200, true); } }
  if (e.type === 'mark') { const paid = !!(v.owed && pv && !pv.owed); setTimeout(() => sound.seal(near, 1), late); if (mine) stamp(late); else setTimeout(() => { if (phase === 'search' && !scene) say(T(paid ? 'owed' : 'doneOther', { name: name(e.seat) }), 3200); }, 300); }
  if (e.type === 'lured') { sound.scrape(near, 1.2); if (mine) { say(T('lured'), 5500); sound.whisper({ side: 1 }, 0.9, 10); } }
  if (e.type === 'shattered') { sound.shatter(near, 1.6); const z = 1.3 + H.floorZ(e.x, e.y); things.shatter(e.x, e.y, z, H.floorZ(e.x, e.y), e.task); const lost = mine; setTimeout(() => say(T(lost ? 'shatteredMine' : 'shattered'), lost ? 6000 : 3500), 500); }
  if (e.type === 'lost') setTimeout(() => { if (phase === 'search' && !scene) say(T(mine ? 'shatteredMine' : 'shattered'), 6000); }, scene ? 9000 : 400);
  if (e.type === 'wiped') { sound.scrape(near, 1); setTimeout(() => say(T(mine ? 'wipedMine' : 'wiped'), mine ? 6000 : 4000), 600); }
  if (e.type === 'watch') { for (let i = 0; i < e.watch + 1; i++) setTimeout(() => { sound.drum({ x: 0, y: -8 }, 1.8); sound.clap({ x: 0, y: -8 }, 1); }, i * 900); if (e.watch === 2) setTimeout(() => sound.gong({ x: 0, y: 8 }, 1.4), 3000); say(T('drum_' + e.watch), 6000); { const w = e.watch, at = () => (scene || now() < sayUntil + 500 ? setTimeout(at, 700) : phase === 'search' && v.watch === w && say(plot('plot_' + w), 7000)); setTimeout(at, 16000); } nextOdd = now() + 20000; warned = 0; setTask(); }
  if (e.type === 'called') { sound.flare(near, 0.8); sound.whisper(near, 1, 12); }
  if (e.type === 'mark') saw('sawDone', e.seat, e.x, e.y); if (e.type === 'asked') saw('sawAsk', e.seat, e.x, e.y);
  if (e.type === 'asked') { sound.bell(mine ? null : near, mine ? 0.5 : 1.3); if (!mine) { calledAt = now(); $('map').style.setProperty('--from', crew[e.seat].color); } if (!scene) say(mine ? T('askedMine') : T('asked', { name: name(e.seat), place: T('area_' + K.area(E.regionOf(near), near.x, near.y)) }), mine ? 3500 : 5000); }
  if (e.type === 'burn') { incense.flare(); sound.flare(P.burner, 2.4); say(T('lessTime'), 5000); } if (e.type === 'stoke') { sound.flare(P.burner, 1.2); if (!mine) say(T('stoked', { name: name(e.seat) }), 3500); }
  if (e.type === 'sent') { if (ghost.on) { sound.puff(ghost, 1.8); things.smoke(ghost.x, ghost.y, ghost.z + 1.2, null); ghost.hide(); drawList(); } sound.whisper({ side: 1 }, 0.7, 10); say(T('sentAway'), 5000); }
  if (e.type === 'lanternOut') { sound.puff(mine ? null : f, 1.2); if (mine) { things.smoke(lampAt.x, -lampAt.z, lampAt.y, e.dir); setRaise(false); jolt(120); setTimeout(() => { if (v.out[me]) sound.breath({ side: 1 }, 0.9); }, 6000); setTimeout(() => { if (v.out[me]) sound.whisper({ side: -1 }, 0.8, 12); }, 13000); } else if (f) { things.smoke(f.x + Math.sin(f.a) * 0.45, f.y + Math.cos(f.a) * 0.45, f.z + 1.0, e.dir); setTimeout(() => { if (v.out[e.seat] && !scene) { say(T(toldOut || v.haunted ? 'outOther' : 'outFirst', { name: name(e.seat) }), toldOut ? 5000 : 7500); toldOut = true; } }, 700); } }
  if (e.type === 'relit' && !(mine && catching)) { sound.flare(mine ? null : f, 0.9); if (mine) say(e.by === null ? T('glow') : e.by === me ? T('kindled') : T('relit', { by: name(e.by) })); }
  if (e.type === 'away') say(T('left', { name: name(e.seat) })); if (e.type === 'back' && !mine) say(T('came', { name: name(e.seat) }));
}
function bookNow() {
  if (inside && phase !== 'book') return; const done = me === null || v.signed[me];
  bookPage({ lead: T('bookLead') + ' ' + plot('plot_ask'), button: done ? '' : T('sign'), fine: done ? T('signed') : T('bookExtra') + ' ' + T('warn') + ('DeviceMotionEvent' in window && DeviceMotionEvent.requestPermission ? ' ' + T('motionNote') : '') });
  if ($('sign')) $('sign').onclick = async () => { $('sign').disabled = true; breath.ask(); wake(); goIn(true); game.act(me, { type: 'sign' }); sound.pluck(0, null, 0.8); };
}
function goIn(silent) { inside = true; $('front').classList.add('gone'); if (!silent) body.classList.remove('idle'); if (me !== null && v.away[me]) game.act(me, { type: 'back' }); if (v.phase !== phase) enter(v.phase, !silent); setTask(); life(); }

/* ---------------------------------------------------------------- the gate: whom do you trust?
   Everybody stands in a circle just inside. You look at somebody, or press their color, and say Trust or Mistrust; with your back to all of them you go alone. All have the same buttons, also those for whom they change nothing, and nobody else sees what you press. */
let bar = null, facing = null, stood = null, circleKey = ''; const LOOK = innerHeight > innerWidth ? -0.17 : 0;      // LOOK: a little downwards, so that whoever stands there is seen above the buttons
const ring = () => { const l = v.names.map((_, i) => i).filter(i => !v.away[i] && !v.missing[i]).sort((a, b) => v.outfits[a] - v.outfits[b]), p = places(l.length); return l.map((seat, k) => ({ seat, ...p[k] })); };
function stand() { const l = ring(); for (const q of l) { if (q.seat === me) { my.x = q.x; my.y = q.y; my.vx = my.vy = 0; my.glide = null; stood = q; continue; } const f = people.find(z => z.seat === q.seat); if (!f) continue; if (!f.on || Math.hypot(f.x - q.x, f.y - q.y) > 0.3 && !scene) { f.on = true; f.fresh = true; } f.move(q.x, q.y, Math.atan2(-q.x, -11 - q.y)); f.tup = 0; } return l; }      // put there, not walked: somebody may still have stood outside the gate that is shut now
function gather() {
  door.shut = true; gate.to = gate.open = 0; if (ghost.on) ghost.hide(); my.still = true; $('say').classList.remove('on'); my.stride = 0; facing = null; raised = false; $('raise').classList.remove('on'); stand(); cam.yaw = stood ? stood.a : Math.PI; cam.pitch = LOOK; bar.lay(); sound.knock({ x: 0, y: -11 }, 1, 2); sound.silence(0.5); drawList(); chips();
}
/* on the first night: what trust and mistrust do, shown when it is needed. A phone that comes late joins in where the others are */
let lesson = null; const teach = () => { const more = left() - E.GATE.settle - E.GATE.choose; if (lesson || me === null || v.options.level || more < 2000) return; lesson = createLesson($('lesson'), { t: k => T(k === 'show_1' && v.n > 3 ? 'show_1_more' : k), still: breath.sensor, since: Math.max(0, E.GATE.lesson - more), onEnd: () => { lesson = null; } }); };
function chips() {
  if (me === null) return show(''); const c = v.choice, others = ring().filter(q => q.seat !== me), m = others.length + 1;
  const chip = (seat, picture, text) => `<button class="btn${facing === seat ? ' at' : ''}${c && !c.trust ? ' no' : ''}" data-look="${seat}" aria-pressed="${!!c && c.seat === seat}">${picture}${esc(text)}</button>`;
  const say2 = (trust, k, small) => { const on = c && c.seat === facing && (facing < 0 || c.trust === trust); return `<button class="btn say ${trust ? 'trust' : 'doubt'}" data-say="${trust ? 1 : 0}" aria-pressed="${!!on}"${facing === null ? ' disabled' : ''}>${esc(T(k))}<small>${esc(T(small)).replace(/([.。])\s*(?=.)/, '$1<br>')}</small></button>`; };
  show(`<div class="who" style="--n:${m < 6 ? m : m === 6 ? 3 : 4}">${others.map(q => chip(q.seat, guest(wear(q.seat)), name(q.seat))).join('')}${chip(-1, ICONS.alone, T('sayAlone'))}</div><div class="says">${facing !== null && facing < 0 ? say2(false, 'sayAlone', 'sayAlone2') : say2(true, 'sayTrust', 'sayTrust2') + say2(false, 'sayDoubt', 'sayDoubt2')}</div>`);
}
$('do').addEventListener('click', e => {
  if (phase !== 'choice' || !stood || scene) return; const w = e.target.closest('[data-say]'); if (w && facing !== null) { jolt(60); sound.knock(null, 1, 0.6); return act({ type: 'choose', target: facing, trust: w.dataset.say === '1' }); }
  const b = e.target.closest('[data-look]'); if (!b) return; const q = ring().find(z => z.seat === +b.dataset.look), to = q ? Math.atan2(q.x - my.x, q.y - my.y) : wrap(stood.a + Math.PI); chipTo = { from: cam.yaw, to, at: now(), seat: q ? q.seat : -1 }; facing = chipTo.seat; chips();
});
let chipTo = null;
function atBar() {
  if (phase !== 'choice' || scene || !v || me === null) return; my.still = true; if (stood) { my.x = stood.x; my.y = stood.y; } if (chipTo) { const k = clamp((now() - chipTo.at) / 450, 0, 1); if (ptr.size) chipTo = null; else { cam.yaw = wrap(chipTo.from + wrap(chipTo.to - chipTo.from) * k * k * (3 - 2 * k)); cam.pitch = LOOK; if (k >= 1) chipTo = null; } }
  const who = chipTo ? chipTo.seat : meant(cam.yaw, my, ring().filter(q => q.seat !== me)), key = who + '/' + JSON.stringify(v.choice); if (who !== null && key !== circleKey) { circleKey = key; facing = who; chips(); }
  const el = $('aim'); el.hidden = facing === null; if (el.hidden) return; const c = v.choice, pp = el.querySelector('p'), line = !c ? (facing < 0 ? T('gate_dark') : name(facing)) : T(c.seat < 0 ? 'chose_alone' : c.trust ? 'chose_trust' : 'chose_doubt', { name: c.seat < 0 ? '' : name(c.seat), t: clock(left()) }); if (pp.textContent !== line) pp.textContent = line;
}
/* What comes of your choice has been decided. Each phone shows only its own; a phone that comes in late sees only the rest */
function rise(late) {
  show(''); $('aim').hidden = true; if (me === null || !v.bar) { if (me === null) stand(); return; } const l = stand(), b = v.bar, f = people.find(z => z.seat === b.mate), all = b.how === 'spotted'; if (!l.length) return; people.forEach(z => { if (z !== f && z.on && !all) z.hide(); });
  const step = bar.scene(b.how, { my, cam, gate, sound, mate: f || null, trust: b.trust, circle: people.filter(z => z.on), black, words, T, shock: () => shock(0.8, 1), home: { x: my.x, y: my.y } }); quiet(true); drawList(); sound.mood(0.8, 0, 1); const clear = () => { people.forEach(z => { if (z.slip && z === f) z.slip(0); z.snuffed = false; z.breath = 0.25; z.hide(); }); gate.open = gate.to = 0; bar.lay(); drawList(); }; if (late) { clear(); return alone(true); }
  play(t => { step(t / 1000); if (serverNow() >= v.bar.fell + E.GATE.fall) { scene = null; clear(); alone(); } });
}
/* the trial: it walks round you, and stops. How long and how close depends on what you chose */
let trial = null;
function alone(late) {
  words(); quiet(true); if (v.bar && v.bar.fate === 'stays') return lose({ misled: 'trust', spotted: 'seen', late: 'late' }[v.bar.how] || 'moved', late, v.bar.mate); if (!v.bar || !v.bar.trial) return waiting(v.bar ? T('gate_out') : ''); my.still = true; black(0); if (Math.hypot(my.x, my.y + 7.5) > 6 || my.y < -10.6) { my.x = 0; my.y = -9.2; } const t0 = v.bar.fell + E.GATE.fall, ms = v.bar.trial + E.GATE.grace, hard = tough(v.bar.trial), a0 = cam.yaw + rnd(-0.2, 0.2) - 0.9 * lerp(4.2, 9.5, hard), x = my.x, y = my.y; trial = { t0, ms, over: false }; sound.silence(0.3); sound.scrape({ side: 0.8 }, 0.8);
  play(() => {
    const t = serverNow() - t0, k0 = clamp(t / ms, 0, 1); if (trial.over) return; my.still = true;      // you never see it walk: your light goes down for a moment, and it stands somewhere else
    const beat = Math.max(0, t) / 1440, n = Math.floor(beat), low = 1 - Math.min(1, Math.min(beat - n, n + 1 - beat) * 1440 / 130), k = clamp(n * 1440 / ms, 0, 1); LIGHT.lamp.value[0].w *= lerp(0.75, 0.42, k) * (1 - 0.97 * low); const ph = a0 + k * lerp(4.2, 9.5, hard), d = lerp(3.6, hard > 0.5 && k > 0.6 && k < 0.8 ? 2.4 : lerp(1.5, 0.95, hard), Math.min(1, k * 1.6)); spook.on = true; spook.put(x + Math.sin(ph) * d, y + Math.cos(ph) * d, H.floorZ(x, y), Math.atan2(-Math.sin(ph), -Math.cos(ph)), 1); H.post.uFear.value = lerp(0.2, 0.4, hard) + 0.4 * k; H.post.uDread.value = lerp(0.3, 0.5, hard) + 0.4 * k; black(0.75 * low); drawList(); for (let i = 1; i < 10; i++) cue(i * 1440, t, () => { sound.step({ x: spook.x || x, y: spook.y || y }, false, 1.2); sound.heart(1); });
    if (k0 >= 1) { trial.over = true; black(0); spook.on = false; sound.heart(0); H.post.uFear.value = H.post.uDread.value = 0; drawList(); waiting(T('gate_pass')); }
  });
}
function heardMe() { if (!trial || trial.over) return; trial.over = true; play(t => { if (!soft) { if (t < 300) black(clamp(t / 90, 0, 1)); cue(300, t, () => { face(0.70); shock(1, 0); }); if (t >= 300 && t < 1000) { if (caught) caught.strike((t - 300) / 1000); else { black(0); face(0.66 - 0.2 * (t - 300) / 700); H.post.uFear.value = 1; } } } else cue(0, t, () => sound.whisper({ side: 0 }, 0.9, 9)); cue(1000, t, () => { if (caught) caught.stop(); spook.on = false; LIGHT.lamp.value[1].w = 0; darkUntil = now() + 60000; drawList(); black(1); sound.silence(0.05); }); cue(1500, t, () => lose('moved')); }); }
/* Somebody has lost, for whatever reason (PUNISH in engine.js). why: 'late' (not finished at the last bell), 'moved' (in the test), 'trust' (a cold hand; by: whose) or 'seen' (found out). One of the punishments follows (punish.js), right where they stand,
   and then the dark until the night is over for everybody. past: this phone comes in when it is over already */
let losing = null;
function lose(why, past, by = null) {
  if (losing) return; if (past) return waiting(T('gate_stay')); trial = null; const X = filmSounds(sound), bill = createPlaybill({ t: T, onSkip: () => losing && losing.skip() }); X.soft = soft; quiet(true); black(0); words();
  const part = losing = createPunishment(Object.assign(sceneTools(null, bill, X), { why, by, line: T({ late: 'gate_late', moved: 'gate_fail', trust: 'gate_warm_dead', seen: 'gate_out_of' }[why]), words, ghost, costume, lamp: (x, y, z) => LIGHT.lamp.value[1].set(x, z, -y, 1.5) }));
  play(() => { my.still = true; if (part.step()) return; part.stop(); losing = null; X.hush(); spook.on = false; LIGHT.lamp.value[1].w = 0; my.low = 0; drawList(); waiting(T('gate_stay')); });
}
/* how long the night can still last for the others: a black page without a clock looks as if the game had stopped. It never goes up again, and it tells nothing about how they are doing */
const longest = () => { const G = E.GATE, fall = G.fall + Math.max(G.grace + G.worst + G.after, E.PUNISH.ms), l = left(); return phase === 'fall' ? l : phase === 'choice' ? l + fall : l + fall + (v.n > 2 ? G.lesson + G.settle + G.choose : 0); };
function waiting(line) {
  const t0 = now(), from = line ? 2600 : 0; let most = Infinity, was = '';
  play(t => {
    my.still = true; black(1); cue(0, t, () => { if (line) words(line); }); cue(from, t, () => words(...(line ? [line] : []), T('gate_wait'), ' ')); if (t < from) return;
    most = Math.min(most, longest()); const text = most > 500 ? T('gate_most', { time: clock(most) }) : ''; if (text !== was) { was = text; $('words').lastElementChild.textContent = text; } if (now() - t0 > 240000) endScene();
  });
}

/* ---------------------------------------------------------------- hands: look, walk, raise */
const ptr = new Map(); let lastMove = 0;
/* what this player has set on this phone: the brightness, and how far the view turns with the finger (1.9 in the middle; it was 1.15 for everybody, and Winner found that slow). x: where the slider stands, 0 to 100 */
const own = { turn: 1.9 }, SETS = { bright: x => { H.post.uBright.value = Math.pow(1.6, (50 - x) / 50); }, turn: x => { own.turn = 1.9 * Math.pow(2, (x - 50) / 50); } };
for (const k in SETS) { const el = $(k); let x = 50; try { x = clamp(+(localStorage.getItem('toomany.' + k) ?? 50) || 0, 0, 100); } catch { /* private mode */ } el.value = x; SETS[k](x); el.addEventListener('input', () => { SETS[k](+el.value); try { localStorage.setItem('toomany.' + k, el.value); } catch { /* private mode */ } }); }
let setsOpen = false; function sets(on = setsOpen) { setsOpen = on; const yes = on && !!v && !over && !scene && !v.sniff; $('sets').hidden = !yes; $('gear').setAttribute('aria-expanded', String(yes)); if (!yes) setsOpen = false; }
$('gear').onclick = () => { if (!v || over || phase === 'book' || !inside) return; notes(false); helpOpen = false; help(); sets(!setsOpen); }; $('room').onclick = e => { e.stopPropagation(); sets(false); const b = document.getElementById('rs-pill'); if (b) b.click(); };
/* the map, the task and what was last said about it, once more */
$('note').onclick = () => { if (!v || over || !inside) return; helpOpen = false; help(); sets(false); if (map) map.setBig(false); leaf = 1; notes(!notesOpen); }; $('leaf').onclick = () => { leaf = 3 - leaf; notes(); $('notetext').scrollTop = 0; sound.rustle(null, 0.4); };
$('c').addEventListener('pointerdown', e => { try { $('c').setPointerCapture(e.pointerId); } catch { /* synthetic */ } ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: now() }); cam.vy = cam.vp = 0; });
$('c').addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (tilt.on) return; const k = cam.fov * Math.PI / 180 / innerHeight * own.turn; cam.yaw = wrap(cam.yaw - dx * k); cam.pitch = clamp(cam.pitch + dy * k, -1.3, 1.3); cam.vy = -dx * k * 30; cam.vp = dy * k * 30; lastMove = now(); });
const lift = e => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); if (e.type === 'pointerup' && now() - p.t < 350 && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 10) tapped(e.clientX, e.clientY); if (now() - lastMove > 90) cam.vy = cam.vp = 0; };
$('c').addEventListener('pointerup', lift); $('c').addEventListener('pointercancel', lift);
const keys = new Set(); addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(k)) { keys.add(k); if (k.startsWith('arrow')) e.preventDefault(); } if (k === 'r' || k === 'e') setRaise(true); }); addEventListener('keyup', e => { const k = e.key.toLowerCase(); keys.delete(k); if (k === 'r' || k === 'e') setRaise(false); }); addEventListener('blur', () => { keys.clear(); setRaise(false); });
const st = $('stick'), knob = st.querySelector('i'), stick = { id: null, cx: 0, cy: 0, x: 0, y: 0 }, SR = 44;
const push = e => { let dx = e.clientX - stick.cx, dy = e.clientY - stick.cy; const m = Math.hypot(dx, dy); if (m > SR) { dx *= SR / m; dy *= SR / m; } stick.x = dx / SR; stick.y = dy / SR; knob.style.transform = `translate(${dx}px,${dy}px)`; };
st.addEventListener('pointerdown', e => { e.preventDefault(); try { st.setPointerCapture(e.pointerId); } catch { /* synthetic */ } stick.id = e.pointerId; const r = st.getBoundingClientRect(); stick.cx = r.left + r.width / 2; stick.cy = r.top + r.height / 2; push(e); st.classList.add('on'); }); st.addEventListener('pointermove', e => { if (e.pointerId === stick.id) push(e); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => st.addEventListener(t, e => { if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; st.classList.remove('on'); }));
function setRaise(on) { if (phase === 'choice') return; on = on && !(v && me !== null && v.out[me]); if (raised === on) return; raised = on; $('raise').classList.toggle('on', on); $('raise').setAttribute('aria-pressed', String(on)); if (house && inside) send(); }
const rb = $('raise'); rb.addEventListener('pointerdown', e => { e.preventDefault(); try { rb.setPointerCapture(e.pointerId); } catch { /* synthetic */ } setRaise(true); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => rb.addEventListener(t, () => setRaise(false))); rb.addEventListener('contextmenu', e => e.preventDefault());
const steer = dt => { let x = stick.x, y = stick.y; if (keys.has('w')) y = -1; if (keys.has('s')) y = 1; if (keys.has('a')) x = -1; if (keys.has('d')) x = 1; H.input.x = x; H.input.y = y; if (keys.has('arrowleft')) cam.yaw -= 1.6 * dt; if (keys.has('arrowright')) cam.yaw += 1.6 * dt; if (keys.has('arrowup')) cam.pitch = Math.min(1.3, cam.pitch + dt); if (keys.has('arrowdown')) cam.pitch = Math.max(-1.3, cam.pitch - dt); if (!ptr.size && !reduce && !tilt.on) { cam.yaw = wrap(cam.yaw + cam.vy * dt); cam.pitch = clamp(cam.pitch + cam.vp * dt, -1.3, 1.3); const f = Math.pow(0.02, dt); cam.vy *= f; cam.vp *= f; } };
/* look around by moving the phone */
const tilt = { on: false, y0: null, base: 0, e: new THREE.Euler(), q: new THREE.Quaternion(), z: new THREE.Vector3(0, 0, 1), q1: new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)) };
const onTilt = ev => { if (ev.alpha == null) return; const r = x => x * Math.PI / 180, so = r((screen.orientation && screen.orientation.angle) || 0); tilt.e.set(r(ev.beta), r(ev.alpha), -r(ev.gamma), 'YXZ'); tilt.q.setFromEuler(tilt.e).multiply(tilt.q1).multiply(new THREE.Quaternion().setFromAxisAngle(tilt.z, -so)); const u = new THREE.Euler().setFromQuaternion(tilt.q, 'YXZ'); if (tilt.y0 === null) { tilt.y0 = u.y; tilt.base = cam.yaw; } if (my.still && phase === 'fall') return; cam.yaw = wrap(tilt.base - (u.y - tilt.y0)); cam.pitch = clamp(u.x, -1.3, 1.3); };
if ('DeviceOrientationEvent' in window && matchMedia('(pointer:coarse)').matches) $('tilt').hidden = false;
$('tilt').onclick = async () => { if (tilt.on) { tilt.on = false; removeEventListener('deviceorientation', onTilt); } else { try { if (DeviceOrientationEvent.requestPermission && (await DeviceOrientationEvent.requestPermission()) !== 'granted') return; } catch { return; } tilt.on = true; tilt.y0 = null; addEventListener('deviceorientation', onTilt); } $('tilt').setAttribute('aria-pressed', String(tilt.on)); };
$('snd').onclick = async () => { if (!sound.ready) await sound.start(); sound.setOn(!sound.on); $('snd').setAttribute('aria-pressed', String(sound.on)); try { localStorage.setItem('toomany.sound', sound.on ? 'on' : 'off'); } catch { /* private mode */ } };
$('how').textContent = '?'; $('how').onclick = () => { if (!v || over || phase === 'book' || !inside) return; sets(false); notes(false); helpOpen = !helpOpen; help(); };
$('help').addEventListener('click', e => { if (e.target.closest('#rules')) { helpOpen = false; help(); bookPage({ goals: true, lead: T('goalTip'), clear: true, button: T('gotIt') }); $('sign').onclick = shutBook; } else { helpOpen = false; help(); } });
addEventListener('pointerup', () => { if (inside && !over && sound.on && !sound.ready) sound.start(); });      // a phone may stop the sound (a call, the lock screen); the next touch brings it back
document.addEventListener('visibilitychange', () => (document.hidden ? sound.pause() : sound.resume()));
const face2 = (id, icon, word) => { $(id).innerHTML = `${icon}<span>${esc(T(word))}</span>`; }, fixed = () => { mapWord(); face2('raise', ICONS.raise, 'raise'); face2('snd', ICONS.sound, 'sound'); face2('tilt', ICONS.tilt, 'tilt'); $('rules').textContent = T('helpRules'); $('gear').innerHTML = ICONS.gear; $('gear').setAttribute('aria-label', T('sets')); $('note').innerHTML = ICONS.note; $('note').setAttribute('aria-label', T('note')); $('pad').querySelector('button').innerHTML = ICONS.shut; $('pad').querySelector('button').setAttribute('aria-label', T('shut')); $('room').textContent = T('roomList'); $('bright').previousElementSibling.textContent = T('bright'); $('turn').previousElementSibling.textContent = T('turnSpeed'); $('how').setAttribute('aria-label', T('how')); $('fname').textContent = under('多一个人', 'title'); if (!house._ready) $('fsay').textContent = T('loading'); };
fixed(); if (L) L.onChange(() => { fixed(); if (game) refresh([], false); if (page) page.draw(); });
/* A phone that runs out of memory takes the picture away and leaves a white page. Everything is still there on the server, so starting the page again brings the player back to the same place */
$('c').addEventListener('webglcontextlost', () => { if (over || gone) return; lighter(); $('front').hidden = false; $('front').classList.remove('gone'); body.classList.add('idle'); $('meter').hidden = true; $('fsay').textContent = T('lostPicture'); document.querySelectorAll('#front .btn').forEach(x => x.remove()); const b = document.createElement('button'); b.className = 'btn main'; b.textContent = T('goIn'); b.onclick = () => location.reload(); $('fsay').after(b); });

/* ---------------------------------------------------------------- begin */
const fonts = document.fonts ? Promise.race([Promise.all(['400 100px "Ma Shan Zheng"', '600 60px "Noto Serif SC"'].map(f => document.fonts.load(f, '梅兰竹菊虚席留座'))).catch(() => {}), wait(3500)]) : null;
/* the cover with one line and one button, until it is pressed */
const cover = (line, word) => new Promise(yes => { $('front').hidden = false; $('front').classList.remove('gone'); body.classList.add('idle'); $('meter').hidden = true; $('fsay').textContent = T(line); document.querySelectorAll('#front .btn').forEach(x => x.remove()); if (!word) return; const b = document.createElement('button'); b.className = 'btn main'; b.textContent = T(word); b.onclick = () => { b.remove(); yes(); }; $('fsay').after(b); });
let resume = null, gone = false; const giveUp = () => { if (gone) return; gone = true; H.stop(); try { H.renderer.forceContextLoss(); } catch { /* it is gone already */ } };
async function load(place) {
  await only(() => { giveUp(); cover('elsewhere', 'goHere').then(() => location.reload()); }); if (closed && !checking) { await cover('closedOnce', 'goLighter'); $('meter').hidden = false; $('fsay').textContent = T('loading'); } if (gone) await new Promise(() => {}); trail('start');
  if (place) { const far = place.x > 9.9, inside = place.y > 10.3; if (far || inside) resume = place; my.x = inside ? 2.6 : far ? 9.2 : place.x; my.y = inside ? 9.6 : far ? 1.8 : place.y; cam.yaw = place.a || 0; }      // the hall is not there yet when the page starts again
  try { const maps = await Promise.all(['calm', 'scare'].map(k => picture(`img/face-${k}.webp`))); await fonts; faces = maps; front = audience(P.front, maps[0]); spook = raiseDead(stranger(maps)); hand = handLantern(); theatre = createTheatre(H, { sheet: map => cloth('#fff', { map }), scare: maps[1].image }); yardFront = audience(P.front.filter(f => f.x), maps[0]); box = createCloset(inCloset(maps)); await H.begin(x => { $('meter').firstElementChild.style.width = 100 * x + '%'; }); } catch (e) { console.error(e); $('fsay').textContent = T('broken'); $('meter').hidden = true; throw e; }
  if (!H.room) setTimeout(async () => { const near = n => Math.min(...[[0, -14.5], [0.5, -9], [0, -2.5]].map(([x, y]) => Math.hypot(n.p[0] - x, n.p[1] - y)));      // the way of the opening first
    for (const n of [...operaStage.nodes].sort((a, b) => near(a) - near(b))) for (const u of [operaStage.pics(n.id), operaStage.depths(n.id)]) { try { await (await fetch(u, { priority: 'low' })).blob(); } catch { /* it is asked for again when somebody walks there */ } } for (const id of ['courtyard', 'court_w', 'court_e', 'path']) fetch(operaStage.lit(id), { priority: 'low' }).catch(() => {}); }, 2500);     // the whole house, while they are still at the gate
  H.hooks.step = s => { sound.step(null, s === 'wood', 0.7); if (director) director.step({ x: my.x, y: my.y }, cam.yaw); }; H.hooks.frame = (dt, t) => { steer(dt); frame(dt, t); }; house._ready = true; box.ready.then(() => { if (!peeking) box.warm(H.renderer); }); trail('courtyard'); if (!phase || phase === 'book') H.ahead(SEAT);
}
const SPOTS = { book: [[-0.7, -14.6], [0.7, -14.6], [-0.7, -15.5], [0.7, -15.5], [-1.5, -14.9], [1.5, -14.9], [-1.5, -15.7], [1.5, -15.7]] };
const inRoom = window.RoomShell.boot('toomany', async g => {
  game = g; g.onError = m => { if (now() - padShut > 1500) say(m, 3500); }; v = g.view(); const seat = g.watching ? 0 : g.me; let at = null; try { const s = JSON.parse(sessionStorage.getItem('toomany.at') || 'null'); if (s && s.code === g.room.code && s.game === g.room.snapshot.game) at = s; } catch { /* private mode */ }
  if (v.phase === 'over') { me = g.watching ? null : g.me; phase = 'over'; inside = true; $('front').hidden = true; g.subscribe(ev => refresh(ev, false)); return theEnd(true); }
  const atGate = v.phase === 'book' || v.phase === 'gate'; if (!at) { const [x, y] = SPOTS.book[seat]; at = atGate ? { x, y, a: 0 } : { x: x * 2, y: -9 - (seat >> 1), a: 0 }; }
  await load(at); refresh([], true); g.subscribe(ev => refresh(ev, false)); g.room.onEvent(heard); H.run(); if (v.phase !== 'over') setTimeout(beyond, 1500);
  if (v.phase === 'over') { inside = true; $('front').classList.add('gone'); return enter('over', 0); }      // it ended while this page was loading
  if (me === null) { $('front').classList.add('gone'); wake(); return goIn(); }
  if (v.phase === 'book') { $('front').classList.add('gone'); bookNow(); }
  else { $('meter').hidden = true; $('fsay').textContent = T('back'); const b = document.createElement('button'); b.className = 'btn main'; b.textContent = T('goIn'); b.onclick = () => { b.disabled = true; breath.ask(); wake(); goIn(); }; $('fsay').after(b); }
});
const old = !inRoom && kept(new URLSearchParams(location.search).get('night') || ''); if (old) oldNight(old); else if (!inRoom) {
  $('meter').hidden = true; $('fsay').innerHTML = `<p>${T('needRoom')}</p>`; const a = document.createElement('a'), b = document.createElement('button'); a.className = 'btn main'; a.href = '../../lobby/?game=toomany'; a.textContent = T('toRoom'); b.className = 'btn'; b.textContent = T('alone'); $('fsay').after(a, b);
  if (checking) { a.remove(); $('fsay').innerHTML = `<p>${T(closed ? 'checkClosed' : 'checkIntro')}</p>`; b.className = closed ? 'btn' : 'btn main'; b.textContent = T('checkStart'); }
  b.onclick = async () => {
    b.remove(); a.remove(); wake(); $('meter').hidden = false; $('fsay').textContent = T('loading'); me = 0; v = { n: 1, watch: 0, outfits: [0], names: [''], guests: 2, out: [false], away: [false], done: [], props: [], opened: [], phase: 'alone', copyAs: null, options: {}, seed: Math.floor(Math.random() * 1e9) };
    ghost = figure(LAMPS - 1); await load({ x: 0, y: -14.6, a: 0 }); door.shut = false; gate = gateDoor(2); gate.to = 1; furnish(v.seed, 1); phase = 'alone'; inside = true; drawList(); $('front').classList.add('gone'); body.classList.remove('idle'); H.run(); if (checking) return check({ T, name: k => T(k === 'courtyard' ? 'area_opening' : 'area_' + k), further: g => H.further(g), stop: giveUp, go: q => { my.x = q.x; my.y = q.y; my.vx = my.vy = 0; cam.yaw = q.a; cam.pitch = 0; if (H.family && q.y > 11) H.family.open(); if (H.desk && q.x > 40) { H.desk.open(); if (H.cave && q.x > 47) H.cave.open(); if (H.cure && q.x > 47) H.cure.open(); } } }); say(T('walkHint'), 6000); task('', T('aloneTask'));
  };
}
window.__toomany = { haunting, get losing() { return !!losing; }, get finds() { return { tonight, lying }; }, tale, rehearse(r, what) { if (film) { film.stop(); film = null; } if (closing) { closing.stop(); closing = null; } over = true; finale(r, () => {}, what); }, get closing() { return closing; }, get film() { return film; }, get theatre() { return theatre; }, get v() { return v; }, stage(d) { about = decor([Object.assign({ line: "b_one", who: 0, k: 7 }, d)], k => T(k, { name: "Bo" })); drawList(); }, get me() { return me; }, get phase() { return phase; }, play, endScene, get people() { return people; }, get ghost() { return ghost; }, get scene() { return !!scene; }, get sceneT() { return scene ? sceneTime() : -1; }, freeze(t) { if (t === null && frozen !== null) sceneAt = now() - Math.min(frozen, now() - sceneAt); frozen = t; }, get inside() { return inside; }, get spook() { return spook; }, get front() { return front; }, H, LIGHT, setRaise, stick, face, peek, box: () => box, sound, get game() { return game; }, get director() { return director; }, get door() { return door; }, breath, holding, answers, get hush() { return hush; }, get seen() { return seen; }, get pad() { return pad; }, get ball() { return ball; }, get aimed() { return aimed; }, get peeking() { return peeking; }, get marks() { return marks; }, left, frightened };
