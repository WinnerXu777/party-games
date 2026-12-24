/* One puzzle a day, the same on every phone, for the solo puzzles (Calculate 24, Circuit Out): the date gives the seed, this phone remembers which days were solved,
   and the result picture shows the time or the moves but never the solution. Word Ladder has a daily of its own. */
window.PGDaily = (() => {
  "use strict";
  const key = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const seed = k => [...(k || key())].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 7);
  const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const all = game => { try { return JSON.parse(localStorage.getItem("pg_daily_" + game)) || {}; } catch (e) { return {}; } };
  function record(game, result, k) { const d = all(game); k = k || key(); if (d[k]) return; d[k] = result; try { localStorage.setItem("pg_daily_" + game, JSON.stringify(d)); } catch (e) {} }
  const week = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  /* seven days, today last: filled when solved */
  function row(game) {
    const d = all(game);
    return `<div role="list" aria-label="Last seven days" style="display:flex;justify-content:center;gap:6px;margin:8px 0">${week().map(day => { const done = d[key(day)];
      return `<span role="listitem" aria-label="${key(day)}: ${done ? "solved" : "not solved"}" style="width:34px;height:34px;border-radius:9px;display:grid;place-items:center;font:700 13px system-ui,sans-serif;border:2px solid currentColor;${done ? "background:#2fbf71;color:#fff;border-color:#2fbf71" : "opacity:.55"}">${done ? "✓" : day.getDate()}</span>`; }).join("")}</div>`;
  }
  async function picture(game, title) {
    const d = all(game), k = key(), script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    if (!window.PartyPicture) await script("../../platform/save-picture.js");
    window.PartyPicture.save({ file: game + "-" + k + ".png", title, blocks: [{ head: "Daily puzzle " + k, body: d[k] || "Not solved yet" }, { head: "Last seven days", body: week().map(x => (d[key(x)] ? "■" : "□")).join(" ") }] });
  }
  return { key, seed, rng, record, row, picture, result: game => all(game)[key()] || null };
})();
