// Procedural WebAudio ambient soundscape for Quarter 8: Back Lanes (muted by default).
// Layers dripping roof eaves onto wet alley cobbles, soft narrow-lane breeze, and subtle distant bamboo-pole creak.
let ctx = null, master = null, breezeGain = null, dripTimer = 0, active = false;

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
    b0 = 0.995 * b0 + w * 0.03;
    b1 = 0.975 * b1 + w * 0.04;
    d[i] = (b0 + b1) * 0.55;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf; src.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 1.4;
  breezeGain = ctx.createGain(); breezeGain.gain.value = 0.12;
  src.connect(bp); bp.connect(breezeGain); breezeGain.connect(master);
  src.start();
  return true;
}

function playEaveDrip() {
  if (!ctx || !active) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  const f0 = 780 + Math.random() * 420;
  osc.frequency.setValueAtTime(f0, now);
  osc.frequency.exponentialRampToValueAtTime(f0 * 1.45, now + 0.065);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.032, now + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
  osc.connect(g); g.connect(master);
  osc.start(now); osc.stop(now + 0.10);
}

export function toggleAudio() {
  if (!ctx && !init()) return false;
  if (ctx.state === 'suspended') ctx.resume();
  active = !active;
  master.gain.setTargetAtTime(active ? 0.55 : 0.0001, ctx.currentTime, 0.25);
  return active;
}

export function updateAudio() {
  if (!ctx || !active) return;
  dripTimer -= 0.016;
  if (dripTimer <= 0) {
    dripTimer = 1.1 + Math.random() * 2.8;
    playEaveDrip();
  }
}
