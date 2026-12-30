// Zero-download spatial Web Audio ambience for Old Town Streets (城中街巷):
// Soft street breeze, bamboo/willow rustle in Gentry Lane, gentle canal water lapping near y=31,
// and occasional distant watchman's bamboo clapper at night. Strictly muted by default.
let ctx = null, master = null, windGain = null, waterGain = null, running = false, nextClap = 0;

function makeNoise(ac) {
  const len = ac.sampleRate * 3, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + w * 0.029; b1 = 0.985 * b1 + w * 0.032; b2 = 0.950 * b2 + w * 0.048;
    d[i] = (b0 + b1 + b2) * 0.45;
  }
  const src = ac.createBufferSource(); src.buffer = buf; src.loop = true; src.start();
  return src;
}

function clapper(ac, dest) {
  const now = ac.currentTime;
  for (const dt of [0, 0.24]) {
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = 'triangle'; osc.frequency.setValueAtTime(dt ? 620 : 540, now + dt);
    osc.frequency.exponentialRampToValueAtTime(240, now + dt + 0.06);
    g.gain.setValueAtTime(0.0001, now + dt);
    g.gain.linearRampToValueAtTime(0.045, now + dt + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dt + 0.11);
    osc.connect(g).connect(dest); osc.start(now + dt); osc.stop(now + dt + 0.13);
  }
}

export function toggleAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const wSrc = makeNoise(ctx), wFilt = ctx.createBiquadFilter();
    wFilt.type = 'bandpass'; wFilt.frequency.value = 420; wFilt.Q.value = 0.9;
    windGain = ctx.createGain(); windGain.gain.value = 0.16;
    wSrc.connect(wFilt).connect(windGain).connect(master);

    const cSrc = makeNoise(ctx), cFilt = ctx.createBiquadFilter();
    cFilt.type = 'lowpass'; cFilt.frequency.value = 640;
    waterGain = ctx.createGain(); waterGain.gain.value = 0.04;
    cSrc.connect(cFilt).connect(waterGain).connect(master);
  }
  running = !running;
  if (running && ctx.state === 'suspended') ctx.resume();
  master.gain.setTargetAtTime(running ? 0.55 : 0, ctx.currentTime, 0.25);
  return running;
}

export function updateAudio(x, y, moodName, t) {
  if (!running || !ctx || document.hidden) return;
  const canalDist = Math.abs(y - 31.0);
  const wAmt = Math.max(0.015, Math.min(0.28, 0.28 * Math.exp(-canalDist / 12.0)));
  waterGain.gain.setTargetAtTime(wAmt, ctx.currentTime, 0.2);
  const breeze = (moodName === 'night' ? 0.12 : 0.18) * (0.8 + 0.2 * Math.sin(t * 0.35));
  windGain.gain.setTargetAtTime(breeze, ctx.currentTime, 0.3);
  if (moodName === 'night' && t > nextClap) {
    nextClap = t + 11 + Math.random() * 14;
    clapper(ctx, master);
  }
}

document.addEventListener('visibilitychange', () => {
  if (!ctx || !master) return;
  master.gain.setTargetAtTime(document.hidden || !running ? 0 : 0.55, ctx.currentTime, 0.15);
});
