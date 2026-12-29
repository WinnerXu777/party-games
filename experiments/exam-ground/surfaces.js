// Pass 1+ procedural surface skins for Quarter 5: Exam Ground (贡院).
// Strictly height-gates courtyard paving dampness/puddles to W.y ≈ 0 and uses clean Poly Haven normal maps (zero dFdx stipple).
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 s1 = sp(W.xz * 1.10 - W.zy * 0.70);
      float isGround = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.20, 0.78, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.50, 0.76, s0.r * 0.6 + s1.g * 0.4);
      float moss = smoothstep(0.25, 0.92, s1.b) * smoothstep(1.2, -0.1, W.y);
      float grime = exp(-max(0.0, W.y) / 0.65) * (1.0 - upFace) * 0.22;
      diffuseColor.rgb *= 1.0 - grime - 0.15 * damp - 0.11 * puddle;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.68, 0.78, 0.52), moss * 0.30);
    `,
    rough: `
      float isGroundR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 sr1 = sp(W.xz * 1.10 - W.zy * 0.70);
      float puddleR = isGroundR * upFaceR * smoothstep(0.50, 0.76, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isGroundR * upFaceR * smoothstep(0.20, 0.78, sr0.r * 0.55 + sr1.g * 0.45);
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.18, puddleR * 0.78);
      roughnessFactor = mix(roughnessFactor, 0.50, dampR * (1.0 - puddleR) * 0.50);
    `
  },
  brick: {
    colour: `
      vec4 b0 = sp(vec2(W.x + W.z, W.y) * 0.24);
      float rise = exp(-max(0.0, W.y) / 0.75) * 0.32;
      float moss = smoothstep(0.32, 0.88, b0.g) * exp(-max(0.0, W.y) / 1.4) * 0.26;
      diffuseColor.rgb *= (1.0 - rise + 0.08 * b0.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.32, 0.38, 0.25), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.05, 0.86, 0.97);'
  },
  lime: {
    colour: `
      vec4 l0 = sp(vec2(W.x + W.z, W.y) * 0.28);
      float damp = exp(-max(0.0, W.y) / 0.70) * 0.28;
      float stain = smoothstep(0.28, 0.86, l0.r) * 0.12;
      diffuseColor.rgb *= (1.0 - damp - stain);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.86 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.68, 0.74, 0.54), smoothstep(0.0, 0.7, m0.r) * 0.40);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.55) * 0.22;
      diffuseColor.rgb *= (0.90 + 0.16 * t0.r - damp);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.70, 0.92);'
  },
  bark: {
    colour: `
      vec4 k0 = sp(vec2(W.x + W.z, W.y * 0.4) * 1.4);
      diffuseColor.rgb *= (0.82 + 0.28 * k0.r);
    `,
    rough: 'roughnessFactor = 0.96;'
  },
  board: {
    colour: 'diffuseColor.rgb *= (0.90 + 0.16 * sp(W.xz * 0.8 + W.xy * 0.8).r);',
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.74, 0.92);'
  },
  bronze: {
    colour: `
      vec4 z0 = sp(W.xy * 1.8 + W.zy * 1.8);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.38, 0.33), smoothstep(0.12, 0.78, z0.g) * 0.50);
    `,
    rough: 'roughnessFactor = 0.58;'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.30, 0.86, tl.g) * 0.28;
      diffuseColor.rgb *= (0.88 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.36, 0.24), moss);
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
