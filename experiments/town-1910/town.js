// The engine that all quarters of 1910 share: builds the parts near and far, the rooms when somebody comes close, walks through doors and up stairs, and hands the lamps of the town to the few lights a computer can afford.
// A quarter is a page.js with a list: run({ look, parts, ways, things, ... }), see ../market/page.js.
import * as THREE from 'three';
import { collect, forget, tileShapes, openness } from '../canal-street/kit.js';
import * as notes from './notes.js';
import { dressTown, moodOfThings } from './materials.js';
import { peopleOf } from './folk.js';
import { country } from './land.js';

const $ = id => document.getElementById(id), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3], EYE = 1.6;
const FLAT = new Set(['mud', 'ao', 'dye', 'net', 'ash', 'paper', 'earthGround', 'whitePaper', 'pavers', 'fields', 'print', 'signs', 'glass', 'flame', 'threads', 'mat', 'grainy']), UNSHADED = new Set(['ao', 'ember', 'flame']);

export function run(cfg) {
  const { look } = cfg, { three, camera, world, scene, plan, shape, shade, size, lighter, ready, still, phone, rich, pass } = look, inner = look.inner, M = look.M, kinds = tileShapes(), parts = [], facts = { ms: 0 }, things = dressTown({ ...look, ...inner });
  if (!M.mud && M.earthGround) M.mud = M.earthGround;
  const reach = { v: cfg.reach || (phone ? 13 : rich ? 26 : 19) }, me = { x: 0, y: 0, z: 0, a: 0, look: 0, over: null }, missing = new Set(); let time = 0, mood = 'day', exposure = 1, indoors = 0, here = null;

  // ---- shapes to the graphics card
  function group(made) {
    const g = new THREE.Group(); g.tri = 0;
    for (const [k, m] of Object.entries(made.shapes)) { if (!m.f.length) continue; if (!M[k]) { missing.add(k); continue; } const o = new THREE.Mesh(shape(m), M[k]); o.castShadow = !FLAT.has(k); o.receiveShadow = !UNSHADED.has(k); if (k === 'ao') o.renderOrder = 2; o.name = k; g.add(o); g.tri += m.f.length / 3; }
    for (const [k, list] of Object.entries(made.tiles)) { if (!list.length) continue; const s = shape(kinds[k]), o = new THREE.InstancedMesh(s, M.tile, list.length), own = new Uint8Array(list.length * 4), x = new THREE.Matrix4(); list.forEach(({ m, c, n }, i) => { x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1); o.setMatrixAt(i, x); own.set([c[0] * 160, c[1] * 160, c[2] * 160, openness([m[9], m[10], m[11] + 0.04], n) * 255].map(v => Math.min(255, v)), i * 4); }); s.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true)); o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); g.add(o); g.tri += kinds[k].f.length / 3 * list.length; } return g;
  }
  const drop = g => { if (!g) return; plan.remove(g); g.traverse(o => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); }); };
  function build(p) { drop(p.near); drop(p.far); for (const j of notes.jobs(p.name)) drop(j.group); notes.open(p.name); p.far = group(collect(false, p.seed, p.make)); p.near = p.back ? null : group(collect(true, p.seed, p.make)); plan.add(p.far); if (p.near) { plan.add(p.near); p.near.visible = false; } }
  async function make(tell, pause) {
    const t0 = performance.now(), all = cfg.parts(facts.seed || 0).map(([name, box, seed, make, more]) => ({ name, box, seed, make, ...more })); if (cfg.land) all.push({ name: 'country', box: [-999, -999, 999, 999], seed: 9, back: true, make: () => country(cfg.land.inner, cfg.land) }); forget(); for (const p of parts) if (!all.some(q => q.name === p.name)) { drop(p.near); drop(p.far); }
    for (const p of all) { notes.open(p.name); collect(false, p.seed, p.make); } for (const [i, p] of all.entries()) { const old = parts.findIndex(q => q.name === p.name); if (old >= 0) { drop(parts[old].near); drop(parts[old].far); for (const j of notes.jobs(p.name)) drop(j.group); parts.splice(old, 1); } build(p); parts.push(p); tell?.(i + 1, all.length); await pause?.(); } facts.ms = performance.now() - t0; if (missing.size) console.warn('no surface for', [...missing].join(' ')); jobs = notes.everyJob(); shade();
  }
  let jobs = [];
  const off = (j, x, y) => Math.hypot(Math.max(j.reach[0] - x, 0, x - j.reach[2]), Math.max(j.reach[1] - y, 0, y - j.reach[3]));
  function furnish(j) { const t = performance.now(); j.group = group(notes.build(j, true)); j.group.visible = false; plan.add(j.group); facts.rooms = (facts.rooms || 0) + 1; facts.slowest = Math.max(facts.slowest || 0, performance.now() - t); folk?.arrive(j); }
  let last = 0; const SHOW = phone ? 9 : 17;
  function choose(x, y, z, t) {
    for (const p of parts) { if (!p.near) continue; const [a, b, c, d] = p.box, e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 13)), was = p.close; p.close = e < reach.v + (was ? 2 : 0); p.near.visible = p.close; p.far.visible = !p.close; if (was !== p.close) shade(); if (p.at) for (const g of [p.near, p.far]) { g.position.z = p.at + 0.018 * Math.sin(t * 0.9 + p.bob * 2.1); g.rotation.x = 0.012 * Math.sin(t * 0.72 + p.bob * 1.4); } }
    here = null; let next = null, best = 1e9; for (const j of jobs) { const d = off(j, x, y); if (!j.group) { if (d < best) { best = d; next = j; } } else { const on = d < SHOW + (j.group.visible ? 1.5 : 0) && z < j.at[2] + 14; if (on !== j.group.visible) { j.group.visible = on; } } if (d === 0 && z > j.at[2] + j.low && z < j.at[2] + j.high) { const [u, v] = j.back(x, y); if (u > j.box[0] && u < j.box[2] && v > j.box[1] && v < j.box[3]) here = j; } }
    if (still) for (const j of jobs) if (!j.group && off(j, x, y) < SHOW && z < 14) { furnish(j); j.group.visible = true; }
    if (next && !still && (best < 9 || t - last > 0.35)) { furnish(next); last = t; }
  }
  const onlyFar = on => { for (const p of parts) if (p.near) { p.near.visible = !on && p.close; p.far.visible = on || !p.close; } for (const j of jobs) if (j.group && on) j.group.visible = false; if (folk?.group) folk.group.visible = !on; };

  // ---- the lamps: many in the town, a few lights that stand where they are needed
  const OUT = { day: 0, evening: 7, night: 10 }, IN = { day: 2.5, evening: 5, night: 5 }, pool = Array.from({ length: phone ? 3 : 8 }, (_, i) => { const l = new THREE.PointLight(0xffa050, 0, 8, 1.7); if (rich && i < 2) { l.castShadow = true; l.shadow.mapSize.setScalar(512); l.shadow.camera.near = 0.12; l.shadow.bias = -0.004; l.shadow.normalBias = 0.03; l.shadow.radius = 3; l.shadow.autoUpdate = false; } scene.add(l); l.lit = 0; return l; }), street = (cfg.lamps || []).map(([x, y, z, far = 12, k = 1, o = {}], i) => ({ p: [x, y, z], far, k, i, color: o.color || 0xff9840, always: o.always })); inner.sun.shadow.autoUpdate = false; look.lamps?.splice(0);
  // a picture of nothing, taken far below the town: only the shadows in it are of use
  const nowhere = new THREE.WebGLRenderTarget(4, 4), blind = new THREE.PerspectiveCamera(5, 1, 0.1, 1); blind.position.set(0, -5000, 0); blind.updateMatrixWorld();
  /** the shadows of one lamp: only the house it hangs in is drawn for them */
  function cast(l) { const x = l.position.x, y = -l.position.z, seen = []; for (const p of parts) for (const g of [p.near, p.far]) if (g) { seen.push([g, g.visible]); const [a, b, c, d] = p.box; g.visible = g === p.near && x > a - 0.5 && x < c + 0.5 && y > b - 0.5 && y < d + 0.5 && (c - a) * (d - b) < 700; } for (const j of jobs) if (j.group) { seen.push([j.group, j.group.visible]); j.group.visible = off(j, x, y) < 0.1; } if (folk?.group) { seen.push([folk.group, folk.group.visible]); folk.group.visible = false; } l.updateMatrixWorld(); const was = three.shadowMap.needsUpdate; three.shadowMap.needsUpdate = true; l.shadow.needsUpdate = true; const t = three.getRenderTarget(); three.setRenderTarget(nowhere); three.render(scene, blind); three.setRenderTarget(t); three.shadowMap.needsUpdate = was; for (const [g, v] of seen) g.visible = v; }
  let nextLamps = 0; function lights(t) {
    const p = camera.position, x = p.x, y = -p.z, z = p.y;
    if (t >= nextLamps || t < nextLamps - 1) { nextLamps = t + 0.25; const all = []; for (const l of street) { const s = l.always && mood === 'day' ? 5 : OUT[mood]; if (s && !here) all.push([Math.hypot(l.p[0] - x, l.p[1] - y, l.p[2] - z) * (here ? 2 : 1), l, s * l.k, l.far]); } for (const j of jobs) if (j.group?.visible && (here ? j === here : off(j, x, y) < 7)) for (const l of j.lamps) { const d = Math.hypot(l.p[0] - x, l.p[1] - y, (l.p[2] - z) * 1.6); if (here && Math.abs(l.p[2] - z) > 2.3) continue; all.push([d, l, IN[mood] * l.strength * (here ? 1 : 0.6), l.far]); }
      all.sort((a, b) => a[0] - b[0]); const want = all.slice(0, pool.length), free = pool.filter(l => !want.some(w => w[1] === l.of)); for (const l of pool) { const w = want.find(w => w[1] === l.of); if (w) { l.lit = w[2]; w.done = true; } else l.lit = 0; } for (const w of want) if (!w.done) { const l = (w[0] < 6 && free.find(f => f.castShadow)) || free.find(f => !f.castShadow) || free[0]; if (!l) break; free.splice(free.indexOf(l), 1); Object.assign(l, { of: w[1], lit: w[2] }); l.intensity = 0; l.position.copy(world(...w[1].p)); l.distance = w[3]; l.color.set(w[1].color || (mood === 'day' ? 0xffcf9e : 0xffbe82)); if (l.castShadow) cast(l); } }
    for (const [i, l] of pool.entries()) { const goal = l.lit * (1 + 0.05 * Math.sin(t * 6.2 + i * 1.7) + 0.03 * Math.sin(t * 13.8 + i * 3)); l.intensity += (goal - l.intensity) * (still ? 1 : 0.14); l.visible = true; }
  }
  const sunShade = () => { inner.sun.shadow.needsUpdate = true; three.shadowMap.needsUpdate = true; };

  // ---- walking
  const town = { free: cfg.free || ((x, y) => cfg.ways.some(b => inside(b, x, y)) && !(cfg.things || []).some(b => inside(b, x, y))), ground: cfg.ground || (() => 0) };
  let close = [], cx = 1e9, cy = 1e9; function stand(x, y, z) { if (Math.hypot(x - cx, y - cy) > 1) { cx = x; cy = y; close = jobs.filter(j => off(j, x, y) < 4); for (const j of close) if (!j.floors) furnish(j); } return notes.stand(town, x, y, z, close); }
  let foot = 0; function walk(fx, fy, d) { const s = Math.sin(me.a), c = Math.cos(me.a), dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d; for (const [a, b] of [[dx, dy], [dx, 0], [0, dy]]) { if (!a && !b) continue; const h = stand(me.x + a, me.y + b, foot); if (h !== null) { me.x += a; me.y += b; foot = h; return true; } } return false; }
  function go(p) { const [name, x, y, a, tilt, z] = p; cx = 1e9; if (x === null || x === undefined) me.over = { ...cfg.over }; else { Object.assign(me, { x, y, a, look: tilt || 0, over: null }); foot = z ?? town.ground(x, y, 0) ?? 0; const h = stand(x, y, foot); if (h !== null) foot = h; me.z = foot; } for (const b of $('places')?.children || []) b.setAttribute('aria-pressed', b.textContent === name); }
  const PLACES = cfg.places; if ($('places')) for (const p of PLACES) { const b = document.createElement('button'); b.textContent = p[0]; b.onclick = () => { go(p); hush(); }; $('places').append(b); }

  const keys = {}, stick = { id: null, x: 0, y: 0 }, drag = { id: null }; let hinted = false; const hush = () => { if (!hinted && $('hint')) { hinted = true; $('hint').style.opacity = 0; } };
  addEventListener('keydown', e => { if (e.target.tagName !== 'BUTTON' || !['Space', 'Enter'].includes(e.code)) keys[e.code] = true; if (e.code.startsWith('Arrow')) e.preventDefault(); }); addEventListener('keyup', e => { keys[e.code] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  const pad = three.domElement; pad.style.touchAction = 'none';
  pad.addEventListener('pointerdown', e => { pad.setPointerCapture(e.pointerId); if (e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.45 && stick.id === null && !me.over) { Object.assign(stick, { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 }); $('stick').hidden = false; $('stick').style.transform = `translate(${e.clientX - 48}px,${e.clientY - 48}px)`; } else if (drag.id === null) Object.assign(drag, { id: e.pointerId, x: e.clientX, y: e.clientY }); });
  pad.addEventListener('pointermove', e => { if (e.pointerId === stick.id) { let x = (e.clientX - stick.x0) / 44, y = (e.clientY - stick.y0) / 44; const l = Math.max(1, Math.hypot(x, y)); stick.x = x / l; stick.y = y / l; $('knob').style.transform = `translate(${stick.x * 34}px,${stick.y * 34}px)`; hush(); } else if (e.pointerId === drag.id) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y, k = 2.6 / Math.min(innerWidth, 900); if (me.over) { me.over.a -= dx * k; me.over.h = clamp(me.over.h + dy * k, 0.18, 1.42); } else { me.a -= dx * k; me.look = clamp(me.look + dy * k, -1.2, 1.2); } drag.x = e.clientX; drag.y = e.clientY; } });
  for (const n of ['pointerup', 'pointercancel']) pad.addEventListener(n, e => { if (e.pointerId === stick.id) { Object.assign(stick, { id: null, x: 0, y: 0 }); $('stick').hidden = true; $('knob').style.transform = ''; } if (e.pointerId === drag.id) drag.id = null; });
  pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.025, 16, 100); }, { passive: true });

  function step(dt) {
    time += dt; const k = (a, b) => (keys[a] || keys[b] ? 1 : 0); let fx = k('KeyD', 'KeyE') - k('KeyA', 'KeyQ') + stick.x, fy = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - stick.y; me.a += (k('ArrowRight') - k('ArrowLeft')) * dt * 1.6; const l = Math.hypot(fx, fy); if (l > 1) { fx /= l; fy /= l; }
    if (l > 0.05) { if (me.over) go(PLACES[0]); const v = (keys.ShiftLeft ? 4.6 : here ? 2 : 2.7) * dt, n = Math.max(3, Math.ceil(v / 0.06)); for (let i = 0; i < n; i++) walk(fx, fy, v / n); for (const b of $('places')?.children || []) b.setAttribute('aria-pressed', false); hush(); } me.z += (foot - me.z) * Math.min(1, dt * 9); eye();
  }
  function eye() {
    if (me.over) { const { a, r, h, at = [0, 0, 2] } = me.over; camera.position.copy(world(at[0] - r * Math.sin(a) * Math.cos(h), at[1] - r * Math.cos(a) * Math.cos(h), at[2] + r * Math.sin(h))); camera.lookAt(world(...at)); }
    else { camera.position.copy(world(me.x, me.y, me.z + EYE)); camera.lookAt(world(me.x + Math.sin(me.a) * Math.cos(me.look), me.y + Math.cos(me.a) * Math.cos(me.look), me.z + EYE + Math.sin(me.look))); }
    const p = camera.position; choose(p.x, -p.z, p.y, time); cfg.audio?.update(p.x, -p.z, p.y, mood, time);
  }
  // eyes get used to the dark of a room
  function draw() { const goal = here ? 1 : 0; indoors = still ? goal : indoors + (goal - indoors) * 0.05; three.toneMappingExposure = exposure * (1 + indoors * (mood === 'day' ? 0.95 : 0.35)); lights(time); if (three.shadowMap.needsUpdate) inner.sun.shadow.needsUpdate ||= sunWants; sunWants = false;
    if (folk?.group && inner.sun.shadow.needsUpdate) { const t = three.getRenderTarget(); three.shadowMap.needsUpdate = true; three.setRenderTarget(nowhere); three.render(scene, blind); three.setRenderTarget(t); folk.houses(); } folk?.move(time, camera, here, mood); look.draw(time, onlyFar); }
  let sunWants = true; const shadeAll = () => { sunWants = true; sunShade(); };

  // ---- the light of the day, the same over the whole town
  function daylight(name) { const { sun } = inner; if (name === 'day') { sun.color.set(0xffe3bd); sun.intensity = cfg.sun || 5.4; scene.environmentIntensity = 0.95 * (cfg.sky || 1); scene.backgroundIntensity = 0.95; scene.fog = new THREE.FogExp2(0xbfccd4, 0.0034); three.toneMappingExposure = 1.12; if (inner.hemi) { inner.hemi.color.set(0xbcd0e4); inner.hemi.groundColor.set(0x6a5a44); inner.hemi.intensity = 0.35; } } sun.shadow.autoUpdate = false; exposure = three.toneMappingExposure; moodOfThings(M, name); }
  const setMood = async name => { mood = name; for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === name); onlyFar(true); sunShade(); await look.set(name); daylight(name); onlyFar(false); nextLamps = 0; shadeAll(); }; for (const b of document.querySelectorAll('[data-mood]')) b.onclick = () => setMood(b.dataset.mood);

  let was = 0, sum = 0, n = 0, warm = 0, slow = 0; function frame(now) { requestAnimationFrame(frame); const dt = Math.min(0.1, (now - was) / 1000); was = now; if (document.hidden) return; step(dt); draw(); sum += dt; n++; if (sum > 1.5) { const f = n / sum; if ($('count')) $('count').textContent = `${Math.round(f)} pictures a second`; sum = n = 0; if (warm++ > 3) { slow = f < 27 ? slow + 1 : 0; if (slow > 1) { slow = 0; if (lighter() % 2 === 0) reach.v = Math.max(12, reach.v * 0.8); } } } }
  if ($('why')) { $('why').hidden = rich; $('why').textContent = phone ? 'The finest surfaces are for computers; phones show the lighter build.' : 'Ended with ?plain, so the finest surfaces are off.'; }
  if (rich && $('pass')) { const b = $('pass'); b.hidden = true; } if ($('sound') && cfg.audio) $('sound').onclick = () => { const on = cfg.audio.toggle(); $('sound').textContent = `Sound: ${on ? 'on' : 'off'}`; $('sound').setAttribute('aria-pressed', on); };
  // people keep out of the pass that darkens corners: it does not know how they move
  if (inner.ao?._overrideVisibility) { const before = inner.ao._overrideVisibility.bind(inner.ao); inner.ao._overrideVisibility = () => { before(); const hide = o => { if (o.visible) { o.visible = false; inner.ao._visibilityCache.push(o); } }; if (folk?.group) folk.group.traverse(o => o.isMesh && hide(o)); for (const j of jobs) if (j.group?.visible) for (const o of j.group.children) if (o.name === 'glass' || o.name === 'threads') hide(o); }; }
  let folk = null; const pause = () => new Promise(r => (still ? r() : setTimeout(r)));
  const done = (async () => {
    size(); camera.far = 420; camera.updateProjectionMatrix(); await things.painted; await Promise.all([ready(), make((i, all) => { if ($('say')) $('say').textContent = `Building ${cfg.title}, ${Math.round(i / all * 100)} %`; }, pause)]); go(PLACES[0]); for (const j of jobs) if (off(j, me.x, me.y) < (phone ? 6 : 14)) { furnish(j); await pause(); } folk = peopleOf({ cfg, look, plan, jobs: () => jobs, town, phone, still }); for (const j of jobs) if (j.group) folk.arrive(j); eye(); await setMood(cfg.mood || 'day'); if ($('hint')) $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : `W A S D to walk, drag to look around. ${cfg.hint || 'Every door that stands open leads somewhere.'}`;
    window.trial = { ready: true, step, draw, go: name => go(typeof name === 'number' ? PLACES[name] : PLACES.find(p => p[0] === name)), at: (x, y, a, tilt = 0, z) => go(['', x, y, a, tilt, z]), places: PLACES.map(p => p[0]), me, eye, mood: setMood, parts, facts, jobs: () => jobs, free: town.free, stand, folk: () => folk, info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory, facts, missing: [...missing] }), three, camera, M, setReach: r => { reach.v = r; }, shade: shadeAll, walk, reachAll: from => notes.reachAll(town, from || [...PLACES[0].slice(1, 3), town.ground(PLACES[0][1], PLACES[0][2], 0)]), here: () => here, another: async s => { facts.seed = s; await make(null, pause); eye(); shadeAll(); } };
    if ($('wait')) $('wait').hidden = true; folk.load().catch(e => console.warn('nobody came:', e)); if (!still) requestAnimationFrame(t => { was = t; frame(t); });
  })().catch(e => { if ($('say')) $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
  return { done, make, facts, me, go, another: s => window.trial?.another(s) };
}
