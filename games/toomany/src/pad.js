// The round pad on which a hand does a step of a task: wipe, turn, pull, beat, or one of the little games. gesture.js and games.js know what counts, gameart.js draws the games, this file draws it and gives it the finger.
// It looks the same on every phone, also for whoever is no longer human. It is opened with a button and shuts when the step is done, when somebody walks off, or with its own cross.
import { createGesture, GESTURES } from './gesture.js';
import { createGame, isGame } from './games.js';
import { createArt } from './gameart.js';
const TAU = Math.PI * 2, SIZE = 200, GOLD = '#E0A654', PALE = '#F5DDA8', INK = '#1b1215', RED = '#C9382B', KEY = 900;                  // KEY: ms between two parts done with the keyboard
/* one character on each thing, as it is written on the things of the house. Whoever cannot read it sees an ornament */
const MARK = { mirror: '鏡', mask: '面', seal: '印', tablets: '祖', portrait: '影', puppets: '戲', vanity: '鏡', ledgers: '賬', blank: '無', clock: '時', sluice: '水', brush: '墨', puppet: '影', drawer: '藥', bells: '鈴', well: '井', comb: '梳', fan: '扇', drum: '鼓', zither: '箏', door: '門', bell: '磬', coffin: '壽', chimes: '磬', abacus: '算', tree: '樹' };
/* el: the box with a canvas, a line and a cross in it. words: k => text. onPart, onRough: what the hand has done. onRub: the finger moves on it. onPing: one of the things sounds, of its own accord or under the finger. onMiss: wrong, once more, and nobody has heard it */
export function createPad({ el, now, words, onPart, onRough, onRub = () => {}, onPing = () => {}, onMiss = () => {}, onShut = () => {}, still = false }) {
  const cv = el.querySelector('canvas'), g = cv.getContext('2d'), line = el.querySelector('p'); let G = null, job = null, finger = null, spin = 0, clean = null, dust = null, flash = 0, bad = 0, keyAt = 0, aim = 0, shown = 0, spoken = '', shake = 0; const art = createArt(g, { still });
  /* the line under the pad. A game says something else in each of its phases, where there is something to say */
  const tell = () => { const w = bad && words('rough_' + job.hand) || G.phase && words('hand_' + job.hand + '_' + G.phase) || words('hand_' + job.hand); if (w !== spoken) line.textContent = spoken = w; };
  const point = e => { const r = cv.getBoundingClientRect(), k = SIZE / r.width; return [(e.clientX - r.x) * k - SIZE / 2, (e.clientY - r.y) * k - SIZE / 2, now()]; };
  /* the dirt on a thing: a layer of its own, from which the finger takes away */
  function dirty() {
    dust = dust || document.createElement('canvas'); dust.width = dust.height = SIZE * 2; const c = dust.getContext('2d'); c.scale(2, 2); c.fillStyle = '#4b4138'; c.beginPath(); c.arc(SIZE / 2, SIZE / 2, 87, 0, TAU); c.fill(); c.save(); c.clip();
    for (let i = 0; i < 420; i++) { c.globalAlpha = 0.05 + Math.random() * 0.12; c.fillStyle = Math.random() < 0.5 ? '#8a7a66' : '#201813'; c.beginPath(); c.ellipse(Math.random() * SIZE, Math.random() * SIZE, 2 + Math.random() * 15, 1 + Math.random() * 4, Math.random() * 3, 0, TAU); c.fill(); } c.restore(); clean = c;
  }
  function rub(a, b) { clean.save(); clean.globalCompositeOperation = 'destination-out'; clean.lineCap = 'round'; for (const [w, o] of [[46, 0.35], [34, 1]]) { clean.lineWidth = w; clean.globalAlpha = o; clean.beginPath(); clean.moveTo(a[0] + SIZE / 2, a[1] + SIZE / 2); clean.lineTo(b[0] + SIZE / 2 + 0.01, b[1] + SIZE / 2); clean.stroke(); } clean.restore(); }
  function came(what) {
    if (what === 'part' || what === 'all') { flash = now(); if (job.hand === 'wipe') dirty(); onPart(job); }
    if (what === 'rough') { bad = shake = now(); onRough(job); }
    if (what === 'miss') { shake = now(); onMiss(job); } if (what === 'ping') onPing(job, G.hit); if (G) tell();
  }
  let last = null;
  cv.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (!G || finger !== null) return; try { cv.setPointerCapture(e.pointerId); } catch { /* synthetic */ } finger = e.pointerId; const p = last = point(e); aim = Math.atan2(p[1], p[0]); if (job.hand === 'wipe') rub(p, p); came(G.down(...p)); });
  cv.addEventListener('pointermove', e => {
    if (!G || e.pointerId !== finger) return; const p = point(e); if (Math.hypot(p[0] - last[0], p[1] - last[1]) > 1) onRub(job); if (job.hand === 'wipe') rub(last, p);
    if (job.hand === 'turn') { const a = Math.atan2(p[1], p[0]); if (Math.hypot(p[0], p[1]) > GESTURES.turn.inner) spin += Math.atan2(Math.sin(a - aim), Math.cos(a - aim)); aim = a; } last = p; came(G.move(...p));
  });
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { if (!G || e.pointerId !== finger) return; finger = null; came(G.up(now())); });
  /* without a finger: Enter or the space bar does one part, not faster than a hand would */
  cv.addEventListener('keydown', e => { if (!G || e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if (now() - keyAt < KEY) return; keyAt = now(); if (job.hand === 'turn') spin += TAU / 3; came(G.skip ? G.skip(now()) : 'part'); });
  el.querySelector('button').addEventListener('click', () => pad.shut());

  function wood(r, a, b) { const f = g.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.1, 0, 0, r); f.addColorStop(0, a); f.addColorStop(1, b); g.fillStyle = f; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); }
  function sign(size, color, a = 1) { g.save(); g.globalAlpha *= a; g.fillStyle = color; g.font = `${size}px "Ma Shan Zheng", "Noto Serif SC", serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(MARK[job.task.split('_')[0]] || '', 0, size * 0.04); g.restore(); }
  const DRAW = {
    wipe() { wood(87, '#d9a95a', '#6b4320'); g.strokeStyle = 'rgba(40,20,8,.55)'; g.lineWidth = 1.5; for (const r of [66, 78]) { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); } sign(86, '#3a1b0c', 0.85); g.drawImage(dust, -SIZE / 2, -SIZE / 2, SIZE, SIZE); },
    turn() {
      wood(87, '#3a2a20', '#140d0b'); g.save(); g.rotate(spin); g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.rotate(TAU / 4); g.strokeStyle = '#7a4c22'; g.lineWidth = 11; g.beginPath(); g.moveTo(24, 0); g.lineTo(62, 0); g.stroke(); g.strokeStyle = 'rgba(255,225,170,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(26, -3); g.lineTo(60, -3); g.stroke(); }
      g.strokeStyle = '#9a6430'; g.lineWidth = 13; g.beginPath(); g.arc(0, 0, 63, 0, TAU); g.stroke(); g.fillStyle = finger === null ? GOLD : '#FFE2AB'; g.beginPath(); g.arc(63, 0, 15, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); g.restore(); wood(27, '#e0b063', '#7a4c22'); sign(34, '#2a130a');
    },
    pull(t) {
      wood(87, '#2c1f1a', '#120b0a'); g.save(); g.beginPath(); g.arc(0, 0, 87, 0, TAU); g.clip(); const k = G.part, y = -52 + 92 * k; g.strokeStyle = 'rgba(224,166,84,.55)'; g.lineWidth = 2; g.setLineDash([5, 6]); g.beginPath(); g.moveTo(-50, 40); g.lineTo(50, 40); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#8f2a1e'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -100); g.lineTo(0, y); g.stroke(); g.strokeStyle = 'rgba(255,200,160,.35)'; g.lineWidth = 1.5; for (let q = y - 6; q > -100; q -= 9) { g.beginPath(); g.moveTo(-3, q + 3); g.lineTo(3, q - 3); g.stroke(); }
      g.translate(0, y); wood(23, finger === null ? '#e0b063' : '#FFE2AB', '#8a5720'); sign(28, '#2a130a'); g.restore(); if (finger === null && k === 0) { const q = still ? 0.5 : (t / 1300) % 1; g.globalAlpha = 0.8 * Math.sin(q * Math.PI); g.strokeStyle = PALE; g.lineWidth = 4; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-10, -10 + 24 * q); g.lineTo(0, 24 * q); g.lineTo(10, -10 + 24 * q); g.stroke(); g.globalAlpha = 1; }
    },
    beat(t) { wood(60, '#d8b98a', '#8d5a2c'); g.strokeStyle = '#7a1712'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 57, 0, TAU); g.stroke(); sign(62, '#4a1a10', 0.85); const k = G.pulse(t), near = Math.min(1 - k, k) * GESTURES.beat.every < GESTURES.beat.slack; g.strokeStyle = near ? '#FFF3DF' : GOLD; g.globalAlpha = near ? 1 : 0.35 + 0.5 * (1 - k); g.lineWidth = near ? 7 : 3; g.beginPath(); g.arc(0, 0, 60 + 29 * k, 0, TAU); g.stroke(); g.globalAlpha = 1; },
  };
  const pad = {
    get on() { return !!G; }, get game() { return G; }, get job() { return job; }, get part() { return G ? G.part : 0; },
    /* j: { task, hand, place }. p: how much of the step is done already */
    open(j) { job = j; finger = null; spin = 0; G = isGame(j.hand) ? createGame(j.hand, { t0: now() + 250 }) : createGesture(j.hand, { parts: 1e9, t0: now() + 700 }); bad = shake = 0; shown = 0; if (j.hand === 'wipe') dirty(); el.hidden = false; el.className = 'hud'; tell(); cv.setAttribute('aria-label', words('hand_' + j.hand)); },
    shut() { if (!G) return; G = null; job = null; finger = null; el.hidden = true; onShut(); },
    /* in every frame. p: how much of the step is done, from the server */
    step(p) {
      if (!G) return; const t = now(); came(G.tick(t)); if (!G) return; if (bad && t - bad > 2200) bad = 0; tell();
      const d = Math.min(3, window.devicePixelRatio || 1), w = Math.round(cv.clientWidth * d); if (!w) return; if (cv.width !== w) cv.width = cv.height = w; const k = w / SIZE, off = shake && t - shake < 450 && !still ? 5 * Math.sin((t - shake) / 28) * (1 - (t - shake) / 450) : 0; g.setTransform(k, 0, 0, k, w / 2 + off * k, w / 2); g.clearRect(-SIZE, -SIZE, SIZE * 2, SIZE * 2);
      if (DRAW[job.hand]) DRAW[job.hand](t); else art(G, job.set, t); shown += (p - shown) * 0.2; g.lineCap = 'butt'; g.lineWidth = 6; g.strokeStyle = 'rgba(241,232,216,.22)'; g.beginPath(); g.arc(0, 0, 95, 0, TAU); g.stroke(); g.strokeStyle = bad && t - bad < 900 ? RED : PALE; g.beginPath(); g.arc(0, 0, 95, -TAU / 4, -TAU / 4 + TAU * Math.min(1, shown)); g.stroke();
      if (t - flash < 320) { g.globalAlpha = 0.5 * (1 - (t - flash) / 320); g.fillStyle = '#FFE9B8'; g.beginPath(); g.arc(0, 0, 87, 0, TAU); g.fill(); g.globalAlpha = 1; }
    },
  };
  return pad;
}
