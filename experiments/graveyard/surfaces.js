// Pass 1+ surface realism for Quarter 9: Graveyard (desktop computers only; phones stay light).
// Strictly keeps headstones, gateway pillars & horseshoe tomb walls matte dry mossy granite (ZERO fake glossy stone!),
// while giving hillside soil damp earthy variation and rammed-earth hut walls tamped horizontal strata & rising damp.
import { pass, relief, picture as templePicture } from '../temple-quarter/surfaces.js';
export { pass, relief };

const HEAD = 'uniform sampler2D pTone, pData; uniform float uPass, uRelief; float pR = 0.85; vec4 pS(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }';
const EDGES = [0, 0.132, 0.287, 0.422, 0.563, 0.707, 0.851, 1];

export const SKINS = {
  // Hillside graveyard soil & grave mounds: damp muddy hollows, dry autumn moss patches, gritty roughness
  earthGround: {
    draw: 'stone', at: 'vAt / 1.4', deep: 0.0065,
    look: `
      vec2 g = W.xz;
      float m1 = pS(g / 7.2).r * 0.55 + pS(g / 2.4).g * 0.45;
      float m2 = pS(g / 1.1).b;
      float moss = smoothstep(0.18, 0.72, m1 + 0.35 * m2) * smoothstep(0.55, 0.88, N.y);
      float damp = smoothstep(0.32, 0.85, -m1 + 0.30 * (0.5 - D.g));
      vec3 soil = diffuseColor.rgb * mix(vec3(1.0), T, 0.55) * mix(1.02, 0.64, damp);
      vec3 autumnMoss = soil * vec3(0.76, 0.90, 0.56);
      diffuseColor.rgb = mix(soil, autumnMoss, moss * 0.58);
      pR = mix(0.95, 0.78, damp * 0.55);
    `
  },
  // Weathered mountain pine bark: deep spiralling fissures, silver-grey ridges & mossy lower trunk
  bark: {
    draw: 'bark', at: 'vAt / vec2(0.75, 1.45)', deep: 0.014,
    look: `
      float up = smoothstep(0.18, 0.72, N.y);
      float moss = clamp(up * smoothstep(0.30, 0.72, D.b + 0.35 * pS(W.xz / 1.8).g) * 0.72, 0.0, 1.0);
      diffuseColor.rgb = mix(diffuseColor.rgb * 0.44, vec3(0.19, 0.17, 0.15), 0.50) * T;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.11, 0.17, 0.08) * (0.72 + 0.42 * D.g), moss * 0.68);
      pR = mix(D.r, 0.97, moss * 0.78);
    `
  },
  // Weathered graveyard granite: dry rough carved stone with olive-grey lichen & rain grime;
  // gentle damp dew ONLY on horizontal path/apron flagstones (NEVER glossy on headstones or tomb walls!)
  stone: {
    draw: 'stone', at: 'vAt / 1.5', deep: 0.006,
    look: `
      vec2 g = W.xz;
      float up = smoothstep(0.78, 0.94, N.y), side = 1.0 - up;
      float m = pS(g / 6.5).r * 0.55 + pS(g / 2.2).g * 0.45;
      float lichen = smoothstep(0.28, 0.80, D.b * 0.58 + 0.42 * m + up * 0.18);
      float grime = side * smoothstep(0.32, 0.84, D.b * 0.55 + 0.45 * pS(vec2((W.x + W.z) * 1.8, W.y * 0.6)).g);
      // Subtle damp sheen ONLY on near-level stone path slabs (never mirror-glossy!)
      float dampSlab = up * smoothstep(0.56, 0.88, m + 0.48 * (0.5 - D.g));
      diffuseColor.rgb *= T * mix(1.02, 0.72, dampSlab * 0.55);
      diffuseColor.rgb *= 1.0 - grime * 0.22;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.74, 0.84, 0.62), lichen * 0.46);
      float dryBase = max(D.r, 0.84);
      pR = mix(dryBase, 0.42 + 0.22 * D.g, dampSlab * 0.55);
    `
  },
  // Rammed-earth keeper's hut walls: subtle horizontal tamped-earth layers, rising damp & worn straw plaster
  clay: {
    draw: 'plaster', at: 'vAt / 2.0', deep: 0.0045,
    look: `
      float strata = 0.5 + 0.5 * sin(vAt.y * 19.0 + pS(vAt / 1.4).r * 1.8);
      float foot = exp(-max(0.0, vAt.y - 0.18) / 0.58) * (0.72 + 0.75 * D.b);
      float off = smoothstep(-px, px + 0.03, hole);
      diffuseColor.rgb *= mix(T, vec3(1.0), off);
      diffuseColor.rgb *= 0.92 + 0.14 * strata;
      diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.32, 0.34, 0.38);
      pR = mix(max(D.r, 0.86), 0.64, clamp(foot * 0.72, 0.0, 0.65));
      pR = mix(pR, 0.97, off);
    `,
    rise: 'float t = pS(p / 7.5 + 0.13).r * 0.55 + pS(p / 2.2 + 0.4).g * 0.42 + pS(p / 0.65).b * 0.22 + exp(-max(0.0, p.y - 0.25) / 0.6) * 1.35 + BARE - 1.38; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);'
  },
  timber: {
    draw: 'wood', at: 'vAt / vec2(0.6, 2.4)', deep: 0.0048,
    look: `
      float post = 1.0 - smoothstep(0.3, 0.6, abs(N.y));
      float foot = post * step(-0.1, W.y) * (1.0 - smoothstep(0.15, 0.65 + 0.4 * D.b, W.y));
      diffuseColor.rgb *= T * (1.0 - foot * 0.35);
      pR = mix(max(D.r, 0.76), 0.94, foot * 0.7);
    `
  },
  board: {
    draw: 'wood', at: 'vAt * 2.0 / vec2(1.2, 2.4)', deep: 0.0042, seam: true,
    look: `
      float e = seam(vAt.x);
      diffuseColor.rgb *= T * (1.0 - 0.48 * e);
      pR = mix(D.r + 0.16, 0.96, e * 0.82);
    `
  },
  brick: {
    draw: 'stone', at: 'vAt / 1.1', deep: 0.0034,
    look: 'float foot = exp(-max(0.0, vAt.y - 0.45) / 0.55); diffuseColor.rgb *= mix(vec3(1.0), T, 0.72) * (1.0 - foot * 0.22); pR = mix(D.r + 0.14, 0.62, foot * 0.45); pR = mix(pR, 0.97, gJoint / -0.006);',
    rise: 'vec2 c = vec2(0.25, 0.0666667), q = vec2(p.x / c.x + mod(floor(p.y / c.y), 2.0) * 0.5, p.y / c.y), e = (0.5 - abs(fract(q) - 0.5)) * c; return -0.007 * (1.0 - smoothstep(0.002, 0.0085, min(e.x, e.y) + 0.0016 * pS(p / 0.21).a));'
  },
  bronze: {
    draw: 'stone', at: 'vAt / 0.75', deep: 0.0028,
    look: `
      float up = smoothstep(0.25, 0.85, N.y);
      float ox = smoothstep(0.42, 0.84, D.b * 0.55 + pS(W.xz / 0.7).r * 0.28 + up * 0.45);
      diffuseColor.rgb *= mix(vec3(1.0), T, 0.42) * vec3(0.66, 0.66, 0.62);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.24, 0.19) * (0.75 + 0.35 * D.g), ox * 0.44);
      pR = mix(0.44 + 0.22 * (1.0 - D.g), 0.86, ox * 0.80);
    `
  },
  tile: {
    draw: 'stone', at: 'vAt / 0.9', deep: 0.0022,
    look: 'diffuseColor.rgb *= mix(vec3(1.0), T, 0.62); pR = clamp(D.r * 0.82, 0.42, 0.96);'
  }
};

export function dress(s, name, { bare = 0, wide = 8, spots, has = false } = {}) {
  const k = SKINS[name], [tone, data] = templePicture(k.draw, wide);
  Object.assign(s.uniforms, { pTone: { value: tone }, pData: { value: data }, uPass: pass, uRelief: relief, spots: { value: spots } });
  const rise = `float own(vec2 p) { ${(k.rise || 'return 0.0;').replace('BARE', bare.toFixed(3))} } float high(vec2 p) { return texture2D(pData, ${k.at.replace('vAt', 'p')}).g * ${k.deep.toFixed(4)} + own(p)${k.seam ? ' - 0.004 * seam(p.x)' : ''}; }`;
  const seam = k.seam ? `float seam(float u) { u = fract(u); float d = 1.0; ${EDGES.map(e => `d = min(d, abs(u - ${e.toFixed(3)}));`).join(' ')} return 1.0 - smoothstep(0.012, 0.024, d); }` : '';
  s.fragmentShader = s.fragmentShader
    .replace('void main() {', `${has ? '' : 'uniform sampler2D spots;'}\n${HEAD}\n${seam}\n${rise}\nvoid main() {`)
    .replace('#include <roughnessmap_fragment>', `if (uPass > 0.5) { vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz, N = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), T = texture2D(pTone, ${k.at}).rgb / 0.4; vec4 D = texture2D(pData, ${k.at}); ${k.look} }\n#include <roughnessmap_fragment>\nif (uPass > 0.5) roughnessFactor = clamp(pR, 0.08, 1.0);`);
  return `if (uRelief > 0.5 && length(vViewPosition) < 28.0) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), h0 = high(vAt), hx = high(vAt + dFdx(vAt)) - h0, hy = high(vAt + dFdy(vAt)) - h0; normal = normalize(normal - sign(det) * (hx * R1 + hy * R2) / max(abs(det), 1e-9) * smoothstep(28.0, 7.0, length(vViewPosition))); }`;
}
