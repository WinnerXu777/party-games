// The townspeople in the street of the first city pieces (../city-pieces/kit, branch round-eleven-city-pieces). The page of the pieces is used as it is.
import '../city-pieces/kit/page.js';
import * as THREE from 'three';
import { crowdOn } from './crowd.js';
const ask = new URLSearchParams(location.search); globalThis.GRADE = ask.has('film'); while (!window.sample?.ready) await new Promise(r => setTimeout(r, 100));
const s = window.sample, town = new THREE.Group(); town.rotation.x = -Math.PI / 2; s.scene.add(town);
const { kinds, tri } = await crowdOn(town, { n: +(ask.get('n') || 12), from: -9, to: 17, lanes: [-1.3, -2.3, -3.1, -4.1, -5.2, -6.6] }); s.three.shadowMap.autoUpdate = true;
await new Promise(r => setTimeout(r, 2500)); s.ao.enabled = !ask.has('noao');
const step = t => kinds.forEach(k => k.people.length && k.place(t)); if (ask.has('still')) window.street = { draw(t) { step(t); s.draw(); }, look(a, b, f) { s.VIEWS.x = [a, b, f, 'houses']; s.look('x'); s.three.shadowMap.needsUpdate = true; }, info: () => s.three.info.render, tri, ready: true, set: s.set };
if (ask.has('film')) {                                                              // films on a computer without a graphics card: the houses are drawn once, and the people walk in front of that picture
  let quad; const catcher = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: .42 })); catcher.receiveShadow = true; const { look } = window.street;
  window.street.look = (...a) => { town.visible = false; look(...a); s.three.shadowMap.needsUpdate = true; s.draw(); const c = document.createElement('canvas'), d = s.three.domElement; c.width = d.width; c.height = d.height; c.getContext('2d').drawImage(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
    for (const o of s.scene.children) if (!o.isLight && o !== town && !(o.type === 'Object3D')) o.visible = false; town.visible = true; town.add(catcher); s.scene.background = t; s.scene.backgroundIntensity = 1; s.scene.fog = null; s.scene.backgroundRotation.set(0, 0, 0); };
  window.street.draw = t => { step(t); s.three.shadowMap.needsUpdate = true; s.three.render(s.scene, s.camera); };
} else if (!ask.has('still')) s.three.setAnimationLoop(now => { step(now / 1000); s.draw(); });
