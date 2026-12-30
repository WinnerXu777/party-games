// Pass 1+ procedural surface skins for Old Town Streets (城中街巷).
// Height-gated rain puddles strictly on ground flagstones (-0.12 <= W.y <= 0.14) so elevated bridge parapets,
// stone archway columns, and steps stay dry rough granite; wet canal waterline algae above WATER = -1.05;
// rising damp on brick/lime/clay walls; mossy dark roof tiles.
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.18 + W.xy * 0.12);
      vec4 s1 = sp(W.xz * 0.95 - W.zy * 0.60);
      float isStreet = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isStreet * upFace * smoothstep(0.20, 0.78, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isStreet * upFace * smoothstep(0.48, 0.76, s0.r * 0.6 + s1.g * 0.4);
      float waterLine = smoothstep(-0.25, -1.08, W.y);
      float tideMoss = smoothstep(-0.15, -0.95, W.y) * smoothstep(0.06, 0.74, s1.b);
      diffuseColor.rgb *= 1.0 - 0.34 * waterLine - 0.15 * damp - 0.12 * puddle;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.14, 0.22, 0.11), tideMoss * 0.48);
    `,
    rough: `
      float isStreetR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.18 + W.xy * 0.12);
      vec4 sr1 = sp(W.xz * 0.95 - W.zy * 0.60);
      float puddleR = isStreetR * upFaceR * smoothstep(0.48, 0.76, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isStreetR * upFaceR * smoothstep(0.20, 0.78, sr0.r * 0.55 + sr1.g * 0.45);
      float waterLineR = smoothstep(-0.45, -1.06, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.16, puddleR * 0.78);
      roughnessFactor = mix(roughnessFactor, 0.46, dampR * (1.0 - puddleR) * 0.50);
      roughnessFactor = mix(roughnessFactor, 0.28, waterLineR * 0.72);
    `
  },
  brick: {
    colour: `
      vec4 b0 = sp(vec2(W.x + W.z, W.y) * 0.24);
      float rise = exp(-max(0.0, W.y) / 0.85) * 0.32;
      float moss = smoothstep(0.32, 0.86, b0.g) * exp(-max(0.0, W.y) / 1.45) * 0.26;
      diffuseColor.rgb *= (1.0 - rise + 0.08 * b0.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28, 0.35, 0.22), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.05, 0.86, 0.97);'
  },
  lime: {
    colour: `
      vec4 l0 = sp(vec2(W.x + W.z, W.y) * 0.24);
      float damp = exp(-max(0.0, W.y) / 0.78) * 0.28;
      float stain = smoothstep(0.28, 0.85, l0.r) * 0.14;
      diffuseColor.rgb *= (1.0 - damp - stain);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.84 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.72, 0.52), smoothstep(0.0, 0.7, m0.r) * 0.36);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float wetHull = smoothstep(-0.62, -1.08, W.y) * 0.40;
      float damp = exp(-max(0.0, W.y) / 0.55) * 0.16;
      diffuseColor.rgb *= (0.90 + 0.16 * t0.r - damp - wetHull);
    `,
    rough: `
      float wetHullR = smoothstep(-0.62, -1.08, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.70, 0.92), 0.28, wetHullR * 0.75);
    `
  },
  board: {
    colour: `
      vec4 bd = sp(W.xz * 0.75 + W.xy * 0.75);
      float wetHull = smoothstep(-0.60, -1.08, W.y) * 0.36;
      diffuseColor.rgb *= (0.90 + 0.16 * bd.r - wetHull);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.68, 0.92);'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.28, 0.86, tl.g) * 0.28;
      diffuseColor.rgb *= (0.88 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28, 0.35, 0.22), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.78, 0.94);'
  }
};

export function dress(s, name, { spots, has } = {}) {
  const sk = SKINS[name];
  if (!sk) return '';
  s.uniforms.uPass = pass;
  if (!has) s.uniforms.spots = { value: spots };
  const head = `${!has ? 'uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }\n' : ''}uniform float uPass;\n`;
  s.fragmentShader = head + s.fragmentShader
    .replace('#include <map_fragment>', `#include <map_fragment>\nif (uPass > 0.5) { ${AT} ${sk.colour} }`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nif (uPass > 0.5) { ${AT} ${sk.rough} }`);
  return '';
}
