// Pass 1+ surface realism for Temple Quarter (computers only; phones stay light).
// Extends ../canal-street/surfaces.js with rain-slicked courtyard puddles on stone,
// weathered peeling temple red paint on columns/walls, and verdigris oxidation on cast bronze.
import * as THREE from 'three';
import { pass, relief, picture } from '../canal-street/surfaces.js';
export { pass, relief, picture };

const HEAD = 'uniform sampler2D pTone, pData; uniform float uPass, uRelief; float pR = 0.8; vec4 pS(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }';
const EDGES = [0, 0.132, 0.287, 0.422, 0.563, 0.707, 0.851, 1];

export const SKINS = {
  // Dressed granite & courtyard flagstones: waterline moss/slime near basin (-0.32),
  // worn walking paths along spirit way, plus subtle rain-slicked courtyard puddles catching sky/lantern glints
  stone: {
    draw: 'stone', at: 'vAt / 1.6', deep: 0.0055,
    look: `
      vec2 g = W.xz;
      float up = smoothstep(0.55, 0.85, N.y), side = 1.0 - up;
      float m = pS(g / 9.5).r * 0.55 + pS(g / 3.1).g * 0.45;
      float d = W.y + 0.32;
      float reach = 0.34 + 0.18 * D.b + 0.08 * pS(vec2((W.x + W.z) / 1.8, 0.3)).b;
      float wetBasin = (1.0 - smoothstep(reach * 0.3, reach, d)) * step(W.y, 0.08) * step(abs(W.x), 6.6) * step(abs(W.z - 15.0), 3.2);
      float slime = wetBasin * smoothstep(0.36, 0.60, D.b + 0.1 * side);
      // Courtyard puddles strictly outdoors (dry under Main Hall terrace y > 0.85 and z < -7.5, and under side galleries |x| > 19.2)
      float inHall = (1.0 - smoothstep(-8.4, -7.2, W.z)) * step(abs(W.x), 12.2) * step(0.85, W.y);
      float inGallery = smoothstep(19.0, 20.0, abs(W.x)) * step(W.z, 21.0) * step(-7.0, W.z);
      float outdoors = clamp(1.0 - max(inHall, inGallery), 0.0, 1.0);
      float puddleMask = up * outdoors * step(-0.15, W.y) * smoothstep(0.72, 0.98, m + 0.52 * (0.5 - D.g));
      float dampRing = up * outdoors * step(-0.15, W.y) * smoothstep(0.46, 0.80, m + 0.42 * (0.5 - D.g));
      float wet = clamp(max(wetBasin, max(dampRing * 0.68, puddleMask)), 0.0, 1.0);
      diffuseColor.rgb *= T * mix(1.06, 0.56, wet);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.58, 0.76, 0.40), slime * 0.75);
      // Worn glossy sheen along central spirit path (|x| < 2.2)
      float worn = up * smoothstep(2.4, 0.5, abs(W.x));
      pR = mix(D.r, D.r * 0.72, worn);
      pR = mix(pR, 0.16 + 0.20 * (1.0 - D.g), dampRing * 0.82);
      pR = mix(pR, 0.06, puddleMask * 0.94);
    `
  },
  // Weathered dull-red temple columns & woodwork: subtle vertical grain checks, gentle patina near base,
  // warm hand-rubbed satin sheen at grip height (no blotchy cowhide patches)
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
  // Aged temple ochre-red plaster walls: weathered flaking lime wash, rain streaks, rising damp
  templeWall: {
    draw: 'plaster', at: 'vAt / 2.2', deep: 0.0038,
    look: `
      float foot = exp(-max(0.0, vAt.y - 0.25) / 0.52) * (0.65 + 0.75 * D.b);
      float off = smoothstep(-px, px + 0.03, hole);
      diffuseColor.rgb *= mix(T, vec3(1.0), off);
      diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.28, 0.30, 0.36);
      pR = mix(D.r, 0.54, clamp(foot * 0.78, 0.0, 0.72));
      pR = mix(pR, 0.96, off);
    `,
    rise: 'float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);'
  },
  // Ancient cast-iron & aged dark bronze: hammered metal micro-relief + refined muted verdigris in upward crevices + soot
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
