// The two looks of the manor: a night with only your own lantern, and an evening with every lamp lit. ROOMS.md explains the numbers.
export const NIGHT = { light: 'moon', picture: 'sky_moon.webp', exposure: 6.5, moon: [0.030, 0.043, 0.068], lamp: 0.72, lampColor: [1, 0.56, 0.27], emit: 0, fog: 0.022, fogColor: [0.0013, 0.0020, 0.0034], sky: 0.29, gain: 0.13, glow: 0.00035, open: 0.012, baked: 4 };
export const EVENING = { light: 'lamps', picture: 'sky_lamps.webp', exposure: 2.2, moon: [0.14, 0.178, 0.255], lamp: 0, emit: 1.6, fog: 0.004, fogColor: [0.02, 0.018, 0.02], sky: 0.35, gain: 1, glow: 0, open: 0.05, baked: 1 };
/* Put a look on a room. dim: how much of the moon and the sky is left (1 = all of it), for a moment in which the eyes have to get used to the dark. */
export function wear({ uniforms: U }, L, dim = 1) {
  U.uExposure.value = L.exposure; U.uMoonColor.value.setRGB(...L.moon).multiplyScalar(dim); U.uEmit.value = L.emit; U.uFog.value = L.fog; U.uFogColor.value.setRGB(...L.fogColor); U.uSkyScale.value = L.sky; U.uSkyGain.value = L.gain * dim; U.uGlow.value = L.glow; U.uOpen.value = L.open; U.uBaked.value = (L.baked || 1) * dim; if (L.lampColor) U.uLampColor.value.setRGB(...L.lampColor);
}
