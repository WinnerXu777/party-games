// Pass 1+ procedural surface skins for Six Dynasties River Town (六朝古城 · ~450 CE).
// Signature ancient materials: stratified rammed earth (夯土), packed ochre avenue dirt with
// strictly height-gated ground puddles, weathered cinnabar-ochre timber lacquer (土红),
// woven reed thatch, patinated bronze, pale Yue-ware celadon, and mossy river pilings.
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  rammed: {
    colour: `
      vec4 r0 = sp(vec2(W.x + W.z, W.y * 0.6) * 0.16);
      vec4 r1 = sp(vec2(W.x * 0.4 - W.z * 0.4, W.y * 2.8));
      float strata = sin(W.y * 19.0 + r0.r * 2.2) * 0.5 + 0.5;
      float band = smoothstep(0.18, 0.85, strata);
      float damp = exp(-max(0.0, W.y) / 0.88) * 0.34;
      float rain = smoothstep(0.28, 0.84, r0.g) * 0.12;
      float moss = smoothstep(0.32, 0.86, r0.b) * exp(-max(0.0, W.y) / 1.15) * 0.24;
      vec3 lightEarth = vec3(1.06, 0.99, 0.88);
      vec3 darkEarth = vec3(0.84, 0.74, 0.60);
      diffuseColor.rgb *= mix(darkEarth, lightEarth, band) * (0.94 + 0.14 * r1.r) * (1.0 - damp - rain);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.29, 0.17), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.06, 0.90, 0.98);'
  },
  earthRoad: {
    colour: `
      vec4 e0 = sp(W.xz * 0.16), e1 = sp(W.xz * 0.85);
      float isGround = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFace = smoothstep(0.78, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.32, 0.82, e0.r * 0.55 + e1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.64, 0.86, e0.r * 0.62 + e1.g * 0.38);
      float grit = 0.88 + 0.18 * e1.b;
      diffuseColor.rgb *= grit * (1.0 - 0.12 * damp - 0.14 * puddle);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.76, 0.80, 0.62), smoothstep(0.30, 0.85, e0.b) * 0.18);
    `,
    rough: `
      float isGroundR = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFaceR = smoothstep(0.78, 0.96, N.y);
      vec4 er0 = sp(W.xz * 0.16), er1 = sp(W.xz * 0.85);
      float puddleR = isGroundR * upFaceR * smoothstep(0.64, 0.86, er0.r * 0.62 + er1.g * 0.38);
      float dampR = isGroundR * upFaceR * smoothstep(0.32, 0.82, er0.r * 0.55 + er1.g * 0.45);
      roughnessFactor = mix(clamp(roughnessFactor, 0.88, 0.97), 0.24, puddleR * 0.48);
      roughnessFactor = mix(roughnessFactor, 0.62, dampR * (1.0 - puddleR) * 0.36);
    `
  },
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 s1 = sp(W.xz * 1.05 - W.zy * 0.60);
      float isGround = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.18, 0.76, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.46, 0.72, s0.r * 0.6 + s1.g * 0.4);
      float waterLine = smoothstep(-0.35, -1.10, W.y);
      float tideMoss = smoothstep(-0.20, -1.05, W.y) * smoothstep(0.08, 0.76, s1.b);
      diffuseColor.rgb *= 1.0 - 0.34 * waterLine - 0.15 * damp - 0.12 * puddle;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.22, 0.13), tideMoss * 0.50);
    `,
    rough: `
      float isGroundR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 sr1 = sp(W.xz * 1.05 - W.zy * 0.60);
      float puddleR = isGroundR * upFaceR * smoothstep(0.46, 0.72, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isGroundR * upFaceR * smoothstep(0.18, 0.76, sr0.r * 0.55 + sr1.g * 0.45);
      float waterLineR = smoothstep(-0.48, -1.10, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.16, puddleR * 0.76);
      roughnessFactor = mix(roughnessFactor, 0.46, dampR * (1.0 - puddleR) * 0.50);
      roughnessFactor = mix(roughnessFactor, 0.28, waterLineR * 0.72);
    `
  },
  cinnabar: {
    colour: `
      vec4 cn = sp(W.xy * 0.48 + W.zy * 0.48);
      float wear = exp(-max(0.0, W.y) / 0.68) * 0.28;
      float sunFade = smoothstep(0.20, 0.88, cn.g) * 0.14;
      diffuseColor.rgb *= (0.90 + 0.16 * cn.r - wear);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.44, 0.28, 0.19), sunFade);
    `,
    rough: 'roughnessFactor = clamp(0.58 + 0.22 * sp(W.xy * 0.6 + W.zy * 0.6).g, 0.46, 0.84);'
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.62) * 0.24;
      float waterLine = smoothstep(-0.40, -1.10, W.y);
      diffuseColor.rgb *= (0.88 + 0.18 * t0.r - damp - 0.30 * waterLine);
    `,
    rough: `
      float waterLineR = smoothstep(-0.48, -1.10, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.70, 0.92), 0.30, waterLineR * 0.70);
    `
  },
  thatch: {
    colour: `
      vec4 th0 = sp(vec2((W.x + W.z) * 2.2, W.y * 0.55));
      vec4 th1 = sp(W.xz * 0.32);
      float streak = 0.82 + 0.28 * th0.r;
      float weather = smoothstep(0.22, 0.86, th1.g) * 0.22;
      diffuseColor.rgb *= streak * (1.0 - weather);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.26, 0.27, 0.17), smoothstep(0.38, 0.88, th1.b) * 0.24);
    `,
    rough: 'roughnessFactor = 0.96;'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.30, 0.86, tl.g) * 0.26;
      diffuseColor.rgb *= (0.88 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.32, 0.20), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.78, 0.93);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.82 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.58, 0.68, 0.46), smoothstep(0.0, 0.7, m0.r) * 0.40);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  bark: {
    colour: 'diffuseColor.rgb *= (0.82 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);',
    rough: 'roughnessFactor = 0.96;'
  },
  board: {
    colour: 'diffuseColor.rgb *= (0.88 + 0.18 * sp(W.xz * 0.75 + W.xy * 0.75).r);',
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.68, 0.92);'
  },
  bronze: {
    colour: `
      vec4 br = sp(W.xy * 0.9 + W.zy * 0.9);
      float patina = smoothstep(0.25, 0.85, br.g) * 0.36;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.38, 0.31), patina);
    `,
    rough: 'roughnessFactor = clamp(0.36 + 0.30 * sp(W.xy * 1.1 + W.zy * 1.1).g, 0.30, 0.72);'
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
