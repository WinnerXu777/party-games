// The stage of the shadow play: the cloth that hangs on the old stage, the light behind it, and the face that is pushed into it.
// The puppets are drawn by puppets.js on a small canvas; the light, the weave and the soft edges are done here in a shader, in the same numbers as the approved film,
// because Safari cannot blur a canvas. It is painted over the finished picture of the house (hooks.over in house.js), so whatever the house and the people look like,
// the play stays as it is. If the stage moves, change SHEET and SEAT; nothing else knows where the cloth hangs.
import * as THREE from 'three';
import { LIGHT } from './house.js';
import { CW, CH, cloth as weave, clamp } from './puppets.js';

export const SHEET = { x: 0, y: 4.6, z: 0.92, w: 4.4, h: 3.7 }, SEAT = { x: 0, y: -1.7 };
/* where the light of the cloth falls into the yard: x, height, y */
const GLOW = [[-1.5, 3.9, 2.1], [1.5, 3.9, 2.1], [-0.8, 3.6, 3.6], [0.8, 3.6, 3.6]];
export const PAGE = { w: 720, h: 1280 };                                          // the size the film was drawn in: everything that fills the screen is laid out in it

const FULL = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const CLOTH = `varying vec2 vUv; uniform sampler2D tBase, tPup, tOver; uniform float uBlur, uLamp, uRed, uT, uRes;
  const vec2 S = vec2(${CW}.0, ${CH}.0);
  vec4 soft(vec2 p){                                                               // the puppets' edges: sharp when the leather lies on the cloth, soft when it is held away from it
    vec4 s = vec4(0.0); float n = 0.0, lod = max(0.0, log2(uBlur * uRes * 0.9)), far = uBlur < 2.0 ? 1.0 : 2.0, gap = uBlur < 2.0 ? 1.15 : 0.95;
    for (float j = -2.0; j <= 2.0; j++) for (float i = -2.0; i <= 2.0; i++) { if (abs(i) > far || abs(j) > far) continue; vec2 d = vec2(i, j) * gap; float w = exp(-0.5 * dot(d, d)); s += w * textureLod(tPup, p + d * uBlur / S, lod); n += w; }
    return s / n; }
  vec3 dye(vec4 a, vec3 c){ return c * (1.0 - a.a + a.rgb); }
  vec3 softLight(vec3 b, vec3 s){ vec3 d = mix(((16.0 * b - 12.0) * b + 4.0) * b, sqrt(b), step(0.25, b)); return mix(b - (1.0 - 2.0 * s) * b * (1.0 - b), b + (2.0 * s - 1.0) * (d - b), step(0.5, s)); }
  vec3 lamp(vec3 m){ return vec3(m.r, mix(m.g, m.g * 0.16, uRed), mix(m.b, m.b * 0.12, uRed)); }
  void main(){
    vec3 c = texture2D(tBase, vUv).rgb; vec4 a = soft(vUv + vec2(-5.0, 7.0) / S) * 0.55; c = dye(a, c); c = dye(soft(vUv), c); c = dye(texture2D(tOver, vUv), c);
    vec2 px = vec2(vUv.x, 1.0 - vUv.y) * S; float r = clamp((distance(px, vec2(0.5, 0.52) * S) - 40.0) / 680.0, 0.0, 1.0), f = uLamp * (0.94 + 0.04 * sin(uT * 11.3) + 0.03 * sin(uT * 23.9));      // hot in the middle, brown at the edges
    vec3 A = vec3(1.0, 0.93, 0.74), B = vec3(0.98, 0.76, 0.45), C = vec3(0.62, 0.34, 0.14), D = vec3(0.26, 0.10, 0.04);
    c *= clamp(lamp(r < 0.35 ? mix(A, B, r / 0.35) : r < 0.72 ? mix(B, C, (r - 0.35) / 0.37) : mix(C, D, (r - 0.72) / 0.28)) * f, 0.0, 1.0);
    for (float i = 0.0; i < 9.0; i++) {                                            // slow folds
      float x = S.x * (i + 0.5) / 9.0 + 14.0 * sin(uT * 0.6 + i * 1.9), h = (px.x - x + 46.0) / 92.0; if (h < 0.0 || h > 1.0) continue; float k = 0.22 + 0.1 * sin(uT * 0.8 + i);
      vec4 g = h < 0.4 ? vec4(0.0, 0.0, 0.0, k * h / 0.4) : h < 0.62 ? vec4(vec3(1.0, 0.941, 0.824) * (h - 0.4) / 0.22, k) : vec4(mix(vec3(1.0, 0.941, 0.824), vec3(1.0), (h - 0.62) / 0.38), k * (1.0 - h) / 0.38);
      c = mix(c, softLight(c, g.rgb), g.a); }
    c += (1.0 - clamp(uLamp, 0.0, 1.0)) * texture2D(tBase, vUv).rgb * mix(vec3(0.215, 0.182, 0.195), vec3(0.158, 0.137, 0.142), vUv.y) * vec3(1.0, 1.0 - 0.7451 * uRed, 1.0 - 0.8039 * uRed);      // what the hand lanterns still show of it when its own lamp is low
    gl_FragColor = vec4(c, 1.0);
  }`;
/* Somebody pushes a face into the cloth from behind. */
const FACE = `varying vec2 vUv; uniform sampler2D tBase; uniform vec2 uView, uShake; uniform float uPush, uMouth, uLit, uZoom;
  float G(vec2 p, float a, float b){ return exp(-(p.x * p.x) / (a * a) - (p.y * p.y) / (b * b)); }
  float relief(vec2 q){                                                            // q: 0..1 across and down
    float x = (q.x - 0.5) * 1.6854, y = (q.y - 0.5) * 3.0, e = 1.0 - x * x / 0.56 - y * y / 1.06, z = 0.60 * sqrt(0.5 * (e + sqrt(e * e + 0.035)));
    z += 0.20 * G(vec2(x, y - 0.06), 0.10, 0.28) + 0.10 * G(vec2(x, y - 0.20), 0.15, 0.09);
    z += 0.10 * G(vec2(x, y + 0.30), 0.46, 0.09) - 0.27 * (G(vec2(x - 0.27, y + 0.13), 0.17, 0.115) + G(vec2(x + 0.27, y + 0.13), 0.17, 0.115));
    z += 0.08 * (G(vec2(x - 0.40, y - 0.16), 0.15, 0.15) + G(vec2(x + 0.40, y - 0.16), 0.15, 0.15)); z -= (0.10 + 0.42 * uMouth) * G(vec2(x, y - 0.55), 0.16 + 0.05 * uMouth, 0.035 + 0.17 * uMouth);
    z += 0.07 * G(vec2(x, y - 0.42), 0.18, 0.04) + 0.06 * G(vec2(x, y - 0.80), 0.16, 0.08);
    float d = length(vec2(x, y * 0.8)), an = atan(y, x + 1e-5); return (max(z, 0.558 * exp(-d * 1.55)) + 0.035 * sin(an * 11.0 + sin(an * 3.0) * 2.0) * clamp((d - 0.72) * 2.0, 0.0, 1.0) * exp(-(d - 0.7) * 1.6)) * uPush; }
  float hard(float b, float s){ return s < 0.5 ? 2.0 * b * s : 1.0 - 2.0 * (1.0 - b) * (1.0 - s); }
  void main(){
    vec2 pg = vec2(${PAGE.w}.0, ${PAGE.h}.0), scr = (vec2(vUv.x, 1.0 - vUv.y) - 0.5) * uView / max(uView.x / pg.x, uView.y / pg.y) + 0.5 * pg, p = (scr - vec2(pg.x * 0.5, 600.0) - uShake) / uZoom + vec2(pg.x * 0.5, 600.0);
    vec2 t = vec2((180.0 + p.x / pg.x * 480.0) / ${CW}.0, (p.y + 120.0) / (pg.y * 1.2)); vec3 c = texture2D(tBase, vec2(t.x, 1.0 - t.y)).rgb * vec3(0.463, 0.337, 0.243);
    if (uPush > 0.01) { vec2 q = vec2(p.x / pg.x, (p.y + 40.0) / pg.y), e = vec2(4.0 / 300.0, 4.0 / 534.0); vec2 g = vec2(relief(q + vec2(e.x, 0.0)) - relief(q - vec2(e.x, 0.0)), relief(q + vec2(0.0, e.y)) - relief(q - vec2(0.0, e.y))) * 178.0 / 8.0;
      float L = clamp((dot(-g, vec2(0.5, 0.6)) + 0.64) / length(vec3(g, 1.0)) / 1.0092, 0.0, 1.0), v = clamp(0.5 + 0.46 * tanh((L - 0.6342) * 1.9), 0.0, 1.0); c = vec3(hard(c.r, v), hard(c.g, v), hard(c.b, v)); }
    /* one lantern from below: a circle that grows from (520, 1010) to (440, 760) */
    vec2 a0 = vec2(520.0, 1010.0), d = vec2(-80.0, -250.0), w = scr - a0; float dr = 870.0, A = dot(d, d) - dr * dr, B = dot(w, d) + 30.0 * dr, C = dot(w, w) - 900.0, k = clamp((B - sqrt(max(B * B - A * C, 0.0))) / A, 0.0, 1.0);
    c *= clamp((k < 0.42 ? mix(vec3(1.1, 0.86, 0.56), vec3(0.86, 0.55, 0.30), k / 0.42) : mix(vec3(0.86, 0.55, 0.30), vec3(0.10, 0.05, 0.03), (k - 0.42) / 0.58)) * uLit, 0.0, 1.0); gl_FragColor = vec4(c, 1.0);
  }`;
/* Then it comes through. */
const SCARE = `varying vec2 vUv; uniform sampler2D tFace; uniform vec2 uView, uAt; uniform float uW;
  void main(){ vec2 pg = vec2(${PAGE.w}.0, ${PAGE.h}.0), p = (vec2(vUv.x, 1.0 - vUv.y) - 0.5) * uView / max(uView.x / pg.x, uView.y / pg.y) + 0.5 * pg - uAt; p = mat2(cos(0.1), -sin(0.1), sin(0.1), cos(0.1)) * p;
    vec2 q = vec2(p.x / uW + 0.5, (p.y + uW * 0.56) / (uW * 1.25)); vec4 t = q == clamp(q, 0.0, 1.0) ? texture2D(tFace, vec2(q.x, 1.0 - q.y)) : vec4(0.0); gl_FragColor = vec4(mix(vec3(0.031, 0.008, 0.012), t.rgb, t.a), 1.0); }`;
/* the face as it is seen in that moment: harder, darker and redder than the picture */
function scared(im) {
  const c = document.createElement('canvas'), w = c.width = im.naturalWidth || im.width, h = c.height = im.naturalHeight || im.height, x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, w, h), p = d.data, cs = Math.cos(-28 * Math.PI / 180), sn = Math.sin(-28 * Math.PI / 180), s = 1.5, k = 0.5, u = v => Math.min(1, Math.max(0, v));
  for (let i = 0; i < p.length; i += 4) {
    let [r, g, b] = [p[i], p[i + 1], p[i + 2]].map(v => u((v / 255 - 0.5) * 1.7 + 0.5) * 0.62);
    [r, g, b] = [(0.393 + 0.607 * k) * r + 0.769 * (1 - k) * g + 0.189 * (1 - k) * b, 0.349 * (1 - k) * r + (0.686 + 0.314 * k) * g + 0.168 * (1 - k) * b, 0.272 * (1 - k) * r + 0.534 * (1 - k) * g + (0.131 + 0.869 * k) * b].map(u);
    [r, g, b] = [(0.213 + cs * 0.787 - sn * 0.213) * r + (0.715 - cs * 0.715 - sn * 0.715) * g + (0.072 - cs * 0.072 + sn * 0.928) * b, (0.213 - cs * 0.213 + sn * 0.143) * r + (0.715 + cs * 0.285 + sn * 0.140) * g + (0.072 - cs * 0.072 - sn * 0.283) * b, (0.213 - cs * 0.213 - sn * 0.787) * r + (0.715 - cs * 0.715 + sn * 0.715) * g + (0.072 + cs * 0.928 + sn * 0.072) * b].map(u);
    [r, g, b] = [(0.213 + 0.787 * s) * r + (0.715 - 0.715 * s) * g + (0.072 - 0.072 * s) * b, (0.213 - 0.213 * s) * r + (0.715 + 0.285 * s) * g + (0.072 - 0.072 * s) * b, (0.213 - 0.213 * s) * r + (0.715 - 0.715 * s) * g + (0.072 + 0.928 * s) * b].map(u);
    p[i] = r * 255; p[i + 1] = g * 255; p[i + 2] = b * 255;
  }
  x.putImageData(d, 0, 0); return c;
}

/* H: the house. sheet: makes the material of the cloth while it is not lit (cast.js cloth). scare: the picture of the open-eyed face. */
export function createTheatre(H, { sheet, scare }) {
  const dpr = H.renderer.getPixelRatio(), K = clamp(Math.min(innerWidth, innerHeight * 0.75) * dpr * 0.9 / CW, 0.6, 1), page = () => { const c = document.createElement('canvas'); c.width = Math.round(CW * K); c.height = Math.round(CH * K); const x = c.getContext('2d'); x.scale(K, K); return x; };
  const tex = (c, o) => Object.assign(new THREE.CanvasTexture(c), { colorSpace: THREE.NoColorSpace, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping }, o), live = c => tex(c, { premultiplyAlpha: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const pup = page(), top = page(), tPup = live(pup.canvas), tOver = live(top.canvas), tBase = tex(weave()); let face = scare ? tex(scared(scare)) : null, topDirty = true;
  const mat = (fragmentShader, uniforms, blend) => new THREE.ShaderMaterial(Object.assign({ vertexShader: FULL, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false }, blend || {}));
  const mul = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor };
  const M = {
    red: mat('uniform float k; void main(){ gl_FragColor = vec4(1.0, 1.0 - 0.7451 * k, 1.0 - 0.8039 * k, 1.0); }', { k: { value: 0 } }, mul), black: mat('uniform float k; void main(){ gl_FragColor = vec4(vec3(1.0 - k), 1.0); }', { k: { value: 0 } }, mul),
    cloth: mat(CLOTH, { tBase: { value: tBase }, tPup: { value: tPup }, tOver: { value: tOver }, uBlur: { value: 1.1 }, uLamp: { value: 0 }, uRed: { value: 0 }, uT: { value: 0 }, uRes: { value: K } }),
    face: mat(FACE, { tBase: { value: tBase }, uView: { value: new THREE.Vector2() }, uShake: { value: new THREE.Vector2() }, uPush: { value: 0 }, uMouth: { value: 0 }, uLit: { value: 1 }, uZoom: { value: 1 } }), scare: mat(SCARE, { tFace: { value: face }, uView: { value: new THREE.Vector2() }, uAt: { value: new THREE.Vector2() }, uW: { value: 1 } })
  };
  M.cloth.vertexShader = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }';
  const quad = new THREE.PlaneGeometry(2, 2), sc = {}; for (const k in M) { const m = new THREE.Mesh(k === 'cloth' ? new THREE.PlaneGeometry(SHEET.w, SHEET.h) : quad, M[k]); m.frustumCulled = false; sc[k] = new THREE.Scene(); sc[k].add(m); if (k === 'cloth') m.position.set(SHEET.x, SHEET.z + SHEET.h / 2, -SHEET.y); }
  const unlit = new THREE.CanvasTexture(weave()); unlit.colorSpace = THREE.SRGBColorSpace; const hung = new THREE.Scene(), hm = new THREE.Mesh(new THREE.PlaneGeometry(SHEET.w, SHEET.h), sheet(unlit)); hm.position.set(SHEET.x, SHEET.z + SHEET.h / 2, -SHEET.y); hm.frustumCulled = false; hung.add(hm);
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), mid = new THREE.Vector3(SHEET.x, SHEET.z + SHEET.h / 2, -SHEET.y), v3 = new THREE.Vector3(), W = { on: false, what: '', red: 0, black: 0, zoom: 1, shake: 0 }; let drawn = -1;
  function paint(r, camera) {
    if (!W.on) return; const view = [innerWidth, innerHeight]; if (W.red > 0.003) { M.red.uniforms.k.value = W.red; r.render(sc.red, flat); }
    if (W.what === 'play') r.render(sc.cloth, camera); else if (W.what === 'face') { M.face.uniforms.uView.value.set(...view); r.render(sc.face, flat); } else if (W.what === 'scare') { M.scare.uniforms.uView.value.set(...view); r.render(sc.scare, flat); }
    if (W.black > 0) { M.black.uniforms.k.value = clamp(W.black); r.render(sc.black, flat); }
  }
  H.hooks.over = paint;
  return { hung, W,
    /* how wide to look so that the whole cloth is in the picture: the tangent of half the height of the view */
    tall: aspect => Math.max(0.388 / aspect, 0.52),
    open(what) { W.on = true; W.what = what; }, shut() { W.on = false; W.red = W.black = W.shake = 0; W.zoom = 1; W.what = ''; GLOW.forEach((_, i) => { LIGHT.lamp.value[i + 1].w = 0; }); },
    /* One picture of the play. t: seconds, for the flicker. a: { lamp, red, blur, draw(ctx), over(ctx) } */
    show(t, a, force) {
      W.what = 'play'; const u = M.cloth.uniforms; u.uT.value = t; u.uLamp.value = Math.max(0, a.lamp); u.uRed.value = a.red || 0; u.uBlur.value = a.blur || 1.1; W.red = a.red || 0;
      GLOW.forEach(([x, z, y], i) => LIGHT.lamp.value[i + 1].set(x, z, -y, 8 * clamp(a.lamp)));
      const n = performance.now(); if (!force && n - drawn < 38) return; drawn = n;                       // 24 pictures a second are enough for leather
      pup.clearRect(0, 0, CW, CH); if (a.draw) { pup.save(); a.draw(pup); pup.restore(); } tPup.needsUpdate = true; if (a.over || topDirty) { top.clearRect(0, 0, CW, CH); topDirty = !!a.over; if (a.over) { top.save(); a.over(top); top.restore(); } tOver.needsUpdate = true; }
    },
    push(p, m, lit, zoom, x, y) { W.what = 'face'; W.red = 0; const u = M.face.uniforms; u.uPush.value = p; u.uMouth.value = m; u.uLit.value = lit; u.uZoom.value = zoom; u.uShake.value.set(x, y); },
    scare(q, t) { W.what = 'scare'; W.red = 0; const u = M.scare.uniforms; u.uW.value = PAGE.w * (2 + q * 0.7); u.uAt.value.set(PAGE.w / 2 + 22 * Math.sin(t * 130), 640); }, setScare(im) { if (face) face.dispose(); face = tex(scared(im)); M.scare.uniforms.tFace.value = face; },
    /* closer to the cloth, or shaken, without moving the head: called after the camera has been placed */
    lens(camera, px = 0) { if (W.zoom === 1 && !px) return; camera.updateMatrixWorld(true); const p = v3.copy(mid).project(camera), z = W.zoom, m = new THREE.Matrix4().set(z, 0, 0, p.x * (1 - z) + 2 * px / PAGE.w, 0, z, 0, p.y * (1 - z), 0, 0, 1, 0, 0, 0, 0, 1); camera.projectionMatrix.premultiply(m); camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); }
  };
}
