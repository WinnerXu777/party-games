// Procedural WebAudio ambient soundscape for Quarter 6: County Courthouse & Jail (muted by default).
// Layers solemn courtyard wind, muffled distant grievance-drum thrum, and subtle metallic jail-chain clink inside the jail corridor.
let ctx = null, master = null, windGain = null, chainTimer = 0, active = false;

function init() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const bufLen = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0;
  for (let i = 0; i < bufLen; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.996 * b0 + w * 0.028;
    b1 = 0.978 * b1 + w * 0.036;
    d[i] = (b0 + b1) * 0.55;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf; src.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 280; bp.Q.value = 1.2;
  windGain = ctx.createGain(); windGain.gain.value = 0.14;
  src.connect(bp); bp.connect(windGain); windGain.connect(master);
  src.start();
  return true;
}

function playChainClink() {
  if (!ctx || !active) return;
  const now = ctx.currentTime;
  for (let i = 0; i < 3; i++) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 1280 + i * 310 + Math.random() * 220;
    const t0 = now + i * 0.07;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.018, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
    osc.connect(g); g.connect(master);
    osc.start(t0); osc.stop(t0 + 0.28);
  }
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
  const inJail = x < -20 && Math.abs(y) < 12;
  windGain.gain.setTargetAtTime(inJail ? 0.06 : 0.15, ctx.currentTime, 0.35);
  chainTimer -= 0.016;
  if (chainTimer <= 0) {
    chainTimer = 5.5 + Math.random() * 7.5;
    if (inJail) playChainClink();
  }
}
