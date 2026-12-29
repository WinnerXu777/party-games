// Procedural Web Audio City Gate ambience (muted by default; zero audio downloads).
// Synthesizes city-wall rampart breeze (stronger at 7 m elevation), gentle moat water lap near y = 8..22,
// muffled tunnel resonance inside the barrel vault, and occasional distant night-watch drum & bronze bell chimes!
let ctx = null, master = null, windGain = null, waterGain = null, running = false, chimeTimer = 0;

function makeNoiseBuffer(audioCtx, seconds = 4) {
  const len = audioCtx.sampleRate * seconds;
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.0168980;
    d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + w * 0.5362) * 0.045;
  }
  return buf;
}

function strikeWatchDrum(volume = 0.065) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  for (const off of [0, 0.55]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now + off);
    osc.frequency.exponentialRampToValueAtTime(54, now + off + 0.38);
    g.gain.setValueAtTime(0.0001, now + off);
    g.gain.linearRampToValueAtTime(volume, now + off + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.72);
    osc.connect(g).connect(master);
    osc.start(now + off);
    osc.stop(now + off + 0.75);
  }
}

function strikeEaveBell(volume = 0.024) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  for (const [f, w] of [[780, 1.0], [1542, 0.42], [2310, 0.18]]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume * w, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 2.3);
  }
}

function scheduleAccents() {
  clearTimeout(chimeTimer);
  if (!running) return;
  chimeTimer = setTimeout(() => {
    if (!running) return;
    if (Math.random() < 0.55) strikeEaveBell(0.022);
    else strikeWatchDrum(0.055);
    scheduleAccents();
  }, 12000 + Math.random() * 18000);
}

function init() {
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const noiseBuf = makeNoiseBuffer(ctx, 4);

  // Layer 1: High rampart & eave wind
  const windSrc = ctx.createBufferSource();
  windSrc.buffer = noiseBuf;
  windSrc.loop = true;
  const windBand = ctx.createBiquadFilter();
  windBand.type = 'bandpass';
  windBand.frequency.value = 320;
  windBand.Q.value = 1.6;
  const windLfo = ctx.createOscillator();
  const windLfoGain = ctx.createGain();
  windLfo.frequency.value = 0.08;
  windLfoGain.gain.value = 135;
  windLfo.connect(windLfoGain).connect(windBand.frequency);
  windGain = ctx.createGain();
  windGain.gain.value = 0.22;
  windSrc.connect(windBand).connect(windGain).connect(master);
  windSrc.start();
  windLfo.start();

  // Layer 2: Soft city moat water lapping against stone quay walls
  const waterSrc = ctx.createBufferSource();
  waterSrc.buffer = noiseBuf;
  waterSrc.loop = true;
  const waterBand = ctx.createBiquadFilter();
  waterBand.type = 'bandpass';
  waterBand.frequency.value = 680;
  waterBand.Q.value = 0.9;
  waterGain = ctx.createGain();
  waterGain.gain.value = 0.04;
  waterSrc.connect(waterBand).connect(waterGain).connect(master);
  waterSrc.start();

  document.addEventListener('visibilitychange', () => {
    if (!ctx || !running) return;
    if (document.hidden) ctx.suspend();
    else ctx.resume();
  });
}

export function toggleAudio() {
  if (!ctx) init();
  running = !running;
  const now = ctx.currentTime;
  if (running) {
    ctx.resume();
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.linearRampToValueAtTime(0.85, now + 0.6);
    setTimeout(() => strikeEaveBell(0.020), 1200);
    scheduleAccents();
  } else {
    clearTimeout(chimeTimer);
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
  }
  return running;
}

export function updateAudio(x, y, z = 0) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  const highFactor = 0.8 + Math.min(1.0, Math.max(0, z / 7.0)) * 0.75;
  const nearMoat = Math.max(0, 1 - Math.abs(y - 15.0) / 18.0);
  windGain.gain.setTargetAtTime(0.20 * highFactor, now, 0.3);
  waterGain.gain.setTargetAtTime(0.02 + 0.14 * nearMoat, now, 0.3);
}
