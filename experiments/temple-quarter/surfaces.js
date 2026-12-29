// Pass 1+ surface realism for Temple Quarter (computers only; phones stay light).
// Extends ../canal-street/surfaces.js with rain-slicked courtyard puddles on stone,
// weathered peeling temple red paint on columns/walls, and verdigris oxidation on cast bronze.
import * as THREE from 'three';
import { pass, relief, picture as basePicture } from '../canal-street/surfaces.js';
export { pass, relief };

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
function dice(seed) { let k = seed; return () => { k = Math.imul(k ^ k >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0; return ((k ^ k >>> 13) >>> 0) / 4294967296; }; }
function clouds(n, fx, fy, octaves, r) {
  const out = new Float32Array(n * n); let k = 1, sum = 0;
  for (let o = 0; o < octaves; o++, fx *= 2, fy *= 2, k *= 0.55) {
    if (fx > n / 2 || fy > n / 2) break;
    const G = Float32Array.from({ length: fx * fy }, () => r() * 2 - 1);
    const X = Array.from({ length: n }, (_, x) => { const u = x / n * fx, i = Math.floor(u), a = u - i; return [i, (i + 1) % fx, a * a * (3 - 2 * a)]; });
    sum += k;
    for (let y = 0; y < n; y++) {
      const v = y / n * fy, j = Math.floor(v), b0 = v - j, b = b0 * b0 * (3 - 2 * b0), J = j * fx, K = (j + 1) % fy * fx;
      for (let x = 0; x < n; x++) {
        const [i, i1, a] = X[x];
        out[y * n + x] += k * ((G[J + i] * (1 - a) + G[J + i1] * a) * (1 - b) + (G[K + i] * (1 - a) + G[K + i1] * a) * b);
      }
    }
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum * 0.6;
  return out;
}
function pen(n, draw) {
  const c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.lineCap = 'round';
  for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) { g.save(); g.translate(dx, dy); draw(g); g.restore(); }
  const d = g.getImageData(0, 0, n, n).data;
  return Float32Array.from({ length: n * n }, (_, i) => d[i * 4] / 255);
}
function makeSurface(n, wide, point) {
  const make = srgb => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n); return { c, g, d, srgb }; };
  const tone = make(true), data = make(false);
  const sRGB = v => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
  for (let i = 0, k = 0; i < n * n; i++, k += 4) {
    const p = point(i);
    for (let j = 0; j < 3; j++) tone.d.data[k + j] = sRGB(clamp(p.tone[j] * 0.4));
    data.d.data[k] = p.rough * 255; data.d.data[k + 1] = p.high * 255; data.d.data[k + 2] = p.stain * 255;
    tone.d.data[k + 3] = data.d.data[k + 3] = 255;
  }
  return [tone, data].map(({ c, g, d, srgb }) => {
    g.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = wide; t.flipY = false;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  });
}

// Dedicated 1024x1024 seamless ancient Chinese cypress bark PBR generator (deep gnarled fissures, shredded strips, lichen)
let barkCache = null;
function barkPicture(wide) {
  if (barkCache) return barkCache;
  const n = 1024, r = dice(59);
  const warp = clouds(n, 4, 3, 3, r);
  const strips = clouds(n, 28, 4, 4, r);
  const fineGrain = clouds(n, 110, 12, 2, r);
  const patches = clouds(n, 5, 5, 4, r);
  // Deep vertical/sinuous bark furrows
  const furrows = Array.from({ length: 95 }, () => [r() * n, r() * n, 180 + r() * 480, 2.2 + r() * 5.2, r() * 9]);
  const fissure = pen(n, g => {
    for (const [x, y, l, w, ph] of furrows) {
      g.strokeStyle = 'rgba(255,255,255,0.92)';
      for (let s = 0; s < 14; s++) {
        g.lineWidth = Math.max(0.8, w * Math.sin((s + 0.5) / 14 * Math.PI));
        g.beginPath();
        g.moveTo(x + 11 * Math.sin(ph + s * 0.45), y + s / 14 * l);
        g.lineTo(x + 11 * Math.sin(ph + (s + 1) * 0.45), y + (s + 1) / 14 * l);
        g.stroke();
      }
    }
  });
  const at = (f, i) => { const x = i % n, y = i - x; return f[y + ((x + Math.round(warp[i] * 24)) % n + n) % n]; };
  barkCache = makeSurface(n, wide, i => {
    const st = at(strips, i), fg = at(fineGrain, i), fis = fissure[i], pat = patches[i];
    const ridge = smooth(-0.35, 0.65, st + 0.35 * fg);
    const k = clamp(0.68 + 0.42 * ridge + 0.14 * pat - 0.66 * fis, 0.15, 1.35);
    // Silvery-grey weathered outer bark ridges vs warm reddish-brown inner cypress bark in deep cracks
    const silver = smooth(0.55, 0.92, ridge) * (1 - fis);
    const cr = k * (1.04 - 0.06 * silver) + 0.06 * fis * 0.3;
    const cg = k * (0.98 - 0.02 * silver);
    const cb = k * (0.90 + 0.08 * silver);
    return {
      tone: [cr, cg, cb],
      rough: clamp(0.88 - 0.08 * ridge + 0.10 * fis),
      high: clamp(0.52 + 0.32 * ridge + 0.10 * fg - 0.68 * fis),
      stain: clamp(0.5 + 0.45 * pat)
    };
  });
  return barkCache;
}

export const picture = (name, wide) => (name === 'bark' ? barkPicture(wide) : basePicture(name, wide));

const HEAD = 'uniform sampler2D pTone, pData; uniform float uPass, uRelief; float pR = 0.8; vec4 pS(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }';
const EDGES = [0, 0.132, 0.287, 0.422, 0.563, 0.707, 0.851, 1];

export const SKINS = {
  // Living gnarled ancient cypress bark: deep spiralling fissures, weathered silvery ridges, moss on roots & upper boughs
  bark: {
    draw: 'bark', at: 'vAt / vec2(0.75, 1.45)', deep: 0.013,
    look: `
      float up = smoothstep(0.18, 0.72, N.y);
      float rootMoss = (1.0 - smoothstep(0.22, 1.35 + 0.45 * D.b, W.y)) * smoothstep(0.25, 0.70, D.b + 0.3 * pS(W.xz / 1.4).r);
      float boughMoss = up * smoothstep(0.38, 0.75, D.b + 0.35 * pS(W.xz / 1.8).g) * 0.65;
      float moss = clamp(max(rootMoss, boughMoss), 0.0, 1.0);
      diffuseColor.rgb = mix(diffuseColor.rgb * 0.44, vec3(0.20, 0.175, 0.15), 0.52) * T;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.11, 0.18, 0.07) * (0.70 + 0.45 * D.g), moss * 0.70);
      pR = mix(D.r, 0.97, moss * 0.78);
    `
  },
  // Dressed granite & courtyard flagstones: waterline moss/slime near basin (-0.32),
  // worn walking paths along spirit way, plus subtle rain-slicked courtyard puddles catching sky/lantern glints
  stone: {
    draw: 'stone', at: 'vAt / 1.6', deep: 0.0055,
    look: `
      vec2 g = W.xz;
      float up = smoothstep(0.68, 0.90, N.y), side = 1.0 - up;
      float m = pS(g / 9.5).r * 0.48 + pS(g / 3.1).g * 0.34 + pS(g / 1.05).b * 0.18;
      float d = W.y + 0.32;
      float reach = 0.34 + 0.18 * D.b + 0.08 * pS(vec2((W.x + W.z) / 1.8, 0.3)).b;
      float wetBasin = (1.0 - smoothstep(reach * 0.3, reach, d)) * step(W.y, 0.08) * step(abs(W.x), 6.6) * step(abs(W.z - 15.0), 3.2);
      float slime = wetBasin * smoothstep(0.36, 0.60, D.b + 0.1 * side);
      float inHall = (1.0 - smoothstep(-8.4, -7.2, W.z)) * step(abs(W.x), 12.2) * step(0.85, W.y);
      float inGallery = smoothstep(20.0, 21.0, abs(W.x)) * step(W.z, 22.0) * step(-7.0, W.z);
      float outdoors = clamp(1.0 - max(inHall, inGallery), 0.0, 1.0);
      // Strictly keep rain puddles on ground courtyard flagstones (never on raised bridge railings, balustrades, or lotus posts!)
      float onGround = step(-0.12, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float seamDip = 0.62 * (0.5 - D.g) + 0.18 * pS(g / 0.55).a;
      float puddleMask = up * outdoors * onGround * smoothstep(0.68, 0.90, m + seamDip);
      float dampRing = up * outdoors * onGround * smoothstep(0.42, 0.72, m + seamDip * 0.85);
      // Subtle dark rainwater runoff grime on vertical stone balustrade/bridge faces below coping ledges
      float grime = side * step(0.12, W.y) * smoothstep(0.38, 0.88, D.b * 0.55 + 0.45 * pS(vec2((W.x + W.z) * 1.9, W.y * 0.55)).g);
      float wet = clamp(max(wetBasin, max(dampRing * 0.76, puddleMask)), 0.0, 1.0);
      diffuseColor.rgb *= T * mix(1.04, 0.50, wet);
      diffuseColor.rgb *= 1.0 - grime * 0.16;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.56, 0.74, 0.38), slime * 0.78);
      float worn = up * onGround * smoothstep(2.4, 0.5, abs(W.x));
      // Raised carved granite rails/posts stay genuinely dry & tactile (high roughness)
      float dryBase = mix(max(D.r, 0.80), D.r, onGround);
      pR = mix(dryBase, dryBase * 0.78, worn);
      pR = mix(pR, 0.22 + 0.22 * (1.0 - D.g), dampRing * 0.84);
      pR = mix(pR, 0.055, puddleMask * 0.95);
    `
  },
  redwood: {
    draw: 'wood', at: 'vAt / vec2(0.6, 2.4)', deep: 0.0046,
    look: `
      float post = 1.0 - smoothstep(0.35, 0.65, abs(N.y));
      float foot = post * step(-0.1, W.y) * (1.0 - smoothstep(0.20, 0.78 + 0.32 * D.b, W.y));
      float hand = post * smoothstep(0.80, 1.15, W.y) * (1.0 - smoothstep(1.45, 1.85, W.y));
      float streak = smoothstep(0.62, 0.92, D.b * 0.55 + 0.45 * pS(vec2((W.x + W.z) * 2.4, W.y * 0.38)).g + foot * 0.42);
      vec3 agedWood = diffuseColor.rgb * vec3(0.72, 0.78, 0.80) + vec3(0.05, 0.04, 0.03);
      diffuseColor.rgb *= mix(vec3(1.0), T, 0.65);
      diffuseColor.rgb = mix(diffuseColor.rgb, agedWood, streak * 0.24);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.58, 0.56, 0.54), foot * 0.74);
      pR = mix(D.r * 0.78, D.r * 0.46, hand * 0.68);
      pR = mix(pR, 0.90, max(foot * 0.68, streak * 0.35));
    `
  },
  templeWall: {
    draw: 'plaster', at: 'vAt / 2.2', deep: 0.0038,
    look: `
      float foot = exp(-max(0.0, vAt.y - 0.25) / 0.62) * (0.72 + 0.75 * D.b);
      float off = smoothstep(-px, px + 0.03, hole);
      diffuseColor.rgb *= mix(T, vec3(1.0), off);
      diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.32, 0.34, 0.40);
      pR = mix(D.r, 0.56, clamp(foot * 0.78, 0.0, 0.72));
      pR = mix(pR, 0.96, off);
    `,
    rise: 'float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);'
  },
  bronze: {
    draw: 'stone', at: 'vAt / 0.75', deep: 0.0028,
    look: `
      float up = smoothstep(0.25, 0.85, N.y);
      float ox = smoothstep(0.48, 0.86, D.b * 0.55 + pS(W.xz / 0.7).r * 0.28 + up * 0.42);
      float soot = smoothstep(1.35, 2.25, W.y) * smoothstep(2.0, 0.5, length(W.xz - vec2(0.0, 6.5))) * 0.62;
      diffuseColor.rgb *= mix(vec3(1.0), T, 0.42) * vec3(0.68, 0.68, 0.64);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.25, 0.20) * (0.75 + 0.35 * D.g), ox * 0.38);
      diffuseColor.rgb *= 1.0 - soot * 0.58;
      pR = mix(0.38 + 0.22 * (1.0 - D.g), 0.82, ox * 0.78);
    `
  },
  timber: {
    draw: 'wood', at: 'vAt / vec2(0.6, 2.4)', deep: 0.0045,
    look: `
      float red = smoothstep(1.5, 2.8, vTint.r / max(vTint.g, 0.02));
      float post = 1.0 - smoothstep(0.3, 0.6, abs(N.y));
      float foot = post * step(-0.1, W.y) * (1.0 - smoothstep(0.1, 0.55 + 0.5 * D.b, W.y));
      float hand = post * smoothstep(0.7, 1.05, W.y) * (1.0 - smoothstep(1.35, 1.7, W.y));
      diffuseColor.rgb *= mix(T, mix(vec3(1.0), T, 0.6), red);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.54, 0.52), foot * 0.8);
      pR = mix(D.r, D.r * 0.62, max(red * 0.9, hand * 0.55));
      pR = mix(pR, 0.9, foot * 0.6);
    `
  },
  board: {
    draw: 'wood', at: 'vAt * 2.0 / vec2(1.2, 2.4)', deep: 0.004, seam: true,
    look: `
      float up = smoothstep(0.7, 0.95, N.y), m = pS(W.xz / 3.3).r * 0.6 + pS(W.xz / 0.9).g * 0.4;
      float path = up * smoothstep(-0.9, 0.9, m), e = seam(vAt.x);
      diffuseColor.rgb *= T * (1.0 - 0.45 * e) * mix(1.0, 1.1, path);
      pR = mix(D.r + 0.14, D.r * 0.62 + 0.1, path);
      pR = mix(pR, 0.95, e * 0.8);
    `
  },
  plaster: {
    draw: 'plaster', at: 'vAt / 2.2', deep: 0.0035,
    look: `
      float foot = exp(-max(0.0, vAt.y - 0.15) / 0.4) * (0.6 + 0.8 * D.b), off = smoothstep(-px, px + 0.03, hole);
      diffuseColor.rgb *= mix(T, vec3(1.0), off);
      diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.24, 0.27, 0.36);
      pR = mix(D.r, 0.5, clamp(foot * 0.8, 0.0, 0.75));
      pR = mix(pR, 0.95, off);
    `,
    rise: 'float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);'
  },
  brick: {
    draw: 'stone', at: 'vAt / 1.1', deep: 0.003,
    look: 'float foot = exp(-max(0.0, vAt.y - 0.5) / 0.5); diffuseColor.rgb *= mix(vec3(1.0), T, 0.7); pR = mix(D.r + 0.12, 0.5, foot * 0.5); pR = mix(pR, 0.97, gJoint / -0.006);',
    rise: 'vec2 c = vec2(0.25, 0.0666667), q = vec2(p.x / c.x + mod(floor(p.y / c.y), 2.0) * 0.5, p.y / c.y), e = (0.5 - abs(fract(q) - 0.5)) * c; return -0.007 * (1.0 - smoothstep(0.002, 0.0085, min(e.x, e.y) + 0.0016 * pS(p / 0.21).a));'
  },
  tile: {
    draw: 'stone', at: 'vAt / 0.9', deep: 0.002,
    look: 'diffuseColor.rgb *= mix(vec3(1.0), T, 0.6); pR = clamp(D.r * 0.78, 0.36, 0.95);'
  }
};

export function dress(s, name, { bare = 0, wide = 8, spots, has = false } = {}) {
  const k = SKINS[name], [tone, data] = picture(k.draw, wide);
  Object.assign(s.uniforms, { pTone: { value: tone }, pData: { value: data }, uPass: pass, uRelief: relief, spots: { value: spots } });
  const rise = `float own(vec2 p) { ${(k.rise || 'return 0.0;').replace('BARE', bare.toFixed(3))} } float high(vec2 p) { return texture2D(pData, ${k.at.replace('vAt', 'p')}).g * ${k.deep.toFixed(4)} + own(p)${k.seam ? ' - 0.004 * seam(p.x)' : ''}; }`;
  const seam = k.seam ? `float seam(float u) { u = fract(u); float d = 1.0; ${EDGES.map(e => `d = min(d, abs(u - ${e.toFixed(3)}));`).join(' ')} return 1.0 - smoothstep(0.012, 0.024, d); }` : '';
  s.fragmentShader = s.fragmentShader
    .replace('void main() {', `${has ? '' : 'uniform sampler2D spots;'}\n${HEAD}\n${seam}\n${rise}\nvoid main() {`)
    .replace('#include <roughnessmap_fragment>', `if (uPass > 0.5) { vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz, N = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), T = texture2D(pTone, ${k.at}).rgb / 0.4; vec4 D = texture2D(pData, ${k.at}); ${k.look} }\n#include <roughnessmap_fragment>\nif (uPass > 0.5) roughnessFactor = clamp(pR, 0.05, 1.0);`);
  return `if (uRelief > 0.5 && length(vViewPosition) < 28.0) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), h0 = high(vAt), hx = high(vAt + dFdx(vAt)) - h0, hy = high(vAt + dFdy(vAt)) - h0; normal = normalize(normal - sign(det) * (hx * R1 + hy * R2) / max(abs(det), 1e-9) * smoothstep(28.0, 7.0, length(vViewPosition))); }`;
}
