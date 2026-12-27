import * as THREE from 'three';
import { NOW, THEN, SAME, PLOTS, CHEST, PEOPLE, free } from './places.js';
import { fresh, things, act, goal } from './story.js';
import * as sound from './sound.js';

const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, still = new URLSearchParams(location.search).has('still');
const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
const camera = new THREE.PerspectiveCamera(68, 1, .1, 260); camera.rotation.order = 'YXZ';
const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const V = (x, y, z) => new THREE.Vector3(x, z, -y);

// ---- shapes ----
const shapes = { box: new THREE.BoxGeometry(1, 1, 1).toNonIndexed(), round: new THREE.IcosahedronGeometry(.5, 1), roof: (() => {
  // a hipped roof: wide foot with a thin edge, short ridge
  const g = new THREE.BufferGeometry(), a = [-.5, 0, .5], b = [.5, 0, .5], c = [.5, 0, -.5], d = [-.5, 0, -.5], up = p => [p[0], .1, p[2]], r = [-.24, 1, 0], s = [.24, 1, 0], [A, B, C, D] = [a, b, c, d].map(up);
  const q = (w, x, y, z) => [w, x, y, w, y, z]; g.setAttribute('position', new THREE.Float32BufferAttribute([...q(d, c, b, a), ...q(a, b, B, A), ...q(b, c, C, B), ...q(c, d, D, C), ...q(d, a, A, D), ...q(A, B, s, r), ...q(C, D, r, s), B, C, s, D, A, r].flat(), 3)); g.computeVertexNormals(); return g; })() };
const tint = new THREE.Color(), m4 = new THREE.Matrix4();
function join(parts) { // [{shape, x, y, z, w, d, h, c, turn}] into one mesh
  const P = [], N = [], C = [], v = new THREE.Vector3(), n3 = new THREE.Matrix3();
  for (const p of parts) {
    const g = shapes[p.shape || (p.roof ? 'roof' : p.round ? 'round' : 'box')], pos = g.attributes.position, nor = g.attributes.normal;
    m4.makeRotationY(p.turn || 0).scale(new THREE.Vector3(p.w, p.h, p.d)).setPosition(p.x, p.z + (g === shapes.roof ? 0 : p.h / 2), -p.y); n3.getNormalMatrix(m4);
    typeof p.c === 'string' ? tint.set(p.c) : tint.setRGB(p.c, p.c, p.c * 1.01, THREE.SRGBColorSpace);
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(m4); P.push(v.x, v.y, v.z); v.fromBufferAttribute(nor, i).applyMatrix3(n3).normalize(); N.push(v.x, v.y, v.z); C.push(tint.r, tint.g, tint.b); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return g;
}
const mesh = (parts, scene, shadow = true) => { const m = new THREE.Mesh(join(parts), mat); m.castShadow = m.receiveShadow = shadow; scene.add(m); return m; };
const b = (x, y, z, w, d, h, c, o) => ({ x, y, z, w, d, h, c, ...o });

// ---- the two worlds ----
function world(t, sky, ground) {
  const s = new THREE.Scene(); s.background = new THREE.Color(sky); mesh(t.boxes, s);
  mesh([b(0, 0, -.3, 400, 400, .3, ground), b(0, 0, 0, 56, 55, .02, t === NOW ? .3 : '#b3a288'), ...(t === NOW ? [] : [b(0, -37, 0, 300, 16, .015, '#a8957a'), b(0, -13, .02, 5, 28, .02, '#c4b79f')])], s);
  return s;
}
const night = world(NOW, '#10141f', .13), day = world(THEN, '#a9c7dc', '#9aa06f');
night.fog = new THREE.Fog('#10141f', 12, 70); day.fog = new THREE.Fog('#b9cfdc', 60, 230);
night.add(new THREE.HemisphereLight('#7f93c4', '#3a3c48', 2.2));
const lamp = new THREE.PointLight('#ffb765', 60, 26, 1.6); night.add(lamp);
const sunlight = (s, c, k, at) => { const l = new THREE.DirectionalLight(c, k); l.position.copy(at); l.castShadow = true; const q = l.shadow.camera; q.left = q.bottom = -58; q.right = q.top = 58; q.far = 200; l.shadow.mapSize.set(2048, 2048); l.shadow.normalBias = .15; s.add(l); };
sunlight(night, '#9fb4e6', 1.7, V(-40, -30, 60)); sunlight(day, '#fff0d2', 2.9, V(-18, -55, 50)); day.add(new THREE.HemisphereLight('#d6e6f5', '#d8c4a0', 2.3));
const lantern = mesh([b(0, 0, 0, .36, .36, .5, '#ffcf87', { round: 1 })], night, false); lantern.material = new THREE.MeshBasicMaterial({ color: '#ffcf87' }); lantern.visible = false;
const chest = mesh([b(0, 0, 0, .9, .6, .5, '#e0b45a'), b(0, 0, .5, 1, .7, .16, '#c9983a')], night);
const dust = mesh([b(-8, -14, 0, 1.2, .8, .06, .5)], night), figure = mesh([b(0, 0, 0, .3, .24, .5, '#b5653f'), b(0, 0, .5, .22, .22, .24, '#b5653f', { round: 1 })], night); figure.visible = false;

const LEAF = '#d9a93a', seedling = {}, giant = {};
for (const p of PLOTS) {
  mesh([b(p.x, p.y, .02, 1.6, 1.6, .06, '#6d5538')], day);
  (seedling[p.id] = mesh([b(p.x, p.y, 0, .06, .06, .6, '#5f7a35'), b(p.x + .06, p.y, .5, .22, .22, .2, '#87a845', { round: 1 })], day)).visible = false;
  const l = [b(p.x, p.y, 0, 1.7, 1.7, 9, '#5d4a38', { turn: .5 }), b(p.x, p.y, 0, 2.6, 2.6, .5, '#5d4a38', { turn: .2 })];
  for (let i = 0; i < 9; i++) l.push(b(p.x + Math.cos(i * 2.4) * 1.1, p.y + Math.sin(i * 2.4) * 1.1, .7 + i * .55, 1.1, .3, .22, '#705a44', { turn: i * 2.4 }));
  for (let i = 0; i < 16; i++) { const r = i < 11 ? 3.6 : 1.4; l.push(b(p.x + Math.cos(i * 2.4) * r, p.y + Math.sin(i * 2.4) * r, 7.6 + (i % 5) * 1.1 + (i > 10 ? 3 : 0), 5, 5, 3.4, i % 3 ? LEAF : '#c08f2c', { round: 1, turn: i })); }
  for (let i = 0; i < 40; i++) l.push(b(p.x + Math.cos(i * 2.4) * (1.5 + i * .12), p.y + Math.sin(i * 2.4) * (1.5 + i * .12), .03, .3, .3, .02, LEAF, { turn: i }));
  (giant[p.id] = mesh(l, night)).visible = false;
}

// ---- people ----
const cone = (c, w, h, z) => b(0, 0, z, w, w * .75, h, c, { shape: 'skirt' }); shapes.skirt = new THREE.CylinderGeometry(.32, .5, 1, 8).toNonIndexed();
const SKIN = '#cfa585', LOOK = {
  monk: [cone('#b87a3c', .72, 1.36, 0), b(0, 0, 1.38, .24, .26, .3, SKIN, { round: 1 }), b(-.05, 0, .75, .5, .5, .5, '#8a4f2b', { round: 1 })],
  gentleman: [cone('#dcd8cc', .8, 1.42, 0), b(-.36, 0, .72, .2, .34, .6, '#cfcabb'), b(.36, 0, .72, .2, .34, .6, '#cfcabb'), b(0, 0, 1.44, .24, .26, .3, SKIN, { round: 1 }), b(0, 0, 1.68, .26, .24, .22, '#1d1b1b')],
  lady: [cone('#a8564e', .9, .95, 0), b(0, 0, .85, .42, .3, .5, '#e4d3b4'), b(-.32, 0, .75, .18, .3, .5, '#e4d3b4'), b(.32, 0, .75, .18, .3, .5, '#e4d3b4'), b(0, 0, 1.34, .22, .24, .28, SKIN, { round: 1 }), b(-.08, 0, 1.6, .12, .12, .26, '#1d1b1b', { round: 1 }), b(.08, 0, 1.6, .12, .12, .26, '#1d1b1b', { round: 1 })],
  porter: [b(-.11, 0, 0, .2, .22, .72, '#7d7358'), b(.11, 0, 0, .2, .22, .72, '#7d7358'), b(0, 0, .68, .44, .28, .66, '#a39470'), b(0, 0, 1.36, .23, .25, .28, SKIN, { round: 1 }), b(0, 0, 1.6, .14, .14, .14, '#1d1b1b', { round: 1 }), b(0, 0, 1.3, 1.9, .06, .06, '#5a4632'), b(-.9, 0, .5, .46, .46, .36, '#8b7348'), b(.9, 0, .5, .46, .46, .36, '#8b7348')] };
const crowd = {}, dummy = new THREE.Object3D();
for (const k in LOOK) { const list = PEOPLE.filter(p => p.kind === k), m = new THREE.InstancedMesh(join(LOOK[k]), mat, list.length); m.frustumCulled = false; day.add(m); crowd[k] = { list, m }; list.forEach((p, i) => { p.leg = 0; p.go = 0; p.pace = 1 + (i % 4) * .12; p.x = p.way[0][0]; p.y = p.way[0][1]; p.face = p.look || 0; }); }
{ let i = 3; for (const p of PEOPLE) if (p.way.length > 1) { p.go = (i = i * 37 % 101) / 101 * 40; } }
function walkPeople(dt, time) {
  for (const k in crowd) crowd[k].list.forEach((p, i) => {
    if (p.way.length > 1) {
      // there and back along the way; whoever meets you waits
      const w = p.way, dx = me.x - p.x, dy = me.y - p.y, front = dx * Math.sin(p.face) + dy * Math.cos(p.face); if (!(Math.hypot(dx, dy) < 1.5 && front > 0)) p.go += dt * p.pace;
      let all = 0; const len = w.slice(1).map((q, j) => { const l = Math.hypot(q[0] - w[j][0], q[1] - w[j][1]); all += l; return l; }); let d = p.go % (all * 2), back = d > all; if (back) d = 2 * all - d;
      let j = 0; while (j < len.length - 1 && d > len[j]) d -= len[j++]; const f = d / len[j], a = w[j], c = w[j + 1]; p.x = a[0] + (c[0] - a[0]) * f; p.y = a[1] + (c[1] - a[1]) * f;
      const want = Math.atan2(c[0] - a[0], c[1] - a[1]) + (back ? Math.PI : 0), turn = Math.atan2(Math.sin(want - p.face), Math.cos(want - p.face)); p.face += turn * Math.min(1, dt * 6);
    } else if (p.id && Math.hypot(me.x - p.x, me.y - p.y) < 5) { const want = Math.atan2(me.x - p.x, me.y - p.y); p.face += Math.atan2(Math.sin(want - p.face), Math.cos(want - p.face)) * Math.min(1, dt * 4); }
    const bob = p.way.length > 1 && !calm ? Math.abs(Math.sin(p.go * 3.6)) * .035 : 0, s = p.young ? .84 : 1; dummy.position.set(p.x, bob - (p.sit ? .48 : 0), -p.y); dummy.rotation.y = Math.PI - p.face; dummy.scale.setScalar(s); dummy.updateMatrix(); crowd[k].m.setMatrixAt(i, dummy.matrix);
  });
  for (const k in crowd) crowd[k].m.instanceMatrix.needsUpdate = true;
}

// ---- the player ----
const me = { x: NOW.start.x, y: NOW.start.y, look: 0, tilt: 0, up: 0, step: 0 }; let s = fresh(), busy = true, playing = false, began = 0;
const keys = {}, move = { x: 0, y: 0 }; const T = () => s.time === 'now' ? NOW : THEN;
addEventListener('keydown', e => { if (!playing) return; keys[e.code] = 1; if (/Arrow|Space/.test(e.code)) e.preventDefault(); if (!e.repeat && playing && (e.code === 'KeyE' || e.code === 'KeyQ' || (e.code === 'Enter' && e.target.tagName !== 'BUTTON'))) $('acts').children[e.code === 'KeyQ' ? 1 : 0]?.click(); });
addEventListener('keyup', e => keys[e.code] = 0); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
const touch = {}, cv = $('c'), mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
// computer: a click on the picture catches the mouse, Esc lets it go. Where that is refused, dragging still looks round
const turn = (x, y, k) => { me.look -= x * k; me.tilt = Math.max(-1.2, Math.min(1.2, me.tilt - y * k * .87)); };
cv.addEventListener('click', e => { if (playing && mouse && document.pointerLockElement !== cv) try { cv.requestPointerLock()?.catch?.(() => {}); } catch {} });
document.addEventListener('mousemove', e => { if (document.pointerLockElement === cv && !busy) turn(e.movementX, e.movementY, .0023); });
cv.addEventListener('pointerdown', e => { if (!playing) return; try { cv.setPointerCapture(e.pointerId); } catch {} const left = e.pointerType !== 'mouse' && e.clientX < innerWidth * .45 && !Object.values(touch).some(t => t.left); touch[e.pointerId] = { left, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }; if (left) { $('stick').hidden = false; $('stick').style.left = e.clientX + 'px'; $('stick').style.top = e.clientY + 'px'; } });
cv.addEventListener('pointermove', e => { const t = touch[e.pointerId]; if (!t || document.pointerLockElement === cv) return; if (t.left) { let x = (e.clientX - t.x0) / 46, y = (e.clientY - t.y0) / 46; const l = Math.max(1, Math.hypot(x, y)); move.x = x / l; move.y = -y / l; $('stick').firstChild.style.transform = `translate(${move.x * 34}px,${-move.y * 34}px)`; } else { turn(e.clientX - t.x, e.clientY - t.y, .0052); t.x = e.clientX; t.y = e.clientY; } });
const lift = e => { if (touch[e.pointerId]?.left) { move.x = move.y = 0; $('stick').hidden = true; $('stick').firstChild.style.transform = ''; } delete touch[e.pointerId]; }; cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
// look 0 = north; it grows to the left, as the camera turns
function stepMe(dt) {
  if (busy) return; let f = move.y + (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0), r = move.x + (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  if (keys.ArrowLeft) me.look += dt * 1.9; if (keys.ArrowRight) me.look -= dt * 1.9;
  const l = Math.hypot(f, r); if (l < .08) return; const v = (keys.ShiftLeft || keys.ShiftRight ? 6 : 3.8) * Math.min(1, l) * dt / l, S = Math.sin(me.look), C = Math.cos(me.look), dx = (-S * f + C * r) * v, dy = (C * f + S * r) * v;
  if (ok(me.x + dx, me.y)) me.x += dx; if (ok(me.x, me.y + dy)) me.y += dy; me.step += v * l;
}
const ok = (x, y) => free(T(), x, y) && !(s.time === 'now' && s.trees.some(id => { const p = PLOTS.find(q => q.id === id); return Math.hypot(x - p.x, y - p.y) < 1.35 && Math.hypot(x - p.x, y - p.y) < Math.hypot(me.x - p.x, me.y - p.y); }));

// ---- telling ----
let fade, offered = ''; const say = t => { if (!t) return; $('say').textContent = t; $('say').style.opacity = 1; clearTimeout(fade); fade = setTimeout(() => $('say').style.opacity = 0, 3500 + t.length * 55); };
function dress() {
  $('year').textContent = T().year; $('goal').textContent = goal(s).say; for (const p of PLOTS) { seedling[p.id].visible = giant[p.id].visible = s.trees.includes(p.id); }
  lantern.visible = s.lantern; lantern.position.copy(V(-4.2, -6.2, .9)); dust.visible = s.wood || s.seen; const on = s.chest === 'roof'; chest.position.copy(on ? V(CHEST.x, CHEST.y, CHEST.z) : V(PLOTS[0].x - 2.2, PLOTS[0].y - .6, 0)); renderer.shadowMap.needsUpdate = true; offered = '';
}
function offer() {
  const l = busy ? [] : things(s).filter(t => Math.hypot(t.x - me.x, t.y - me.y) < t.r).sort((p, q) => Math.hypot(p.x - me.x, p.y - me.y) / p.r - Math.hypot(q.x - me.x, q.y - me.y) / q.r).slice(0, 2), key = l.map(t => t.id).join(); if (key === offered) return; offered = key;
  $('acts').replaceChildren(...l.map((t, i) => { const e = document.createElement('button'); e.textContent = t.say; if (mouse) { const k = document.createElement('kbd'); k.textContent = 'EQ'[i]; e.prepend(k); } e.onclick = () => run(t.id); return e; }));
}
const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
async function tween(ms, f) { if (still) return f(1); const t0 = performance.now(); await new Promise(done => { const g = () => { const k = Math.min(1, (performance.now() - t0) / ms); f(k); k < 1 ? requestAnimationFrame(g) : done(); }; g(); }); }
async function run(id) {
  if (busy) return; busy = true; offer(); const from = T().year, r = act(s, id);
  if (r.cross) {
    const D = $('dark'), to = T().year; sound.bell(); await wait(500); sound.place('none', 2); D.textContent = from; D.style.color = '#fff0'; await tween(calm ? 600 : 1700, k => { D.style.opacity = k; });
    D.style.color = '#e9c98e'; await tween(calm ? 500 : 2400, k => D.textContent = Math.round(from + (to - from) * k * k * (3 - 2 * k)));
    const p = to === 490 ? THEN.start : { x: -11.5, y: 3.5, look: s.trees.includes('east') ? -1.6 : -2.2 }; Object.assign(me, { x: p.x, y: p.y, look: p.look > 0 ? -p.look : p.look, tilt: to === 490 && s.crossings === 1 ? .62 : .12 }); dress(); sound.place(s.time, 3); await wait(500); D.style.color = '#fff0';
    if (to === 490) D.style.background = '#fff6df'; await tween(calm ? 600 : 2000, k => D.style.opacity = 1 - k); if (to === 490 && s.crossings === 1) await tween(calm ? 1 : 2600, k => me.tilt = .62 - .54 * k * k * (3 - 2 * k)); D.style.background = '#000'; D.textContent = '';
  } else if (r.climb) {
    const x = me.x, y = me.y; await tween(1700, k => { me.up = k * 3.7; me.x = x + (PLOTS[0].x + .8 - x) * k; me.y = y + (PLOTS[0].y + 1.3 - y) * k; me.look = -Math.PI / 2 - .3; }); await wait(700); dress(); await tween(1300, k => { me.up = (1 - k) * 3.7; me.x = PLOTS[0].x + .8 - 3.6 * k; }); me.look = -Math.PI / 2; me.tilt = -.25;
  }
  if (r.end) { figure.visible = true; figure.position.copy(chest.position).add(new THREE.Vector3(0, .66, 0)); $('facts').textContent = `You crossed ${s.crossings} times in about ${Math.max(1, Math.round((performance.now() - began) / 60000))} min.`; dress(); $('end').hidden = false; playing = false; document.exitPointerLock?.(); $('on').focus(); }
  else { dress(); say(r.say); }
  busy = false; offer();
}

// ---- drawing ----
const mark = $('mark'), q = new THREE.Vector3();
function draw(dt, t) {
  stepMe(dt); if (s.time === 'then') walkPeople(dt, t); offer(); const bob = calm ? 0 : Math.sin(me.step * 4.2) * .025;
  camera.position.copy(V(me.x, me.y, 1.62 + me.up + bob)); camera.rotation.set(me.tilt, me.look, 0);
  if (s.lantern) lamp.position.copy(V(-6, -8, 2.2)); else lamp.position.copy(V(me.x - Math.sin(me.look) * .8, me.y + Math.cos(me.look) * .8, 1.7));
  if (s.lantern && s.time === 'now' && s.crossings) lamp.position.copy(V(me.x, me.y, 2.4)); // you take it along again after the first crossing
  lantern.visible = s.lantern && !s.crossings;
  const g = goal(s).at; if (g && playing) { q.copy(V(g.x, g.y, 2.1)).project(camera); const front = q.z < 1, x = front ? Math.max(-.9, Math.min(.9, q.x)) : q.x > 0 ? -.9 : .9, y = front ? Math.max(-.5, Math.min(.6, q.y)) : 0; mark.hidden = false; mark.style.translate = `${(x + 1) / 2 * innerWidth}px ${(1 - y) / 2 * innerHeight}px`; } else mark.hidden = true;
  renderer.render(s.time === 'now' ? night : day, camera);
}
const size = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < 1 ? 78 : 64; camera.updateProjectionMatrix(); }; addEventListener('resize', size); size();
let last = 0, slow = 0; const loop = t => { const dt = Math.min(.05, (t - last) / 1000); if (t - last > 34 && ++slow === 150 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() * .7)); size(); slow = 0; } last = t; draw(dt, t / 1000); requestAnimationFrame(loop); };
// warm both worlds up, so that the first crossing does not stutter
walkPeople(0, 0); for (const w of [day, night]) { renderer.shadowMap.needsUpdate = true; renderer.render(w, camera); } dress();
$('begin').disabled = false; $('begin').textContent = 'Begin in 1910';
$('begin').onclick = () => { $('begin').blur(); sound.start(); sound.place('now'); $('intro').hidden = true; $('ui').hidden = false; playing = true; busy = false; began = performance.now(); say('Midnight in the temple. Nobody has been here for a long time.'); };
$('sound').onclick = () => $('sound').textContent = sound.toggle() ? 'Sound on' : 'Sound off';
$('on').onclick = () => { $('on').blur(); $('end').hidden = true; playing = true; }; $('again').onclick = () => { $('again').blur(); s = fresh(); Object.assign(me, { x: 0, y: -22, look: 0, tilt: 0, up: 0 }); figure.visible = false; $('end').hidden = true; playing = true; began = performance.now(); sound.place('now'); dress(); say('Midnight in the temple.'); };
if (still || /live/.test(location.search)) window.test = { me, get s() { return s; }, run, draw, things: () => things(s), info: () => renderer.info.render, keys, move };
if (!still) requestAnimationFrame(loop);
draw(0, 0);
