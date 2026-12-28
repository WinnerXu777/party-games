// Pass 1 of the realism roadmap: surfaces that take the light unevenly. Computers only.
// Three pictures are drawn here on canvas, without a seam: stone, wood and plaster. Each gives a tone (colour, sRGB) and a data picture: red = roughness, green = height, blue = stains.
// They lie over the photographs in code/ and fine/, which stay the base colour. Nothing here moves a point of the street.
import * as THREE from 'three';
export const pass = { value: 1 }, relief = { value: 1 }; // relief: off while the water's mirror is drawn

// ---- the generator
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
function dice(seed) { let k = seed; return () => { k = Math.imul(k ^ k >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0; return ((k ^ k >>> 13) >>> 0) / 4294967296; }; }
/** cloudy noise around 0 that goes on without a seam: fx, fy waves across the picture */
function clouds(n, fx, fy, octaves, r) {
  const out = new Float32Array(n * n); let k = 1, sum = 0;
  for (let o = 0; o < octaves; o++, fx *= 2, fy *= 2, k *= 0.55) {
    if (fx > n / 2 || fy > n / 2) break; const G = Float32Array.from({ length: fx * fy }, () => r() * 2 - 1), X = Array.from({ length: n }, (_, x) => { const u = x / n * fx, i = Math.floor(u), a = u - i; return [i, (i + 1) % fx, a * a * (3 - 2 * a)]; }); sum += k;
    for (let y = 0; y < n; y++) { const v = y / n * fy, j = Math.floor(v), b0 = v - j, b = b0 * b0 * (3 - 2 * b0), J = j * fx, K = (j + 1) % fy * fx; for (let x = 0; x < n; x++) { const [i, i1, a] = X[x]; out[y * n + x] += k * ((G[J + i] * (1 - a) + G[J + i1] * a) * (1 - b) + (G[K + i] * (1 - a) + G[K + i1] * a) * b); } }
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum * 0.6; return out;
}
/** things drawn with the pen (cracks, chisel marks, pits), repeated over the edges. Gives back 0 to 1 */
function pen(n, draw) { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.lineCap = 'round'; for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) { g.save(); g.translate(dx, dy); draw(g); g.restore(); } const d = g.getImageData(0, 0, n, n).data; return Float32Array.from({ length: n * n }, (_, i) => d[i * 4] / 255); }
/** point(i) gives { tone: [r, g, b] around 1, rough, high, stain } for one dot */
function surface(n, wide, point) {
  const make = srgb => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n); return { c, g, d, srgb }; }, tone = make(true), data = make(false), sRGB = v => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
  for (let i = 0, k = 0; i < n * n; i++, k += 4) { const p = point(i); for (let j = 0; j < 3; j++) tone.d.data[k + j] = sRGB(clamp(p.tone[j] * 0.4)); data.d.data[k] = p.rough * 255; data.d.data[k + 1] = p.high * 255; data.d.data[k + 2] = p.stain * 255; tone.d.data[k + 3] = data.d.data[k + 3] = 255; }
  return [tone, data].map(({ c, g, d, srgb }) => { g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = wide; t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t; });
}

const DRAW = {
  // 1.6 m of dressed stone: chisel marks, pits, grains of mineral, pale lichen
  stone(wide) {
    const n = 1024, r = dice(11), big = clouds(n, 3, 3, 5, r), mid = clouds(n, 9, 9, 5, r), hue = clouds(n, 4, 4, 3, r), grain = clouds(n, 160, 160, 2, r), marks = new Array(900).fill(0).map(() => [r() * n, r() * n, -0.95 + r() * 0.5, 8 + r() * 26, r()]), pits = new Array(1500).fill(0).map(() => [r() * n, r() * n, 0.8 + r() ** 3 * 5, r()]), moss = new Array(46).fill(0).map(() => [r() * n, r() * n, 5 + r() ** 2 * 26]);
    const chisel = pen(n, g => { for (const [x, y, a, l, k] of marks) { g.strokeStyle = `rgba(255,255,255,${0.15 + 0.4 * k})`; g.lineWidth = 1.4 + k * 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }), hole = pen(n, g => { for (const [x, y, s, k] of pits) { g.fillStyle = `rgba(255,255,255,${0.35 + 0.6 * k})`; g.beginPath(); g.ellipse(x, y, s, s * 0.7, k * 3, 0, 7); g.fill(); } }), lichen = pen(n, g => { for (const [x, y, s] of moss) { const q = g.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(0.7, 'rgba(255,255,255,.6)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } });
    return surface(n, wide, i => { const li = smooth(0.35, 0.6, lichen[i] + 0.35 * grain[i] + 0.2 * mid[i]) * 0.55, k = 1 + 0.2 * big[i] + 0.13 * mid[i] + 0.1 * grain[i] - 0.34 * hole[i] - 0.1 * chisel[i], w = 0.075 * hue[i]; return { tone: [k * (1 + w) + li * 0.42, k + li * 0.46, k * (1 - w * 1.2) + li * 0.34], rough: clamp(0.7 + 0.12 * mid[i] - 0.1 * big[i] + 0.2 * hole[i] + 0.15 * li + 0.05 * grain[i]), high: clamp(0.62 + 0.13 * mid[i] + 0.06 * grain[i] - 0.4 * hole[i] - 0.22 * chisel[i] + 0.06 * li), stain: clamp(0.5 + 0.42 * big[i] + 0.25 * mid[i]) }; });
  },
  // 0.6 m across and 2.4 m along the grain: bent fibres, long cracks, knots
  wood(wide) {
    const n = 1024, r = dice(23), bend = clouds(n, 3, 4, 3, r), wide1 = clouds(n, 14, 2, 3, r), fibre = clouds(n, 72, 3, 3, r), hair = clouds(n, 256, 10, 1, r), wear = clouds(n, 3, 3, 4, r), knots = new Array(7).fill(0).map(() => [r() * n, r() * n, 9 + r() * 13]), lines = new Array(58).fill(0).map(() => [r() * n, r() * n, 60 + r() ** 2 * 520, 0.7 + r() ** 2 * 2.6, r() * 9]);
    const crack = pen(n, g => { for (const [x, y, l, w, k] of lines) { g.strokeStyle = 'rgba(255,255,255,.9)'; for (let s = 0; s < 12; s++) { g.lineWidth = Math.max(0.4, w * Math.sin((s + 0.5) / 12 * Math.PI)); g.beginPath(); g.moveTo(x + 4 * Math.sin(k + s * 0.55), y + s / 12 * l); g.lineTo(x + 4 * Math.sin(k + (s + 1) * 0.55), y + (s + 1) / 12 * l); g.stroke(); } } }), knot = pen(n, g => { for (const [x, y, s] of knots) for (let k = 5; k > 0; k--) { g.fillStyle = k % 2 ? 'rgba(255,255,255,.75)' : 'rgba(70,70,70,.9)'; g.beginPath(); g.ellipse(x, y, s * k / 5, s * k / 5 * 0.75, 0, 0, 7); g.fill(); } });
    const at = (f, i) => { const x = i % n, y = i - x; return f[y + ((x + Math.round(bend[i] * 16)) % n + n) % n]; };
    return surface(n, wide, i => { const f = at(fibre, i), h = at(hair, i), b = at(wide1, i), c = crack[i], k = 1 + 0.2 * f + 0.11 * b + 0.07 * h + 0.1 * wear[i] - 0.62 * c - 0.36 * knot[i], w = 0.05 * b; return { tone: [k * (1 + w), k, k * (1 - w)], rough: clamp(0.58 - 0.14 * f - 0.13 * wear[i] + 0.35 * c + 0.06 * h + 0.1 * knot[i]), high: clamp(0.62 + 0.15 * f + 0.06 * h - 0.55 * c + 0.05 * knot[i]), stain: clamp(0.5 + 0.4 * wear[i]) }; });
  },
  // 2.2 m of lime plaster: strokes of the trowel, hair cracks, stains
  plaster(wide) {
    const n = 1024, r = dice(37), big = clouds(n, 2, 2, 5, r), mid = clouds(n, 7, 7, 4, r), grain = clouds(n, 200, 200, 1, r), hand = new Array(170).fill(0).map(() => [r() * n, r() * n, 50 + r() * 130, r() * 6.3, 0.5 + r() * 0.9, r()]), paths = new Array(15).fill(0).map(() => { let x = r() * n, y = r() * n, a = r() * 6.3; return Array.from({ length: 14 + r() * 34 }, () => { a += (r() - 0.5) * 0.7 + (r() < 0.12 ? (r() - 0.5) * 2 : 0); return [x += Math.cos(a) * 9, y += Math.sin(a) * 9]; }); });
    const trowel = pen(n, g => { for (const [x, y, s, a, b, k] of hand) { g.strokeStyle = `rgba(255,255,255,${0.12 + 0.22 * k})`; g.lineWidth = 2 + k * 12; g.beginPath(); g.arc(x, y, s, a, a + b); g.stroke(); } }), crack = pen(n, g => { g.strokeStyle = '#fff'; for (const p of paths) p.forEach(([x, y], i) => { if (i) { g.lineWidth = 1.7 * (1 - i / p.length) + 0.5; g.beginPath(); g.moveTo(...p[i - 1]); g.lineTo(x, y); g.stroke(); } }); });
    return surface(n, wide, i => { const s = smooth(0.1, 0.9, big[i] + 0.3 * mid[i]), k = 1 + 0.07 * mid[i] + 0.035 * grain[i] - 0.17 * s - 0.5 * crack[i] + 0.05 * trowel[i]; return { tone: [k * (1 + 0.03 * s), k * (1 - 0.005 * s), k * (1 - 0.09 * s)], rough: clamp(0.93 - 0.13 * trowel[i] - 0.08 * s + 0.04 * grain[i]), high: clamp(0.55 + 0.09 * mid[i] + 0.16 * trowel[i] + 0.05 * grain[i] - 0.5 * crack[i]), stain: clamp(0.5 + 0.45 * big[i]) }; });
  }
};
const drawn = {}; export const picture = (name, wide) => drawn[name] ||= DRAW[name](wide);

// ---- what each material does with them. T = tone, D = data, W = place in the street (x east, y up, z south), N = where the surface looks, water at -1.05
const HEAD = 'uniform sampler2D pTone, pData; uniform float uPass, uRelief; float pR = 0.8; vec4 pS(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }';
export const SKINS = {
  stone: { draw: 'stone', at: 'vAt / 1.6', deep: 0.0055, look: `
    vec2 g = W.xz; float up = smoothstep(0.55, 0.85, N.y), m = pS(g / 9.0).r * 0.6 + pS(g / 2.7).g * 0.4, d = W.y + 1.05, side = 1.0 - up, reach = 0.42 + 0.22 * D.b + 0.1 * pS(vec2((W.x + W.z) / 1.9, 0.3)).b;
    float wetWall = (1.0 - smoothstep(reach * 0.35, reach, d)) * step(W.y, -0.02), slime = wetWall * smoothstep(0.38, 0.62, D.b + 0.1 * side), run = side * step(W.y, -0.02) * smoothstep(0.7, 1.9, pS(vec2((W.x + W.z) / 0.55, W.y / 6.0)).g) * 0.6, damp = up * step(-0.2, W.y) * smoothstep(0.62, 1.0, m + 0.9 * (0.5 - D.g)), wet = clamp(max(max(wetWall, run), damp), 0.0, 1.0);
    diffuseColor.rgb *= T * mix(1.06, 0.56, wet); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.78, 0.4), slime * 0.75); float worn = up * step(-0.2, W.y) * smoothstep(1.5, 0.2, abs(abs(W.z) - 5.0)); pR = mix(D.r, D.r * 0.72, worn); pR = mix(pR, 0.14 + 0.22 * (1.0 - D.g), wet * 0.92);` },
  timber: { draw: 'wood', at: 'vAt / vec2(0.6, 2.4)', deep: 0.0045, look: `
    float red = smoothstep(1.5, 2.8, vTint.r / max(vTint.g, 0.02)), post = 1.0 - smoothstep(0.3, 0.6, abs(N.y)), foot = post * step(-0.1, W.y) * (1.0 - smoothstep(0.1, 0.55 + 0.5 * D.b, W.y)), hand = post * smoothstep(0.7, 1.05, W.y) * (1.0 - smoothstep(1.35, 1.7, W.y));
    diffuseColor.rgb *= mix(T, mix(vec3(1.0), T, 0.6), red); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.54, 0.52), foot * 0.8); pR = mix(D.r, D.r * 0.62, max(red * 0.9, hand * 0.55)); pR = mix(pR, 0.9, foot * 0.6);` },
  board: { draw: 'wood', at: 'vAt * 2.0 / vec2(1.2, 2.4)', deep: 0.004, seam: true, look: `
    float up = smoothstep(0.7, 0.95, N.y), m = pS(W.xz / 3.3).r * 0.6 + pS(W.xz / 0.9).g * 0.4, path = up * smoothstep(-0.9, 0.9, m), e = seam(vAt.x);
    diffuseColor.rgb *= T * (1.0 - 0.45 * e) * mix(1.0, 1.1, path); pR = mix(D.r + 0.14, D.r * 0.62 + 0.1, path); pR = mix(pR, 0.95, e * 0.8);` },
  plaster: { draw: 'plaster', at: 'vAt / 2.2', deep: 0.0035, look: `
    float foot = exp(-max(0.0, vAt.y - 0.15) / 0.4) * (0.6 + 0.8 * D.b), off = smoothstep(-px, px + 0.03, hole); diffuseColor.rgb *= mix(T, vec3(1.0), off); diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.24, 0.27, 0.36); pR = mix(D.r, 0.5, clamp(foot * 0.8, 0.0, 0.75)); pR = mix(pR, 0.95, off);`,
    rise: 'float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);' },
  brick: { draw: 'stone', at: 'vAt / 1.1', deep: 0.003, look: 'float foot = exp(-max(0.0, vAt.y - 0.5) / 0.5); diffuseColor.rgb *= mix(vec3(1.0), T, 0.7); pR = mix(D.r + 0.12, 0.5, foot * 0.5); pR = mix(pR, 0.97, gJoint / -0.006);',
    rise: 'vec2 c = vec2(0.25, 0.0666667), q = vec2(p.x / c.x + mod(floor(p.y / c.y), 2.0) * 0.5, p.y / c.y), e = (0.5 - abs(fract(q) - 0.5)) * c; return -0.007 * (1.0 - smoothstep(0.002, 0.0085, min(e.x, e.y) + 0.0016 * pS(p / 0.21).a));' },
  tile: { draw: 'stone', at: 'vAt / 0.9', deep: 0.002, look: 'diffuseColor.rgb *= mix(vec3(1.0), T, 0.6); pR = clamp(D.r * 0.78, 0.36, 0.95);' }
};
const EDGES = [0, 0.132, 0.287, 0.422, 0.563, 0.707, 0.851, 1];
/** adds a skin to the program of a material */
export function dress(s, name, { bare = 0, wide = 8, spots, has = false } = {}) {
  const k = SKINS[name], [tone, data] = picture(k.draw, wide); Object.assign(s.uniforms, { pTone: { value: tone }, pData: { value: data }, uPass: pass, uRelief: relief, spots: { value: spots } }); const rise = `float own(vec2 p) { ${(k.rise || 'return 0.0;').replace('BARE', bare.toFixed(3))} } float high(vec2 p) { return texture2D(pData, ${k.at.replace('vAt', 'p')}).g * ${k.deep.toFixed(4)} + own(p)${k.seam ? ' - 0.004 * seam(p.x)' : ''}; }`, seam = k.seam ? `float seam(float u) { u = fract(u); float d = 1.0; ${EDGES.map(e => `d = min(d, abs(u - ${e.toFixed(3)}));`).join(' ')} return 1.0 - smoothstep(0.012, 0.024, d); }` : '';
  s.fragmentShader = s.fragmentShader.replace('void main() {', `${has ? '' : 'uniform sampler2D spots;'}\n${HEAD}\n${seam}\n${rise}\nvoid main() {`).replace('#include <roughnessmap_fragment>', `if (uPass > 0.5) { vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz, N = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), T = texture2D(pTone, ${k.at}).rgb / 0.4; vec4 D = texture2D(pData, ${k.at}); ${k.look} }\n#include <roughnessmap_fragment>\nif (uPass > 0.5) roughnessFactor = clamp(pR, 0.12, 1.0);`);
  // the height, asked at three points, so that edges stay clean
  return `if (uRelief > 0.5 && length(vViewPosition) < 26.0) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), h0 = high(vAt), hx = high(vAt + dFdx(vAt)) - h0, hy = high(vAt + dFdy(vAt)) - h0; normal = normalize(normal - sign(det) * (hx * R1 + hy * R2) / max(abs(det), 1e-9) * smoothstep(26.0, 7.0, length(vViewPosition))); }`;
}
