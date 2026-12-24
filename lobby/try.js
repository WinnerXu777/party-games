/* A ten-second try of an action game's one gesture, in the lobby: your own animal, one obstacle, no score.
     PGTry.has(gameId)                        // is there a try for this game?
     const stop = PGTry.start(canvas, gameId, who)     // who: { animal, color } from platform/crew.js. Returns stop().
     PGTry.word(gameId)                       // the one word to shout: "Push!"
     PGTry.how(gameId)                        // one line on the gesture
   These are toys that teach the thumb movement, not the games' own physics or rules. After ten seconds the scene starts again. */
(() => {
  "use strict";
  const KINDS = {
    bumpisland: ["push", "Push!", "Drag the way you want to go. A longer drag pushes harder."],
    minigolf: ["sling", "Putt!", "Pull back and let go. The ball goes the other way."],
    boomhill: ["lob", "Fire!", "Drag towards your target. A longer drag is more power."],
    breeze: ["breath", "Breathe!", "Tap to let go while the ring is gold."],
    skidway: ["steer", "Steer!", "Slide your thumb left and right. The road is icy."],
    glowpath: ["lanes", "Jump!", "Swipe to change lane. Tap to jump."],
    brolly: ["shade", "Dodge!", "Drag your umbrella under the falling things, away from the pots."],
    ridgeleap: ["hop", "Hop!", "Hold to hop higher and farther."],
    pennant: ["beat", "Tap!", "Tap as each line reaches the yellow bar."]
  };
  const INK = "#1B2333", W = 300, H = 300;
  function start(cv, id, who) {
    const kind = (KINDS[id] || [])[0], c = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; c.scale(dpr, dpr);
    let s, t0, last = performance.now(), raf = 0, drag = null, held = false;
    const reset = now => { t0 = now; drag = null; held = false; s = { x: 150, y: 230, vx: 0, vy: 0, t: 0, air: 0, z: 0, lane: 1, msg: "", msgT: 0, fly: null, obst: -40, ox: 150 }; if (kind === "sling" || kind === "lob") { s.x = 60; s.y = 236; } if (kind === "push") { s.x = 110; s.y = 180; s.bx = 200; s.by = 130; s.bvx = s.bvy = 0; } if (kind === "hop") { s.x = 60; s.y = 200; s.gap = 170; } };
    const say = m => { s.msg = m; s.msgT = 1; };
    const at = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    const down = e => { e.preventDefault(); if (cv.setPointerCapture) cv.setPointerCapture(e.pointerId); const p = at(e); drag = { from: p, to: p }; held = true;
      if (kind === "breath" && !s.fly) { const gold = Math.sin(s.t * 2.2) > .9; s.fly = { y: 130 + aim(), k: 0 }; say(gold ? "✓" : "…"); }
      if (kind === "beat") { const d = Math.abs(((s.t * 1.6) % 1) - 0); say(Math.min(d, 1 - d) < .16 ? "✓" : "…"); } };
    const move = e => { if (!drag) return; drag.to = at(e); if (kind === "steer" || kind === "shade") s.ox = drag.to.x; };
    const up = e => {
      if (!drag) return; const p = at(e), dx = p.x - drag.from.x, dy = p.y - drag.from.y, len = Math.hypot(dx, dy); held = false; drag = null;
      if (kind === "push" && len > 12 && Math.hypot(s.vx, s.vy) < 25) { s.vx = dx * 2.4; s.vy = dy * 2.4; }
      if (kind === "sling" && len > 12 && Math.hypot(s.vx, s.vy) < 8) { s.vx = -dx * 3; s.vy = -dy * 3; }
      if (kind === "lob" && len > 12 && !s.fly) s.fly = { x: s.x, y: s.y - 14, vx: dx * 2.2, vy: dy * 2.2 };
      if (kind === "lanes") { if (Math.abs(dx) > 30) s.lane = Math.max(0, Math.min(2, s.lane + Math.sign(dx))); else if (!s.air) s.air = 1; }
      if (kind === "hop" && !s.air) { s.air = .001; s.jump = Math.min(1, s.charge || 0); s.charge = 0; }
    };
    const aim = () => Math.sin(s.t * 2.2) * 34;                      // the archer breathes: the sight rises, falls and rests
    cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    const key = e => { const k = e.key; if (!/^(Arrow(Left|Right|Up)| |Enter)$/.test(k) || document.activeElement !== cv) return; e.preventDefault(); const dx = k === "ArrowLeft" ? -40 : k === "ArrowRight" ? 40 : 0;
      if (kind === "steer" || kind === "shade") s.ox = Math.max(30, Math.min(270, s.ox + dx)); else { const r = cv.getBoundingClientRect(), pt = (x, y) => ({ clientX: r.left + x * r.width / W, clientY: r.top + y * r.height / H, preventDefault() {} }); down(pt(150, 150)); up(pt(150 + (kind === "sling" ? -dx - 30 : dx + (kind === "lanes" ? 0 : 40)), 150 - (/push|sling|lob/.test(kind) ? (kind === "sling" ? -30 : 40) : 0))); } };
    cv.addEventListener("keydown", key);
    const dot = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    const box = (x, y, w, h, f, r) => { c.fillStyle = f; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r || 6) : c.rect(x, y, w, h); c.fill(); };
    const me = (x, y, r, mood) => window.PGCrew ? PGCrew.draw(c, who, x, y, r, { mood: mood || "calm" }) : dot(x, y, r, who.color);
    const line = (x1, y1, x2, y2, col, w) => { c.strokeStyle = col; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    function frame(now) {
      const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; if (now - t0 > 10000) reset(now); s.t += dt; s.msgT = Math.max(0, s.msgT - dt); c.clearRect(0, 0, W, H);
      if (kind === "push") {
        box(0, 0, W, H, "#4FA8D8", 0); dot(150, 150, 122, "#EAF7FF");
        for (const k of ["", "b"]) { const X = k ? "bx" : "x", Y = k ? "by" : "y", VX = k ? "bvx" : "vx", VY = k ? "bvy" : "vy"; s[X] += s[VX] * dt; s[Y] += s[VY] * dt; const f = Math.pow(.35, dt); s[VX] *= f; s[VY] *= f; }
        const dx = s.bx - s.x, dy = s.by - s.y, d = Math.hypot(dx, dy); if (d < 40 && d > 0) { const n = ((s.vx - s.bvx) * dx + (s.vy - s.bvy) * dy) / d; if (n > 0) { s.vx -= n * dx / d; s.vy -= n * dy / d; s.bvx += n * dx / d * 1.3; s.bvy += n * dy / d * 1.3; say("Boing!"); } }
        if (Math.hypot(s.x - 150, s.y - 150) > 134) { s.x = 110; s.y = 180; s.vx = s.vy = 0; say("Splash!"); }
        if (Math.hypot(s.bx - 150, s.by - 150) > 134) { s.bx = 200; s.by = 130; s.bvx = s.bvy = 0; say("✓"); }
        dot(s.bx, s.by, 20, "#C9CEDA"); me(s.x, s.y, 20, held ? "cheer" : "calm"); if (drag) line(s.x, s.y, s.x + drag.to.x - drag.from.x, s.y + drag.to.y - drag.from.y, INK, 4);
      } else if (kind === "sling") {
        box(0, 0, W, H, "#4C9A5B", 0); box(140, 110, 16, 130, "#8A5A34"); dot(240, 70, 14, "#14361F"); line(240, 70, 240, 34, "#fff", 3); box(240, 34, 22, 14, "#E5484D", 2);
        s.x += s.vx * dt; if (s.x > 134 && s.x < 162 && s.y > 104 && s.y < 246) { s.x -= s.vx * dt; s.vx = -s.vx * .8; } s.y += s.vy * dt; if (s.x < 12 || s.x > W - 12) s.vx = -s.vx; if (s.y < 12 || s.y > H - 12) s.vy = -s.vy; const f = Math.pow(.3, dt); s.vx *= f; s.vy *= f;
        if (Math.hypot(s.x - 240, s.y - 70) < 16 && Math.hypot(s.vx, s.vy) < 160) { say("✓"); s.x = 60; s.y = 236; s.vx = s.vy = 0; }
        if (drag) line(s.x, s.y, s.x - (drag.to.x - drag.from.x), s.y - (drag.to.y - drag.from.y), "#fff", 3); me(s.x, s.y, 14);
      } else if (kind === "lob") {
        box(0, 0, W, H, "#9ED3F2", 0); c.fillStyle = "#6E9B4E"; c.beginPath(); c.moveTo(0, 250); c.lineTo(100, 250); c.quadraticCurveTo(150, 120, 200, 250); c.lineTo(300, 250); c.lineTo(300, 300); c.lineTo(0, 300); c.fill();
        dot(250, 236, 14, "#2B2033"); me(s.x, 236, 16);
        if (s.fly) { const f = s.fly; f.vy += 260 * dt; f.x += f.vx * dt; f.y += f.vy * dt; const hill = f.x > 100 && f.x < 200 ? 250 - 65 * Math.sin((f.x - 100) / 100 * Math.PI) : 250; if (Math.hypot(f.x - 250, f.y - 236) < 20) { say("Boom!"); s.fly = null; } else if (f.y > hill || f.x > W || f.x < 0) s.fly = null; else dot(f.x, f.y, 7, INK); }
        if (drag) line(s.x, 222, s.x + (drag.to.x - drag.from.x) * .7, 222 + (drag.to.y - drag.from.y) * .7, INK, 4);
      } else if (kind === "breath") {
        box(0, 0, W, H, "#BFE3B4", 0); [44, 30, 16].forEach((r, i) => dot(150, 130, r, ["#fff", "#3E9BF3", "#F6C318"][i]));
        const y = 130 + aim(), gold = Math.sin(s.t * 2.2) > .9;
        if (s.fly) { s.fly.k += dt * 2; dot(150, s.fly.y, 6, INK); if (s.fly.k > 2) s.fly = null; }
        c.strokeStyle = gold ? "#D99A00" : INK; c.lineWidth = gold ? 6 : 3; c.beginPath(); c.arc(150, y, 15, 0, 7); c.stroke(); line(150, y - 24, 150, y + 24, c.strokeStyle, 2); line(126, y, 174, y, c.strokeStyle, 2);
        me(70, 250 + Math.sin(s.t * 2.2) * 4, 30);
      } else if (kind === "steer") {
        box(0, 0, W, H, "#7FA6BF", 0); box(40, 0, 220, H, "#DDEBF3", 0);
        s.vx += ((s.ox - s.x) * 14 - s.vx * 3) * dt; s.x = Math.max(56, Math.min(244, s.x + s.vx * dt)); s.obst += 150 * dt; if (s.obst > 330) { s.obst = -30; s.cone = 70 + Math.random() * 160; }
        for (let y = (s.t * 150) % 60 - 60; y < H; y += 60) box(147, y, 6, 30, "#9DB8CC", 2);
        const cx = s.cone || 150; if (Math.abs(cx - s.x) < 30 && Math.abs(s.obst - 230) < 24) say("Bump!"); c.fillStyle = "#FF9430"; c.beginPath(); c.moveTo(cx, s.obst - 16); c.lineTo(cx + 14, s.obst + 14); c.lineTo(cx - 14, s.obst + 14); c.fill();
        box(s.x - 19, 212, 38, 50, who.color, 10); me(s.x, 232, 15);
      } else if (kind === "lanes") {
        box(0, 0, W, H, "#1D1527", 0); [75, 150, 225].forEach(x => box(x - 32, 0, 64, H, "#33294A", 0));
        s.x += ([75, 150, 225][s.lane] - s.x) * Math.min(1, dt * 14); if (s.air) { s.air += dt / .7; if (s.air >= 2) s.air = 0; } const z = s.air ? Math.sin((s.air - 1) * Math.PI) * 44 : 0;
        s.obst += 140 * dt; if (s.obst > 330) { s.obst = -30; s.rock = Math.floor(Math.random() * 3); }
        const rl = s.rock == null ? 1 : s.rock; if (rl === s.lane && Math.abs(s.obst - 230) < 22 && z < 16) say("Bump!"); dot([75, 150, 225][rl], s.obst, 20, "#8F98AB");
        dot(s.x, 252, 14, "#00000055"); me(s.x, 232 - z, 20, z ? "cheer" : "calm");
      } else if (kind === "shade") {
        box(0, 0, W, H, "#5F7390", 0); box(0, 262, W, 38, "#3A4356", 0); s.x += Math.max(-220 * dt, Math.min(220 * dt, s.ox - s.x)); s.obst += 120 * dt; if (s.obst > 300) { s.obst = -20; s.drop = 40 + Math.random() * 220; }
        const hx = s.drop || 150; if (Math.abs(hx - s.x) < 36 && Math.abs(s.obst - 196) < 6) { say("✓"); s.obst = -20; s.drop = 40 + Math.random() * 220; } dot(hx, s.obst, 9, "#EAF7FF");
        me(s.x, 244, 18); line(s.x, 232, s.x, 198, INK, 4); c.fillStyle = who.color; c.beginPath(); c.arc(s.x, 204, 36, Math.PI, 0); c.fill();
      } else if (kind === "hop") {
        box(0, 0, W, H, "#BDE3FF", 0); if (held) s.charge = Math.min(1, (s.charge || 0) + dt / .35);
        let y = 200; if (s.air) { s.air += dt / .7; const k = Math.min(1, s.air); s.x = 60 + k * (70 + 130 * s.jump); y -= Math.sin(k * Math.PI) * (30 + 70 * s.jump); if (s.air >= 1.4) { const ok = s.x > s.gap - 8 && s.x < s.gap + 70; say(ok ? "✓" : "Oops!"); s.air = 0; s.x = 60; if (ok) s.gap = 140 + Math.random() * 60; } else if (s.air > 1 && !(s.x > s.gap - 8 && s.x < s.gap + 70)) y += (s.air - 1) * 160; }
        box(20, 216, 80, 40, "#6E9B4E", 10); box(s.gap, 216, 62, 40, "#6E9B4E", 10); me(s.x, y, 17, s.air ? "cheer" : "calm"); if (held) box(20, 270, 120 * s.charge, 10, "#F6C318", 4);
      } else if (kind === "beat") {
        box(0, 0, W, H, "#C9734A", 0); for (let i = 0; i < 4; i++) { const k = (i + (s.t * 1.6) % 1) / 4; box(60, 40 + k * 4 * 45, 180, 6, "#fff", 2); } box(50, 217, 200, 12, "#F6C318", 4); me(150, 258 - Math.abs(Math.sin(s.t * 1.6 * Math.PI)) * 10, 24, s.msg === "✓" && s.msgT ? "cheer" : "calm");
      }
      c.fillStyle = INK; box(10, 10, 280, 6, "#00000033", 3); box(10, 10, 280 * Math.max(0, 1 - (now - t0) / 10000), 6, "#fff", 3);
      if (s.msgT > 0) { c.font = "700 30px system-ui, sans-serif"; c.textAlign = "center"; c.lineWidth = 5; c.strokeStyle = "#fff"; c.strokeText(s.msg, 150, 60); c.fillStyle = INK; c.fillText(s.msg, 150, 60); }
      raf = requestAnimationFrame(frame);
    }
    reset(last); raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up); cv.removeEventListener("keydown", key); };
  }
  window.PGTry = { has: id => !!KINDS[id], word: id => (KINDS[id] || [])[1] || "", how: id => (KINDS[id] || [])[2] || "", start };
})();
