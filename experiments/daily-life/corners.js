// The shade in corners (three's GTAOPass) without drawing the city a second time.
// By itself the pass draws everything once more only to get depth and normals: a third of all triangles of a picture. Here it takes the depth of the picture that was just drawn and works the normals out of it.
// The normals are worked out once into a texture; left to itself the pass would do it again for each of its samples, which costs more than it saves on a slow computer.
// Use: make the composer's own target with `depthTexture: depthFor(THREE, stencil)`, then call `ownDepth(THREE, composer, pass)` once, before `composer.addPass(pass)`.
// The result `.depth()` is the depth of the newest picture, for rays of light or haze that need it too (instead of pass.normalRenderTarget.depthTexture).
export const depthFor = (THREE, stencil = false) => { const d = new THREE.DepthTexture(4, 4); if (stencil) { d.format = THREE.DepthStencilFormat; d.type = THREE.UnsignedInt248Type; } return d; };
const NORMALS = `uniform sampler2D tDepth; uniform mat4 back; varying vec2 vUv;
  float d(ivec2 p) { return texelFetch(tDepth, p, 0).r; }
  vec3 at(ivec2 p, float z) { vec4 v = back * vec4((vec3((vec2(p) + 0.5) / vec2(textureSize(tDepth, 0)), z)) * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
  void main() { ivec2 p = ivec2(vUv * vec2(textureSize(tDepth, 0))), x = ivec2(1, 0), y = ivec2(0, 1); float c = d(p); if (c >= 1.0) { gl_FragColor = vec4(0.5, 0.5, 1.0, 1.0); return; } vec3 o = at(p, c);
    // on each axis the side that lies on the same surface
    float l = d(p - x), r = d(p + x), b = d(p - y), t = d(p + y); bool left = abs(2.0 * l - d(p - 2 * x) - c) < abs(2.0 * r - d(p + 2 * x) - c), low = abs(2.0 * b - d(p - 2 * y) - c) < abs(2.0 * t - d(p + 2 * y) - c);
    vec3 n = cross(left ? o - at(p - x, l) : at(p + x, r) - o, low ? o - at(p - y, b) : at(p + y, t) - o); gl_FragColor = vec4(normalize(n) * 0.5 + 0.5, 1.0); }`;
export function ownDepth(THREE, composer, pass) {
  let now = composer.readBuffer.depthTexture; if (!now) throw new Error('the target of the composer needs a depthTexture');
  const normals = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false }), look = new THREE.ShaderMaterial({ uniforms: { tDepth: { value: null }, back: { value: pass.camera.projectionMatrixInverse } }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: NORMALS, depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), look), stage = new THREE.Scene(), eye = new THREE.Camera(); sheet.frustumCulled = false; stage.add(sheet); pass.setGBuffer(now, normals.texture); pass.normalRenderTarget?.dispose();
  // the composer swaps its two targets, so the depth is looked up for every picture
  const draw = pass.render.bind(pass); pass.render = (three, write, read, ...more) => {
    now = read.depthTexture; for (const m of [pass.gtaoMaterial, pass.pdMaterial]) m.uniforms.tDepth.value = now; if (normals.width !== read.width || normals.height !== read.height) normals.setSize(read.width, read.height);
    const was = three.getRenderTarget(), auto = three.autoClear, sh = three.shadowMap.autoUpdate, need = three.shadowMap.needsUpdate; three.autoClear = false; three.shadowMap.autoUpdate = three.shadowMap.needsUpdate = false; look.uniforms.tDepth.value = now; three.setRenderTarget(normals); three.render(stage, eye); three.setRenderTarget(was); three.autoClear = auto; three.shadowMap.autoUpdate = sh; three.shadowMap.needsUpdate = need;
    draw(three, write, read, ...more); };
  return { depth: () => now };
}
