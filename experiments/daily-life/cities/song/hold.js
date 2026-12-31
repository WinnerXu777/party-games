// The shadow picture of the Song city, kept for a while instead of drawn anew for every picture. Houses, trees and wares throw shadows that hardly change: the near half keeps them in a picture of its own, and each time only
// people, animals and carts are drawn into a copy of it. The far half is drawn every seventh time. Both cover a little more ground than is in view, so that they stay right while the visitor goes on and turns.
// Layers: 3 what stands, near; 4 what moves, near; 5 everything for the far half.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { CUT } from './cut.js';
export const STAND = 3, MOVE = 4, DEEP = 5; const ROOM = [2.5, 6], KEEP = [10, 7], V = new THREE.Vector3(), W = new THREE.Vector3();
let changed = true; /** something that stands looks different now */ export const renew = () => { changed = true; };
export function hold(three, sun, scene) {
  const S = sun.shadow, map = three.shadowMap, all = map.render, eyes = [0, 1].map(i => S.getCamera(i)), kept = [0, 1].map(() => ({ age: 1e9, p: new THREE.Vector3(1e9), at: new THREE.Matrix4(), box: null })), light = new THREE.Vector3(), fit = S.updateMatrices, own = { getViewportCount: S.getViewportCount, getFrameExtents: S.getFrameExtents, getCamera: S.getCamera, getViewport: S.getViewport, getFrustum: S.getFrustum };
  const copy = new FullScreenQuad(new THREE.ShaderMaterial({ colorWrite: false, depthFunc: THREE.AlwaysDepth, uniforms: { t: { value: null } }, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform highp sampler2D t; void main() { gl_FragDepth = texelFetch(t, ivec2(gl_FragCoord.xy), 0).r; gl_FragColor = vec4(1.); }' })); let still = null, on = false;
  scene.traverse(o => { if (o.isMesh && o.castShadow && !(o.layers.mask & 0b111000)) { o.layers.enable(STAND); o.layers.enable(DEEP); } });
  /** where the two halves should lie for this eye, a little larger than needed; gives back which of them have to be drawn anew because the view has left them */
  const place = view => {
    const was = eyes.map(e => ({ p: e.position.clone(), q: e.quaternion.clone(), r: e.right, near: e.near, far: e.far })); fit.call(S, sun, view); const N = S.mapSize.x, n = N * (1 - 2 * Math.min(.25, (Math.ceil(S.radius) + 1) / N));
    return eyes.map((e, i) => { const k = kept[i], r = e.right + ROOM[i], unit = 2 * r / n, a = V.setFromMatrixColumn(e.matrixWorld, 0), b = W.setFromMatrixColumn(e.matrixWorld, 1), x = e.position.dot(a), y = e.position.dot(b), z = e.position.dot(new THREE.Vector3().setFromMatrixColumn(e.matrixWorld, 2)), same = k.box && Math.abs(k.r - r) < .01 && k.q.equals(e.quaternion) && Math.abs(k.x - x) < ROOM[i] * .9 && Math.abs(k.y - y) < ROOM[i] * .9 && Math.abs(k.z - z) < 12;
      return { same, r, unit, x, y, z, a: a.clone(), b: b.clone() }; });
  };
  const settle = (i, w) => { const e = eyes[i], k = kept[i]; if (!w.same || w.renew) { const x = Math.round(w.x / w.unit) * w.unit, y = Math.round(w.y / w.unit) * w.unit; Object.assign(k, { box: true, r: w.r, x: w.x, y: w.y, z: w.z, q: e.quaternion.clone(), near: e.near, far: e.far + 24 }); k.p.copy(e.position).addScaledVector(w.a, x - w.x).addScaledVector(w.b, y - w.y); k.p.addScaledVector(V.setFromMatrixColumn(e.matrixWorld, 2), 12); }
    e.position.copy(k.p); e.quaternion.copy(k.q); e.left = e.bottom = -k.r; e.right = e.top = k.r; e.near = k.near; e.far = k.far; e.updateProjectionMatrix(); e.updateMatrixWorld(); S._updateMatrix(e, S.getMatrix(i), own.getFrustum.call(S, i), own.getViewport.call(S, i)); };
  /** draws the things of one layer into one half. to: null for the picture that is used, otherwise the kept one */
  const pass = (lights, view, half, layer, to, from) => {
    const N = S.mapSize.x, final = S.map; S.updateMatrices = () => {}; S.getViewportCount = () => 1; S.getCamera = () => eyes[half]; S.getFrustum = () => own.getFrustum.call(S, half); S.getViewport = () => own.getViewport.call(S, half); if (to) { S.map = to; S.getFrameExtents = () => ONE; } else { final.viewport.set(half * N, 0, N, N); final.scissor.copy(final.viewport); final.scissorTest = true; }
    const mask = S.camera.layers.mask, clear = three.clear; S.camera.layers.mask = 1 << layer; if (from) three.clear = () => { three.clear = clear; const auto = three.autoClear; three.autoClear = false; copy.material.uniforms.t.value = from.depthTexture; copy.render(three); three.autoClear = auto; }; map.needsUpdate = true; all.call(map, lights, scene, view); three.clear = clear; S.camera.layers.mask = mask; S.map = final; Object.assign(S, own); S.updateMatrices = fit;
  }, ONE = new THREE.Vector2(1, 1);
  map.render = (lights, world, view) => {
    if (!map.needsUpdate || !lights.includes(sun) || world !== scene) return all.call(map, lights, world, view);
    if (!CUT.hold || CUT.rest || !S.map) { if (on && S.map) { S.map.scissorTest = false; S.map.viewport.set(0, 0, S.map.width, S.map.height); on = false; } for (const k of kept) k.age = 1e9; return all.call(map, lights, world, view); }
    on = true; const N = S.mapSize.x; if (!still) { still = new THREE.WebGLRenderTarget(N, N); const d = still.depthTexture = new THREE.DepthTexture(N, N, THREE.UnsignedIntType); d.format = THREE.DepthFormat; d.compareFunction = null; d.minFilter = d.magFilter = THREE.NearestFilter; }
    if (light.distanceToSquared(sun.position) > 1e-8) { light.copy(sun.position); for (const k of kept) k.age = 1e9; }
    const want = place(view), [a, b] = kept; a.age++; b.age++; const near = !want[0].same || a.age > KEEP[0] || changed && a.age > 5, deep = !want[1].same || b.age >= KEEP[1] && !near || b.age > KEEP[1] + 2; want[0].renew = near; want[1].renew = deep; settle(0, want[0]); settle(1, want[1]);
    if (near) { pass(lights, view, 0, STAND, still); a.age = 0; changed = false; } if (deep) { pass(lights, view, 1, DEEP); b.age = 0; } pass(lights, view, 0, MOVE, null, still); map.needsUpdate = false;
  };
}
