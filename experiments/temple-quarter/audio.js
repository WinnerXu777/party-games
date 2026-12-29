// Procedural Web Audio temple courtyard ambience (muted by default; zero audio file downloads).
// Synthesizes soft courtyard wind & bamboo rustle, proximity-aware basin water murmur,
// and occasional distant bronze temple bell + eave wind-bell resonance.
let ctx = null, master = null, windGain = null, waterGain = null, running = false, bellTimer = 0;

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

function strikeTempleBell(volume = 0.085) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  const partials = [
    [118, 1.0, 6.2], [239, 0.52, 4.8], [357, 0.28, 3.6], [526, 0.16, 2.5], [782, 0.07, 1.6]
  ];
  for (const [freq, amp, decay] of partials) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume * amp, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + decay + 0.05);
  }
}

function chimeEaveBell(volume = 0.022) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  const base = 1320 + Math.random() * 280;
  for (const [mult, amp, decay] of [[1, 1, 1.4], [2.41, 0.35, 0.85]]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base * mult, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume * amp, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + decay + 0.04);
  }
}

function scheduleBells() {
  clearTimeout(bellTimer);
  if (!running) return;
  const waitMs = 14000 + Math.random() * 22000;
  bellTimer = setTimeout(() => {
    if (!running) return;
    if (Math.random() < 0.45) strikeTempleBell(0.07);
    else chimeEaveBell(0.02);
    scheduleBells();
  }, waitMs);
}

function init() {
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const noiseBuf = makeNoiseBuffer(ctx, 4);

  // Layer 1: Gentle courtyard breeze & bamboo rustle
  const windSrc = ctx.createBufferSource();
  windSrc.buffer = noiseBuf;
  windSrc.loop = true;
  const windBand = ctx.createBiquadFilter();
  windBand.type = 'bandpass';
  windBand.frequency.value = 540;
  windBand.Q.value = 0.85;
  const windLfo = ctx.createOscillator();
  const windLfoGain = ctx.createGain();
  windLfo.frequency.value = 0.09;
  windLfoGain.gain.value = 220;
  windLfo.connect(windLfoGain).connect(windBand.frequency);
  windGain = ctx.createGain();
  windGain.gain.value = 0.24;
  windSrc.connect(windBand).connect(windGain).connect(master);
  windSrc.start();
  windLfo.start();

  // Layer 2: Soft basin water murmur (modulated by visitor proximity to pond)
  const waterSrc = ctx.createBufferSource();
  waterSrc.buffer = noiseBuf;
  waterSrc.loop = true;
  const waterBand = ctx.createBiquadFilter();
  waterBand.type = 'bandpass';
  waterBand.frequency.value = 1050;
  waterBand.Q.value = 1.6;
  waterGain = ctx.createGain();
  waterGain.gain.value = 0.08;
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
    setTimeout(() => chimeEaveBell(0.022), 900);
    scheduleBells();
  } else {
    clearTimeout(bellTimer);
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
  }
  return running;
}

/** Update spatial mix smoothly as the visitor walks between pond, courtyard, and Main Hall interior. */
export function updateAudio(x, y) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  const pondDist = Math.hypot(x, y + 15.0);
  const inHall = (Math.abs(x) < 10.2 && y > 8.2 && y < 20.6) ? 1 : 0;
  const waterLvl = Math.max(0.012, 0.16 * Math.exp(-pondDist / 9.5)) * (1 - inHall * 0.85);
  const windLvl = inHall ? 0.09 : 0.24;
  waterGain.gain.setTargetAtTime(waterLvl, now, 0.25);
  windGain.gain.setTargetAtTime(windLvl, now, 0.25);
}
