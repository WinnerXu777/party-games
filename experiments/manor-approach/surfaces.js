// Pass 1+ procedural surface skins for Midnight Manor Exterior & Approach (子夜深宅 · 宅门外).
// Features wet night-rain flagstones strictly gated to ground level (-0.12 <= W.y <= 0.14) so elevated bridge
// railings, stone lions, and terrace steps stay rough dry granite; dark moat waterline moss; satin lacquer sheen;
// weathered vermilion pillar flaking near ground; and rising damp on estate walls.
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 s1 = sp(W.xz * 1.10 - W.zy * 0.65);
      float isGround = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.14, 0.72, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.42, 0.70, s0.r * 0.6 + s1.g * 0.4);
      float waterLine = smoothstep(-0.25, -1.08, W.y);
      float tideMoss = smoothstep(-0.15, -0.95, W.y) * smoothstep(0.06, 0.74, s1.b);
      diffuseColor.rgb *= 1.0 - 0.36 * waterLine - 0.18 * damp - 0.14 * puddle;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.20, 0.11), tideMoss * 0.52);
    `,
    rough: `
      float isGroundR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 sr1 = sp(W.xz * 1.10 - W.zy * 0.65);
      float puddleR = isGroundR * upFaceR * smoothstep(0.42, 0.70, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isGroundR * upFaceR * smoothstep(0.14, 0.72, sr0.r * 0.55 + sr1.g * 0.45);
      float waterLineR = smoothstep(-0.45, -1.06, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.14, puddleR * 0.82);
      roughnessFactor = mix(roughnessFactor, 0.42, dampR * (1.0 - puddleR) * 0.56);
      roughnessFactor = mix(roughnessFactor, 0.26, waterLineR * 0.75);
    `
  },
  brick: {
    colour: `
      vec4 b0 = sp(vec2(W.x + W.z, W.y) * 0.24);
      float rise = exp(-max(0.0, W.y) / 0.85) * 0.34;
      float moss = smoothstep(0.30, 0.86, b0.g) * exp(-max(0.0, W.y) / 1.45) * 0.28;
      diffuseColor.rgb *= (1.0 - rise + 0.08 * b0.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.32, 0.20), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.05, 0.86, 0.97);'
  },
  lime: {
    colour: `
      vec4 l0 = sp(vec2(W.x + W.z, W.y) * 0.24);
      float damp = exp(-max(0.0, W.y) / 0.82) * 0.32;
      float stain = smoothstep(0.26, 0.84, l0.r) * 0.15;
      diffuseColor.rgb *= (1.0 - damp - stain);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.82 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.70, 0.50), smoothstep(0.0, 0.7, m0.r) * 0.38);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.58) * 0.20;
      diffuseColor.rgb *= (0.90 + 0.16 * t0.r - damp);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.66, 0.90);'
  },
  lacquer: {
    colour: `
      vec4 lc = sp(W.xy * 0.55 + W.zy * 0.55);
      float wear = exp(-max(0.0, W.y - 0.54) / 0.48) * 0.18;
      diffuseColor.rgb *= (0.88 + 0.14 * lc.r - wear);
    `,
    rough: 'roughnessFactor = clamp(0.32 + 0.18 * sp(W.xy * 0.7 + W.zy * 0.7).g, 0.24, 0.54);'
  },
  vermilion: {
    colour: `
      vec4 vm = sp(W.xy * 0.50 + W.zy * 0.50);
      float baseWear = exp(-max(0.0, W.y - 0.54) / 0.55) * 0.28;
      diffuseColor.rgb *= (0.90 + 0.16 * vm.r - baseWear);
    `,
    rough: 'roughnessFactor = clamp(0.42 + 0.20 * sp(W.xy * 0.6 + W.zy * 0.6).g, 0.34, 0.68);'
  },
  bark: {
    colour: 'diffuseColor.rgb *= (0.82 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);',
    rough: 'roughnessFactor = 0.96;'
  },
  board: {
    colour: 'diffuseColor.rgb *= (0.90 + 0.16 * sp(W.xz * 0.75 + W.xy * 0.75).r);',
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.66, 0.90);'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.28, 0.86, tl.g) * 0.28;
      diffuseColor.rgb *= (0.88 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.32, 0.20), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.76, 0.92);'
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
