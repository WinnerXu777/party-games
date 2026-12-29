// Procedural WebAudio ambient soundscape for Quarter 3: Market Square & Tea House (muted by default).
// Layers quiet deserted-square wind fluttering canvas stall awnings, simmering copper tea kettles inside the Tea House, and distant night watchman clapper.
let ctx = null, master = null, windGain = null, kettleGain = null, active = false;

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
    b1 = 0.980 * b1 + w * 0.036;
    d[i] = (b0 + b1) * 0.55;
  }
  const src1 = ctx.createBufferSource(); src1.buffer = buf; src1.loop = true;
  const bp1 = ctx.createBiquadFilter(); bp1.type = 'bandpass'; bp1.frequency.value = 320; bp1.Q.value = 1.1;
  windGain = ctx.createGain(); windGain.gain.value = 0.14;
  src1.connect(bp1); bp1.connect(windGain); windGain.connect(master);
  src1.start();

  // Gentle simmering tea kettle hiss inside the Tea House
  const src2 = ctx.createBufferSource(); src2.buffer = buf; src2.loop = true;
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2600;
  kettleGain = ctx.createGain(); kettleGain.gain.value = 0.005;
  src2.connect(hp); hp.connect(kettleGain); kettleGain.connect(master);
  src2.start();
  return true;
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
  const inTea = Math.abs(x) < 6.5 && y > 10.5 && y < 20.5;
  windGain.gain.setTargetAtTime(inTea ? 0.05 : 0.15, ctx.currentTime, 0.35);
  kettleGain.gain.setTargetAtTime(inTea ? 0.055 : 0.004, ctx.currentTime, 0.35);
}
