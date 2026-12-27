// A piece of street with the townspeople on it. ?n=40 for a larger crowd, ?still for pictures (tools below call window.street).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { picture } from './people.js';
import { crowdOn } from './crowd.js';

const ask = new URLSearchParams(location.search), still = ask.has('still'), say = t => { document.getElementById('say').textContent = t; };
const three = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: still }); three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.toneMapping = THREE.AgXToneMapping; three.toneMappingExposure = 1.15; document.body.prepend(three.domElement);
const scene = new THREE.Scene(), town = new THREE.Group(); town.rotation.x = -Math.PI / 2; scene.add(town); const camera = new THREE.PerspectiveCamera(32, 1, .05, 200);       // the town: x east, y north, z up
const sun = new THREE.DirectionalLight(0xffe2bd, 3.6); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .012; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 1, far: 50 }); scene.add(sun, sun.target); sun.position.set(-9, 11, 9);
const sky = new HDRLoader().loadAsync('sky.hdr').then(t => { t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = scene.background = t; scene.environmentIntensity = .75; scene.backgroundBlurriness = 0; scene.environmentRotation.y = scene.backgroundRotation.y = 2.2; });

// ---- the street: only a ground and two walls, until the pieces of the city stand here
function plane(name, w, h, size, more = {}) { const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / size, uv.getY(i) * h / size); const m = new THREE.MeshStandardMaterial({ map: picture(`ground/${name}_diff.jpg`, true, true), normalMap: picture(`ground/${name}_nor.jpg`, false, true), roughnessMap: picture(`ground/${name}_rough.jpg`, false, true), ...more }); const o = new THREE.Mesh(g, m); o.receiveShadow = o.castShadow = true; return o; }
if (!ask.has('bare')) {
  const floor = plane('cobblestone_floor_08', 60, 60, 2.4); town.add(floor);
  const wall = plane('white_rough_plaster', 60, 3, 2.5, { color: 0xd8d0c2 }); wall.rotation.x = Math.PI / 2; wall.position.set(0, 3.2, 2.1); town.add(wall); const foot = plane('stone_brick_wall_001', 60, .62, 1.6); foot.rotation.x = Math.PI / 2; foot.position.set(0, 3.14, .31); town.add(foot); const top = new THREE.Mesh(new THREE.BoxGeometry(60, .06, .02), foot.material); top.position.set(0, 3.17, .62); town.add(top);
}

// ---- who walks here
const n = +(ask.get('n') || 8), { kinds, tri } = await crowdOn(town, { n, who: ask.get('who') || undefined, row: ask.has('row') ? +ask.get('row') : null, act: ask.get('act') || 'walk', show: ask.has('show'), turn: +(ask.get('turn') || 0) });
const orbit = new OrbitControls(camera, three.domElement); const look = (from, to, fov = 32) => { camera.position.set(from[0], from[2], -from[1]); orbit.target.set(to[0], to[2], -to[1]); camera.fov = fov; camera.updateProjectionMatrix(); orbit.update(); sun.target.position.copy(orbit.target).setY(0); sun.position.copy(sun.target.position).add(new THREE.Vector3(...(ask.get('sun') || '-5,8,9').split(',').map(Number))); };
look([-3.5, -7.5, 1.65], [0, .4, .95]); const size = () => { three.setSize(innerWidth, innerHeight); three.setPixelRatio(Math.min(devicePixelRatio, 2)); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }; addEventListener('resize', size); size();
const draw = t => { kinds.forEach(k => k.people.length && k.place(t)); three.render(scene, camera); };
await sky; await new Promise(r => { THREE.DefaultLoadingManager.onLoad = r; setTimeout(r, still ? 4000 : 1500); });
window.street = { kinds, draw, look, camera, three, info: () => three.info.render, tri };
if (still) { draw(0); say(''); window.street.ready = true; } else { let last = performance.now(), slow = 0; three.setAnimationLoop(now => { slow += (now - last - slow) * .05; last = now; draw(now / 1000); say(`${n} people, ${(tri / 1e6).toFixed(2)} million triangles, ${Math.round(1000 / slow)} pictures a second`); }); }
