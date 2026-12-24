/* PartyPicture.podium({...}): the result of a game as a 1080 x 1350 card. platform/finish.js calls it; a game does not need to.

   "Save as picture": draws a title and a list of paragraphs onto a canvas in the page's own fonts and downloads it as a PNG.
   PartyPicture.save({ file, title, blocks: [{ head, body }], paper, ink, accent, font }) */
window.PartyPicture = (() => {
  "use strict";
  function wrap(ctx, text, width) {
    const lines = []; let line = "";
    // split on spaces, but keep each CJK character as its own word so Chinese text wraps too
    for (const word of String(text).match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+\s*|\s+/g) || []) {
      if (line && ctx.measureText(line + word).width > width) { lines.push(line.trimEnd()); line = word.trimStart(); } else line += word;
    }
    if (line.trim()) lines.push(line.trimEnd());
    return lines;
  }
  function draw({ title, blocks, paper = "#F8F1E3", ink = "#1C1917", accent = "#8A1C1C", font = "Georgia, serif" }) {
    const W = 1080, M = 72, c = document.createElement("canvas"), ctx = c.getContext("2d");
    const layout = paint => {
      let y = M;
      const text = (str, size, colour, weight, align) => {
        ctx.font = `${weight || 400} ${size}px ${font}`;
        for (const l of wrap(ctx, str, W - M * 2)) {
          y += size * 1.3;
          if (paint) { ctx.fillStyle = colour; ctx.textAlign = align || "left"; ctx.fillText(l, align === "center" ? W / 2 : M, y); }
        }
      };
      text(title, 68, ink, 800, "center");
      y += 28; if (paint) { ctx.fillStyle = ink; ctx.fillRect(M, y, W - M * 2, 4); }
      y += 24;
      blocks.forEach(b => { if (b.head) text(b.head, 30, accent, 700); if (b.body) text(b.body, 38, ink, 400); y += 36; });
      return y + M;
    };
    c.width = W; c.height = Math.max(1080, Math.ceil(layout(false)));
    ctx.fillStyle = paper; ctx.fillRect(0, 0, c.width, c.height);
    layout(true);
    return c;
  }
  /* A phone shows its own sheet (Photos, Messages, ...); a computer downloads the file. */
  function hand(canvas, file) {
    return new Promise(done => canvas.toBlob(async blob => {
      if (!blob) return done();
      const name = (file || "party-game") + ".png";
      try {
        const f = new File([blob], name, { type: "image/png" });
        if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return done(); }
      } catch (e) { if (e && e.name === "AbortError") return done(); }        // closed the sheet: that is an answer. Anything else: download instead
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000); done();
    }, "image/png"));
  }
  const save = opts => hand(draw(opts), opts.file);

  /* opts: { file, game, line, sub, blocks: [{ place, seats }], rest: [{ place, seat }], last: [seats], who(seat) -> { name, animal, color }, score(seat), awards: [{ seat, title, detail }], paper, ink, accent, onAccent, font } */
  function drawPodium(o) {
    const W = 1080, H = 1350, M = 64, c = document.createElement("canvas"), x = c.getContext("2d"); c.width = W; c.height = H;
    const fit = (str, size, weight, width) => { do { x.font = `${weight} ${size}px ${o.font}`; if (x.measureText(str).width <= width) return str; size -= 2; } while (size > 24); while (str.length > 2 && x.measureText(str + "…").width > width) str = str.slice(0, -1); return str + "…"; };
    const text = (str, cx, y, size, weight, width, colour, align) => { x.fillStyle = colour || o.ink; x.textAlign = align || "center"; const t = fit(String(str), size, weight, width); x.fillText(t, cx, y); };
    const box = (l, t, w, h, r) => { x.beginPath(); x.roundRect(l, t, w, h, r); };
    x.fillStyle = o.paper; x.fillRect(0, 0, W, H);
    text(o.game, W / 2, 92, 40, 600, W - 2 * M); text(o.line, W / 2, 178, 76, 800, W - 2 * M); if (o.sub) text(o.sub, W / 2, 230, 38, 500, W - 2 * M);
    /* the podium: second, first, third, then the others along the floor */
    const awards = o.awards.slice(0, 8), two = awards.length > 4, rows = two ? Math.ceil(awards.length / 2) : awards.length, rowH = 104, top = H - M - rows * rowH - (rows ? 20 : 0);
    const rest = o.rest, restH = rest.length ? 190 : 0, floor = Math.min(top - restH, 880), order = [1, 0, 2].filter(i => o.blocks[i]), weights = order.map(i => 1 + (o.blocks[i].seats.length - 1) * .4), sum = weights.reduce((a, b) => a + b, 0), gap = 14, full = Math.min(W - 2 * M, 330 * sum), left0 = (W - full) / 2;
    let left = left0; const room = floor - 270;
    order.forEach((i, k) => {
      const b = o.blocks[i], w = (full - gap * (order.length - 1)) * weights[k] / sum, bh = [Math.max(206, Math.min(236, room * .42)), Math.max(180, Math.min(190, room * .33)), 162][i], y = floor - bh, n = b.seats.length, h = Math.min([330, 280, 260][i], room - bh + 60, n > 1 ? 1.7 * w / n * 1.15 : 999), step = Math.min(w / n, h * .62);
      b.seats.forEach((s, j) => window.PGCrew.figure(x, o.who(s), left + w / 2 + (j - (n - 1) / 2) * step, y + 4, h, { mood: o.last.includes(s) ? "sulk" : i === 0 ? "cheer" : "calm", pose: i === 0 && !o.last.includes(s) ? "jump" : "stand" }));
      x.save(); if (i) { x.globalAlpha = .16; x.fillStyle = o.ink; } else x.fillStyle = o.accent; box(left, y, w, bh, [20, 20, 0, 0]); x.fill(); x.restore();
      const on = i ? o.ink : o.onAccent, sc = o.score(b.seats[0]); let ty = y + (b.place ? 64 : 24); if (b.place) text(b.place, left + w / 2, ty, 58, 800, w, on);
      text(b.seats.map(s => o.who(s).name).join(", "), left + w / 2, ty + 44, 36, 700, w - 24, on); if (sc && b.seats.every(s => o.score(s) === sc)) text(sc, left + w / 2, ty + 82, 30, 500, w - 24, on);
      left += w + gap;
    });
    x.save(); x.globalAlpha = .35; x.fillStyle = o.ink; x.fillRect(M, floor, W - 2 * M, 3); x.restore();
    rest.forEach((r, k) => { const w = (W - 2 * M) / rest.length, cx = M + w * (k + .5); window.PGCrew.figure(x, o.who(r.seat), cx, floor + 132, 118, { mood: o.last.includes(r.seat) ? "sulk" : "calm" }); text(r.place + ". " + o.who(r.seat).name + (o.score(r.seat) ? " · " + o.score(r.seat) : ""), cx, floor + 172, 28, 700, w - 10); });
    awards.forEach((a, k) => {
      const w = two ? (W - 2 * M - 16) / 2 : W - 2 * M, l = M + (two && k % 2 ? w + 16 : 0), y = top + 20 + (two ? k >> 1 : k) * rowH;
      x.save(); x.globalAlpha = .1; x.fillStyle = o.ink; box(l, y, w, rowH - 12, 18); x.fill(); x.restore();
      window.PGCrew.draw(x, o.who(a.seat), l + 50, y + 47, 28, { mood: "cheer" });
      text(a.title, l + 100, y + 42, two ? 30 : 34, 700, w - 120, o.ink, "left"); text(o.who(a.seat).name + (a.detail ? ": " + a.detail : ""), l + 100, y + 76, two ? 24 : 28, 400, w - 120, o.ink, "left");
    });
    return c;
  }
  const podium = async o => { if (document.fonts && document.fonts.ready) await document.fonts.ready; await hand(drawPodium(o), o.file); };
  return { draw, save, drawPodium, podium };
})();
