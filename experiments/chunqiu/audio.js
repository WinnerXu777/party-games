// Zero-download spatial Web Audio ambience for Spring & Autumn Wu-Yue River Town (~500 BCE).
// Strictly muted by default; mixes marsh water, reed wind, pentatonic bronze chime-bells (编钟),
// Bronze Sword Foundry hammer clinks, indoor hearth crackle, indoor acoustic muffling & door/chest SFX!
let ctx = null, master = null, extFilter = null, waterGain = null, windGain = null, hearthGain = null;
let chimeTimer = null, workTimer = null;
let enabled = false, currentPos = [0, -34, 2], indoors = false;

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
  const amp = Math.max(0.012, Math.min(0.12, 2.3 / (dist + 16))) * (indoors ? 0.55 : 1.0);
  const now = ctx.currentTime;
  [0, 0.85].forEach((delay, idx) => {
    const f0 = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)] * (idx ? 1.0 : 0.5);
    for (const [ratio, gain, dec] of [[1.0, 1.0, 3.8], [2.42, 0.28, 2.1], [3.85, 0.10, 1.2]]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f0 * ratio, now + delay);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(amp * gain, now + delay + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dec);
      o.connect(g).connect(extFilter);
      o.start(now + delay); o.stop(now + delay + dec + 0.05);
    }
  });
}

// Spatial bronze-foundry anvil clink or stilt-village wooden loom clack!
function strikeWork() {
  if (!ctx || !enabled || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const dFoundry = Math.hypot(currentPos[0] - 30.0, currentPos[1] - 5.0);
  if (dFoundry < 26) {
    const amp = Math.min(0.08, 1.1 / (dFoundry + 8)) * (indoors ? 0.5 : 1.0);
    for (const f of [1180, 1890, 2740]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(f + Math.random() * 40, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(amp * 0.4, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      o.connect(g).connect(extFilter);
      o.start(now); o.stop(now + 0.38);
    }
  }
}

export function playSfx(kind = 'door') {
  if (!ctx || !enabled || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain();
  if (kind === 'chest') {
    o.type = 'triangle';
    o.frequency.setValueAtTime(340, now);
    o.frequency.exponentialRampToValueAtTime(620, now + 0.16);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
  } else {
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(145, now);
    o.frequency.exponentialRampToValueAtTime(98, now + 0.22);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    o.connect(f).connect(g).connect(master);
    o.start(now); o.stop(now + 0.28);
    return;
  }
  o.connect(g).connect(master);
  o.start(now); o.stop(now + 0.26);
}

export function toggleSound() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // Exterior low-pass muffling bus (drops cleanly when stepping indoors!)
    extFilter = ctx.createBiquadFilter(); extFilter.type = 'lowpass'; extFilter.frequency.value = 16000;
    extFilter.connect(master);

    const buf = makeNoise(ctx);
    const s1 = ctx.createBufferSource(); s1.buffer = buf; s1.loop = true;
    const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 320; f1.Q.value = 0.8;
    waterGain = ctx.createGain(); waterGain.gain.value = 0.08;
    s1.connect(f1).connect(waterGain).connect(extFilter); s1.start();

    const s2 = ctx.createBufferSource(); s2.buffer = buf; s2.loop = true;
    const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 720; f2.Q.value = 1.5;
    windGain = ctx.createGain(); windGain.gain.value = 0.05;
    s2.connect(f2).connect(windGain).connect(extFilter); s2.start();

    // Warm indoor clay-hearth crackle bus
    const s3 = ctx.createBufferSource(); s3.buffer = buf; s3.loop = true;
    const f3 = ctx.createBiquadFilter(); f3.type = 'bandpass'; f3.frequency.value = 180; f3.Q.value = 0.9;
    hearthGain = ctx.createGain(); hearthGain.gain.value = 0.0;
    s3.connect(f3).connect(hearthGain).connect(master); s3.start();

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
    workTimer = setInterval(strikeWork, 3200);
  } else {
    master.gain.setTargetAtTime(0.0, ctx.currentTime, 0.20);
    if (chimeTimer) { clearInterval(chimeTimer); chimeTimer = null; }
    if (workTimer) { clearInterval(workTimer); workTimer = null; }
  }
  return enabled;
}

export function updateAudio(x, y, z, room = null) {
  currentPos = [x, y, z];
  indoors = !!room;
  if (!ctx || !enabled) return;
  const t = ctx.currentTime;
  const nearWater = Math.max(Math.max(0, 1 - Math.abs(y + 33) / 26), Math.max(0, 1 - Math.hypot(x + 30, y - 3) / 22));
  const mute = indoors ? 0.34 : 1.0;
  extFilter.frequency.setTargetAtTime(indoors ? 640 : 16000, t, 0.22);
  waterGain.gain.setTargetAtTime((0.03 + nearWater * 0.14) * mute, t, 0.25);
  windGain.gain.setTargetAtTime((0.04 + (z > 4 ? 0.07 : 0.02)) * mute, t, 0.25);
  hearthGain.gain.setTargetAtTime(indoors ? 0.095 : 0.0, t, 0.25);
}
