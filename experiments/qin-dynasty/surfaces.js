// Pass 1+ procedural surface skins for Qin Dynasty Imperial Prefecture Town (大秦郡城 · 驰道水驿, ~215 BCE).
// Imperial Water-Element Black (尚黑) + Oxblood Crimson + Monumental Stratified Rammed Earth + Cold Granite.
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  rammed: {
    colour: `
      vec4 r0 = sp(vec2(W.x + W.z, W.y * 0.55) * 0.16);
      vec4 r1 = sp(vec2(W.x * 0.35 - W.z * 0.35, W.y * 3.0));
      float strata = sin(W.y * 22.0 + r0.r * 1.8) * 0.5 + 0.5;
      float band = smoothstep(0.20, 0.84, strata);
      float damp = exp(-max(0.0, W.y) / 0.90) * 0.32;
      vec3 lightE = vec3(1.02, 0.94, 0.84);
      vec3 darkE  = vec3(0.76, 0.67, 0.56);
      diffuseColor.rgb *= mix(darkE, lightE, band) * (0.94 + 0.12 * r1.r) * (1.0 - damp);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.06, 0.90, 0.98);'
  },
  highway: {
    colour: `
      vec4 e0 = sp(W.xz * 0.15), e1 = sp(W.xz * 0.85);
      float isGround = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFace = smoothstep(0.78, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.36, 0.84, e0.r * 0.55 + e1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.68, 0.88, e0.r * 0.6 + e1.g * 0.4);
      diffuseColor.rgb *= (0.88 + 0.16 * e1.b) * (1.0 - 0.12 * damp - 0.14 * puddle);
    `,
    rough: `
      float isGroundR = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFaceR = smoothstep(0.78, 0.96, N.y);
      vec4 er0 = sp(W.xz * 0.15), er1 = sp(W.xz * 0.85);
      float puddleR = isGroundR * upFaceR * smoothstep(0.68, 0.88, er0.r * 0.6 + er1.g * 0.4);
      roughnessFactor = mix(clamp(roughnessFactor, 0.86, 0.96), 0.24, puddleR * 0.46);
    `
  },
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.20 + W.xy * 0.14), s1 = sp(W.xz * 1.0 - W.zy * 0.60);
      float waterLine = smoothstep(-0.30, -1.08, W.y);
      float damp = exp(-max(0.0, W.y) / 0.72) * 0.18;
      diffuseColor.rgb *= (0.90 + 0.16 * s0.r) * (1.0 - 0.30 * waterLine - damp);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.22, 0.16), smoothstep(-0.20, -1.00, W.y) * smoothstep(0.10, 0.76, s1.b) * 0.46);
    `,
    rough: `
      float waterLineR = smoothstep(-0.46, -1.08, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.28, waterLineR * 0.70);
    `
  },
  obsidian: {
    colour: `
      vec4 ob = sp(W.xy * 0.55 + W.zy * 0.55);
      float wear = exp(-max(0.0, W.y) / 0.62) * 0.16;
      diffuseColor.rgb *= (0.90 + 0.14 * ob.r - wear);
    `,
    rough: 'roughnessFactor = clamp(0.48 + 0.18 * sp(W.xy * 0.7 + W.zy * 0.7).g, 0.44, 0.68);'
  },
  oxblood: {
    colour: `
      vec4 ox = sp(W.xy * 0.50 + W.zy * 0.50);
      float wear = exp(-max(0.0, W.y) / 0.65) * 0.24;
      diffuseColor.rgb *= (0.88 + 0.16 * ox.r - wear);
    `,
    rough: 'roughnessFactor = clamp(0.46 + 0.22 * sp(W.xy * 0.6 + W.zy * 0.6).g, 0.36, 0.74);'
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.60) * 0.22;
      diffuseColor.rgb *= (0.88 + 0.16 * t0.r - damp);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.70, 0.92);'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      diffuseColor.rgb *= (0.84 + 0.18 * tl.r);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.76, 0.92);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.82 + 0.20 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.60, 0.68, 0.50), smoothstep(0.0, 0.7, m0.r) * 0.32);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  bark: {
    colour: 'diffuseColor.rgb *= (0.82 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);',
    rough: 'roughnessFactor = 0.96;'
  },
  board: {
    colour: 'diffuseColor.rgb *= (0.88 + 0.16 * sp(W.xz * 0.75 + W.xy * 0.75).r);',
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.68, 0.90);'
  },
  bronze: {
    colour: `
      vec4 br = sp(W.xy * 1.0 + W.zy * 1.0);
      float patina = smoothstep(0.28, 0.85, br.g) * 0.30;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.36, 0.30), patina);
    `,
    rough: 'roughnessFactor = clamp(0.32 + 0.26 * sp(W.xy * 1.1 + W.zy * 1.1).g, 0.26, 0.64);'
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
