// Pass 1+ procedural surface skins for Spring & Autumn Wu-Yue River Town (春秋 · 吴越水城, ~500 BCE).
// Primordial Bronze-Age wetland palette: raw stratified rammed earth (夯土), golden-brown woven reed thatch,
// dark river-soaked cedar pilings, verdigris ritual bronze, dark lacquer, and wet marsh boardwalks.
export const pass = { value: 1 };

const AT = `vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`;

const SKINS = {
  rammed: {
    colour: `
      vec4 r0 = sp(vec2(W.x + W.z, W.y * 0.55) * 0.16);
      vec4 r1 = sp(vec2(W.x * 0.4 - W.z * 0.4, W.y * 2.6));
      float strata = sin(W.y * 17.5 + r0.r * 2.4) * 0.5 + 0.5;
      float band = smoothstep(0.18, 0.85, strata);
      float damp = exp(-max(0.0, W.y) / 0.95) * 0.36;
      float moss = smoothstep(0.28, 0.84, r0.b) * exp(-max(0.0, W.y) / 1.40) * 0.30;
      vec3 lightE = vec3(1.06, 0.96, 0.82);
      vec3 darkE  = vec3(0.80, 0.68, 0.52);
      diffuseColor.rgb *= mix(darkE, lightE, band) * (0.94 + 0.14 * r1.r) * (1.0 - damp);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.29, 0.16), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor + 0.06, 0.91, 0.98);'
  },
  earthRoad: {
    colour: `
      vec4 e0 = sp(W.xz * 0.16), e1 = sp(W.xz * 0.85);
      float isGround = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFace = smoothstep(0.78, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.32, 0.82, e0.r * 0.55 + e1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.68, 0.88, e0.r * 0.62 + e1.g * 0.38);
      diffuseColor.rgb *= (0.88 + 0.18 * e1.b) * (1.0 - 0.12 * damp - 0.14 * puddle);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.78, 0.52), smoothstep(0.25, 0.82, e0.b) * 0.26);
    `,
    rough: `
      float isGroundR = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFaceR = smoothstep(0.78, 0.96, N.y);
      vec4 er0 = sp(W.xz * 0.16), er1 = sp(W.xz * 0.85);
      float puddleR = isGroundR * upFaceR * smoothstep(0.68, 0.88, er0.r * 0.62 + er1.g * 0.38);
      float dampR = isGroundR * upFaceR * smoothstep(0.32, 0.82, er0.r * 0.55 + er1.g * 0.45);
      roughnessFactor = mix(clamp(roughnessFactor, 0.89, 0.97), 0.25, puddleR * 0.45);
      roughnessFactor = mix(roughnessFactor, 0.64, dampR * (1.0 - puddleR) * 0.35);
    `
  },
  stone: {
    colour: `
      vec4 s0 = sp(W.xz * 0.22 + W.xy * 0.14), s1 = sp(W.xz * 1.05 - W.zy * 0.60);
      float waterLine = smoothstep(-0.30, -1.08, W.y);
      float tideMoss = smoothstep(-0.15, -1.00, W.y) * smoothstep(0.08, 0.74, s1.b);
      diffuseColor.rgb *= (0.92 + 0.14 * s0.r) * (1.0 - 0.32 * waterLine);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.25, 0.13), tideMoss * 0.54);
    `,
    rough: `
      float waterLineR = smoothstep(-0.45, -1.08, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.85, 0.96), 0.28, waterLineR * 0.70);
    `
  },
  timber: {
    colour: `
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.65) * 0.24;
      float waterLine = smoothstep(-0.38, -1.08, W.y);
      diffuseColor.rgb *= (0.86 + 0.20 * t0.r - damp - 0.34 * waterLine);
    `,
    rough: `
      float waterLineR = smoothstep(-0.46, -1.08, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.72, 0.94), 0.28, waterLineR * 0.72);
    `
  },
  lacquer: {
    colour: `
      vec4 lc = sp(W.xy * 0.55 + W.zy * 0.55);
      diffuseColor.rgb *= (0.90 + 0.14 * lc.r);
    `,
    rough: 'roughnessFactor = clamp(0.38 + 0.20 * sp(W.xy * 0.6 + W.zy * 0.6).g, 0.28, 0.62);'
  },
  thatch: {
    colour: `
      vec4 th0 = sp(vec2((W.x + W.z) * 2.4, W.y * 0.65));
      vec4 th1 = sp(W.xz * 0.30);
      float streak = 0.80 + 0.30 * th0.r;
      float weather = smoothstep(0.22, 0.85, th1.g) * 0.24;
      diffuseColor.rgb *= streak * (1.0 - weather);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.28, 0.16), smoothstep(0.36, 0.88, th1.b) * 0.28);
    `,
    rough: 'roughnessFactor = 0.96;'
  },
  tile: {
    colour: `
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.28, 0.86, tl.g) * 0.30;
      diffuseColor.rgb *= (0.86 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.32, 0.18), moss);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.80, 0.94);'
  },
  mud: {
    colour: `
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.82 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.68, 0.42), smoothstep(0.0, 0.7, m0.r) * 0.42);
    `,
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);'
  },
  bark: {
    colour: 'diffuseColor.rgb *= (0.82 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);',
    rough: 'roughnessFactor = 0.96;'
  },
  board: {
    colour: 'diffuseColor.rgb *= (0.88 + 0.18 * sp(W.xz * 0.75 + W.xy * 0.75).r);',
    rough: 'roughnessFactor = clamp(roughnessFactor, 0.70, 0.92);'
  },
  bronze: {
    colour: `
      vec4 br = sp(W.xy * 1.1 + W.zy * 1.1);
      float patina = smoothstep(0.22, 0.82, br.g) * 0.44;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.44, 0.36), patina);
    `,
    rough: 'roughnessFactor = clamp(0.32 + 0.30 * sp(W.xy * 1.2 + W.zy * 1.2).g, 0.26, 0.68);'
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
