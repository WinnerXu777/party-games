// Procedural WebAudio ambient soundscape for Quarter 7: Harbour Basin (muted by default).
// Layers gentle harbour water lapping against wooden boat hulls, creaking moored timbers/ropes, and soft breeze.
let ctx = null, master = null, waterGain = null, creakTimer = 0, active = false;

function init() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  // 1) Continuous harbour water lapping (bandpassed pink-like noise modulated by slow wave LFO)
  const bufLen = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < bufLen; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + w * 0.029;
    b1 = 0.985 * b1 + w * 0.032;
    b2 = 0.950 * b2 + w * 0.048;
    d[i] = (b0 + b1 + b2 + w * 0.02) * 0.55;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf; src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = 'bandpass'; lp.frequency.value = 340; lp.Q.value = 0.75;
  waterGain = ctx.createGain(); waterGain.gain.value = 0.16;

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.24;
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.07;
  lfo.connect(lfoG); lfoG.connect(waterGain.gain);
  lfo.start();

  src.connect(lp); lp.connect(waterGain); waterGain.connect(master);
  src.start();
  return true;
}

function playTimberCreak() {
  if (!ctx || !active) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  osc.type = 'sawtooth';
  const base = 78 + Math.random() * 44;
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * (0.72 + Math.random() * 0.48), now + 0.65);
  f.type = 'bandpass'; f.frequency.value = 260 + Math.random() * 180; f.Q.value = 5.5;
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.026, now + 0.16);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
  osc.connect(f); f.connect(g); g.connect(master);
  osc.start(now); osc.stop(now + 0.80);
}

export function toggleAudio() {
  if (!ctx && !init()) return false;
  if (ctx.state === 'suspended') ctx.resume();
  active = !active;
  master.gain.setTargetAtTime(active ? 0.55 : 0.0001, ctx.currentTime, 0.25);
  return active;
}

export function updateAudio(x, y) {
  if (!ctx || !active) return;
  // Louder water lapping right over the basin (|x| < 15, |y| < 20), quieter inside the grain warehouse (x > 16)
  const overBasin = Math.abs(x) < 15.5 && Math.abs(y) < 20.5;
  const inWarehouse = x > 15.5 && Math.abs(y) < 10.0;
  waterGain.gain.setTargetAtTime(overBasin ? 0.24 : inWarehouse ? 0.06 : 0.15, ctx.currentTime, 0.35);
  creakTimer -= 0.016;
  if (creakTimer <= 0) {
    creakTimer = 3.5 + Math.random() * 6.0;
    if (overBasin || Math.abs(x) < 18) playTimberCreak();
  }
}
