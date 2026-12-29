// Pass 1+ procedural surface skins for City Gate & Gate Tower (望江门 / 城门楼).
// Strictly height-gates ground puddles to ground-level plaza paving (W.y ≈ 0) so elevated
// 7 m ramparts, stairs, arch voussoirs, and stone bridge parapets remain matte dry carved granite.
import * as THREE from 'three';

export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const BUMP = (h, k) => `{
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx);
  float det = dot(sx, R1), hB = ${h};
  normal = normalize(normal - sign(det) * (dFdx(hB) * R1 + dFdy(hB) * R2) / max(abs(det), 1e-9) * ${k} * smoothstep(24.0, 4.0, length(vViewPosition)));
}`;

const SKINS = {
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 s1 = sp(W.xz * 1.15 - W.zy * 0.72);
      vec4 s2 = sp(W.xz * 4.2 + W.y * 0.8);
      // Height-gated ground puddles ONLY on low plaza paving (NEVER on 7m ramparts, stairs or bridge rails!)
      float isGround = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.18, 0.76, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.46, 0.72, s0.r * 0.6 + s1.g * 0.4);
      // Subtle rainwater moss & grime near moat waterline & wall plinth bases
      float moss = smoothstep(0.2, 0.9, s1.b) * smoothstep(1.6, -0.8, W.y) * (0.45 + 0.55 * abs(N.x + N.z));
      float grime = exp(-max(0.0, W.y) / 0.75) * (1.0 - upFace) * 0.24;
      diffuseColor.rgb *= 1.0 - grime - 0.16 * damp - 0.12 * puddle + 0.06 * s2.r;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.68, 0.78, 0.54), moss * 0.34);
    `,
    rough: `
      float isGroundR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 sr1 = sp(W.xz * 1.15 - W.zy * 0.72);
      float puddleR = isGroundR * upFaceR * smoothstep(0.46, 0.72, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isGroundR * upFaceR * smoothstep(0.18, 0.76, sr0.r * 0.55 + sr1.g * 0.45);
      // Elevated dry carved stone stays authentically matte (0.84..0.95); ground puddles dip smoothly to 0.16
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.16, puddleR * 0.82);
      roughnessFactor = mix(roughnessFactor, 0.48, dampR * (1.0 - puddleR) * 0.55);
    `,
    bump: ''
  },
  brick: {
    colour: `
      vec4 b0 = sp(vec2(W.x + W.z, W.y) * 0.20);
      vec4 b1 = sp(vec2(W.x + W.z, W.y) * 0.88);
      // Rising damp near ground + rain streaks dripping below 7 m battlements & stringcourses
      float rise = exp(-max(0.0, W.y) / 0.85) * 0.30;
      float rampartStreak = smoothstep(5.4, 7.2, W.y) * smoothstep(0.15, 0.75, sp(vec2((W.x + W.z) * 1.4, W.y * 0.18)).r) * 0.20;
      float limeEff = smoothstep(0.48, 0.88, b0.g * 0.6 + b1.b * 0.4) * 0.12;
      diffuseColor.rgb *= (1.0 - rise - rampartStreak + 0.08 * b0.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.68, 0.67, 0.62), limeEff);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.06, 0.86, 0.97);',
    bump: ''
  },
  lime: {
    colour: `
      vec4 l0 = sp(vec2(W.x + W.z, W.y) * 0.26);
      float damp = exp(-max(0.0, W.y) / 0.72) * 0.28;
      float stain = smoothstep(0.25, 0.85, l0.r) * 0.10;
      diffuseColor.rgb *= (1.0 - damp - stain);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);',
    bump: ''
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.18), m1 = sp(W.xz * 0.95);
      float patchG = smoothstep(-0.08, 0.65, m0.r * 0.6 + m1.g * 0.4);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.76, 0.72, 0.62), diffuseColor.rgb * vec3(0.62, 0.68, 0.48), patchG * 0.48);
      diffuseColor.rgb *= (0.86 + 0.22 * m1.b);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);',
    bump: ''
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.55) * 0.22;
      diffuseColor.rgb *= (0.90 + 0.16 * t0.r - damp);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.68, 0.90);',
    bump: ''
  },
  bark: {
    colour: `
      vec4 k0 = sp(vec2(W.x + W.z, W.y * 0.4) * 1.4);
      float moss = smoothstep(0.2, 0.85, k0.g) * smoothstep(2.4, 0.2, W.y) * 0.32;
      diffuseColor.rgb *= (0.82 + 0.28 * k0.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.30, 0.18), moss);
    `,
    rough: 'roughnessFactor = 0.96;',
    bump: BUMP('sp(vec2(W.x + W.z, W.y * 0.35) * 4.2).r * 0.018', '0.85')
  },
  board: {
    colour: 'diffuseColor.rgb *= (0.90 + 0.16 * sp(W.xz * 0.8 + W.xy * 0.8).r);',
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.72, 0.92);',
    bump: ''
  },
  bronze: {
    colour: `
      vec4 z0 = sp(W.xy * 1.8 + W.zy * 1.8);
      float patina = smoothstep(0.12, 0.78, z0.g + 0.35 * max(0.0, N.y));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.38, 0.33), patina * 0.52);
    `,
    rough: 'roughnessFactor = mix(0.46, 0.78, smoothstep(0.1, 0.8, sp(W.xy * 1.8 + W.zy * 1.8).g));',
    bump: ''
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.32, 0.88, tl.g) * 0.26;
      diffuseColor.rgb *= (0.88 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.36, 0.24), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.78, 0.94);',
    bump: ''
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
  return sk.bump ? `{ ${AT} ${sk.bump} }` : '';
}
