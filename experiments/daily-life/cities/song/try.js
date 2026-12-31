// People and their movements alone on an empty floor: ?ids=walk,sweep&who=worker,maid&turn=0.6&u=0.3 (build.mjs … try.js). window.song keeps the names of the city's page.
import * as THREE from 'three';
import { three, scene, camera, world, pictures, mood, resize, tick, draw, plan, water, pond } from './look.js';
import './parts.js';
import { person, held, ground } from './cast.js';
import { FOLK } from './figures.js';
import { load, MOVES, HELD } from '../../moves.js';
import { SCALE } from '../../rig.js';
const ask = new URLSearchParams(location.search), get = (k, d) => ask.get(k) ?? d;
(async () => {
  resize(innerWidth, innerHeight, 1); await pictures(() => {}); await load(); await mood('day'); water.visible = false; document.querySelector('#wait')?.remove(); document.querySelectorAll('body > *:not(canvas)').forEach(e => { if (!e.querySelector('canvas')) e.style.display = 'none'; });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x9a8f7c, roughness: 1 })); floor.receiveShadow = true; scene.add(floor);
  const ids = get('ids', 'walk').split(','), who = get('who', 'worker').split(','), turn = +get('turn', 0.5), u = get('u', '0.3').split(',').map(Number), gap = +get('gap', 1.5), f = +get('fine', 0), hand = get('hand', '').split(','), W = ids.length * u.length;
  ids.forEach((id, i) => u.forEach((v, j) => { const n = who[i % who.length], sex = FOLK[n][0], c = MOVES.clips[id], x = (i * u.length + j - (W - 1) / 2) * gap, S = SCALE[sex], m = new THREE.Matrix4().makeRotationZ(turn).scale(new THREE.Vector3(S, S, S)).setPosition(x, 0, 0);
    const dress = (o, k) => { o.setMatrixAt(0, m); o.count = 1; const A = o.geometry.attributes; A.own.setXYZW(0, 0.28, 0.36, 0.42, 0.3); if (A.trim) { A.trim.setXYZW(0, 0.1, 0.09, 0.08, 0.5); const e = v * c.count, a = Math.floor(e) % c.count; A.clip.setXYZW(0, c.first + a, c.first + (a + 1) % c.count, e % 1, 0); } else A.own.setXYZW(0, 1, 1, 1, 0.5); };
    const show = L => L.forEach((o, k) => { if (!o) return; if (k === (L[f] ? f : 0)) dress(o); else o.visible = false; }); show(person(n, 1)); for (const h of hand[i] ? hand[i].split('+') : (c.tools || []).filter(t => HELD[t] && t !== 'load')) show(held(h === 'goods' && id === 'sell' ? 'cloth' : h, sex, 1)); if (c.stage && !['stall', 'mat', 'bed', 'step', 'stove', 'well', 'soil', 'pebbles', 'bank'].includes(c.stage)) show(ground(c.stage, 1)); }));
  const d = +get('d', Math.max(3.2, W * gap * 0.62)); camera.position.copy(world(0, -d, 1.5)); camera.lookAt(world(0, 0, +get('h', 0.85))); camera.updateMatrixWorld(); camera.fov = 40; camera.updateProjectionMatrix(); tick(1); draw(); window.done = true;
})();
