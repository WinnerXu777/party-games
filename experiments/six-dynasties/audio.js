// Zero-download spatial Web Audio ambience for Six Dynasties River Town (六朝古城 · ~450 CE).
// Strictly muted by default; starts only on user click; mixes river water, wind in bamboo/reeds,
// and occasional distant resonant wooden monastery bell / wind-chime pings near the pagoda.
let ctx = null, master = null, riverGain = null, windGain = null, bellTimer = null;
let enabled = false, currentPos = [0, -30, 2];

function makeNoiseBuffer(c, seconds = 2.5) {
  const n = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    last = (last + 0.04 * w) / 1.04;
    d[i] = last * 3.2;
  }
  return buf;
}

function ringTempleBell() {
  if (!ctx || !enabled || ctx.state !== 'running') return;
  const dx = currentPos[0] - 28.0, dy = currentPos[1] - 4.5;
  const dist = Math.hypot(dx, dy);
  const amp = Math.max(0.015, Math.min(0.14, 2.2 / (dist + 14)));
  const now = ctx.currentTime;
  for (const [freq, ratio, dec] of [[196, 1.0, 5.2], [394, 0.35, 3.6], [587, 0.14, 2.2]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(amp * ratio, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dec);
    o.connect(g).connect(master);
    o.start(now);
    o.stop(now + dec + 0.08);
  }
}

export function toggleSound() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    const buf = makeNoiseBuffer(ctx, 3.0);
    // River water lapping channel
    const rSrc = ctx.createBufferSource();
    rSrc.buffer = buf; rSrc.loop = true;
    const rFilt = ctx.createBiquadFilter();
    rFilt.type = 'bandpass'; rFilt.frequency.value = 340; rFilt.Q.value = 0.8;
    riverGain = ctx.createGain(); riverGain.gain.value = 0.08;
    rSrc.connect(rFilt).connect(riverGain).connect(master);
    rSrc.start();

    // Soft Jiangnan wind through bamboo & reeds
    const wSrc = ctx.createBufferSource();
    wSrc.buffer = buf; wSrc.loop = true;
    const wFilt = ctx.createBiquadFilter();
    wFilt.type = 'bandpass'; wFilt.frequency.value = 680; wFilt.Q.value = 1.6;
    windGain = ctx.createGain(); windGain.gain.value = 0.05;
    wSrc.connect(wFilt).connect(windGain).connect(master);
    wSrc.start();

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
    ringTempleBell();
    bellTimer = setInterval(ringTempleBell, 14000);
  } else {
    master.gain.setTargetAtTime(0.0, ctx.currentTime, 0.20);
    if (bellTimer) { clearInterval(bellTimer); bellTimer = null; }
  }
  return enabled;
}

export function updateAudio(x, y, z) {
  currentPos = [x, y, z];
  if (!ctx || !enabled) return;
  const riverDist = Math.abs(y - -34.0);
  const villaPondDist = Math.hypot(x - -36.0, y - 5.0);
  const waterProximity = Math.max(Math.max(0, 1 - riverDist / 26), Math.max(0, 1 - villaPondDist / 20) * 0.7);
  const bambooProximity = Math.max(0, 1 - Math.hypot(x - -40, y - 6) / 24);
  riverGain.gain.setTargetAtTime(0.03 + waterProximity * 0.14, ctx.currentTime, 0.25);
  windGain.gain.setTargetAtTime(0.035 + bambooProximity * 0.08, ctx.currentTime, 0.25);
}
