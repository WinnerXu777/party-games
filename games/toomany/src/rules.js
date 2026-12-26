// The rules, shown as shadow play on the first night only. After the opening film (opening.js), on the same cloth: how a task is taken on, and why nobody tells their colour.
// Before the choice at the gate, on a cloth over the picture (createLesson): who may stand there, trust, mistrust, and the ring. It comes when it is needed: a newcomer understood none of it in the opening.
// The figures and the picture of the one who is taken over are Antigravity's (docs/manor-horror/rule-pictures).
import { CW, CH, GROUND, clamp, lerp, ss } from './puppets.js';

export const EACH = 7, COUNT = 2;                                                 // seconds for one picture, unless somebody taps
const INK = '#160908', ROBE_DARK = 'rgba(23,22,26,.95)', OUTFIT = { red: { hex: '#C4161C', ui: '#E8483A' }, yellow: { hex: '#E8B416' }, green: { hex: '#2FB8D8' }, purple: { hex: '#6A2FC0' } };
const seeded = seed => { let s = seed | 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) | 0; return (s >>> 0) / 4294967296; }; };
const path = (c, p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); }, poly = (c, p) => path(c, p.flat());
const leather = (c, col, w = 4.5) => { c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); };
const cut = (c, draw) => { c.save(); c.globalCompositeOperation = 'destination-out'; c.globalAlpha = 0.72; c.strokeStyle = c.fillStyle = '#000'; draw(); c.restore(); };
const drawGround = c => { c.fillStyle = 'rgba(26,12,8,.92)'; c.fillRect(0, GROUND, CW, CH - GROUND); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, GROUND); c.lineTo(CW, GROUND); c.stroke(); };

function drawLantern(c, x, y, s = 1, glow = true) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (glow) {
    const g = c.createRadialGradient(0, 26, 4, 0, 26, 78);
    g.addColorStop(0, 'rgba(255,214,104,.65)');
    g.addColorStop(0.55, 'rgba(255,165,52,.22)');
    g.addColorStop(1, 'rgba(255,140,32,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 26, 78, 0, 7); c.fill();
  }
  // Pole & hook
  c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-26, -12); c.lineTo(0, -12); c.lineTo(0, 6); c.stroke();
  // Oval oiled-paper lantern body
  c.fillStyle = '#f2b850'; c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath(); c.ellipse(0, 28, 17, 22, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = INK;
  c.fillRect(-10, 4, 20, 6);
  c.fillRect(-9, 48, 18, 5);
  c.strokeStyle = '#8a1c14'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, 53); c.lineTo(0, 68); c.stroke();
  c.restore();
}

function bentArm(c, sx, sy, ex, ey, hx, hy, palm = 'open') {
  c.save();
  const drawSeg = (x0, y0, x1, y1, w0, w1) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    c.beginPath();
    c.moveTo(x0 + nx * w0, y0 + ny * w0);
    c.lineTo(x1 + nx * w1, y1 + ny * w1);
    c.lineTo(x1 - nx * w1, y1 - ny * w1);
    c.lineTo(x0 - nx * w0, y0 - ny * w0);
    c.closePath();
    leather(c, ROBE_DARK, 4);
  };
  drawSeg(sx, sy, ex, ey, 14, 15);
  drawSeg(ex, ey, hx, hy, 16, 12);
  const ang = Math.atan2(hy - ey, hx - ex);
  c.save(); c.translate(hx, hy); c.rotate(ang);
  c.fillStyle = 'rgba(215,175,125,.82)'; c.strokeStyle = INK; c.lineWidth = 3.5;
  c.beginPath(); c.ellipse(8, 0, 10, 7.5, 0, 0, 7); c.fill(); c.stroke();
  c.restore();
  c.restore();
}

/* A player as docs/manor-horror/player-look.md has them: the same dark robe for all, a coloured cloth over the whole face, a sash of the same colour, and feathers or wings on the head. */
function playerPuppet(c, o) {
  const col = OUTFIT[o.outfit || 'red'].hex;
  c.save();
  c.translate(o.x, o.y ?? GROUND);
  const dir = o.dir || 1;
  c.scale((o.s || 1) * dir, o.s || 1);
  if (o.lean) c.rotate(o.lean);

  // Puppet rod
  c.strokeStyle = 'rgba(60,34,20,.28)'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-14, -240); c.lineTo(-40, 140); c.stroke();

  // Boots
  for (const s of [1, -1]) {
    const q = Math.sin(o.walk || 0) * s;
    c.save(); c.translate(-4 + q * 22 * (o.amp || 0), 0);
    path(c, [-12,-42,-11,-12,-13,0,22,0,24,-9,9,-12,8,-42]);
    leather(c, INK, 3.5);
    c.restore();
  }

  // Far arm
  if (o.farArm) bentArm(c, -6, -246, ...o.farArm);
  else bentArm(c, -6, -246, -22, -192, -16, -138);

  // Dark robe skirt (#17161A)
  path(c, [-32,-168,-40,-108,-54,-24,-34,-14,-12,-22,12,-14,34,-22,50,-26,42,-88,30,-168]);
  leather(c, ROBE_DARK, 4.5);
  cut(c, () => {
    c.lineWidth = 2.6;
    for (const [x0, x1] of [[-16, -30], [0, -4], [14, 24]]) {
      c.beginPath(); c.moveTo(x0, -152); c.quadraticCurveTo(x0 * 1.05, -96, x1, -44); c.stroke();
    }
  });

  // Dark robe torso (#17161A)
  path(c, [-32,-164,-38,-238,-32,-264,-20,-276,20,-276,32,-264,38,-238,30,-164]);
  leather(c, ROBE_DARK, 4.5);

  // Coloured sash + hanging sash end (wide enough to read clearly!)
  c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath(); c.rect(-34, -184, 68, 22); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(8, -164); c.lineTo(28, -90); c.lineTo(6, -84); c.lineTo(-4, -164); c.closePath();
  c.fill(); c.stroke();

  // Head + FULL coloured face veil (NO eyes, NO nose, NO mouth!)
  c.save(); c.translate(0, -276);
  // Dark hood/crown behind
  c.fillStyle = ROBE_DARK; c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath(); c.ellipse(-6, -36, 30, 36, 0, 0, 7); c.fill(); c.stroke();

  // Coloured hanging veil covering the whole front face down to collar (or lifted if o.liftVeil)
  c.save();
  if (o.liftVeil) { c.translate(22, -48); c.rotate(-0.85); c.translate(-22, 48); }
  c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath();
  c.moveTo(-26, -64);
  c.quadraticCurveTo(6, -70, 28, -60);
  c.lineTo(36, 12);
  c.quadraticCurveTo(10, 20, -24, 14);
  c.closePath();
  c.fill(); c.stroke();
  // Soft vertical cloth fold line on veil
  c.strokeStyle = 'rgba(20,8,8,.32)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(8, -56); c.quadraticCurveTo(12, -22, 10, 10); c.stroke();
  c.restore();

  // Headdress (dark, no player colour): 'feathers' (翎子) or 'wings' (纱帽)
  c.fillStyle = '#141013'; c.strokeStyle = INK; c.lineWidth = 4;
  if (o.hat === 'feathers') {
    // Low dark opera crown
    c.beginPath(); c.moveTo(-34, -56); c.lineTo(-28, -90); c.quadraticCurveTo(0, -100, 26, -88); c.lineTo(30, -56); c.closePath();
    c.fill(); c.stroke();
    // Two long curving pheasant feathers (翎子), wider than shoulders!
    for (const [dx, dy, cx1, cy1, ex, ey] of [
      [-6, -86, -42, -165, -108, -148],
      [6, -86, -12, -176, -82, -178],
    ]) {
      c.strokeStyle = '#181014'; c.lineWidth = 6.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(dx, dy); c.quadraticCurveTo(cx1, cy1, ex, ey); c.stroke();
      // Subtle gold-tan pheasant feather bands along the curve
      c.strokeStyle = 'rgba(220,185,120,.55)'; c.lineWidth = 2.5; c.setLineDash([5, 9]);
      c.beginPath(); c.moveTo(dx, dy); c.quadraticCurveTo(cx1, cy1, ex, ey); c.stroke();
      c.setLineDash([]);
    }
  } else {
    // Scholar's winged hat (纱帽): a band round the head, a square crown that is higher at the back, no brim.
    // The two wings leave the crown above the band on thin wires, so that head and hat show below them.
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? -32 : 24, x1 = x0 + s * 26, x2 = x1 + s * 62;
      c.strokeStyle = '#141013'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x0, -88); c.lineTo(x1, -90); c.stroke();
      c.beginPath(); c.moveTo(x1 - s * 4, -90); c.quadraticCurveTo(x1 + s * 12, -101, x2 - s * 10, -100);
      c.quadraticCurveTo(x2 + s * 4, -91, x2 - s * 10, -82); c.quadraticCurveTo(x1 + s * 12, -80, x1 - s * 4, -90); c.closePath();
      c.fillStyle = '#141013'; c.fill();
    }
    c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'butt';
    path(c, [-37,-52, -38,-122, -4,-122, 0,-96, 27,-94, 31,-52]); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(214,170,100,.5)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-35, -66); c.lineTo(29, -66); c.moveTo(-3, -96); c.lineTo(-36, -96); c.stroke();
  }
  c.restore();

  // Near arm
  if (o.nearArm) bentArm(c, 8, -244, ...o.nearArm);
  else bentArm(c, 8, -244, 46, -214, 78, -234);

  // Hand lantern if carried
  if (o.lantern) {
    const [lx, ly] = o.lantern;
    drawLantern(c, lx, ly, 0.92, true);
  }
  c.restore();
}

/* Headless ghost silhouette */
function headless(c, o) {
  const r = seeded(77); c.save();
  c.translate(o.x, o.y ?? GROUND);
  c.scale((o.s || 1.18) * (o.dir || 1), o.s || 1.18);
  const K = 'rgba(16,5,6,.96)'; c.fillStyle = c.strokeStyle = K; c.lineCap = c.lineJoin = 'round';
  const drawRaggedArm = (sx, sy, ex, ey, hx, hy) => {
    c.lineWidth = 14; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
    c.lineWidth = 9; c.beginPath(); c.moveTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    c.beginPath(); c.moveTo(sx - 10, sy - 8); c.lineTo(ex + 4, ey - 6);
    for (let i = 0; i < 6; i++) c.lineTo(lerp(ex, sx, i / 5) + (r() - .5) * 8, lerp(ey, sy, i / 5) + 20 + (i % 2) * 26 + r() * 10);
    c.closePath(); c.fill();
    const base = Math.atan2(hy - ey, hx - ex);
    for (let i = 0; i < 5; i++) {
      const q = base + (i - 2) * 0.24, l = 22 + (i % 3) * 5;
      const x1 = hx + Math.cos(q) * l, y1 = hy + Math.sin(q) * l;
      const q2 = q + 0.55 * (o.grip ?? 0.5), x2 = x1 + Math.cos(q2) * l * .85, y2 = y1 + Math.sin(q2) * l * .85;
      c.lineWidth = 4.5; c.beginPath(); c.moveTo(hx, hy); c.lineTo(x1, y1);
      c.lineWidth = 3.5; c.lineTo(x2, y2); c.stroke();
    }
  };
  if (o.farPts) drawRaggedArm(-4, -262, ...o.farPts);
  else drawRaggedArm(-4, -262, -22, -182, -16, -108);
  c.beginPath(); c.moveTo(-24, -282); c.quadraticCurveTo(-46, -262, -36, -200); c.quadraticCurveTo(-46, -110, -64, -40);
  for (let i = 0; i <= 11; i++) c.lineTo(-64 + i * 11.4, -((i % 2) * 32 + r() * 20) + 6);
  c.quadraticCurveTo(46, -110, 32, -200); c.quadraticCurveTo(42, -262, 22, -282); c.closePath(); c.fill();
  c.save(); c.globalCompositeOperation = 'destination-out'; c.globalAlpha = .62; c.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const y = -262 + i * 14, w = 24 - Math.abs(i - 2) * 2.5;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 4, y); c.quadraticCurveTo(s * w, y - 2, s * w * .92, y + 10); c.stroke(); }
  }
  c.restore();
  c.fillStyle = K; c.fillRect(-7, -300, 14, 24);
  c.fillStyle = '#7d0f0a'; c.beginPath(); c.ellipse(0, -300, 9, 4.5, 0, 0, 7); c.fill();
  c.fillStyle = K;
  if (o.nearPts) drawRaggedArm(6, -260, ...o.nearPts);
  else drawRaggedArm(6, -260, 48, -238, 92, -252);
  c.restore();
}

const walker = (c, x, k, o) => playerPuppet(c, { outfit: 'red', hat: 'feathers', x, s: 0.98, walk: k * 9, amp: 0.8, nearArm: [46, -214, 84, -238], farArm: [-30, -194, -48, -146], lantern: [106, -240], ...o });
const glow = (c, x, y, r, a) => { if (a <= 0) return; const g = c.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(255,222,124,${a})`); g.addColorStop(1, 'rgba(255,165,50,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const finger = (c, x, y, down) => { c.save(); c.globalAlpha = 0.9; c.fillStyle = `rgba(250,240,222,${0.3 + 0.25 * down})`; c.strokeStyle = '#fbf0dc'; c.lineWidth = 7; c.beginPath(); c.arc(x, y, 40 - 7 * down, 0, 7); c.fill(); c.stroke(); c.restore(); };

/* k: seconds since the picture began */
const SCENES = [
  /* somebody walks up to a chest; only there a button appears; the finger stays on it, and the chest opens */
  (c, k) => {
    drawGround(c); const go = ss(0.4, 2.9, k), open = ss(5.3, 5.8, k), press = ss(3.7, 3.9, k), full = clamp((k - 3.9) / 1.4), X = 700;
    glow(c, X + 62, 610, 60 + 110 * open, 0.25 * ss(2.4, 3, k) + 0.65 * open);
    c.save(); c.fillStyle = 'rgba(72,34,18,.96)'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(X, 640, 150, 105); c.strokeRect(X, 640, 150, 105); c.translate(X + 150, 640); c.rotate(0.95 * open); poly(c, [[-152, 0], [-140, -46], [-6, -46], [2, 0]]); c.fill(); c.stroke(); c.restore();
    walker(c, lerp(130, 560, go), go < 1 ? k : 0, { amp: go > 0 && go < 1 ? 0.8 : 0, lean: 0.08 * ss(2.9, 3.4, k) });
    const b = ss(2.9, 3.2, k) * (1 - ss(5.5, 5.8, k)); if (b > 0) {                  // the button, as it looks in the game
      const w = 320, h = 92, x = 640, y = 330 + 20 * (1 - b); c.save(); c.globalAlpha = b; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 18; c.fillStyle = '#8a120c'; c.beginPath(); c.roundRect(x, y, w, h, 14); c.fill(); c.shadowBlur = 0; c.save(); c.clip(); c.fillStyle = '#fff6d8'; c.fillRect(x, y, w * full, h); c.restore(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); c.restore(); if (k > 3.3) finger(c, x + w / 2, y + h / 2 + 60 * (1 - ss(3.3, 3.7, k)), press);
    }
  },
  // Ghost may take one over — looks the same, sabotage leaves wet footprints + thread/feather trace
  c => {
    drawGround(c);

    // Left: Headless ghost quietly stepping behind Red Feathers (taking them over!)
    headless(c, { x: 168, dir: 1, s: 1.12, grip: 0.65, nearPts: [62, -258, 114, -284], farPts: [42, -226, 86, -228] });

    // Center-left: Red Feathers (taken over — looks completely identical!) walking away from broken pot
    playerPuppet(c, { outfit: 'red', hat: 'feathers', x: 342, dir: 1, s: 0.98, walk: 0.9, amp: 0.8,
      nearArm: [46, -214, 84, -238], farArm: [-30, -194, -48, -146], lantern: [106, -240] });

    // Center-right: Shattered celadon vase + wet glowing footprints + single torn red thread on the floor!
    c.save();
    // Warm floor pool highlighting the evidence
    const ge = c.createRadialGradient(575, GROUND - 10, 12, 575, GROUND - 10, 145);
    ge.addColorStop(0, 'rgba(255,212,110,.45)'); ge.addColorStop(1, 'rgba(255,160,40,0)');
    c.fillStyle = ge; c.beginPath(); c.arc(575, GROUND - 10, 145, 0, 7); c.fill();

    // Shattered porcelain shards at x=545
    c.fillStyle = '#9bb0a0'; c.strokeStyle = INK; c.lineWidth = 4;
    poly(c, [[512,GROUND],[538,GROUND-36],[566,GROUND-14],[558,GROUND]]); c.fill(); c.stroke();
    poly(c, [[558,GROUND],[576,GROUND-28],[604,GROUND-8],[596,GROUND]]); c.fill(); c.stroke();
    poly(c, [[488,GROUND],[504,GROUND-18],[518,GROUND]]); c.fill(); c.stroke();
    // Sound crack lines above broken pot
    c.strokeStyle = 'rgba(244,235,217,.72)'; c.lineWidth = 3.5; c.lineCap = 'round';
    for (const [x0, y0, x1, y1] of [[530,686,514,658],[554,678,554,644],[580,686,598,660]]) {
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    }

    // Wet dark glistening footprints leading left from broken pot toward Red Feathers!
    for (const [fx, fy] of [[498, 756], [462, 768], [424, 754], [386, 766]]) {
      c.fillStyle = 'rgba(130,210,235,.55)'; c.strokeStyle = INK; c.lineWidth = 2.5;
      c.beginPath(); c.ellipse(fx, fy, 15, 7, -0.1, 0, 7); c.fill(); c.stroke();
    }

    // Single torn red thread curled beside the shards (evidence fitting 2+ red players!)
    c.strokeStyle = OUTFIT.red.ui; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(604, 738);
    c.quadraticCurveTo(626, 718, 642, 736);
    c.quadraticCurveTo(658, 752, 676, 730);
    c.stroke();
    c.restore();

    // Far right: Second Red player (Red Wings!) shining lantern down at the shards & red thread
    // (visually shows why red thread fits TWO people and players look alike!)
    playerPuppet(c, { outfit: 'red', hat: 'wings', x: 790, dir: -1, s: 0.98, lean: 0.10,
      nearArm: [56, -206, 108, -172], farArm: [-24, -196, -34, -148], lantern: [130, -172] });
  },
];

/* What theatre.show wants, for second t of the pictures. The lamp goes down between two of them. A picture in which nothing moves is painted once */
export function createRules(sharp = 1) {
  const still = document.createElement('canvas'); still.width = Math.round(CW * sharp); still.height = Math.round(CH * sharp); let painted = false; const plate = () => { if (!painted) { painted = true; const c = still.getContext('2d'); c.scale(sharp, sharp); SCENES[1](c); } return still; };
  return { length: EACH * COUNT, at(t) { const i = Math.min(COUNT - 1, Math.floor(t / EACH)), k = t - i * EACH; return { lamp: 0.04 + 0.96 * ss(0, 0.6, k) * (1 - ss(EACH - 0.45, EACH, k)), draw: c => (i ? c.drawImage(plate(), 0, 0, CW, CH) : SCENES[0](c, k)) }; } };
}

/* ---- before the choice at the gate. Four pictures, BEAT seconds each; what they say is show_1 to show_4 in words.js, and must stay true to ENDS in engine.js */
export const BEAT = 4;
const REACH = { nearArm: [44, -206, 94, -214], farArm: [-24, -196, -34, -148] };
/* the gate at the right edge. open: 0 to 1 */
const gateway = (c, open) => { c.save(); c.fillStyle = 'rgba(62,22,14,.94)'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(650, 170, 40, GROUND - 170); c.strokeRect(650, 170, 40, GROUND - 170); c.fillRect(940, 170, 40, GROUND - 170); c.strokeRect(940, 170, 40, GROUND - 170); c.fillRect(630, 130, 370, 48); c.strokeRect(630, 130, 370, 48); if (open > 0) glow(c, 815, 520, 240, 0.8 * open); c.fillStyle = 'rgba(112,26,16,.96)'; const w = 125 * (1 - 0.8 * open); for (const x of [690, 940 - w]) { c.fillRect(x, 178, w, GROUND - 178); c.strokeRect(x, 178, w, GROUND - 178); } c.restore(); };
const GATE = [
  k => c => { drawGround(c); const seen = k > 1.7 && k < 3.3 && !(k > 1.85 && k < 1.95); [['yellow', 'feathers', 200], ['green', 'wings', 500], ['purple', 'feathers', 800]].forEach(([outfit, hat, x], i) => (seen && i === 1 ? headless(c, { x, s: 1.05, grip: 0.6, nearPts: [44, -190, 60, -120], farPts: [-40, -190, -56, -120] }) : playerPuppet(c, { outfit, hat, x, s: 0.95, lantern: [104, -236] }))); },
  k => c => {
    drawGround(c); const cold = k >= 2, q = cold ? k - 2 : k, meet = ss(0.1, 0.6, q), out = cold ? 0 : ss(0.9, 1.9, q); gateway(c, cold ? 0 : ss(0.7, 1.1, q));
    if (!cold) glow(c, lerp(385, 700, out), 556, 80, 0.8 * meet); if (cold && q > 0.75) headless(c, { x: 480, dir: -1, s: 0.98, grip: 0.9, nearPts: [50, -230, 92, -214], farPts: [-20, -190, -30, -120] }); else playerPuppet(c, { outfit: 'green', hat: 'wings', x: lerp(lerp(560, 480, meet), 800, out), dir: out > 0 ? 1 : -1, s: 0.92, walk: q * 9, amp: out > 0 && out < 1 ? 0.8 : 0, ...REACH }); playerPuppet(c, { outfit: 'red', hat: 'feathers', x: lerp(290, 610, out) - (cold ? 40 * ss(0.8, 1.2, q) : 0), s: 0.92, walk: q * 9 + 1, amp: out > 0 && out < 1 ? 0.8 : 0, lean: cold ? -0.12 * ss(0.8, 1.2, q) : 0, ...REACH });
  },
  k => c => {
    drawGround(c); const live = k >= 2, q = live ? k - 2 : k, pull = ss(0.3, 0.7, q), run = live ? ss(0.9, 1.9, q) : 0; if (!live) glow(c, 620, 470, 150, 0.7 * ss(0.8, 1.1, q));
    if (live) { const a = ss(1.0, 1.8, q); if (a > 0) { c.save(); c.globalAlpha = a; headless(c, { x: lerp(20, 130, a), s: 1.2, grip: 0.8, nearPts: [62, -258, 114, -284], farPts: [42, -226, 86, -228] }); c.restore(); } }
    if (!live && q > 0.75) { headless(c, { x: 620, dir: -1, s: 0.98, grip: 0.4, nearPts: [44, -190, 60, -120], farPts: [-40, -190, -56, -120] }); c.save(); c.translate(500, 480 + 200 * ss(1, 1.8, q)); c.rotate(0.5); c.fillStyle = OUTFIT.green.hex; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-26, -40, 54, 78); c.strokeRect(-26, -40, 54, 78); c.restore(); } else playerPuppet(c, { outfit: live ? 'yellow' : 'green', hat: live ? 'feathers' : 'wings', x: lerp(620, 1120, run), dir: run > 0 ? 1 : -1, s: 0.98, walk: q * 11, amp: run > 0 ? 1 : 0, liftVeil: pull > 0.6 && run < 0.3, lantern: [96, -200] });
    playerPuppet(c, { outfit: 'red', hat: 'feathers', x: 420, s: 0.98, lean: 0.08 * pull, nearArm: [56, -242, lerp(78, 122, pull), lerp(-234, -300, pull)], farArm: [-24, -196, -34, -148] });
  },
  k => c => {
    drawGround(c); const x = lerp(-60, 1060, k / BEAT); headless(c, { x, s: 1.2, grip: 0.7, nearPts: [62, -238, 100, -210], farPts: [-30, -190, -40, -120] }); playerPuppet(c, { outfit: 'red', hat: 'feathers', x: 500, s: 0.98, lantern: [104, -236] });
    const X = 500 + 90 * Math.sin(k * 1.5), Y = 250 + 34 * Math.sin(k * 2.1), n = clamp((k - 0.3) / (BEAT - 0.8)); c.save(); c.lineWidth = 15; c.strokeStyle = 'rgba(40,18,10,.55)'; c.beginPath(); c.arc(X, Y, 84, 0, 7); c.stroke(); c.strokeStyle = '#fbe3a6'; c.beginPath(); c.arc(X, Y, 84, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * n); c.stroke(); c.restore(); finger(c, X, Y, 1);
  }
];
/* el: an empty element. t(key): the words. still: this phone feels the hand, so nobody has to follow a ring. onEnd: it is over, or somebody has tapped through it */
export function createLesson(el, { t, still, since = 0, onEnd }) {
  el.innerHTML = '<canvas></canvas><p role="status"></p><div class="dots" aria-hidden="true">' + '<i></i>'.repeat(GATE.length) + '</div>'; const cv = el.querySelector('canvas'), c = cv.getContext('2d'), line = el.querySelector('p'), dots = [...el.querySelectorAll('i')]; cv.width = CW * 0.8; cv.height = CH * 0.8; let from = performance.now() - since, shown = -1, over = false, raf = 0;
  const end = () => { if (over) return; over = true; cancelAnimationFrame(raf); el.onclick = null; el.hidden = true; el.innerHTML = ''; onEnd(); };
  const draw = () => {
    const s = (performance.now() - from) / 1000, i = Math.floor(s / BEAT), k = s - i * BEAT; if (i >= GATE.length) return end(); if (i !== shown) { shown = i; line.textContent = t(i === 3 && still ? 'show_4still' : 'show_' + (i + 1)); dots.forEach((d, j) => d.classList.toggle('on', j <= i)); }
    c.setTransform(0.8, 0, 0, 0.8, 0, 0); const g = c.createRadialGradient(CW / 2, CH * 0.55, 60, CW / 2, CH * 0.55, CW * 0.72), lamp = ss(0, 0.35, k) * (1 - ss(BEAT - 0.25, BEAT, k)); g.addColorStop(0, '#f0b765'); g.addColorStop(0.6, '#b8702f'); g.addColorStop(1, '#3d1a0c'); c.fillStyle = g; c.fillRect(0, 0, CW, CH); GATE[i](k)(c); c.fillStyle = `rgba(8,3,3,${0.94 * (1 - lamp)})`; c.fillRect(0, 0, CW, CH); raf = requestAnimationFrame(draw);
  };
  el.onclick = () => { const s = (performance.now() - from) / 1000; if (s % BEAT > 0.5) from -= (BEAT - s % BEAT) * 1000 + 1; }; el.hidden = false; draw(); return { end };
}
