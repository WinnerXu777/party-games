// The three rules of the night, shown on the same cloth as the opening film, on the first night only (opening.js): one long task, somebody is taken over, the choice at the gate.
// The drawings are Antigravity's (docs/manor-horror/rule-pictures). Each is painted once and then only laid on the cloth, so that they cost a phone nothing.
import { CW, CH, GROUND, lerp, ss } from './puppets.js';

export const EACH = 7, COUNT = 3;                                                 // seconds for one picture, unless somebody taps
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

const SCENES = {
  // RULE 1: One three-part task before the final bell (3 stations + hanging bronze bell)
  r1(c) {
    drawGround(c);

    // Three-part stone path stepping markers on ground (1, 2, 3 stations — no text!)
    // Station 1 (left): Open opera prop chest with warm glint
    c.save();
    c.fillStyle = 'rgba(72,34,18,.94)'; c.strokeStyle = INK; c.lineWidth = 5;
    c.fillRect(102, 650, 118, 95); c.strokeRect(102, 650, 118, 95);
    poly(c, [[100,650],[114,606],[226,606],[220,650]]); c.fill(); c.stroke();
    // Warm glow inside chest
    const g1 = c.createRadialGradient(162, 636, 4, 162, 636, 56);
    g1.addColorStop(0, 'rgba(255,222,124,.80)'); g1.addColorStop(1, 'rgba(255,165,50,0)');
    c.fillStyle = g1; c.beginPath(); c.arc(162, 636, 56, 0, 7); c.fill();

    // Station 2 (middle): Family altar table with incense bowl & tablet
    c.fillStyle = 'rgba(66,28,16,.94)';
    c.fillRect(422, 622, 166, 22); c.strokeRect(422, 622, 166, 22);
    c.fillRect(436, 644, 18, 101); c.strokeRect(436, 644, 18, 101);
    c.fillRect(556, 644, 18, 101); c.strokeRect(556, 644, 18, 101);
    // Wooden spirit tablet on altar
    c.fillStyle = 'rgba(96,52,24,.94)';
    c.fillRect(492, 552, 26, 70); c.strokeRect(492, 552, 26, 70);
    c.fillStyle = '#c48d32'; c.beginPath(); c.ellipse(505, 612, 22, 11, 0, 0, 7); c.fill(); c.stroke();

    // Station 3 (top right): Great hanging bronze manor bell ringing!
    c.strokeStyle = INK; c.lineWidth = 8;
    c.beginPath(); c.moveTo(760, 115); c.lineTo(960, 115); c.stroke();
    c.fillStyle = 'rgba(66,28,16,.95)'; c.fillRect(928, 115, 28, GROUND - 115); c.strokeRect(928, 115, 28, GROUND - 115);
    // Hanging bronze bell at (848, 225)
    c.strokeStyle = INK; c.lineWidth = 6;
    c.beginPath(); c.moveTo(848, 115); c.lineTo(848, 162); c.stroke();
    c.fillStyle = '#9a7a38';
    poly(c, [[824,166],[872,166],[892,262],[904,282],[792,282],[804,262]]);
    c.fill(); c.stroke();
    // Three ringing bell sound arcs (3 watches / final bell!)
    c.strokeStyle = 'rgba(217,164,65,.88)'; c.lineWidth = 5; c.lineCap = 'round';
    for (const r of [76, 106, 136]) {
      c.beginPath(); c.arc(848, 240, r, 2.55, 3.65); c.stroke();
    }
    // Subtle dotted stepping trail connecting 1 -> 2 -> 3
    c.strokeStyle = 'rgba(217,164,65,.55)'; c.lineWidth = 4; c.setLineDash([10, 10]);
    c.beginPath(); c.moveTo(235, 520); c.quadraticCurveTo(340, 445, 430, 505); c.stroke();
    c.beginPath(); c.moveTo(590, 490); c.quadraticCurveTo(690, 415, 760, 465); c.stroke();
    c.setLineDash([]);
    c.restore();

    // Three veiled players progressing through the three parts (no faces, no names!)
    // Player 1 (red feathers) opening chest on left
    playerPuppet(c, { outfit: 'red', hat: 'feathers', x: 266, dir: -1, s: 0.86, lean: 0.08,
      nearArm: [44, -200, 88, -172], farArm: [-32, -206, -54, -236], lantern: [-74, -238] });
    // Player 2 (green wings) raising lantern at middle altar
    playerPuppet(c, { outfit: 'green', hat: 'wings', x: 525, dir: -1, s: 0.88,
      nearArm: [48, -220, 92, -252], farArm: [-24, -196, -34, -148], lantern: [112, -254] });
    // Player 3 (yellow feathers) hurrying right toward final bell
    playerPuppet(c, { outfit: 'yellow', hat: 'feathers', x: 785, dir: 1, s: 0.90, walk: 1.2, amp: 1.0, lean: 0.06,
      nearArm: [46, -214, 86, -242], farArm: [-34, -194, -56, -152], lantern: [108, -244] });
  },

  // RULE 2: Ghost may take one over — looks the same, sabotage leaves wet footprints + thread/feather trace
  r2(c) {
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

  // RULE 3: At the gate — trust one (take hand), mistrust one (pull off veil), or go alone (face ghost)
  r3(c) {
    drawGround(c);

    // Tall Chinese manor gate arch spanning the background
    c.save();
    c.fillStyle = 'rgba(62,22,14,.92)'; c.strokeStyle = INK; c.lineWidth = 6;
    // Left & right gate piers + heavy lintel beam + tiled eaves cap
    c.fillRect(34, 150, 56, GROUND - 150); c.strokeRect(34, 150, 56, GROUND - 150);
    c.fillRect(910, 150, 56, GROUND - 150); c.strokeRect(910, 150, 56, GROUND - 150);
    c.fillRect(16, 110, 968, 52); c.strokeRect(16, 110, 968, 52);
    poly(c, [[0,114],[60,54],[940,54],[1000,114]]); leather(c, 'rgba(28,14,12,.96)', 6);
    // Dark shadow vignette on the far right ("Go alone" into the dark!)
    const gd = c.createRadialGradient(850, 590, 30, 850, 590, 190);
    gd.addColorStop(0, 'rgba(8,3,4,.68)'); gd.addColorStop(1, 'rgba(8,3,4,0)');
    c.fillStyle = gd; c.fillRect(650, 162, 260, GROUND - 162);
    c.restore();

    // CHOICE 1 (Left): TRUST — Green Wings and Yellow Feathers taking hands together!
    playerPuppet(c, { outfit: 'green', hat: 'wings', x: 142, dir: 1, s: 0.80,
      nearArm: [44, -206, 94, -214], farArm: [-24, -196, -34, -148] });
    playerPuppet(c, { outfit: 'yellow', hat: 'feathers', x: 280, dir: -1, s: 0.80,
      nearArm: [44, -206, 94, -214], farArm: [-24, -196, -34, -148] });
    // Warm golden glow right over their joined hands
    c.save();
    const gt = c.createRadialGradient(211, 572, 4, 211, 572, 58);
    gt.addColorStop(0, 'rgba(255,222,126,.78)'); gt.addColorStop(1, 'rgba(255,170,50,0)');
    c.fillStyle = gt; c.beginPath(); c.arc(211, 572, 58, 0, 7); c.fill();
    c.restore();

    // CHOICE 2 (Center): MISTRUST — Purple Feathers pulling the veil off Red Wings!
    playerPuppet(c, { outfit: 'purple', hat: 'feathers', x: 450, dir: 1, s: 0.80, lean: 0.08,
      nearArm: [56, -242, 118, -304], farArm: [-24, -196, -34, -148] });
    playerPuppet(c, { outfit: 'red', hat: 'wings', x: 584, dir: -1, s: 0.80, lean: -0.06, liftVeil: true,
      nearArm: [32, -204, 54, -244], farArm: [-24, -196, -34, -148] });

    // CHOICE 3 (Right): GO ALONE — Green Feathers, small and far off, facing the ghost in the dark!
    playerPuppet(c, { outfit: 'green', hat: 'feathers', x: 750, y: GROUND - 6, dir: 1, s: 0.56,
      nearArm: [34, -208, 62, -234], farArm: [-24, -196, -34, -148], lantern: [82, -236] });
    headless(c, { x: 874, y: GROUND - 6, dir: -1, s: 0.62, grip: 0.6, nearPts: [52, -252, 86, -274], farPts: [-18, -186, -24, -124] });
  },
};

/* What theatre.show wants, for second t of the three pictures. The lamp goes down between two of them. */
export function createRules(sharp = 1) {
  const done = [], plate = i => { if (done[i]) return done[i]; const e = document.createElement('canvas'); e.width = Math.round(CW * sharp); e.height = Math.round(CH * sharp); const c = e.getContext('2d'); c.scale(sharp, sharp); SCENES['r' + (i + 1)](c); return (done[i] = e); };
  return { length: EACH * COUNT, at(t) { const i = Math.min(COUNT - 1, Math.floor(t / EACH)), k = t - i * EACH; return { lamp: 0.04 + 0.96 * ss(0, 0.6, k) * (1 - ss(EACH - 0.45, EACH, k)), draw: c => c.drawImage(plate(i), 0, 0, CW, CH) }; } };
}
