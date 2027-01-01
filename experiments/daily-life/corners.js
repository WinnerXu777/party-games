// The shade in corners (three's GTAOPass) without drawing the city a second time.
// By itself the pass draws everything once more only to get depth and normals: a third of all triangles of a picture. Here it takes the depth of the picture that was just drawn and works the normals out of it.
// Use: make the composer's own target with `depthTexture: depthFor(THREE, stencil)`, then call `ownDepth(composer, pass)` once, before `composer.addPass(pass)`.
// The result `.depth()` is the depth of the newest picture, for rays of light or haze that need it too (instead of pass.normalRenderTarget.depthTexture).
export const depthFor = (THREE, stencil = false) => { const d = new THREE.DepthTexture(4, 4); if (stencil) { d.format = THREE.DepthStencilFormat; d.type = THREE.UnsignedInt248Type; } return d; };
export function ownDepth(composer, pass) {
  let now = composer.readBuffer.depthTexture; if (!now) throw new Error('the target of the composer needs a depthTexture'); pass.setGBuffer(now, undefined); pass.normalRenderTarget?.dispose();
  // the composer swaps its two targets, so the depth is looked up for every picture
  const draw = pass.render.bind(pass); pass.render = (three, write, read, ...more) => { now = read.depthTexture; for (const m of [pass.gtaoMaterial, pass.pdMaterial]) m.uniforms.tDepth.value = now; draw(three, write, read, ...more); };
  return { depth: () => now };
}
