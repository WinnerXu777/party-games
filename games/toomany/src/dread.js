/* What the ghost does to the picture when it comes near. One piece of shader for every renderer of the house: put DREAD_GLSL into the finishing pass, add dreadUniforms() to its uniforms,
   read the picture at dreadUv(vUv), and pass the color through dreadColor() while it is still linear, before the blackout.
     uDread  0 nobody near, 1 it stands beside you        uBeat  1 at a heartbeat, falling to 0        uShake  0 to 1: how much the picture may tremble (0 for reduced motion) */
export const dreadUniforms = () => ({ uDread: { value: 0 }, uBeat: { value: 0 }, uShake: { value: 1 } });
export const DREAD_GLSL = `
  uniform float uDread, uBeat, uShake;
  float dreadN(float t){ return sin(t * 1.0) * 0.5 + sin(t * 2.37 + 1.7) * 0.3 + sin(t * 5.11 + 0.6) * 0.2; }
  vec2 dreadUv(vec2 uv, float t){                                                             // the picture trembles, and is pulled in with every heartbeat
    float k = smoothstep(0.35, 1.0, uDread) * uShake; vec2 j = vec2(dreadN(t * 23.0), dreadN(t * 27.0 + 9.0)) * 0.0065 * k * (0.35 + 0.65 * uBeat);
    return 0.5 + (uv - 0.5) * (1.0 - 0.016 * k - 0.022 * k * uBeat) + j;
  }
  vec3 dreadColor(vec3 c, vec2 uv){                                                           // the colors drain away until only red is left, it grows dark, and the dark closes in from the edges
    float d = uDread, g = dot(c, vec3(0.3, 0.59, 0.11)), red = smoothstep(0.35, 0.8, (c.r - max(c.g, c.b)) / (c.r + 0.004));
    c = mix(c, mix(vec3(0.80, 0.97, 1.06) * g, vec3(c.r * 1.05, c.g * 0.4, c.b * 0.4), red * 0.85), min(1.0, d * 1.35));
    c *= 1.0 - 0.66 * smoothstep(0.0, 1.0, d);
    float r = length((uv - 0.5) * vec2(1.0, 0.86)), rim = smoothstep(0.62 - 0.36 * d - 0.05 * uBeat * d, 0.80 - 0.26 * d, r); c *= 1.0 - 0.94 * rim * min(1.0, d * 1.6);
    return c + vec3(0.030, 0.0, 0.001) * rim * uBeat * d;
  }`;
