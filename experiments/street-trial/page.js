// One street: code-made houses, Blender people walking in it, things to use, and a porter who can be hit. First person, or seen from the side.
import * as THREE from 'three';
import R from '@dimforge/rapier3d-compat';
import { three, scene, camera, plan, world as at3, make, facts, walls, clay, set, size, state, mirror, draw, lighter, still } from './town.js';
import { Boned } from './boned.js';
import { Kind, picture } from '../city-people/people.js';
import { DYES } from '../city-people/crowd.js';
import { Fighter, facing } from './fighter.js';
import { ease } from './skeleton.js';
import { Room, physics, STEP } from './room.js';
import { GROUP } from './ragdoll.js';

const $ = id => document.getElementById(id), say = t => { $('say').textContent = t; }, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 0, 1), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), phone = matchMedia('(pointer: coarse)').matches;
const choice = { fall: 'recorded', view: 'eyes' }, me = { x: 6.6, y: -5.4, a: Math.PI - .35, look: -.04, step: 0, speed: 0, blow: null, next: 0, guard: 0, u: 0, G: null, X: null };
let town, room, world, porter, porterLook, body, crowd = [], held = null, shards = [], time = 0, shake = 0, told = 0;

// ---- sounds, made on the spot
let ear; const sound = (kind, loud = 1) => { if (!ear || ear.state !== 'running') return; const long = { thud: .16, crash: .5, step: .06, drop: .22 }[kind], n = ear.sampleRate * long, b = ear.createBuffer(1, n, ear.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) { const t = i / n; d[i] = kind === 'crash' ? (Math.random() * 2 - 1) * (Math.exp(-9 * t) + (Math.random() < .004 ? .8 : 0) * (1 - t)) : (Math.random() * 2 - 1) * Math.exp(-7 * t); } const s = ear.createBufferSource(), f = ear.createBiquadFilter(), g = ear.createGain(); s.buffer = b; f.type = kind === 'crash' ? 'highpass' : 'lowpass'; f.frequency.value = { thud: 260, crash: 1700, step: 500, drop: 160 }[kind]; g.gain.value = loud * { thud: 1.6, crash: .35, step: .12, drop: 1.3 }[kind]; s.connect(f).connect(g).connect(ear.destination); s.start(); };
const wake = () => { ear ||= new (window.AudioContext || window.webkitAudioContext)(); if (ear.state === 'suspended') ear.resume(); };

// ---- things: they stand, are carried, fly and break
const SIZE = { pot: [.19, .175], bucket: [.17, .165], basket: [.19, .07], jar: [.2, .17] };      // radius, half the height
function thing(o) {
  const [r, h] = SIZE[o.name], b = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(o.x, o.y, h + .012).setCcdEnabled(true).setAngularDamping(.6)); world.createCollider(R.ColliderDesc.cylinder(h, r).setRotation(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2)).setMass(o.name === 'basket' ? .7 : 4).setFriction(.8).setRestitution(.05).setCollisionGroups(GROUP.thing), b);
  return Object.assign(o, { b, r, h, fly: 0, breaks: o.name === 'pot' || o.name === 'jar', was: 0 });
}
function placeThing(o) { const p = o.b.translation(), q = new THREE.Quaternion().copy(o.b.rotation()); o.g.quaternion.copy(q); o.g.position.copy(V(0, 0, -o.h).applyQuaternion(q)).add(p); }
let clayBoth; function smash(o, v) {                                               // the shape of the pot, cut into pieces around random points, each with a body of its own
  const pieces = [...Array(15)].map(() => V(Math.random() - .5, Math.random() - .5, Math.random()).multiply(V(2 * o.r, 2 * o.r, 2 * o.h))); clayBoth ||= clay(); o.g.updateMatrix(); const groups = pieces.map(() => []);
  o.g.children.filter(m => m.name === 'clay').forEach((m, n) => { const p = m.geometry.attributes.position.array, f = m.geometry.index.array; for (let i = 0; i < f.length; i += 3) { const c = V(p[f[i] * 3] + p[f[i + 1] * 3] + p[f[i + 2] * 3], p[f[i] * 3 + 1] + p[f[i + 1] * 3 + 1] + p[f[i + 2] * 3 + 1], p[f[i] * 3 + 2] + p[f[i + 1] * 3 + 2] + p[f[i + 2] * 3 + 2]).divideScalar(3); let best = 0, d = 9; pieces.forEach((q, j) => { const e = q.distanceToSquared(c); if (e < d) { d = e; best = j; } }); groups[best].push([m.geometry, f[i], f[i + 1], f[i + 2]]); } });
  for (const g of groups) {
    if (g.length < 12) continue; const mid = V(), pts = []; for (const [s, ...t] of g) for (const i of t) pts.push(V().fromBufferAttribute(s.attributes.position, i)); pts.forEach(p => mid.add(p)); mid.divideScalar(pts.length); const n = pts.length, G = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), tint = new Uint8Array(n * 4); let k = 0;
    for (const [s, ...t] of g) for (const i of t) { pts[k].clone().sub(mid).toArray(pos, k * 3); for (let j = 0; j < 3; j++) nor[k * 3 + j] = s.attributes.normal.array[i * 3 + j]; for (let j = 0; j < 2; j++) uv[k * 2 + j] = s.attributes.uv.array[i * 2 + j]; for (let j = 0; j < 4; j++) tint[k * 4 + j] = s.attributes.tint.array[i * 4 + j]; k++; }
    G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); G.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); G.setAttribute('tint', new THREE.BufferAttribute(tint, 4, true)); const m = new THREE.Mesh(G, clayBoth); m.castShadow = m.receiveShadow = true; const hull = R.ColliderDesc.convexHull(pos); if (!hull) { G.dispose(); continue; }
    const p = mid.clone().applyMatrix4(o.g.matrix), out = mid.clone().setZ(0).normalize().applyQuaternion(o.g.quaternion), b = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x, p.y, Math.max(.03, p.z)).setRotation(o.g.quaternion).setLinvel(v.x * .35 + out.x * 1.3, v.y * .35 + out.y * 1.3, .8 + Math.random() * 1.2).setAngvel(V(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(14)).setLinearDamping(.3).setAngularDamping(1)); world.createCollider(hull.setDensity(1500).setFriction(.9).setCollisionGroups(GROUP.thing), b); plan.add(m); shards.push({ m, b, t: 0 });
  }
  while (shards.length > 60) { const s = shards.shift(); world.removeRigidBody(s.b); plan.remove(s.m); s.m.geometry.dispose(); } o.gone = 9; o.g.visible = false; world.removeRigidBody(o.b); o.b = null; sound('crash');
}
function renew(o) { o.g.visible = true; thing(o); placeThing(o); }                 // a broken pot stands at its place again after a while
const hands = () => { const f = ahead(); return V(me.x, me.y, 1.27 + me.look * .3).add(f.multiplyScalar(.56)); }, ahead = (up = 0) => V(Math.sin(me.a), -Math.cos(me.a), up).normalize();

// ---- what lies before one: the nearest thing one can use
function reachable() {
  if (held) return { do: 'Throw it', it: held }; const f = ahead(); let best = null, d = 2.3;
  for (const o of town.loose) if (o.b) { const p = o.b.translation(), dx = p.x - me.x, dy = p.y - me.y, l = Math.hypot(dx, dy); if (l < d && (dx * f.x + dy * f.y) / l > .6 && l < 1.75) { d = l; best = { do: `Pick up the ${o.name}`, it: o }; } }
  for (const o of town.doors) { const dx = o.x - me.x, dy = o.y - me.y, l = Math.hypot(dx, dy); if (l < Math.min(d + .3, 2.6) && (dx * f.x + dy * f.y) / l > .55) { d = l; best = { do: Math.abs(o.want) > .3 ? 'Close the door' : 'Open the door', it: o, door: true }; } } return best;
}
function use() {
  const w = reachable(); if (!w) return; if (w.door) { w.it.want = Math.abs(w.it.want) > .3 ? 0 : 1.75; sound('step', 2); return; }
  if (held) { const o = held, v = ahead(.32 + me.look).multiplyScalar(7.5); held = null; o.b.setBodyType(R.RigidBodyType.Dynamic, true); o.b.setLinvel(v, true); o.b.setAngvel(V(-v.y, v.x, 0).multiplyScalar(.6), true); o.fly = 1.6; o.was = v.length(); return; }
  held = w.it; held.b.setBodyType(R.RigidBodyType.KinematicPositionBased, true);
}
// ---- punching: three recorded blows, one after the other
const BLOWS = [['jab', .62], ['cross', .2], ['body', .06]];                        // where in the recording each begins, in seconds
function punch() {
  if (me.blow || held) return; const [name, from] = BLOWS[me.next++ % 3]; me.blow = { name, t: from, land: body.sk.moves[name].reach.t, end: Math.min(body.sk.moves[name].seconds, body.sk.moves[name].reach.t + .3), side: body.sk.moves[name].reach.side, done: false }; sound('step', 1.4);
  const p = porter.at, dx = p.x - me.x, dy = p.y - me.y, l = Math.hypot(dx, dy), turn = facing(dx, dy); if (porter.up && l < 1.9 && Math.abs(wrap(turn - me.a)) < .8) me.blow.to = { x: p.x - dx / l * .75, y: p.y - dy / l * .75, a: turn };      // the last step towards somebody is taken for you, so that the fist arrives
}
function land() { const p = porter.at, dx = p.x - me.x, dy = p.y - me.y, l = Math.hypot(dx, dy); if (porter.up && l < 1.05 && Math.abs(wrap(facing(dx, dy) - me.a)) < .6) { porter.hit(me, me.blow.side, false, choice.fall); sound('thud'); shake = 1; me.count = porter.hits; } }

// ---- hands on the page
const keys = {}, stick = { x: 0, y: 0, id: null }, drag = { id: null };
addEventListener('keydown', e => { if (e.repeat) return; keys[e.code] = true; if (e.code === 'Space' || e.code === 'KeyF') { wake(); punch(); e.preventDefault(); } if (e.code === 'KeyE') { wake(); use(); } }); addEventListener('keyup', e => { keys[e.code] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
three.domElement.addEventListener('pointerdown', e => { wake(); three.domElement.setPointerCapture(e.pointerId); if (e.pointerType !== 'mouse' && e.clientX < innerWidth * .45 && stick.id === null) Object.assign(stick, { id: e.pointerId, ox: e.clientX, oy: e.clientY }), $('stick').hidden = false, $('stick').style.transform = `translate(${e.clientX - 48}px,${e.clientY - 48}px)`; else if (drag.id === null) Object.assign(drag, { id: e.pointerId, x: e.clientX, y: e.clientY, far: 0, mouse: e.pointerType === 'mouse' }); });
three.domElement.addEventListener('pointermove', e => { if (e.pointerId === stick.id) { let x = (e.clientX - stick.ox) / 48, y = (e.clientY - stick.oy) / 48; const l = Math.max(1, Math.hypot(x, y)); stick.x = x / l; stick.y = y / l; $('knob').style.transform = `translate(${stick.x * 30}px,${stick.y * 30}px)`; } else if (e.pointerId === drag.id) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.far += Math.abs(dx) + Math.abs(dy); me.a -= dx * .0052; me.look = Math.max(-1.1, Math.min(.9, me.look - dy * .004)); } });
const lift = e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; $('stick').hidden = true; $('knob').style.transform = ''; } if (e.pointerId === drag.id) { if (drag.mouse && drag.far < 4 && e.type === 'pointerup') punch(); drag.id = null; } }; for (const t of ['pointerup', 'pointercancel']) three.domElement.addEventListener(t, lift);
$('punch').onclick = () => { wake(); punch(); }; $('use').onclick = () => { wake(); use(); };
const press = (name, value) => { for (const b of document.querySelectorAll(`[data-${name}]`)) b.setAttribute('aria-pressed', b.dataset[name] === value); }; for (const name of ['fall', 'view']) for (const b of document.querySelectorAll(`[data-${name}]`)) b.onclick = () => { choice[name] = b.dataset[name]; press(name, choice[name]); }; for (const b of document.querySelectorAll('[data-mood]')) b.onclick = () => { set(b.dataset.mood); press('mood', b.dataset.mood); };

// through one's own eyes the recorded fists would mostly stay below the picture: here the arms go where one sees them, at the times of the recording
function myArms(p) {
  const { sk } = body, b = me.blow, k = b ? (b.t < b.land ? ease((b.t - b.land + .2) / .2) : 1 - ease((b.t - b.land) / .28)) : 0; sk.copy(sk.stand, p); sk.solve(p); if (b) sk.turn(p, 'Spine2', new THREE.Quaternion().setFromAxisAngle(UP, (b.side === 'L' ? -1 : 1) * .45 * k));
  for (const [s, m] of [['L', 1], ['R', -1]]) { const hit = b?.side === s ? k : 0, sway = Math.sin(time * 2.2 + m) * .006; sk.limb(p, s + ' UpperArm', s + ' Forearm', s + ' Hand', V(m * .13, -.40, 1.36 + sway).lerp(V(m * .02, -.72, 1.50), hit), V(m * .7, .2, -1)); p.q[sk.ix[s + ' Hand']].copy(sk.stand.q[sk.ix[s + ' Hand']]); }
}

// ---- one moment further
let rest = 0; function step(dt) {
  time += dt; shake = Math.max(0, shake - dt * 5);
  // the player
  let mx = stick.x + (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), my = -stick.y + (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0); const l = Math.hypot(mx, my); if (l > 1) { mx /= l; my /= l; }
  const blow = me.blow, want = (blow ? 0 : 1) * Math.min(1, l) * 1.75; me.speed += (want - me.speed) * Math.min(1, dt * 9); if (me.speed > .02 && l > .01) { const f = ahead(), r = V(-f.y, f.x, 0).negate(); let x = me.x + (f.x * my + r.x * mx) * me.speed * dt / Math.max(l, 1e-3) * Math.min(1, l), y = me.y + (f.y * my + r.y * mx) * me.speed * dt / Math.max(l, 1e-3) * Math.min(1, l); [me.x, me.y] = [x, y]; }
  if (blow?.to && blow.t < blow.land) { const k = 1 - Math.exp(-dt * 13); me.x += (blow.to.x - me.x) * k; me.y += (blow.to.y - me.y) * k; me.a += wrap(blow.to.a - me.a) * k; }
  for (const [i, p] of [...crowd.map(c => c.at || {}), porter.at].entries()) { const dx = me.x - p.x, dy = me.y - p.y, d = Math.hypot(dx, dy), near = i < crowd.length ? .55 : porter.up ? .62 : .85; if (d < near && d > 1e-4) { me.x += dx / d * (near - d); me.y += dy / d * (near - d); } } [me.x, me.y] = room.out(me.x, me.y, .3);
  // the player's own body: walking as stored, blows as recorded
  const sk = body.sk; if (blow) { blow.t += dt; if (!blow.done && blow.t >= blow.land) { blow.done = true; land(); } if (blow.t >= blow.end) { me.blow = null; me.guard = 1.1; me.last = sk.sample(blow.name, blow.end, sk.pose()); me.since = 0; } } else me.guard = Math.max(0, me.guard - dt);
  const fight = me.blow || me.guard > 0 && me.speed < .25, u = fight || held ? Math.min(1, me.u + dt / .1) : Math.max(0, me.u - dt / .3); me.u = u; me.since = (me.since || 0) + dt; const p = me.pose; if (me.blow) sk.sample(me.blow.name, me.blow.t, p); else if (held) sk.copy(sk.stand, p); else if (me.last) sk.mix(me.last, sk.sample('guard', 6 / 30 + Math.sin(time * 2) * .12, me.tmp), ease(me.since / .25), p); if (choice.view === 'eyes' && fight) myArms(p); for (const s of 'LR') if (!held) sk.fist(p, s);
  if (me.blow || !held) { p.hips.x = p.hips.x * .5; p.hips.y = p.hips.y * .5; }
  const own = { x: me.x, y: me.y, a: me.a }, turn = new THREE.Quaternion().setFromAxisAngle(UP, me.a); if (held) { const c = hands(), o = held, r = V(Math.cos(me.a), Math.sin(me.a), 0); o.b.setNextKinematicTranslation(c); o.b.setNextKinematicRotation(turn); const local = v => v.sub(V(me.x, me.y, 0)).applyAxisAngle(UP, -me.a); for (const [s, k] of [['L', 1], ['R', -1]]) sk.limb(p, s + ' UpperArm', s + ' Forearm', s + ' Hand', local(c.clone().addScaledVector(r, k * (o.r + .035)).add(ahead().multiplyScalar(-.09)).add(V(0, 0, -.02))), V(k * .6, .5, -1)); }
  sk.copy(p, me.tmp); me.tmp.q[0].premultiply(turn); me.tmp.hips.applyQuaternion(turn).add(V(me.x, me.y, 0)); sk.solve(me.tmp, me.G, me.X); me.step += me.speed * (my < -.2 ? -1 : 1) * dt / body.h.stride; body.show(me.speed > .15 ? body.moment('walk', me.step) : body.moment('stand', time / body.acts.stand.seconds), own, u, me.G, me.X);
  // the physics, in small steps of its own
  rest = Math.min(rest + dt, .07); while (rest >= STEP) { rest -= STEP; porter.doll?.hold(STEP); world.step(); }
  for (const o of town.loose) { if (!o.b) { if ((o.gone -= dt) <= 0) renew(o); continue; } placeThing(o); if (o === held) continue; const v = V().copy(o.b.linvel()), s = v.length(); if (o.fly > 0) { o.fly -= dt; const c = porter.up ? V(porter.place.x, porter.place.y, 1.15) : null, q = o.b.translation(); if (c && Math.hypot(q.x - c.x, q.y - c.y) < .42 && q.z > .35 && q.z < 1.85 && s > 2) { porter.hit(me, Math.random() < .5 ? 'L' : 'R', true, choice.fall); sound('thud'); if (o.breaks) smash(o, v); else { o.b.setLinvel(v.multiplyScalar(-.2), true); o.fly = 0; } continue; } } if (o.breaks && o.was - s > 2.6) { smash(o, v); continue; } if (!o.breaks && o.was - s > 2) sound('drop', .6); o.was = s; const q = o.b.translation(); if (q.z < -1) { o.b.setTranslation(V(o.x, o.y, o.h + .02), true); o.b.setLinvel(V(), true); } }
  for (const s of shards) { s.m.position.copy(s.b.translation()); s.m.quaternion.copy(s.b.rotation()); }
  for (const o of town.doors) { o.now += (o.want - o.now) * Math.min(1, dt * 4.5); o.g.rotation.z = -o.side * -o.now * 1; }
  // the others
  const was = porter.mode; porter.step(dt); if (was !== 'lie' && porter.mode === 'lie') sound('drop'); if (was === 'stand' && porter.mode !== 'stand') told++; porterLook.show(porterLook.moment('stand', time / porterLook.acts.stand.seconds), porter.mode === 'stand' ? porter.place : { x: 0, y: 0, a: 0 }, porter.use, porter.G, porter.X);
  for (const c of crowd) { let slow = false; if (c.at) { const f = V(Math.sin(c.at.turn), -Math.cos(c.at.turn), 0); for (const q of [me, porter.at]) { const dx = q.x - c.at.x, dy = q.y - c.at.y, d = Math.hypot(dx, dy); if (d < 1.3 && (dx * f.x + dy * f.y) / d > .3) slow = true; } } c.go = Math.max(0, Math.min(1, (c.go ?? 1) + dt * (slow ? -4 : 2))); c.t += dt * c.go; c.kind.place(c.t); c.at = c.kind.people[0].now; }
  // the eye
  if (choice.view === 'eyes') { const f = ahead(), bob = Math.abs(Math.sin(me.step * Math.PI * 2)) * .02 * Math.min(1, me.speed), e = at3(me.x + f.x * .1, me.y + f.y * .1, 1.6 + bob); camera.position.copy(e); const c = Math.cos(me.look + shake * .015), d = at3(Math.sin(me.a) * c, -Math.cos(me.a) * c, Math.sin(me.look + shake * .015)); camera.up.set(0, 1, 0); camera.lookAt(e.clone().add(d)); camera.fov = innerWidth < innerHeight ? 78 : 62; }
  else { const q = porter.at, near = Math.hypot(q.x - me.x, q.y - me.y) < 4, mid = near ? [(me.x + q.x) / 2, (me.y + q.y) / 2] : [me.x, me.y], a = near ? facing(q.x - me.x, q.y - me.y) : me.a; if (me.side === undefined) me.side = a; me.side += wrap(a - me.side) * Math.min(1, dt * (porter.up ? 1.5 : .2)); const far = innerWidth < innerHeight ? 5.2 : 3.6; let ox = Math.cos(me.side), oy = Math.sin(me.side); if (oy > 0) { ox = -ox; oy = -oy; } if (mid[1] + oy * far > -2 && Math.abs(oy) < .5) { oy = -.75; ox = Math.sign(ox) * .66; } const [cx, cy] = room.out(mid[0] + ox * far, mid[1] + oy * far, .25); me.cam ||= V(cx, cy, 1.5); me.cam.lerp(V(cx, cy, 1.45), Math.min(1, dt * 4)); me.aim ||= V(...mid, .95); me.aim.lerp(V(...mid, .92), Math.min(1, dt * 5)); camera.position.copy(at3(...me.cam.toArray())); camera.lookAt(at3(...me.aim.toArray())); camera.fov = 48; }
  camera.updateProjectionMatrix(); const eyes = choice.view === 'eyes'; if (eyes !== me.eyes) { me.eyes = eyes; body.armsOnly(eyes); }
  hint();
}
let words = ''; function hint() {
  const w = reachable(), t = w ? w.do : ''; if ($('use').textContent !== t) $('use').textContent = t; $('use').hidden = !w; const d = Math.hypot(porter.at.x - me.x, porter.at.y - me.y), s = held ? 'Throw it at the porter, at a wall or on the ground' : porter.mode === 'fall' || porter.mode === 'physics' ? '' : porter.mode === 'lie' || porter.mode === 'up' ? 'He gets up again' : d < 2 ? (told ? 'Three hits and he falls' : 'Punch him: the third hit makes him fall') : told ? '' : phone ? 'Left thumb walks, right thumb looks. The porter with the straw hat can be hit.' : 'W A S D to walk, drag to look, click or space to punch, E to use things. The porter with the straw hat can be hit.'; if (s !== words) { words = s; $('hint').textContent = s; }
}
let last = 0, beats = []; function loop(t) { requestAnimationFrame(loop); const ms = t - last; last = t; step(Math.min(.05, ms / 1000)); draw(); if (ms < 900) beats.push(ms); if (beats.length === 45) { const m = beats.sort((a, b) => a - b)[22]; beats = []; $('count').textContent = `${Math.round(1000 / m)} pictures a second`; if (m > 40) lighter(); } }

(async () => {
  try {
    say('Building the street'); await new Promise(r => setTimeout(r, 60)); town = make(); await R.init(); world = physics(R, walls); room = new Room(walls); town.loose.forEach(o => { thing(o); placeThing(o); });
    say('The people are coming'); const g = n => picture(`ground/${n}.jpg`, false, true), cloth = { col: g('rough_linen_diff'), nor: g('rough_linen_nor'), straw: g('wicker_basket_01_diff') }, B = n => new Boned(n).load(), P = n => new Kind(n).load(); const [a, b, c, d] = await Promise.all([B('porter'), B('clerk'), P('woman'), P('keeper')]);
    const dress = (k, i, j) => plan.add(k.crowd([{ a: DYES[k.name][i], b: '#3a3d42', size: 1, phase: 0 }], cloth)); porterLook = a; dress(a, 0); body = b; dress(b, 1); me.pose = b.sk.pose(); me.tmp = b.sk.pose(); me.G = b.sk.restQ.map(q => q.clone()); me.X = b.sk.restX.map(v => v.clone());
    porter = new Fighter(a.sk, { x: 7.7, y: -3.4, a: -.5 }, room, { R, world });
    for (const [k, x0, x1, y, t] of [[c, -4, 13, -1.75, 9], [d, -3, 14.5, -6.6, 3]]) { const go = Math.floor((x1 - x0) / k.h.stride) - 3, there = k.day([['stand', 3], ['start'], ['walk', go], ['stop'], ['stand', 4], ['left'], ['left'], ['start'], ['walk', go], ['stop'], ['left'], ['left']], [x0, y, Math.PI / 2]), p = { a: DYES[k.name][1], b: '#26272b', phase: 0, at: t => (p.now = there(t)) }; plan.add(k.crowd([p], cloth)); crowd.push({ kind: k, t }); }
    me.a = facing(porter.place.x - me.x, porter.place.y - me.y); size(); await set(new URLSearchParams(location.search).get('mood') || 'day'); state.ready = true; step(0); mirror(); $('wait').hidden = true; if (!still) requestAnimationFrame(loop); window.trial = { step, draw, me, choice, punch, use, porter, town, room, world, camera, facts, at3, crowd, stick, set, body, porterLook, shards, get held() { return held; }, ready: true };
  } catch (e) { say('It could not load: ' + e.message); console.error(e); }
})();
