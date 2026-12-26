// What a garden needs besides walls and stones: trees, and water that mirrors them. Both are put into a room from live.js:
//
//   const garden = await planted(room, { url: 'trees.ktx2', list: 'trees.json', basis });      // from trees.py and treepic.py
//   const pond = watered(room, { height: -0.62, areas: [[x0, y0, x1, y1], ...] });             // x east, y north
//   each frame before room.update(camera): garden.time = pond.time = seconds
import * as THREE from 'three';
import { lampPars, fogPars, tonePars, stored, texture } from './live.js';

/* Trees as flat pictures that turn towards you. They were rendered in their own place and light, so they need none; the moon still throws their shadows. */
export async function planted(room, { url, list, basis, keep = false, bare = [] }) {      // bare: [[x0, y0, x1, y1], ...], ground where no tree stands any more, such as the yard of a house that was built there later
  const [spec, data] = await Promise.all([fetch(list).then(r => r.json()), stored(url, keep)]), pic = room.smaller(await texture(room.renderer, basis, data));
  pic.colorSpace = THREE.NoColorSpace; pic.minFilter = THREE.LinearMipmapLinearFilter; pic.magFilter = THREE.LinearFilter; pic.anisotropy = 2; pic.needsUpdate = true; const [W, H] = spec.size, T = spec.trees.filter(({ at: [x, y] }) => !bare.some(b => x > b[0] && x < b[2] && y > b[1] && y < b[3])), n = T.length, corner = [], at = [], cut = [], size = [], idx = [];
  T.forEach((t, i) => { for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { corner.push(x, y, 0); at.push(t.at[0], -t.at[1], t.z[0], t.z[1]); size.push(t.left, t.right); cut.push((x < 0 ? t.cut[0] : t.cut[2]) / W, (y ? t.cut[1] : t.cut[3]) / H); } idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
  const g = new THREE.BufferGeometry(), set = (k, a, s) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); set('position', corner, 3); set('aAt', at, 4); set('aCut', cut, 2); set('aSize', size, 2); g.setIndex(idx);
  const U = { ...room.uniforms, tTrees: { value: pic }, uTop: { value: spec.top }, uTime: { value: 0 }, uToMoon: { value: 0 }, uSize: { value: new THREE.Vector2(W, H) } };
  const vert = `in vec4 aAt; in vec2 aCut, aSize; uniform float uTime, uToMoon; uniform vec3 uMoonDir; out vec2 vU; out vec3 vW;
    void main(){ vec2 to = normalize(uToMoon > 0.5 ? uMoonDir.xz : cameraPosition.xz - aAt.xy), side = vec2(to.y, -to.x); float up = position.y, wind = up * up * 0.05 * (sin(uTime * 0.6 + aAt.x) + 0.5 * sin(uTime * 1.7 + aAt.y * 2.0));
      vec2 p = aAt.xy + side * ((position.x < 0.0 ? -aSize.x : aSize.y) + wind); vW = vec3(p.x, mix(aAt.z, aAt.w, up), p.y); vU = aCut; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`;
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, side: THREE.DoubleSide, alphaToCoverage: true, vertexShader: vert, fragmentShader: `
    in vec2 vU; in vec3 vW; layout(location = 0) out vec4 frag; uniform sampler2D tTrees; uniform float uTop, uTime; uniform vec2 uSize; uniform int uView; ${lampPars} ${fogPars} ${tonePars}
    void main(){ vec2 u = vU + vec2(sin(vW.y * 2.3 + uTime * 1.1 + vW.x * 0.7), 0.0) * 1.2 / uSize, d = fwidth(vU) * uSize; vec4 t = texture(tTrees, u); float a = t.a * (1.0 + 0.22 * max(0.0, log2(max(d.x, d.y)))); a = clamp((a - 0.45) / max(fwidth(a), 0.02) + 0.5, 0.0, 1.0); if (a < 0.1) discard;      // thin twigs would melt away in the distance: they are given a little more weight there
      vec3 c = t.rgb * t.rgb * uTop; if (uView == 9) { if (a < 0.5) discard; frag = vec4(c, 1.0); return; } frag = linearToOutputTexel(vec4(film(inAir(c, vW, uLamp, uLampColor)), 1.0)); frag.a = a; }` });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 0.5; room.group.add(mesh); room.airy.push(mesh);
  const dark = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, uToMoon: { value: 1 } }, side: THREE.DoubleSide, colorWrite: false, vertexShader: vert, fragmentShader: 'in vec2 vU; in vec3 vW; layout(location = 0) out vec4 frag; uniform sampler2D tTrees; void main(){ if (texture(tTrees, vU).a < 0.5) discard; frag = vec4(1.0); }' })); dark.frustumCulled = false; const sc = new THREE.Scene(); sc.add(dark); room.shade.push(sc);
  return { mesh, uniforms: U, set time(t) { U.uTime.value = t; }, dispose() { pic.dispose(); g.dispose(); mat.dispose(); dark.material.dispose(); } };
}

/* Still water: it mirrors the room (drawn once more, small and in its rougher version, while you are near) with slow ripples, and is dark where you look straight down. */
export function watered(room, { height, areas, width = 640, color = [0.0012, 0.0024, 0.0022] }) {
  const { renderer } = room, shape = areas.map(([x0, y0, x1, y1]) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0).rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, height, -(y0 + y1) / 2); return g; }), boxes = areas.map(([x0, y0, x1, y1]) => new THREE.Box3(new THREE.Vector3(x0, height - 0.05, -y1), new THREE.Vector3(x1, height + 0.05, -y0)));
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }), U = { ...room.uniforms, tMirror: { value: target.texture }, uTo: { value: new THREE.Matrix4() }, uTime: { value: 0 }, uClear: { value: 0 }, uDeep: { value: new THREE.Color(...color) } };
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: 'out vec3 vW; out vec4 vS; uniform mat4 uTo; void main(){ vW = (modelMatrix * vec4(position, 1.0)).xyz; vS = uTo * vec4(vW, 1.0); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }', fragmentShader: `
    in vec3 vW; in vec4 vS; layout(location = 0) out vec4 frag; uniform sampler2D tMirror, tSky, tCol; uniform float uTime, uClear, uSkyScale, uSkyGain; uniform vec2 uSkyTop; uniform vec3 uDeep, uMoonDir, uMoonColor; uniform int uView; uniform mediump sampler2DArray tScan; ${lampPars} ${fogPars} ${tonePars}
    vec2 slope(vec2 p, float far){ vec2 g = vec2(0.0); float k = 3.1, a = 0.011; for (int i = 0; i < 7; i++) { float t = float(i) * 2.399963 + 0.4; vec2 d = vec2(cos(t), sin(t)); g += d * a * cos(dot(d, p) * k + uTime * sqrt(k * 9.8) * 0.28 + float(i) * 1.7) * exp(-far * k * 0.012); k *= 1.42; a *= 0.94; } return g * (0.45 + 0.55 * sin(p.x * 0.31 + uTime * 0.05) * sin(p.y * 0.27 - uTime * 0.04)); }
    vec3 sky(vec3 d){ vec2 u = vec2(0.5 + atan(d.x, -d.z) / 6.2831853, 0.5 - asin(clamp(d.y, -1.0, 1.0)) / 3.14159265); vec3 c = textureLod(tSky, u, 2.0).rgb; return c * c * uSkyScale * uSkyGain * uSkyTop.x; }
    void main(){ vec3 V = cameraPosition - vW; float d = length(V); V /= d; vec2 g = slope(vW.xz, d); vec3 n = normalize(vec3(-g.x, 1.0, -g.y)), r = reflect(-V, n); r.y = abs(r.y); float f = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
      vec3 m = sky(r) * 0.6; if (uClear > 0.0) { vec2 u = vS.xy / vS.w - g * vec2(0.9, 1.6); m = mix(m, textureLod(tMirror, clamp(u, 0.002, 0.998), 0.0).rgb, uClear); }
      vec3 c = uDeep * (0.4 + 2.0 * uMoonColor.b) + m * f; if (uLamp.w > 0.0) { vec3 L = uLamp.xyz - vW; float q = length(L); vec3 h = normalize(L / q + V); c += uLampColor * uLamp.w / (q * q + 0.1) * pow(max(dot(n, h), 0.0), 900.0) * 14.0; }
      if (uView == 9) { frag = vec4(c, 1.0); return; } frag = linearToOutputTexel(vec4(film(inAir(c, vW, uLamp, uLampColor)), 1.0)); frag.rgb += (noise(gl_FragCoord.xy) - 0.5) / 255.0; }`.replace(/uniform mediump sampler2DArray tScan;|, tCol/g, '') });
  const meshes = shape.map(g => { const m = new THREE.Mesh(g, mat); room.group.add(m); room.airy.push(m); return m; });
  const eye = new THREE.PerspectiveCamera(), scene = new THREE.Scene(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), v = new THREE.Vector3(), fwd = new THREE.Vector3(), upv = new THREE.Vector3(), plane = new THREE.Plane(), clip = new THREE.Vector4(), q = new THREE.Vector4(), size = new THREE.Vector2(); let on = true;
  function mirror(camera) {
    fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); const p = camera.position, near = Math.min(...boxes.map((b, i) => (fr.intersectsBox(b) ? b.distanceToPoint(v.set(p.x, height, p.z)) : 1e3))); const clear = on ? THREE.MathUtils.clamp((4.5 - near) / 2, 0, 1) : 0; U.uClear.value = clear; if (!clear || p.y < height + 0.05) return;
    renderer.getDrawingBufferSize(size); const w = Math.min(width, size.x), h = Math.round(w * size.y / size.x); if (target.width !== w || target.height !== h) target.setSize(w, h);
    // the camera as seen in the water: mirrored at its surface, and with everything below the surface cut off
    fwd.set(0, 0, -1).transformDirection(camera.matrixWorld); upv.set(0, 1, 0).transformDirection(camera.matrixWorld); eye.position.set(p.x, 2 * height - p.y, p.z); eye.up.set(upv.x, -upv.y, upv.z); eye.lookAt(p.x + fwd.x, 2 * height - p.y - fwd.y, p.z + fwd.z); eye.updateMatrixWorld(); eye.projectionMatrix.copy(camera.projectionMatrix);
    U.uTo.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
    plane.setComponents(0, 1, 0, -height).applyMatrix4(eye.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const e = eye.projectionMatrix.elements; q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(q)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1 - 0.003; e[14] = clip.w; eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    const view = room.uniforms.uView, was = [view.value, room.group.parent, renderer.getRenderTarget(), renderer.autoClear]; view.value = 9; meshes.forEach(m => { m.visible = false; }); for (const b of room.blocks) b.geometry.setDrawRange(...b.userData.far); scene.add(room.group); renderer.autoClear = true; renderer.setRenderTarget(target); renderer.render(scene, eye);
    view.value = was[0]; meshes.forEach(m => { m.visible = true; }); if (was[1]) was[1].add(room.group); else scene.remove(room.group); renderer.setRenderTarget(was[2]); renderer.autoClear = was[3];
  }
  room.before.push(mirror); return { uniforms: U, meshes, set mirrors(v) { on = v; }, get mirrors() { return on; }, set time(t) { U.uTime.value = t; }, dispose() { target.dispose(); mat.dispose(); shape.forEach(g => g.dispose()); } };
}
