// Procedural Web Audio Exam Ground ambience (muted by default; zero audio downloads).
// Synthesizes hollow wind whistling down narrow brick cell passages, rustling abandoned exam papers,
// muffled quiet inside the Clerks' Paper Store, and occasional distant tower eave bell chimes.
let ctx = null, master = null, windGain = null, paperGain = null, running = false, chimeTimer = 0;

function makeNoiseBuffer(audioCtx, seconds = 4) {
  const len = audioCtx.sampleRate * seconds;
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520; b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.0168980;
    d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + w * 0.5362) * 0.045;
  }
  return buf;
}

function strikeTowerBell(volume = 0.022) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  for (const [f, w] of [[840, 1.0], [1660, 0.38], [2480, 0.16]]) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(volume * w, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
    osc.connect(g).connect(master); osc.start(now); osc.stop(now + 2.2);
  }
}

function scheduleAccents() {
  clearTimeout(chimeTimer);
  if (!running) return;
  chimeTimer = setTimeout(() => { if (!running) return; strikeTowerBell(0.020); scheduleAccents(); }, 14000 + Math.random() * 18000);
}

function init() {
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.0001; master.connect(ctx.destination);
  const noiseBuf = makeNoiseBuffer(ctx, 4);

  const windSrc = ctx.createBufferSource(); windSrc.buffer = noiseBuf; windSrc.loop = true;
  const windBand = ctx.createBiquadFilter(); windBand.type = 'bandpass'; windBand.frequency.value = 380; windBand.Q.value = 2.4;
  const lfo = ctx.createOscillator(), lfoG = ctx.createGain(); lfo.frequency.value = 0.09; lfoG.gain.value = 140;
  lfo.connect(lfoG).connect(windBand.frequency);
  windGain = ctx.createGain(); windGain.gain.value = 0.22;
  windSrc.connect(windBand).connect(windGain).connect(master); windSrc.start(); lfo.start();

  const paperSrc = ctx.createBufferSource(); paperSrc.buffer = noiseBuf; paperSrc.loop = true;
  const paperHp = ctx.createBiquadFilter(); paperHp.type = 'highpass'; paperHp.frequency.value = 2200;
  paperGain = ctx.createGain(); paperGain.gain.value = 0.04;
  paperSrc.connect(paperHp).connect(paperGain).connect(master); paperSrc.start();

  document.addEventListener('visibilitychange', () => {
    if (!ctx || !running) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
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
    setTimeout(() => strikeTowerBell(0.018), 1400);
    scheduleAccents();
  } else {
    clearTimeout(chimeTimer);
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
  }
  return running;
}

export function updateAudio(x, y) {
  if (!ctx || !running || document.hidden) return;
  const now = ctx.currentTime;
  const indoors = y > 18.0 && Math.abs(x) < 5.6;
  const inRow = Math.abs(x) > 4.2 && y > -19.5 && y < 12.0;
  windGain.gain.setTargetAtTime(indoors ? 0.06 : inRow ? 0.28 : 0.20, now, 0.3);
  paperGain.gain.setTargetAtTime(indoors ? 0.02 : inRow ? 0.055 : 0.032, now, 0.3);
}
