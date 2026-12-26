// The people of the house as the game moves them: a friend with hat, veil and lantern (or what looks like one), and the Stand-In. What they are made of is in actors.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LIGHT, clamp, lerp, wrap } from './house.js';
import { halo, label, cloth } from './cast.js';
import { bare, crown, friend, standIn } from './actors.js';
import { Gait, LONG, ROBE, rigOf } from './gait.js';
import { choose, WAYS } from './hold.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const mesh = (geo, mat, y = 0, parent) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.frustumCulled = false; if (parent) parent.add(m); return m; };
const lathe = (points, seg) => new THREE.LatheGeometry(points.map(p => new THREE.Vector2(...p)), seg);

/* ---------------------------------------------------------------- the lantern: ribs, oiled paper with the family's name in red, a rod, a tassel */
let LAMP = null; function lampShapes() {
  if (LAMP) return LAMP; const rows = 60, pts = []; for (let i = 0; i <= rows; i++) { const v = i / rows, a = (v - 0.5) * 2, r = 0.045 + 0.083 * Math.pow(Math.max(1 - Math.abs(a) ** 2.6, 0), 0.62), rib = Math.abs(Math.sin(v * Math.PI * 12)); pts.push([r - 0.0042 * (1 - rib) ** 1.6 + 0.0010, a * 0.145]); }
  const ring = (r, h) => lathe([[r * 0.55, -h], [r, -h], [r * 1.06, 0], [r, h], [r * 0.55, h]], 20);
  return (LAMP = { paper: lathe(pts, 40).rotateY(Math.PI / 2).scale(0.92, 0.94, 0.92), caps: mergeGeometries([ring(0.050, 0.011).translate(0, 0.150, 0), ring(0.050, 0.011).translate(0, -0.150, 0), new THREE.CylinderGeometry(0.0014, 0.0014, 0.085, 4).translate(0, 0.193, 0)]), rod: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0.16), V(), V(0, 0.002, -0.25), V(0, 0.018, -0.50)]), 16, 0.0068, 7),
    tassel: lathe([[0.001, 0], [0.007, -0.002], [0.009, -0.012], [0.006, -0.02], [0.010, -0.03], [0.012, -0.10], [0.013, -0.15], [0.0, -0.15]], 12) });
}
function paper(tex) {                                                              // brightest where you look straight at the flame, deep orange towards the rim. c: the colour of the light, which the game changes
  return new THREE.ShaderMaterial({ userData: { glows: true }, uniforms: { ...LIGHT.uniforms, tMap: { value: tex }, c: { value: new THREE.Color('#ff8a35') }, glow: { value: 1 } }, vertexShader: 'varying vec3 w, n; varying vec2 vUv; varying float h; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; n = mat3(modelMatrix) * normal; vUv = uv; h = position.y / 0.145; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `${LIGHT.glsl} varying vec3 w, n; varying vec2 vUv; varying float h; uniform sampler2D tMap; uniform vec3 c; uniform float glow;
      void main(){ vec3 k = normalize(n), e = normalize(cameraPosition - w); if (dot(k, e) < 0.0) k = -k; float f = clamp(dot(k, e), 0.0, 1.0), y = h + 0.18; vec3 t = texture2D(tMap, vec2(fract(vUv.x), vUv.y)).rgb; float rib = abs(sin(vUv.y * 3.14159 * 12.0)), core = pow(f, 3.0) * exp(-y * y * 5.5), wide = exp(-y * y * 1.3) * (0.30 + 0.70 * f);
        vec3 hue = c / max(max(c.r, c.g), max(c.b, 0.01)), deep = hue * hue * vec3(0.62, 0.62, 0.55), hot = mix(hue, vec3(1.0, 0.86, 0.66), 0.45); vec3 on = (deep * wide + hot * vec3(1.35, 1.02, 0.72) * core) * (0.45 + 0.75 * t.r) * (0.62 + 0.38 * smoothstep(0.0, 0.55, rib)); on *= mix(vec3(1.0), vec3(0.62, 0.05, 0.03), t.g); on = on / (1.0 + 0.28 * max(on.r, on.g));
        vec3 off = seen(mix(vec3(0.42, 0.30, 0.17), vec3(0.30, 0.03, 0.02), t.g) * t.r, lampLight(w, k, 0.18), w); gl_FragColor = vec4(mix(off, on * glow, step(0.001, glow)), 1.0); }` });
}
const quiet = m => { m.userData.glows = true; return m; };                         // the room makes no shadow of it by itself
function lantern(body, info, tex, tie) {
  const S = lampShapes(), wood = quiet(cloth('#1d120a')), rod = new THREE.Group(), hang = new THREE.Group(), flame = new THREE.Group(), lamp = paper(tex), tassel = quiet(cloth(tie)), air = halo(1.25); mesh(S.rod, wood, 0, rod).layers.enable(1);      // its shadow is the only one of the lantern that shows
  hang.position.set(0, 0.018, -0.50); rod.add(hang);
  flame.position.y = -0.235; hang.add(flame); mesh(S.paper, lamp, 0, flame); mesh(S.caps, wood, 0, flame); mesh(S.tassel, tassel, -0.160, flame); flame.add(air); body.root.add(rod);
  const h = info.bones.indexOf('handR'), grip = V(...info.grip).sub(info.places[h]), along = V(...info.along), q = new THREE.Quaternion(), p = new THREE.Quaternion(), to = V(), at = V();
  return { rod, hang, flame, lamp, tassel, air, hold(lift, swing, roll, yaw = 0) {                // the wrist turns so that the fist closes round the rod; the lantern hangs straight down
    const bone = body.bones[h]; body.root.updateWorldMatrix(true, true); body.root.getWorldQuaternion(p).invert(); bone.parent.getWorldQuaternion(q).premultiply(p); to.set(Math.sin(yaw) * Math.cos(lift + 0.38), Math.sin(lift + 0.38), -Math.cos(yaw) * Math.cos(lift + 0.38)).applyQuaternion(q.clone().invert()); bone.quaternion.setFromUnitVectors(along, to);
    bone.updateWorldMatrix(false, true); at.copy(grip); bone.localToWorld(at); body.root.worldToLocal(at); rod.position.copy(at); rod.rotation.set(lift, -yaw, 0, 'YXZ'); hang.rotation.set(-lift + swing, 0, roll); } };
}

/* ---------------------------------------------------------------- a player, or what looks like one: all alike but for the color of the cloth, the band and the sash. The figure is there at once; its body follows as soon as it has arrived, and until then only its light walks about */
const turn = (b, y, x) => b.quaternion.setFromEuler(_e.set(x, y, 0, 'YXZ')), _e = new THREE.Euler(), add = (b, x, z) => { _q.setFromEuler(_e.set(x, 0, z)); b.quaternion.multiply(_q); }, _q = new THREE.Quaternion(), UP = V(0, 1, 0), NECK = 1.437, BACK = 0.012;      // where a head comes off: how high, and how far behind the middle, in metres
const TOP = ['hood', 'mask'];                                                      // what goes with the head
/* A second head that can fall, and the end of the neck that stays: made the first time it is needed */
function sever(A, g) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'), blob = (x, y, r, color) => { c.fillStyle = color; c.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.2832, q = r * (1 + 0.07 * Math.sin(i * 2.6 + r) + 0.05 * Math.sin(i * 4.1 + x)); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); };
  blob(64, 64, 60, '#3a0a08'); blob(64, 64, 52, '#5e0f0b'); for (let i = 0; i < 70; i++) { const a = i * 2.4, r = 10 + 40 * Math.sqrt(i / 70); blob(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 3 + i % 4, i % 3 ? '#4a0b08' : '#7c1a12'); } blob(64, 86, 13, '#8d7560'); blob(64, 86, 6, '#2a0605'); blob(64, 44, 10, '#6e2019'); blob(64, 44, 7, '#0c0202'); blob(40, 58, 4, '#160303'); blob(88, 58, 4, '#160303');      // spine, windpipe, the two great vessels
  const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; const { info, body } = A, D = new THREE.Matrix4().makeTranslation(info.places[0]).multiply(info.inverse[0]), high = (NECK - D.elements[13]) / D.elements[5], flesh = cloth('#ffffff', { map }), end = new THREE.CircleGeometry(0.056, 28).rotateX(-Math.PI / 2).scale(1, 1, 1.12);      // D: from the packed numbers of the file to metres
  const head = new THREE.Group(), M = A.top({ value: new THREE.Vector2(high, -1) }), stump = mesh(end, flesh, 0, g); stump.position.set(0, NECK, BACK); D.premultiply(new THREE.Matrix4().makeTranslation(0, -NECK, -BACK)); head.position.z = BACK;
  for (const n of TOP) { const m = mesh(body.m.parts[n].g, M[n], 0, head); m.matrixAutoUpdate = false; m.matrix.copy(D); m.layers.enable(1); } mesh(end, flesh, 0.001, head).rotation.x = Math.PI; g.add(head);
  let hat = null; return { head, stump, cut(on) { A.cut.set(high, on ? 1 : 0); }, wear(c) {      // the headdress falls with the head
    if ((hat && hat.kind) === (c && c.kind)) return; if (hat) head.remove(hat.g); hat = null; if (!c) return; hat = { kind: c.kind, g: new THREE.Group() }; const E = new THREE.Matrix4().makeTranslation(0, -NECK, -BACK).multiply(new THREE.Matrix4().makeTranslation(info.places[0])).multiply(c.m.info.inverse[0]);
    for (const n in c.M) if (c.m.parts[n]) { const m = mesh(c.m.parts[n].g, c.M[n], 0, hat.g); m.matrixAutoUpdate = false; m.matrix.copy(E); m.layers.enable(1); } head.add(hat.g); } };
}
export function figure(slot) {
  const sc = new THREE.Scene(), g = new THREE.Group(), at = V(); sc.userData.casts = true; sc.add(g); let A = null, L = null, dyed = null, loose = null;
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: true, depthWrite: false })); tag.scale.set(0.86, 0.27, 1); tag.position.y = 2.14; tag.renderOrder = 6; g.add(tag);
  const paint = () => { if (!A || !dyed) return; A.dye.set(dyed); L.tassel.uniforms.c.value.copy(A.dye); };
  const gait = new Gait(0), fly = { at: null, v: V(), a: V(), x: 0, z: 0, vx: 0, vz: 0 }, tip = V(), now = V(); let anew = true, placed = -9, mine = [NaN, NaN];      // placed: when it was last put somewhere instead of walking there
  const f = { sc, g, on: false, x: 0, y: 0, a: 0, tx: 0, ty: 0, ta: 0, z: 0, up: 0, tup: 0, lit: true, walk: 0, stride: 0, name: '', color: '', slot, bow: 0, fresh: true, flicker: true, tag, blow: 0, breath: 0.25,
    /* for its shadow (actors.js) */ body: null, shade: null, stale: false, dist: 5, middle: V(), reach: 1.0,
    /* color: the color of the cloth itself. Without a name nothing is written over the head. hat: 'feathers', 'wings' (CROWNS in actors.js) or nothing */
    dress(name, color, hat) { f.wear(hat); if (name === f.name && color === f.color) return; f.name = name; f.color = dyed = color; paint(); if (!(tag.visible = !!name)) return;
      if (tag.material.map) tag.material.map.dispose(); tag.material.map = label([{ t: name, size: 74, color }], { w: 512, h: 160, y: 22 }); tag.material.needsUpdate = true; },
    move(x, y, a) { f.tx = x; f.ty = y; f.ta = a; if (f.fresh || Math.hypot(x - f.x, y - f.y) > 6) { f.x = x; f.y = y; f.a = a; f.fresh = false; anew = true; } },
    /* follow the last place we heard of, about a fifth of a second behind, without a jerk; returns true when a foot comes down. free(x, y): where somebody can stand. Given, nobody cuts a corner through a table */
    free: null,
    /* solid(x, y): where a wall or a piece of furniture is. Given, the lantern is held to the side when something is close in front (hold.js) */
    solid: null, way: 0, turned: 0, rodded: 0, vx: 0, vy: 0, va: 0, gait,
    step(dt, t, floorZ, eye) {                                                     // whoever appears stands in a new way; whoever is put somewhere in every frame (caught.js) keeps it, or it would tremble
      if (anew) { if (Math.abs(t - placed) > 0.2) gait.seed = Math.random() * 10; placed = t; gait.reset(f.x, f.y, f.a, floorZ); fly.at = null; f.vx = f.vy = f.va = 0; anew = false; } else if (f.x !== mine[0] || f.y !== mine[1]) f.vx = f.vy = 0;      // somebody has put it there by hand
      const px = f.x, py = f.y, to = (x, v, goal, w) => { const A = x - goal, B = v + w * A, k = Math.exp(-w * dt); return [goal + (A + B * dt) * k, (B - w * (A + B * dt)) * k]; }; [f.x, f.vx] = to(f.x, f.vx, f.tx, 9.5); [f.y, f.vy] = to(f.y, f.vy, f.ty, 9.5); [f.a, f.va] = to(f.a, f.va, f.a + wrap(f.ta - f.a), 10); f.a = wrap(f.a);
      if (f.free && !f.free(f.x, f.y) && f.free(f.tx, f.ty) && f.free(px, py)) { if (f.free(f.x, py)) { f.y = py; f.vy = 0; } else if (f.free(px, f.y)) { f.x = px; f.vx = 0; } else { const l = Math.hypot(f.tx - px, f.ty - py) || 1, d = Math.min(l, Math.hypot(f.x - px, f.y - py)), x = px + (f.tx - px) / l * d, y = py + (f.ty - py) / l * d; if (f.free(x, y)) { f.x = x; f.y = y; } else { f.x = px; f.y = py; } f.vx = f.vy = 0; } }
      mine = [f.x, f.y]; f.up += (f.tup - f.up) * (1 - Math.exp(-dt / 0.13)); f.stride += Math.hypot(f.x - px, f.y - py); gait.step(dt, f.x, f.y, f.a, floorZ); f.walk = clamp(gait.speed / 1.4, 0, 1); f.z = floorZ(f.x, f.y); f.blow += (f.walk - f.blow) * Math.min(1, dt * 2.5);
      g.position.set(f.x, gait.base, -f.y); g.rotation.y = -gait.h; const gut = f.flicker ? 0.93 + 0.05 * Math.sin(t * 9.1 + slot * 4) + 0.04 * Math.sin(t * 15.7 + slot) : 1, e = eye ? Math.hypot(f.x - eye.x, f.y - eye.y) : 5; f.dist = e;
      if (A && f.on) {
        const B = A.body, b = B.at, br = Math.sin(t * 1.45 + slot * 1.7), s = Math.sin(t * 0.53 + slot * 2.3), sh = Math.sin(gait.h), ch = Math.cos(gait.h); B.apart(e); B.pose({ walk: gait.amp * LONG / ROBE, stride: gait.phase, raise: f.up, breath: f.breath * (0.5 + 0.5 * br) }); gait.put(b, f.rig, gait.base); A.sway.set(gait.sx * ch - gait.sy * sh, -(gait.sx * sh + gait.sy * ch), -gait.st);
        add(b.spine, -0.36 * f.bow + 0.004 * s, 0.006 * s); add(b.chest, -0.22 * f.bow + 0.013 * br, 0.004 * s); add(b.head, 0.004 * br - 0.02, 0.010 * s);
        f.way = f.solid ? choose(f.solid, f.x, f.y, f.a, f.way) : 0; const soon = 1 - Math.exp(-dt / 0.16); f.turned += (WAYS[f.way].turn - f.turned) * soon; f.rodded += (WAYS[f.way].rod - f.rodded) * soon; if (f.turned > 0.001) for (const [q, k] of [[b.spine, -0.4], [b.chest, -0.6], [b.neck, 0.4], [b.drape, 0.4], [b.head, 0.6]]) q.quaternion.premultiply(_q.setFromAxisAngle(UP, k * f.turned));      // the shoulders turn, the face stays where it looks
        A.blow.set(f.blow, t + slot * 3);
        L.hold(0.42 + 0.10 * f.up, fly.x + 0.012 * Math.sin(t * 1.9 + slot), fly.z + 0.020 * Math.sin(t * 1.7 + slot * 2), f.rodded); L.lamp.uniforms.glow.value = f.lit ? 1.05 * gut : 0; L.air.visible = f.lit; B.root.visible = e > 0.85;      // nobody wants to look out through a friend's hood
        g.updateMatrixWorld(true); swing(dt, Math.sin(gait.h + f.rodded), Math.cos(gait.h + f.rodded)); if (hat && hat !== 'coming') trail(dt, t, sh, ch);
        L.flame.getWorldPosition(at); L.rod.visible = !eye || Math.hypot(at.x - eye.x, at.z + eye.y) > 0.5; f.middle.set(f.x, f.z + 0.95, -f.y); f.stale = true;
      } else { const s1 = Math.sin(f.a), c1 = Math.cos(f.a); at.set(f.x + 0.26 * c1 + 0.8 * s1, f.z + lerp(1.0, 1.47, f.up), -(f.y - 0.26 * s1 + 0.8 * c1)); }
      const l = LIGHT.lamp.value[slot]; if (f.on && f.lit) l.set(at.x, at.y, at.z, 4.6 * gut * (1 + 0.5 * f.up)); else l.w = 0;
      const s2 = clamp(e / 4.5, 0.55, 1.9); tag.scale.set(0.86 * s2, 0.27 * s2, 1); tag.position.y = 2.02 + 0.13 * s2; tag.material.opacity = f.tagged === false ? 0 : clamp((13 - e) / 4, 0, 1) * (f.lit ? 0.95 : 0.35);
      return gait.fell;
    },
    hide() { f.on = false; f.fresh = true; placed = -9; LIGHT.lamp.value[slot].w = 0; },
    /* The head comes off (endings.js). k: 0 to 1, how far it has fallen; bare: only what is left standing, without the color of the sash and the name */
    unmask(k, bare) {
      f.tagged = bare ? false : undefined; if (!A || !k && !loose) return; if (!loose) loose = sever(A, g); const { near } = A.body; loose.cut(k > 0); loose.stump.visible = k > 0;
      near.mask.material.visible = !k; for (const s of [...A.body.cast.top, A.body.dark.mask]) s.visible = !k; if (bare) A.dye.copy(near.robe.material.uniforms.uTrim.value); else paint();      // without a head nobody can tell whose body it was
      if (hat && hat !== 'coming') { hat.root.visible = !k; if (k) hat.wag.set(0, 0, 0); loose.wear(hat); } else loose.wear(null); loose.head.visible = k > 0 && !bare; loose.head.position.set(0.10 * k, lerp(NECK, 0.15, k), BACK - 0.44 * k); loose.head.rotation.set(-0.9 * k, 0.3 * k, 1.35 * k);
    } };
  /* The lantern hangs from the end of its rod: it stays behind when the rod moves off, and swings on when the rod stops */
  const swing = (dt, sh, ch) => {
    L.hang.getWorldPosition(now); if (!fly.at || !(dt > 0) || now.distanceTo(tip) > 1) { tip.copy(now); fly.at = tip; fly.v.set(0, 0, 0); fly.a.set(0, 0, 0); if (dt > 0) fly.x = fly.z = fly.vx = fly.vz = 0; return; }
    const v = now.clone().sub(tip).divideScalar(dt); tip.copy(now); fly.a.lerp(v.clone().sub(fly.v).divideScalar(dt).clampLength(0, 14), 1 - Math.exp(-dt / 0.05)); fly.v.copy(v); const ahead = fly.a.x * sh - fly.a.z * ch, right = fly.a.x * ch + fly.a.z * sh, W = 5.6, n = Math.ceil(dt / 0.02), q = dt / n;
    for (let i = 0; i < n; i++) { fly.vx += (-W * W * fly.x - 1.9 * fly.vx - ahead / 0.34) * q; fly.vz += (-W * W * fly.z - 1.9 * fly.vz - right / 0.34) * q; fly.x = clamp(fly.x + fly.vx * q, -0.5, 0.5); fly.z = clamp(fly.z + fly.vz * q, -0.4, 0.4); }
  };
  /* What it wears on the hood is there as soon as it has arrived */
  let hat = null, wants = null, hats = {}, still = true; const goal = V(), end = V(), pace = V();
  f.wear = async kind => { wants = kind || null; if (!A) return; if (hat && hat.kind !== wants) { hat.on(false); hat = null; } if (!wants || hat) return; const c = await (hats[kind] = hats[kind] || crown(A, kind)); if (wants !== kind || hat) return; hat = c; still = true; c.on(true); f.stale = true; };
  /* Its ends hang from the head like the tip of a rod: they stay behind when it turns or walks off, and swing on when it stops */
  const trail = (dt, t, sh, ch) => {
    const c = hat; goal.set(...c.tip); A.body.at.head.localToWorld(goal); if (still || !(dt > 0) || goal.distanceTo(end) > 1.5) { end.copy(goal); pace.set(0, 0, 0); c.wag.set(0, 0, 0); if (dt > 0) still = false; return; }
    const n = Math.ceil(dt / 0.01), q = dt / n, W = c.quick; for (let i = 0; i < n; i++) { pace.addScaledVector(goal.clone().sub(end), W * W * q).multiplyScalar(Math.exp(-2 * c.drag * W * q)); end.addScaledVector(pace, q); }
    const o = end.clone().sub(goal), l = o.length(); if (l > c.far) { o.multiplyScalar(c.far / l); end.copy(goal).add(o); } o.y += 0.010 * Math.sin(t * 2.3 + slot) * c.far * 4; c.wag.set(o.x * ch + o.z * sh, o.y, -o.x * sh + o.z * ch);
  };
  /* what only looks like a friend: s seconds after the cloth over its face has come loose. Nobody is under it. The first call fetches what it takes; returns how long the cloth falls */
  let under = null; f.slip = async s => { if (!A) return 0; under = under || bare(A).then(u => (under.done = u)); const u = under.done || await under; u.go(s); f.stale = true; return u.END; };
  friend().then(a => { A = a; f.rig = rigOf(a.info.bones, a.info.places); f.body = a.body; f.shade = a.shade; L = lantern(a.body, a.info, a.lantern, dyed || '#44100e'); f.L = L; g.add(a.root); a.shading(sc, f); paint(); if (wants) f.wear(wants); }).catch(e => console.warn('no friend:', e.message));
  return f;
}

/* 无名替角 standing where nobody should. put() gives the place, where it faces, and how: 0 with its back to you, 1 still, looking from under its brows, 2 right in front of you */
export function stranger() {
  const sc = new THREE.Scene(), g = new THREE.Group(); sc.userData.casts = true; sc.add(g); let A = null, how = 1, seen = '';
  const f = { sc, g, on: false, body: null, shade: null, middle: V(), reach: 1.0, get dist() { return Math.min(99, ...LIGHT.lamp.value.map(l => (l.w > 0 ? Math.hypot(l.x - g.position.x, l.z - g.position.z) : 99))); },
    get stale() { const now = LIGHT.lamp.value.map(l => l.toArray().map(x => x.toFixed(3))).join() + g.position.toArray() + g.rotation.y + how; if (now === seen) return false; seen = now; if (A) A.body.apart(f.dist > 90 ? 0 : f.dist); return true; }, set stale(_) {},      // it stands still: a new shadow only when it or a lantern has moved
    put(x, y, z, a, face) { f.on = true; f.x = x; f.y = y; how = face; g.position.set(x, z, -y); g.rotation.y = -a + (face ? 0 : Math.PI); pose(); f.middle.set(x, z + 0.95, -y); g.updateMatrixWorld(true); } };
  f.strain = (...k) => { if (A) { A.strain(...k); seen = ''; } };                    // the jaw drops under the skin (0..1), the skin tears (0..1)
  const pose = () => { if (!A) return; A.turn(...[[0, 0.10], [0, -0.14], [0, 0.02]][how]); A.body.at.head.rotation.z = how === 2 ? 0.16 : how === 1 ? 0.05 : 0; };
  standIn().then(a => { A = a; f.body = a.body; f.shade = a.shade; g.add(a.root); a.shading(sc, f); pose(); g.updateMatrixWorld(true); }).catch(e => console.warn('no Stand-In:', e.message)); return f;
}
