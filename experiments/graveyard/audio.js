// Procedural Web Audio graveyard ambience (muted by default; zero audio downloads).
// Synthesizes hollow hillside pine wind, dry autumn grass rustle, faint oil-lamp warmth near the swept grave,
// and an occasional distant night-watch wooden clapper (打更梆子) echoing from the East City Wall.
let ctx = null, master = null, windGain = null, grassGain = null, running = false, watchTimer = 0;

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

function strikeWatchClapper(volume = 0.045) {
  // Two dry hollow wooden clacks (打更竹梆) echoing faintly from the city wall
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  for (const offset of [0, 0.42]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now + offset);
    osc.frequency.exponentialRampToValueAtTime(340, now + offset + 0.06);
    g.gain.setValueAtTime(0.0001, now + offset);
    g.gain.linearRampToValueAtTime(volume, now + offset + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.14);
    osc.connect(g).connect(master);
    osc.start(now + offset);
    osc.stop(now + offset + 0.16);
  }
}

function distantOwl(volume = 0.022) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  for (const [off, f0, f1, dur] of [[0, 440, 390, 0.32], [0.46, 410, 355, 0.52]]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f0, now + off);
    osc.frequency.linearRampToValueAtTime(f1, now + off + dur);
    g.gain.setValueAtTime(0.0001, now + off);
    g.gain.linearRampToValueAtTime(volume, now + off + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
    osc.connect(g).connect(master);
    osc.start(now + off);
    osc.stop(now + off + dur + 0.05);
  }
}

function scheduleAccents() {
  clearTimeout(watchTimer);
  if (!running) return;
  watchTimer = setTimeout(() => {
    if (!running) return;
    if (Math.random() < 0.55) strikeWatchClapper(0.038);
    else distantOwl(0.020);
    scheduleAccents();
  }, 15000 + Math.random() * 20000);
}

function init() {
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const noiseBuf = makeNoiseBuffer(ctx, 4);

  // Layer 1: Hollow hillside pine wind
  const windSrc = ctx.createBufferSource();
  windSrc.buffer = noiseBuf;
  windSrc.loop = true;
  const windBand = ctx.createBiquadFilter();
  windBand.type = 'bandpass';
  windBand.frequency.value = 340;
  windBand.Q.value = 1.8;
  const windLfo = ctx.createOscillator();
  const windLfoGain = ctx.createGain();
  windLfo.frequency.value = 0.07;
  windLfoGain.gain.value = 150;
  windLfo.connect(windLfoGain).connect(windBand.frequency);
  windGain = ctx.createGain();
  windGain.gain.value = 0.28;
  windSrc.connect(windBand).connect(windGain).connect(master);
  windSrc.start();
  windLfo.start();

  // Layer 2: Dry grass & mourning paper flutter
  const grassSrc = ctx.createBufferSource();
  grassSrc.buffer = noiseBuf;
  grassSrc.loop = true;
  const grassBand = ctx.createBiquadFilter();
  grassBand.type = 'highpass';
  grassBand.frequency.value = 1800;
  grassGain = ctx.createGain();
  grassGain.gain.value = 0.055;
  grassSrc.connect(grassBand).connect(grassGain).connect(master);
  grassSrc.start();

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
    setTimeout(() => distantOwl(0.018), 1600);
    scheduleAccents();
  } else {
    clearTimeout(watchTimer);
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
  }
  return running;
}

export function updateAudio(x, y) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  // Slightly stronger hillside wind near the high north ridge
  const hillFactor = Math.max(0.75, Math.min(1.25, 0.85 + (y + 18) / 60));
  windGain.gain.setTargetAtTime(0.24 * hillFactor, now, 0.3);
  grassGain.gain.setTargetAtTime(0.048 * hillFactor, now, 0.3);
}
