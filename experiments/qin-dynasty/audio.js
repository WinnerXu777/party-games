// Zero-download spatial Web Audio ambience for Qin Dynasty Imperial Prefecture Town (~215 BCE).
// Strictly muted by default; mixes pine wind, canal water, and deep solemn imperial garrison war-drum beats (秦军暮鼓)!
let ctx = null, master = null, windGain = null, waterGain = null, drumTimer = null;
let enabled = false, currentPos = [0, -34, 2];

function makeNoise(c) {
  const n = Math.floor(c.sampleRate * 3.0), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) { last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04; d[i] = last * 3.0; }
  return buf;
}

function beatQinDrum() {
  if (!ctx || !enabled || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  [0, 0.55, 1.1].forEach((delay, idx) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(idx === 2 ? 78 : 88, now + delay);
    o.frequency.exponentialRampToValueAtTime(42, now + delay + 0.45);
    g.gain.setValueAtTime(0.0001, now + delay);
    g.gain.exponentialRampToValueAtTime(0.18, now + delay + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.95);
    o.connect(g).connect(master);
    o.start(now + delay); o.stop(now + delay + 1.0);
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
    const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 520; f1.Q.value = 1.4;
    windGain = ctx.createGain(); windGain.gain.value = 0.08;
    s1.connect(f1).connect(windGain).connect(master); s1.start();

    const s2 = ctx.createBufferSource(); s2.buffer = buf; s2.loop = true;
    const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 300; f2.Q.value = 0.9;
    waterGain = ctx.createGain(); waterGain.gain.value = 0.05;
    s2.connect(f2).connect(waterGain).connect(master); s2.start();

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
    beatQinDrum();
    drumTimer = setInterval(beatQinDrum, 12000);
  } else {
    master.gain.setTargetAtTime(0.0, ctx.currentTime, 0.20);
    if (drumTimer) { clearInterval(drumTimer); drumTimer = null; }
  }
  return enabled;
}

export function updateAudio(x, y, z) {
  currentPos = [x, y, z];
  if (!ctx || !enabled) return;
  const nearRiver = Math.max(0, 1 - Math.abs(y + 33.5) / 26);
  waterGain.gain.setTargetAtTime(0.02 + nearRiver * 0.12, ctx.currentTime, 0.25);
  windGain.gain.setTargetAtTime(0.05 + (z > 4 ? 0.07 : 0.02), ctx.currentTime, 0.25);
}
