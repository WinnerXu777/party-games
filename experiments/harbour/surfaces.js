// Pass 1+ procedural surface skins for Quarter 7: Harbour Basin (河港码头).
// Features wet quay waterline moss/algae rising above WATER = -1.20, height-gated quay puddles at W.y ≈ 0,
// damp boat hull waterlines, and clean Poly Haven scan normal maps (zero synthetic dFdx stipple).
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.20 + W.xy * 0.14);
      vec4 s1 = sp(W.xz * 1.05 - W.zy * 0.65);
      float isQuay = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isQuay * upFace * smoothstep(0.18, 0.76, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isQuay * upFace * smoothstep(0.46, 0.74, s0.r * 0.6 + s1.g * 0.4);
      // Dark green-black algae & wet tidemark along granite basin walls just above WATER = -1.20
      float waterLine = smoothstep(-0.35, -1.22, W.y);
      float tideMoss = smoothstep(-0.20, -1.05, W.y) * smoothstep(0.05, 0.72, s1.b);
      diffuseColor.rgb *= 1.0 - 0.36 * waterLine - 0.16 * damp - 0.12 * puddle;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.14, 0.21, 0.11), tideMoss * 0.52);
    `,
    rough: `
      float isQuayR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.20 + W.xy * 0.14);
      vec4 sr1 = sp(W.xz * 1.05 - W.zy * 0.65);
      float puddleR = isQuayR * upFaceR * smoothstep(0.46, 0.74, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isQuayR * upFaceR * smoothstep(0.18, 0.76, sr0.r * 0.55 + sr1.g * 0.45);
      float waterLineR = smoothstep(-0.55, -1.20, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.16, puddleR * 0.80);
      roughnessFactor = mix(roughnessFactor, 0.46, dampR * (1.0 - puddleR) * 0.52);
      roughnessFactor = mix(roughnessFactor, 0.26, waterLineR * 0.75);
    `
  },
  brick: {
    colour: `
      vec4 b0 = sp(vec2(W.x + W.z, W.y) * 0.24);
      float rise = exp(-max(0.0, W.y) / 0.85) * 0.34;
      float moss = smoothstep(0.30, 0.86, b0.g) * exp(-max(0.0, W.y) / 1.5) * 0.28;
      diffuseColor.rgb *= (1.0 - rise + 0.08 * b0.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28, 0.35, 0.22), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.05, 0.86, 0.97);'
  },
  lime: {
    colour: `
      vec4 l0 = sp(vec2(W.x + W.z, W.y) * 0.26);
      float damp = exp(-max(0.0, W.y) / 0.80) * 0.30;
      float stain = smoothstep(0.26, 0.84, l0.r) * 0.14;
      diffuseColor.rgb *= (1.0 - damp - stain);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.84 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.72, 0.52), smoothstep(0.0, 0.7, m0.r) * 0.38);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      // Dark waterlogged hull band just above basin water level (-1.20)
      float wetHull = smoothstep(-0.72, -1.22, W.y) * 0.42;
      float damp = exp(-max(0.0, W.y) / 0.55) * 0.18;
      diffuseColor.rgb *= (0.90 + 0.16 * t0.r - damp - wetHull);
    `,
    rough: `
      float wetHullR = smoothstep(-0.72, -1.22, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.70, 0.92), 0.28, wetHullR * 0.78);
    `
  },
  bark: {
    colour: 'diffuseColor.rgb *= (0.82 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);',
    rough: 'roughnessFactor = 0.96;'
  },
  board: {
    colour: `
      vec4 bd = sp(W.xz * 0.75 + W.xy * 0.75);
      float wetDeck = smoothstep(-0.20, -0.65, W.y) * smoothstep(0.25, 0.82, bd.g) * 0.16;
      diffuseColor.rgb *= (0.90 + 0.16 * bd.r - wetDeck);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.68, 0.92);'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.28, 0.86, tl.g) * 0.30;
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
