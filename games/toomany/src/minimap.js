/* The small map at the top left. A press makes it big, and it can stay open while you walk. It draws the floor by asking the house where one can stand, so a new room
   needs no picture of its own: its box in tasks.js is enough. North, and with it the stage, is up.
   It shows you, the gate at the end, and the places where somebody has asked for help. It never shows where your friends walk: one of the figures in the house would have no dot,
   and everybody would know the ghost at a glance. */
const TAU = Math.PI * 2, GOLD = '#ffd27a';
export function createMinimap({ button, H, K, t, onSize }) {
  const canvas = button.querySelector('canvas'), g = canvas.getContext('2d'), CELL = 0.1, floors = {}; let big = false, drawnAt = 0;
  /* the floor of a region as a picture, ten centimetres to a point. The walls are what is missing. */
  function floor(id) {
    if (floors[id]) return floors[id]; const r = K.REGIONS[id], b = r.map || r.box, w = Math.round((b[2] - b[0]) / CELL), h = Math.round((b[3] - b[1]) / CELL), c = document.createElement('canvas'), x = c.getContext('2d'), kind = new Uint8Array(w * h); c.width = w; c.height = h;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const px = b[0] + (i + 0.5) * CELL, py = b[3] - (j + 0.5) * CELL; if (H.ground(px, py)) kind[j * w + i] = !H.standable(px, py) ? 1 : H.floorZ(px, py) > 0.3 ? 3 : 2; }      // 1: something stands there, 2: the yard, 3: raised, like the stage
    if (!kind.some(Boolean)) return null; const im = x.createImageData(w, h), tone = [null, [34, 24, 22], [92, 68, 48], [138, 98, 58]];
    for (let k = 0; k < w * h; k++) { if (!kind[k]) continue; const i = k % w, edge = i === 0 || i === w - 1 || !kind[k - 1] || !kind[k + 1] || !kind[k - w] || !kind[k + w], c3 = edge ? [226, 176, 104] : tone[kind[k]]; im.data.set([...c3, edge ? 235 : 215], k * 4); }
    x.putImageData(im, 0, 0); return (floors[id] = { c, b, w: b[2] - b[0], h: b[3] - b[1] });
  }
  function setBig(on) { if (big === on) return; big = on; button.classList.toggle('big', on); button.setAttribute('aria-expanded', String(on)); drawnAt = 0; if (onSize) onSize(on); }
  button.addEventListener('click', () => setBig(!big));
  function mark(x, y, color, now, s) {                                            // a dot, and rings that run away from it
    for (const k of [0, 0.5]) { const p = (now / 1400 + k) % 1; g.globalAlpha = 1 - p; g.strokeStyle = color; g.lineWidth = 2 * s; g.beginPath(); g.arc(x, y, (4 + 11 * p) * s, 0, TAU); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = color; g.strokeStyle = '#fff6e0'; g.lineWidth = 1.5 * s; g.beginPath(); g.arc(x, y, 4.2 * s, 0, TAU); g.fill(); g.stroke();
  }
  function word(text, x, y, size, color) { g.font = `600 ${size}px "Crimson Pro", "Noto Serif SC", serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const w = g.measureText(text).width / 2 + 3; x = Math.max(w, Math.min(canvas.clientWidth - w, x)); g.lineWidth = 3; g.strokeStyle = 'rgba(10,6,7,.85)'; g.strokeText(text, x, y); g.fillStyle = color; g.fillText(text, x, y); }
  /* a name on the big map: moved up or down until it lies on no other one */
  let names = []; function label(text, x, y, color) {
    g.font = '600 15px "Crimson Pro", "Noto Serif SC", serif'; const w = g.measureText(text).width / 2 + 4; x = Math.max(w, Math.min(canvas.clientWidth - w, x)); const free = y => y > 8 && y < canvas.clientHeight - 8 && !names.some(q => Math.abs(q.x - x) < q.w + w && Math.abs(q.y - y) < 17);
    const at = [0, 1, -1, 2, -2, 3, -3, 4, -4].map(k => y + k * 9).find(free); if (at === undefined) return; names.push({ x, y: at, w }); word(text, x, at, 15, color);
  }
  return {
    get big() { return big; }, setBig,
    /* me: { x, y, a }, region: where I am, asks: [{ x, y, region, name, color }], gate: the way out is wanted now, fires: [{ x, y }], where a dark lantern can be lit again, closets: [{ x, y, done }], the places to search, open: whether one can go into a region yet */
    step(now, { me, region, asks, gate, fires = [], closets = [], open = () => true }) {
      if (now - drawnAt < 60) return; drawnAt = now; const f = floor(region), W = canvas.clientWidth, Hh = canvas.clientHeight; if (!f || !W) return; const dpr = Math.min(3, window.devicePixelRatio || 1), pw = Math.round(W * dpr), ph = Math.round(Hh * dpr); if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hh); const k = Math.min(W / f.w, Hh / f.h), ox = (W - f.w * k) / 2, oy = (Hh - f.h * k) / 2, X = x => ox + (x - f.b[0]) * k, Y = y => oy + (f.b[3] - y) * k, s = big ? 1.5 : 1; g.imageSmoothingQuality = 'high'; g.drawImage(f.c, ox, oy, f.w * k, f.h * k);
      names = []; if (big) for (const [to, dx, dy] of K.REGIONS[region].doors) if (open(to)) { const x = X(dx), y = Y(dy); g.fillStyle = GOLD; g.beginPath(); g.arc(x, y, 3.5, 0, TAU); g.fill(); label('→ ' + t(to === 'stage' ? 'area_stage' : 'area_' + to), x, y + (y > Hh / 2 ? -14 : 14), GOLD); }      // the ways out, with where they lead: a task may name a place that is not on this map
      if (big) for (const [id, b] of K.REGIONS[region].areas || []) { const x = X((Math.max(b[0], f.b[0]) + Math.min(b[2], f.b[2])) / 2), y = Y((Math.max(b[1], f.b[1]) + Math.min(b[3], f.b[3])) / 2); if (!asks.some(a => a.region === region && Math.abs(X(a.x) - x) < 70 && Math.abs(Y(a.y) - 9 - y) < 24)) label(t('area_' + id), x, y, '#f1e8d8'); }      // a place where somebody calls is more important than its name
      for (const c of closets) { const x = X(c.x), y = Y(c.y), r = 3 * s; g.lineWidth = 1.6 * s; g.strokeStyle = c.done ? 'rgba(241,232,216,.5)' : GOLD; g.beginPath(); if (c.done) { g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); } else g.rect(x - r, y - r, r * 2, r * 2); g.stroke(); }      // where the thing may be hidden, and where somebody has looked already
      for (const f of fires) mark(X(f.x), Y(f.y), '#ff8a3c', now, s); if (gate) mark(X(gate.x), Y(gate.y), GOLD, now, s);
      for (const a of asks) { const d = a.region === region ? a : K.door(region, a.region); if (!d) continue; const x = X(d.x), y = Y(d.y); mark(x, y, a.color, now, s); if (big) word(a.region === region ? a.name : a.name + ' · ' + t('area_' + a.region), x, y - 17, 15, a.color); }
      g.save(); g.translate(X(me.x), Y(me.y)); g.rotate(me.a); g.scale(s, s);                    // you: an arrow that looks where you look, with a little light before it
      const l = g.createRadialGradient(0, 0, 1, 0, 0, 17); l.addColorStop(0, 'rgba(255,225,160,.75)'); l.addColorStop(1, 'rgba(255,225,160,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 17, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6); g.fill();
      g.beginPath(); g.moveTo(0, -7); g.lineTo(5, 5.5); g.lineTo(0, 2.8); g.lineTo(-5, 5.5); g.closePath(); g.fillStyle = '#fff'; g.strokeStyle = '#1a0d0a'; g.lineWidth = 1.6; g.stroke(); g.fill(); g.restore();
    }
  };
}
