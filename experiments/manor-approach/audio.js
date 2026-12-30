// Zero-download spatial Web Audio ambience for Midnight Manor Exterior & Approach (子夜深宅 · 宅门外):
// Quiet night breeze in ancient cypresses & bamboo, dark pond water murmur, and faint distant bronze eave-bell
// / single distant opera-stage zither pluck at night. Strictly muted by default.
let ctx = null, master = null, windGain = null, waterGain = null, running = false, nextChime = 0;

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

function eaveBellChime(ac, dest) {
  const now = ac.currentTime;
  for (const [freq, amp, dur] of [[880, 0.022, 2.2], [1740, 0.011, 1.4], [2610, 0.006, 0.9]]) {
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(amp, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g).connect(dest); osc.start(now); osc.stop(now + dur + 0.05);
  }
}

export function toggleAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const wSrc = makeNoise(ctx), wFilt = ctx.createBiquadFilter();
    wFilt.type = 'bandpass'; wFilt.frequency.value = 340; wFilt.Q.value = 1.1;
    windGain = ctx.createGain(); windGain.gain.value = 0.14;
    wSrc.connect(wFilt).connect(windGain).connect(master);

    const cSrc = makeNoise(ctx), cFilt = ctx.createBiquadFilter();
    cFilt.type = 'lowpass'; cFilt.frequency.value = 520;
    waterGain = ctx.createGain(); waterGain.gain.value = 0.05;
    cSrc.connect(cFilt).connect(waterGain).connect(master);
  }
  running = !running;
  if (running && ctx.state === 'suspended') ctx.resume();
  master.gain.setTargetAtTime(running ? 0.55 : 0, ctx.currentTime, 0.25);
  return running;
}

export function updateAudio(x, y, moodName, t) {
  if (!running || !ctx || document.hidden) return;
  const moatDist = Math.abs(x - 13.6);
  const pondDist = Math.hypot(x + 23, y - 19.5);
  const d = Math.min(moatDist, pondDist);
  const wAmt = Math.max(0.015, Math.min(0.24, 0.24 * Math.exp(-d / 11.0)));
  waterGain.gain.setTargetAtTime(wAmt, ctx.currentTime, 0.2);
  windGain.gain.setTargetAtTime(0.14 * (0.78 + 0.22 * Math.sin(t * 0.28)), ctx.currentTime, 0.3);
  if (t > nextChime) {
    nextChime = t + 9 + Math.random() * 14;
    eaveBellChime(ctx, master);
  }
}

document.addEventListener('visibilitychange', () => {
  if (!ctx || !master) return;
  master.gain.setTargetAtTime(document.hidden || !running ? 0 : 0.55, ctx.currentTime, 0.15);
});
