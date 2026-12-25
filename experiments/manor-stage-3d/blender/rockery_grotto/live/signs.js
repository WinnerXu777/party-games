// Things of paper and paint that are not part of the model: a charm to find in every hiding place, and writing in blood. Drawn by the same light as the room.
import * as THREE from 'three';
import { lampPars, morePars, fogPars, tonePars } from 'live';
const FACE = '"Ma Shan Zheng","Noto Serif SC","Songti SC","STKaiti",serif', WORDS = ['还差一个', '别回头', '我在听', '第七个'];
export const V = (x, y, z) => new THREE.Vector3(x, z, -y);          // Blender's axes (z up) to these (y up)

export function signs(room, scene) {
  const all = new Set(); let word = 0;
  const look = (canvas, thin) => { const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...room.uniforms, map: { value: map }, uGloss: { value: thin ? 0.25 : 0.0 } }, side: thin ? THREE.FrontSide : THREE.DoubleSide, transparent: thin, depthWrite: !thin, polygonOffset: thin, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      vertexShader: 'out vec3 vW, vN; out vec2 vU; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; vU = uv; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `precision highp samplerCubeShadow; in vec3 vW, vN; in vec2 vU; layout(location = 0) out vec4 frag; uniform sampler2D map; uniform vec3 uAmbient; uniform float uGloss, uBaked; ${lampPars} ${morePars} ${fogPars} ${tonePars}
      void main(){ vec4 t = texture(map, vU); if (t.a < 0.02) discard; vec3 V = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, V) < 0.0) n = -n; vec3 L = uLamp.xyz - vW; float d2 = dot(L, L); L /= sqrt(d2); float nl = max(dot(n, L), 0.0), h = max(dot(n, normalize(V + L)), 0.0);
        vec3 c = t.rgb * uAmbient * uBaked + uLampColor * uLamp.w * (nl / (d2 + 0.03) * lampShadow(vW, n) * (t.rgb + uGloss * pow(h, 60.0)) + t.rgb * 0.055 / (d2 + 2.0)); for (int i = 0; i < 4; i++) if (uMore[i].w > 0.0) c += lampLight(uMore[i].xyz, uMore[i].w, vW, n, n, V, t.rgb, vec3(0.04), 0.6, 1.0) * uLampColor;
        frag = linearToOutputTexel(vec4(film(inAir(c, vW, uLamp, uLampColor)), 1.0)); frag.a = t.a; }` }); };
  const paper = document.createElement('canvas'); function print() {
    const c = paper; c.width = 168; c.height = 400; const g = c.getContext('2d'); g.fillStyle = '#d9a93a'; g.fillRect(0, 0, 168, 400); for (let i = 0; i < 500; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(90,50,10,.07)' : 'rgba(255,230,150,.08)'; g.fillRect(Math.random() * 168, Math.random() * 400, 3 + Math.random() * 24, 1.5); }
    g.strokeStyle = g.fillStyle = '#a01810'; g.lineWidth = 5; g.strokeRect(12, 12, 144, 376); g.textAlign = 'center'; g.font = `400 92px ${FACE}`; [...'别回头'].forEach((q, i) => g.fillText(q, 84, 118 + i * 104));
  }
  function blood(w, h) {
    const c = document.createElement('canvas'), W = c.width = 512, H = c.height = Math.round(512 * h / w), g = c.getContext('2d', { willReadFrequently: true }), t = WORDS[word++ % WORDS.length], tall = H > W * 1.1, n = t.length, f = tall ? Math.min(H / n * .84, W * .8) : Math.min(W / n * .95, H * .7); g.fillStyle = '#5e0a06'; g.font = `400 ${f}px ${FACE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    [...t].forEach((ch, i) => { g.save(); g.translate(tall ? W / 2 : W * (i + .5) / n, tall ? H * (i + .5) / n - H * .02 : H * .42); g.rotate((Math.random() - .5) * .16); g.fillText(ch, 0, 0); g.restore(); });
    const d = g.getImageData(0, 0, W, H).data; for (let i = 0; i < 26; i++) { const x = Math.random() * W | 0; for (let y = H - 2; y > 0; y--) if (d[(y * W + x) * 4 + 3] > 200) { const l = 12 + Math.random() ** 2 * H * .3, q = 1.4 + Math.random() * 2.4; g.beginPath(); g.roundRect(x - q, y - 5, 2 * q, l, q); g.fill(); break; } } return c;
  }
  const follow = (m, part) => { m.matrixAutoUpdate = false; m.updateMatrix(); m.userData.at = m.matrix.clone(); m.userData.part = part; if (part) m.userData.at.premultiply(part.own.clone().invert()); all.add(m); scene.add(m); return m; };
  return {
    ready: Promise.race([document.fonts.load('40px "Ma Shan Zheng"', WORDS.join('') + '回头'), new Promise(r => setTimeout(r, 2500))]).catch(() => {}).then(print),
    // a strip of yellow paper: `t` is a thing with `holds`. It leans on the back of the hollow, or lies on the bottom
    charm(t) {
      const [sx, sy, sz] = t.holds.size, f = V(...t.at).sub(V(...t.holds.at)).setY(0), wall = f.length() > .12, h = wall ? Math.min(.24, sz * .86) : Math.min(.24, Math.max(sx, sy) * .8), w = Math.min(h * .42, Math.min(sx, sy) * .8), G = new THREE.PlaneGeometry(w, h, 1, 6), P = G.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, .10 * h * (P.getY(i) / h * 2) ** 2); G.computeVertexNormals();
      const m = new THREE.Mesh(G, this.stock || (this.stock = look(paper, false))); m.position.copy(V(...t.holds.at)); f.normalize();
      if (wall) { const lean = .3; m.rotation.set(-lean, Math.atan2(f.x, f.z), .12, 'YXZ'); m.position.addScaledVector(f, sz > .3 ? -.06 : .02); m.position.y += h / 2 * Math.cos(lean) + (sz > .3 ? -.02 : .004); }
      else { m.rotation.set(-Math.PI / 2, sx > sy * 1.2 ? Math.PI / 2 : .3, 0, 'YXZ'); m.position.y += .03; const q = t.parts.find(q => q.state === 'pose' && q.slide); if (q) { t.side = V(...q.slide).setY(0).normalize().negate(); m.position.addScaledVector(t.side, .11); } }
      m.userData.charm = t; return follow(m, null);
    },
    // writing on a thing: on its own flat side, or where it was touched
    write(part, at, normal, w, h, eye) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), look(blood(w, h), true)); m.position.copy(at).addScaledVector(normal, .012); m.renderOrder = 2;
      if (Math.abs(normal.y) > .9) { const d = eye.clone().sub(at); m.quaternion.setFromEuler(new THREE.Euler(0, Math.atan2(d.x, d.z), 0)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0))); } else m.lookAt(m.position.clone().add(normal)); return follow(m, part);
    },
    remove(m) { all.delete(m); m.removeFromParent(); m.geometry.dispose(); if (!m.userData.charm) { m.material.uniforms.map.value.dispose(); m.material.dispose(); } },
    step() { for (const m of all) { const p = m.userData.part; m.visible = !(p && p.gone); if (m.userData.at) { m.matrix.copy(m.userData.at); if (p) m.matrix.premultiply(p.own); m.matrixWorldNeedsUpdate = true; } } }, all,
  };
}
