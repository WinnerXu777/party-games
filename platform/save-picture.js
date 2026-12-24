/* "Save as picture": draws a title and a list of paragraphs onto a canvas in the page's own fonts and downloads it as a PNG.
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
  function save(opts) {
    draw(opts).toBlob(blob => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = (opts.file || "party-game") + ".png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, "image/png");
  }
  return { draw, save };
})();
