// Zero-download spatial Web Audio ambience for Spring & Autumn Wu-Yue River Town (~500 BCE).
// Strictly muted by default; mixes marsh water, reed wind, and periodic pentatonic bronze chime-bell (编钟) strikes!
let ctx = null, master = null, waterGain = null, windGain = null, chimeTimer = null;
let enabled = false, currentPos = [0, -34, 2];

function makeNoise(c) {
  const n = Math.floor(c.sampleRate * 3.0), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) { last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04; d[i] = last * 3.0; }
  return buf;
}

const PENTATONIC = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3];
function strikeBianzhong() {
  if (!ctx || !enabled || ctx.state !== 'running') return;
  const dist = Math.hypot(currentPos[0] + 2.0, currentPos[1] - 15.0);
  const amp = Math.max(0.015, Math.min(0.13, 2.4 / (dist + 16)));
  const now = ctx.currentTime;
  // Two gentle pentatonic bronze chime-bell strikes
  [0, 0.85].forEach((delay, idx) => {
    const f0 = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)] * (idx ? 1.0 : 0.5);
    for (const [ratio, gain, dec] of [[1.0, 1.0, 3.8], [2.42, 0.28, 2.1], [3.85, 0.10, 1.2]]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f0 * ratio, now + delay);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(amp * gain, now + delay + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dec);
      o.connect(g).connect(master);
      o.start(now + delay); o.stop(now + delay + dec + 0.05);
    }
  });
}

export function toggleSound() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const buf = makeNoise(ctx);
    const s1 = ctx.createBufferSource(); s1.buffer = buf; s1.loop = true;
    const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 320; f1.Q.value = 0.8;
    waterGain = ctx.createGain(); waterGain.gain.value = 0.08;
    s1.connect(f1).connect(waterGain).connect(master); s1.start();

    const s2 = ctx.createBufferSource(); s2.buffer = buf; s2.loop = true;
    const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 720; f2.Q.value = 1.5;
    windGain = ctx.createGain(); windGain.gain.value = 0.05;
    s2.connect(f2).connect(windGain).connect(master); s2.start();

    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend();
      else if (enabled) ctx.resume();
    });
  }
  enabled = !enabled;
  if (enabled) {
    ctx.resume();
    master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.25);
    strikeBianzhong();
    chimeTimer = setInterval(strikeBianzhong, 9500);
  } else {
    master.gain.setTargetAtTime(0.0, ctx.currentTime, 0.20);
    if (chimeTimer) { clearInterval(chimeTimer); chimeTimer = null; }
  }
  return enabled;
}

export function updateAudio(x, y, z) {
  currentPos = [x, y, z];
  if (!ctx || !enabled) return;
  const nearWater = Math.max(Math.max(0, 1 - Math.abs(y + 33) / 26), Math.max(0, 1 - Math.hypot(x + 30, y - 3) / 22));
  waterGain.gain.setTargetAtTime(0.03 + nearWater * 0.14, ctx.currentTime, 0.25);
  windGain.gain.setTargetAtTime(0.04 + (z > 4 ? 0.07 : 0.02), ctx.currentTime, 0.25);
}
