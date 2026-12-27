// The sample house at full detail, for a computer. One set of pieces, three moods: the light is the only thing that changes.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const $ = id => document.getElementById(id), say = t => { $('say').textContent = t; };
const ask = new URLSearchParams(location.search), still = ask.has('still');
const world = (x, y, z) => new THREE.Vector3(x, z, -y);                 // plan (east, north, up) to three
const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.shadowMap.autoUpdate = false;
three.toneMapping = THREE.AgXToneMapping; document.body.prepend(three.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.08, 400);
const wide = three.capabilities.getMaxAnisotropy();

// ---- the look: how open a point lies (baked in the shape) holds back the light of the sky, never the sun or a lamp
const tMirror = { value: null }, mirrorAt = { value: new THREE.Matrix4() }, rain = { value: 0 };                                             // how wet the stone is, 0 to 1
function open(material, wet = false) {
  material.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 tint; varying vec4 vTint;\n#ifdef USE_INSTANCING\nattribute vec4 own;\n#endif')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint = tint;\n#ifdef USE_INSTANCING\nvTint.rgb *= own.rgb / 0.8; vTint.a = min(1.0, vTint.a * own.a * 2.0);\n#endif');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vTint;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= vTint.rgb;')
      .replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(5.0));\n#include <opaque_fragment>').replace('#include <aomap_fragment>', `float ambientOcclusion = mix(vTint.a, 1.0, 0.04);
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        float dotNV = saturate(dot(geometryNormal, geometryViewDir));
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(dotNV, ambientOcclusion, material.roughness);
        #endif`);
    if (wet) { Object.assign(s.uniforms, { rain, tMirror, mirrorAt, wetPlane: { value: wet === 'water' ? 1 : 0 } }); s.vertexShader = s.vertexShader.replace('varying vec4 vTint;', 'varying vec4 vTint; varying vec3 vPlan; varying vec4 vMirror; uniform mat4 mirrorAt;').replace('vTint = tint;', 'vTint = tint; vPlan = position; vMirror = mirrorAt * modelMatrix * vec4(position, 1.0);'); s.fragmentShader = s.fragmentShader.replace('varying vec4 vTint;', 'varying vec4 vTint; varying vec3 vPlan; varying vec4 vMirror; uniform sampler2D tMirror; uniform float wetPlane; float gWet; uniform float rain;').replace('diffuseColor.rgb *= vTint.rgb;', 'diffuseColor.rgb *= vTint.rgb; gWet = smoothstep(0.012, -0.007, vPlan.z - rain * 0.022 + (diffuseColor.g - 0.2) * 0.03) * step(vPlan.z, 0.05); gWet = max(gWet, rain * 0.55 * step(vPlan.z, 0.3) * step(vPlan.y, 0.3)); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.5, 0.49, 0.48), gWet);').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.24, gWet);')
      .replace('outgoingLight = min(', `{ // what lies on the wet ground mirrors the street: sharp on water, drawn out on wet stone
        float up = saturate(dot(inverseTransformDirection(normal, viewMatrix), vec3(0.0, 1.0, 0.0))), k = mix(gWet, 1.0, wetPlane) * smoothstep(0.6, 0.95, up); vec2 at = vMirror.xy / vMirror.w; vec3 seen = vec3(0.0);
        if (k > 0.01) { vec2 off = inverseTransformDirection(normal, viewMatrix).xz * mix(0.10, 0.0, wetPlane); for (int i = -2; i <= 2; i++) seen += texture2D(tMirror, at + off + vec2(0.0, float(i) * mix(0.018, 0.0015, wetPlane)), mix(2.6, 0.6, wetPlane)).rgb * (i == 0 ? 0.3 : 0.175);
          float f = 0.035 + 0.965 * pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 4.0); outgoingLight = mix(outgoingLight, outgoingLight * 0.85 + min(seen, vec3(6.0)) * f * mix(1.5, 1.8, wetPlane), k); } }
        outgoingLight = min(`); }
  };
  return material;
}
const load = new THREE.TextureLoader(), pics = [];
const pic = (name, colour, turn) => { const t = load.load(`${name}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = wide; t.flipY = false; if (colour) t.colorSpace = THREE.SRGBColorSpace; pics.push(name); return t; };
function skin(name, more = {}, bump = 1) {
  const arm = pic(name + '_arm'); return open(new THREE.MeshStandardMaterial({ map: pic(name + '_col', true), normalMap: pic(name + '_nor'), normalScale: new THREE.Vector2(bump, -bump), aoMap: arm, roughnessMap: arm, roughness: 1, metalness: 0, ...more }), name === 'stone' || name === 'mud' ? 'stone' : false);
}
const M = { timber: skin('timber', {}, 1.2), board: skin('board', {}, 0.55), stone: skin('stone', {}, 1.3), tile: skin('tile', {}, 1), mud: skin('mud', {}, 1.2), front: skin('front', {}, 0.7), side: skin('side', {}, 0.7), wall: skin('wall', {}, 0.7) };
M.field = M.stone; M.iron = open(new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: 0.62, metalness: 0.65 }));
M.dark = open(new THREE.MeshStandardMaterial({ color: 0x050403, roughness: 1 }));
M.paper = open(new THREE.MeshStandardMaterial({ color: 0x7d6c52, roughness: 0.95, emissive: 0xff9a48, emissiveIntensity: 0 }));
M.lantern = open(new THREE.MeshStandardMaterial({ color: 0xd8c39a, roughness: 0.9, emissive: 0xffa55a, emissiveIntensity: 0, side: THREE.DoubleSide }));
M.grass = open(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, side: THREE.DoubleSide }));
M.water = open(new THREE.MeshStandardMaterial({ color: 0x14120e, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.5, depthWrite: false, envMapIntensity: 0 }), 'water');

// ---- the shapes
async function shapes() {
  const plan = await (await fetch('house.json')).json(), buf = new Uint8Array(await (await fetch('house.bin')).arrayBuffer()); let count = 0; await MeshoptDecoder.ready;
  const got = ([o, n], count, stride, T, index) => { const u = new Uint8Array(count * stride); MeshoptDecoder[index ? 'decodeIndexBuffer' : 'decodeVertexBuffer'](u, count, stride, buf.subarray(o, o + n)); return new T(u.buffer); };
  const geometry = d => {
    const g = new THREE.BufferGeometry(), n = d.points, q = got(d.p, n, 8, Uint16Array), u = got(d.t, n, 4, Uint16Array), p = new Float32Array(n * 3), v = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = d.lo[k] + q[i * 4 + k] / 65535 * d.span[k]; for (let k = 0; k < 2; k++) v[i * 2 + k] = d.tlo[k] + u[i * 2 + k] / 65535 * d.tspan[k]; }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(got(d.n, n, 4, Int8Array), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(v, 2)); g.setAttribute('tint', new THREE.BufferAttribute(got(d.c, n, 4, Uint8Array), 4, true)); g.setIndex(new THREE.BufferAttribute(got(d.f, d.index, 4, Uint32Array, true), 1)); return g;
  };
  const house = new THREE.Group(); house.rotation.x = -Math.PI / 2; scene.add(house);
  for (const [k, d] of Object.entries(plan.parts)) { const m = new THREE.Mesh(geometry(d), M[k]); m.name = k; m.castShadow = !['water', 'mud', 'lantern', 'field'].includes(k); m.receiveShadow = k !== 'lantern'; if (k === 'water') m.renderOrder = 2; house.add(m); count += d.index / 3; }
  for (const t of plan.tiles) {
    const g = geometry(t.shape), m = new THREE.InstancedMesh(g, M.tile, t.n), f = got(t.m, t.n, 48, Float32Array), x = new THREE.Matrix4();
    for (let i = 0; i < t.n; i++) { const a = f.subarray(i * 12, i * 12 + 12); x.set(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], 0, 0, 0, 1); m.setMatrixAt(i, x); }
    g.setAttribute('own', new THREE.InstancedBufferAttribute(got(t.c, t.n, 4, Uint8Array), 4, true)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; house.add(m); count += t.n * t.shape.index / 3;
  }
  return { count, lantern: world(...plan.lantern) };
}
// free models (Poly Haven, CC0), as they are
const PROPS = [['ceramic_pot', 5.2, -0.66, 0, 0.4, 0.95, 0x8d8a80], ['wooden_bucket_01', 2.42, -0.7, 0, 2.1, 1, 0x86807a], ['wicker_basket_01', 1.75, -0.78, 0, 0.5, 1.15, 0xb0a698], ['chinese_stool', 1.05, -0.95, 0, 0.35, 0.8, 0xa09a94], ['planter_pot_clay', 5.72, -0.62, 0, 1, 1.2, 0x6c6a66],
  ...[[-0.33, 0.6], [-0.3, 2.6], [6.6, 0.05], [9.2, 0.05], [-2.7, 0.05], [5.95, -0.42]].map(([x, y], i) => ['weed_plant_02', x, y, 0, i * 1.9, 1.3 + (i * 7 % 5) * 0.25, 0x9ba583])];
async function props() {
  const seen = {}, get = new GLTFLoader(); await Promise.all(PROPS.map(async ([name, x, y, z, turn, size, tone]) => {
    const g = await (seen[name] ||= get.loadAsync(`props/${name}.bin`)); const o = g.scene.clone(); o.position.copy(world(x, y, z)); o.rotation.y = turn; o.scale.setScalar(size); o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; if (m.material.map) m.material.map.anisotropy = wide; m.material.color.set(tone); } }); scene.add(o);
  }));
}

// ---- the three moods
const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const box = sun.shadow.camera; box.left = -11; box.right = 11; box.top = 10; box.bottom = -9; box.near = 1; box.far = 60; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012; scene.add(sun, sun.target); sun.target.position.copy(world(2.5, 0.5, 2));
const lamp = new THREE.PointLight(0xffc084, 0, 16, 2); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -0.002; lamp.shadow.normalBias = 0.02; lamp.shadow.radius = 5; scene.add(lamp);
const glow = [1.68, 4.32].map(x => { const l = new THREE.PointLight(0xffb070, 0, 5, 2); l.position.copy(world(x, 0.55, 4.8)); scene.add(l); return l; });
const MOODS = {
  day: { sky: 'day', from: [-7.5, -9.5, 13.5], sun: 0xfff0dc, power: 4.4, air: 0.85, exposure: 1.2, fog: [0xa9b4bd, 0.0035], lamp: 0, paper: 0, turn: 1.2, back: 0.8, rain: 0, bloom: 0.05 },
  evening: { sky: 'evening', from: [-15, -9, 5.2], sun: 0xffa562, power: 2.6, air: 0.75, exposure: 1.25, fog: [0x8d7f7c, 0.004], lamp: 6, paper: 0.55, turn: -0.9, back: 0.8, rain: 0.35, bloom: 0.1 },
  night: { sky: 'night', from: [-6, -10, 12], sun: 0x8fb0e0, power: 0.42, air: 0.22, exposure: 1.5, fog: [0x0b1018, 0.03], lamp: 14, paper: 0.8, turn: 0.4, back: 0.12, rain: 1, bloom: 0.2 },
};
const skies = {}, pm = new THREE.PMREMGenerator(three); let mood;
async function sky(name) { return skies[name] ||= new HDRLoader().loadAsync(`sky/${name}.bin`).then(t => { t.mapping = THREE.EquirectangularReflectionMapping; return { t, env: pm.fromEquirectangular(t).texture }; }); }
async function set(name) {
  mood = name; for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === name); const m = MOODS[name], s = await sky(m.sky); if (mood !== name) return;
  scene.background = s.t; scene.environment = s.env; scene.backgroundIntensity = m.back; scene.environmentIntensity = m.air; scene.backgroundRotation.y = scene.environmentRotation.y = m.turn; scene.fog = new THREE.FogExp2(...m.fog); sun.position.copy(world(m.from[0] * 1.6 + 2.5, m.from[1] * 1.6, m.from[2] * 1.6)); sun.color.set(m.sun); sun.intensity = m.power; three.toneMappingExposure = m.exposure; rain.value = m.rain; bloom.strength = m.bloom; scene.getObjectByName('water').position.z = m.rain * 0.006; lamp.intensity = m.lamp; glow.forEach(l => { l.intensity = m.lamp * 0.12; }); M.lantern.emissiveIntensity = m.lamp ? 1.5 : 0; M.paper.emissiveIntensity = m.paper; three.shadowMap.needsUpdate = true;
  if (ready) mirror(); dirty = 3;
}
// what the wet street mirrors: the house itself, seen from the street
const cube = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), eye = new THREE.CubeCamera(0.1, 200, cube); let air;
function probe(x, y, z, water) { eye.position.copy(world(x, y, z)); const w = scene.getObjectByName('water'); w.visible = water; const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping; eye.update(three, scene); three.toneMapping = tm; w.visible = true; return pm.fromCubemap(cube.texture); }
function mirror() { air?.dispose(); air = probe(1.5, -4.2, 2.2, true); scene.environment = air.texture; scene.environmentIntensity = 1.12; scene.environmentRotation.y = 0; }
// the same street seen from under the ground, drawn first; everything below the paving is cut away
const cut = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1000), nothing = new THREE.DataTexture(new Uint8Array(4), 1, 1); nothing.needsUpdate = true; tMirror.value = nothing; three.clippingPlanes = [cut];
const pond = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 }), below = new THREE.PerspectiveCamera(); let mirrors = true;
function reflect() {
  tMirror.value = nothing; if (!mirrors) return; camera.updateMatrixWorld(); const m = camera.matrixWorld.elements, flip = v => { v.y *= -1; return v; };
  below.position.set(m[12], -m[13], m[14]); below.up.copy(flip(new THREE.Vector3(m[4], m[5], m[6]))); below.lookAt(new THREE.Vector3(m[12] - m[8], -(m[13] - m[9]), m[14] - m[10])); below.projectionMatrix.copy(camera.projectionMatrix); below.projectionMatrixInverse.copy(camera.projectionMatrixInverse); below.updateMatrixWorld();
  mirrorAt.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(below.projectionMatrix).multiply(below.matrixWorldInverse);
  const w = scene.getObjectByName('water'), tm = three.toneMapping; w.visible = false; cut.constant = -0.02; three.toneMapping = THREE.NoToneMapping; three.setRenderTarget(pond); three.clear(); three.render(scene, below); three.setRenderTarget(null); three.toneMapping = tm; cut.constant = 1000; w.visible = true; tMirror.value = pond.texture;
}

// ---- the picture
const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }), composer = new EffectComposer(three, target); composer.addPass(new RenderPass(scene, camera));
const ao = new GTAOPass(scene, camera, 4, 4); ao.updateGtaoMaterial({ radius: 0.22, distanceExponent: 1.5, thickness: 0.6, scale: 1.0, samples: 12 }); ao.blendIntensity = 0.75; composer.addPass(ao);
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.16, 0.6, 1.6); composer.addPass(bloom); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 v; float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ vec4 c = texture2D(tDiffuse, v); vec2 q = v - .5; c.rgb *= 1. - dot(q, q) * .36; float g = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(g), c.rgb, 1.12); c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .45); c.rgb += (r(gl_FragCoord.xy) - .5) * .018; gl_FragColor = c; }' }));
const orbit = new OrbitControls(camera, three.domElement); orbit.enableDamping = true; orbit.maxPolarAngle = Math.PI * 0.515; orbit.minDistance = 0.5; orbit.maxDistance = 13; orbit.minAzimuthAngle = -1.25; orbit.maxAzimuthAngle = 0.95; orbit.zoomSpeed = 0.6;
const VIEWS = { house: [[-3.6, -8.6, 1.7], [2.55, 0.3, 2.95], 46], street: [[7.6, -3.4, 1.55], [1.4, -0.3, 2.0], 50], wood: [[2.2, -2.35, 1.55], [3.9, 0, 1.45], 42], tiles: [[0.7, -2.9, 4.4], [2.2, 0.7, 4.35], 40], stone: [[1.4, -3.1, 0.85], [2.9, -0.5, 0.15], 44], plaster: [[-1.75, 0.6, 1.6], [0, 3.4, 1.9], 55] };
function look(name) { const [a, b, f] = VIEWS[name]; camera.position.copy(world(...a)); orbit.target.copy(world(...b)); camera.fov = f; camera.updateProjectionMatrix(); orbit.minAzimuthAngle = name === 'plaster' ? -Infinity : -1.25; orbit.update(); dirty = 3; for (const e of document.querySelectorAll('[data-view]')) e.setAttribute('aria-pressed', e.dataset.view === name); }
let dirty = 3, ready = false, ratio = Math.min(devicePixelRatio, 2), million = '';
function size() { const w = innerWidth, h = innerHeight; three.setPixelRatio(ratio); three.setSize(w, h); composer.setPixelRatio(ratio); composer.setSize(w, h); pond.setSize(Math.round(w * ratio / 2), Math.round(h * ratio / 2)); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = 3; }
orbit.addEventListener('change', () => { dirty = 3; }); addEventListener('resize', size);
const draw = () => { orbit.update(); const d = camera.position; d.y = Math.max(0.12, d.y); reflect(); composer.render(); };
let slow = 0, last = 0, beats = [];
function loop(t) { requestAnimationFrame(loop); if (!ready) return; if (dirty > 0 || Math.abs(t - last) > 1000) { draw(); if (dirty > 0) { const ms = t - last; if (ms < 900) beats.push(ms); if (beats.length === 40) { $('count').textContent = `${million}, ${Math.round(1000 / beats.sort((a, b) => a - b)[20])} pictures a second${mirrors ? '' : ', without mirroring'}${ratio < Math.min(devicePixelRatio, 2) ? ', less sharp' : ''}`; beats = []; } slow = ms > 45 && ms < 900 ? slow + 1 : Math.max(0, slow - 1); if (slow > 25 && mirrors) { mirrors = false; slow = 0; } else if (slow > 25 && ratio > 0.75) { ratio = Math.max(0.75, ratio * 0.8); slow = 0; size(); } } dirty--; last = t; } }
(async () => {
  try {
    if (matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) < 900 && !still) { say('This sample is made for a computer. A phone may close it.'); $('go').hidden = false; await new Promise(r => { $('go').onclick = r; }); $('go').hidden = true; }
    THREE.DefaultLoadingManager.onProgress = (u, n, all) => say(`Loading the house, about 65 MB: part ${n} of ${all}`); look(ask.get('view') || 'house'); size(); const [s] = await Promise.all([shapes(), props(), sky('day')]); lamp.position.copy(s.lantern).add(new THREE.Vector3(0, -0.02, 0));
    await new Promise(r => { THREE.DefaultLoadingManager.onLoad = r; setTimeout(r, 200); }); ready = true; await set(ask.get('mood') || 'day'); $('wait').hidden = true; million = `${(s.count / 1e6).toFixed(1)} million triangles`; $('count').textContent = million;
    if (!still) requestAnimationFrame(loop); window.sample = { set, look, draw, size, three, scene, camera, M, ao, VIEWS, orbit, MOODS, sun, mirror, ready: true };
  } catch (e) { say('It could not load: ' + e.message); console.error(e); }
})();
for (const b of document.querySelectorAll('[data-mood]')) b.onclick = () => set(b.dataset.mood); for (const b of document.querySelectorAll('[data-view]')) b.onclick = () => look(b.dataset.view);
