// Pass 1+ procedural surface skins for Quarter 8: Back Lanes (陋巷).
// Emphasizes wet rain-slick narrow alley flagstones/cobbles & rising damp on close brick/plaster walls (zero dFdx stipple).
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.24 + W.xy * 0.16);
      vec4 s1 = sp(W.xz * 1.15 - W.zy * 0.70);
      float isGround = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.10, 0.74, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.42, 0.72, s0.r * 0.6 + s1.g * 0.4);
      float moss = smoothstep(0.24, 0.90, s1.b) * smoothstep(1.2, -0.1, W.y);
      float grime = exp(-max(0.0, W.y) / 0.75) * (1.0 - upFace) * 0.28;
      diffuseColor.rgb *= 1.0 - grime - 0.18 * damp - 0.14 * puddle;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.64, 0.76, 0.48), moss * 0.34);
    `,
    rough: `
      float isGroundR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.24 + W.xy * 0.16);
      vec4 sr1 = sp(W.xz * 1.15 - W.zy * 0.70);
      float puddleR = isGroundR * upFaceR * smoothstep(0.42, 0.72, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isGroundR * upFaceR * smoothstep(0.10, 0.74, sr0.r * 0.55 + sr1.g * 0.45);
      roughnessFactor = mix(clamp(roughnessFactor, 0.80, 0.95), 0.14, puddleR * 0.84);
      roughnessFactor = mix(roughnessFactor, 0.42, dampR * (1.0 - puddleR) * 0.58);
    `
  },
  brick: {
    colour: `
      vec4 b0 = sp(vec2(W.x + W.z, W.y) * 0.26);
      float rise = exp(-max(0.0, W.y) / 0.95) * 0.40;
      float moss = smoothstep(0.26, 0.84, b0.g) * exp(-max(0.0, W.y) / 1.6) * 0.32;
      diffuseColor.rgb *= (1.0 - rise + 0.08 * b0.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.26, 0.34, 0.20), moss);
    `,
    rough: `
      float wetWall = exp(-max(0.0, W.y) / 0.90);
      roughnessFactor = mix(clamp(roughnessFactor + 0.04, 0.85, 0.97), 0.44, wetWall * 0.55);
    `
  },
  lime: {
    colour: `
      vec4 l0 = sp(vec2(W.x + W.z, W.y) * 0.28);
      float damp = exp(-max(0.0, W.y) / 0.90) * 0.36;
      float stain = smoothstep(0.24, 0.84, l0.r) * 0.16;
      diffuseColor.rgb *= (1.0 - damp - stain);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.86, 0.98);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.22), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.82 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.64, 0.72, 0.50), smoothstep(0.0, 0.7, m0.r) * 0.38);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.84, 0.96);'
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.65) * 0.28;
      diffuseColor.rgb *= (0.88 + 0.16 * t0.r - damp);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.68, 0.92);'
  },
  bark: {
    colour: 'diffuseColor.rgb *= (0.80 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);',
    rough: 'roughnessFactor = 0.96;'
  },
  board: {
    colour: 'diffuseColor.rgb *= (0.88 + 0.16 * sp(W.xz * 0.8 + W.xy * 0.8).r);',
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.72, 0.92);'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.24, 0.82, tl.g) * 0.36;
      diffuseColor.rgb *= (0.86 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.26, 0.34, 0.20), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.76, 0.94);'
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
