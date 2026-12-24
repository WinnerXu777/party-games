/* The shared ending: a podium the players' animals hop onto, one award each, "Play again" in one tap, and a picture to keep.
   Also keeps room under the pinned button row (.pg-act in ui.css) on every page that loads it.

     <script src="../../platform/finish.js"></script>          after transport.js, room-shell.js, crew.js and music.js

     if (v.phase === "over") { PGFinish.show($("#end"), { game, score: seat => v.scores[seat] + " points" }); return; }

   `game` is what createLocal() or RoomShell.boot() gave the page. In a room everything else comes from the server; on one phone show() asks the engine itself
   (ranking and awards). Call it on every redraw: it carries on where it was and never plays twice. The rest is optional:

     title      "Vault opened"                       a line above the podium (default "Final standings")
     score      seat => "1,200 points"               under each name
     again      () => { ... }                        one phone: what Play again does (default game.restart()). Not used in a room
     setup      () => { ... }                        one phone: adds a "Change players" button
     details    "<table>…</table>"                   the game's own full result, folded under "All the numbers"
     together   { won: true, line: "13 of 25" }      a co-op or solo game: everybody on one block, cheering or not. No places
     ranking, awards                                 for a page that does not keep a createLocal() game: [[2], [0, 3], [1]] and [{ seat, title, detail }]
     quiet      true                                 no drum roll and no cheer (the page plays its own)

     PGFinish.hide()                                 the page went back to its setup screen by another way
     PGFinish.showing()                              is the ending on the screen?

   Colours come from the game: set any of these on the element or on :root (defaults are mixed from the text colour).
     --fin-accent  --fin-on-accent       the winner's block and the big button
     --fin-block   --fin-on-block        the other blocks
     --fin-card    --fin-line            awards and lists
     --fin-paper                         the background of the saved picture

   pickAwards() and podium() are plain functions, used by the server too. Checked in tools/test-finish.js (Node) and tools/finish-ui.js (browser). */
(function (root) {
  "use strict";
  const T = (s, v) => root.PGLang ? root.PGLang.t(s, v) : String(s).replace(/\{([a-zA-Z]+)\}/g, (m, k) => (v && k in v ? v[k] : m));

  /* At most one award for each player, and as many players with one as possible. The engine lists everything that was truly earned, best first; one player may be on the
     list several times and so may one title. Nobody gets an award that is not on the list, and no title is given twice. */
  function pickAwards(list, n) {
    const text = (s, max) => (typeof s === "string" ? s.trim().slice(0, max) : ""), all = [];
    (Array.isArray(list) ? list : []).slice(0, 200).forEach(a => {
      if (!a || !Number.isInteger(a.seat) || a.seat < 0 || a.seat >= n || !text(a.title, 60)) return;
      const x = { seat: a.seat, title: text(a.title, 60), detail: text(a.detail, 120) };
      if (a.vars && typeof a.vars === "object") { x.vars = {}; Object.keys(a.vars).slice(0, 8).forEach(k => { if (["string", "number"].includes(typeof a.vars[k])) x.vars[k] = a.vars[k]; }); }
      all.push(x);
    });
    const given = new Map();                                                // title -> award
    const place = (seat, seen) => all.some(a => {
      if (a.seat !== seat || seen.has(a.title)) return false; seen.add(a.title);
      const holder = given.get(a.title);
      if (!holder || place(holder.seat, seen)) { given.set(a.title, a); return true; }
      return false;
    });
    [...new Set(all.map(a => a.seat))].forEach(seat => place(seat, new Set()));
    return all.filter(a => given.get(a.title) === a);
  }
  /* Who stands where: up to three blocks, and everybody else on the floor. Places are shared by ties: 1, 1, 3. */
  function podium(groups) {
    const blocks = [], rest = []; let place = 1;
    (groups || []).forEach((g, i) => { if (i < 3) blocks.push({ place, seats: g.slice() }); else g.forEach(seat => rest.push({ place, seat })); place += g.length; });
    const last = groups && groups.length > 1 ? groups[groups.length - 1].slice() : [];
    return { blocks, rest, last };                                          // last: the seats that sulk. Nobody does when everyone tied
  }
  const pure = { pickAwards, podium };
  if (typeof document === "undefined") { if (typeof module !== "undefined" && module.exports) module.exports = pure; return; }

  const here = document.currentScript && document.currentScript.src;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = () => (root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches) || (document.body && document.body.classList.contains("reduced-motion"));
  if (root.PGLang && root.PGLang.add) root.PGLang.add({ "Final standings": "最终名次", "{name} wins!": "{name} 获胜！", "{names} share first place": "{names} 并列第一", "Everybody ties for first place": "所有人并列第一", "You did it!": "你们成功了！", "Not this time": "这次没成功",
    "Play again": "再来一局", "Another game": "换个游戏", "Save picture": "保存图片", "Change players": "更换玩家", "All the numbers": "全部数据", 
    "Running total": "累计总分", "{n} points": "{n} 分", "Awards": "奖项", "Place {n}": "第 {n} 名", " and ": "和", "Leave": "离开" });

  const css = `.pg-fin{--fa:var(--fin-accent,#ffd34d);--fo:var(--fin-on-accent,#1d1604);--fb:var(--fin-block,color-mix(in srgb,currentColor 16%,transparent));--fc:var(--fin-card,color-mix(in srgb,currentColor 7%,transparent));--fl:var(--fin-line,color-mix(in srgb,currentColor 24%,transparent));--el:0ms;text-align:center;max-width:520px;margin:0 auto;padding:0 0 8px;color:inherit}
.pg-fin *{box-sizing:border-box}.pg-fin h2{margin:0;font:inherit;font-size:15px;font-weight:600;letter-spacing:0;opacity:.78;color:inherit;text-transform:none}.pg-fin .pgf-win{margin:2px 0 6px;font:inherit;font-size:clamp(24px,7.4vw,34px);font-weight:800;line-height:1.12;overflow-wrap:anywhere;color:inherit}
.pgf-stage{display:flex;align-items:flex-end;justify-content:center;gap:6px;padding:26px 2px 0}.pgf-col{position:relative;flex:1 1 0;min-width:0;max-width:150px;display:flex;flex-direction:column;align-items:center}
.pgf-figs{display:flex;justify-content:center;align-items:flex-end;position:relative;z-index:1;margin-bottom:-3px}.pgf-fig{position:relative;display:block;line-height:0;margin:0 -5px;transform-origin:50% 100%;animation:pgf-hop .62s cubic-bezier(.3,.7,.4,1) both;animation-delay:calc(var(--d) - var(--el))}
.pgf-fig>i{display:block}.pgf-first .pgf-fig>i{animation:pgf-joy .5s ease-in-out infinite alternate;animation-delay:calc(var(--d) + .62s - var(--el))}
.pgf-block{position:relative;z-index:2;width:100%;border-radius:10px 10px 0 0;padding:7px 6px 6px;background:var(--fb);color:var(--fin-on-block,inherit);border:1px solid var(--fl);border-bottom:0;display:flex;flex-direction:column;align-items:center;overflow:hidden}
.pgf-first .pgf-block{background:var(--fa);color:var(--fo);border-color:transparent}.pgf-block b{font-size:24px;line-height:1;font-weight:800}.pgf-floor{padding:4px 2px 6px;width:100%}
.pgf-nm,.pgf-sc{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pgf-nm{font-size:14px;font-weight:700;line-height:1.35}.pgf-sc{font-size:13px;line-height:1.3;opacity:.85;font-variant-numeric:tabular-nums}
.pgf-txt{animation:pgf-in .3s ease-out both;animation-delay:calc(var(--d) + .4s - var(--el));max-width:100%}
.pgf-rest{display:flex;justify-content:center;gap:4px;padding-top:12px;border-top:1px solid var(--fl)}.pgf-rest .pgf-col{max-width:92px}
.pgf-pat{position:absolute;z-index:3;left:-52%;top:-12%;width:112%;pointer-events:none;transform-origin:0 100%;animation:pgf-show .3s both,pgf-pat .46s ease-in-out infinite alternate;animation-delay:calc(4.1s - var(--el))}.pgf-pat.r{left:auto;right:-52%;transform-origin:100% 100%;animation-name:pgf-show,pgf-pat-r}
.pgf-later{animation:pgf-in .4s ease-out both;animation-delay:calc(var(--d) - var(--el))}
.pgf-aw{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:6px;text-align:left}.pgf-aw li{display:grid;grid-template-columns:42px 1fr;gap:10px;align-items:center;padding:7px 12px 7px 9px;border-radius:12px;background:var(--fc);border:1px solid var(--fl);min-height:52px}
.pgf-aw b{display:block;font-size:16px;line-height:1.25;font-weight:700}.pgf-aw span{display:block;font-size:14px;line-height:1.3;opacity:.85;overflow-wrap:anywhere}.pgf-aw .pgc-svg{display:block}
.pgf-tot{width:100%;margin-top:14px;border-collapse:collapse;text-align:left;font-size:15px}.pgf-tot caption{text-align:left;font-size:14px;opacity:.78;padding-bottom:4px}.pgf-tot td{padding:7px 4px;border-top:1px solid var(--fl)}.pgf-tot td:last-child{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}.pgf-tot .me{font-weight:700}
.pg-fin details{margin-top:12px;text-align:left;border:1px solid var(--fl);border-radius:12px;padding:0 12px}.pg-fin summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600;font-size:15px}.pg-fin details[open]{padding-bottom:12px}
.pgf-more{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}.pg-fin .pgf-b,.pg-act .pgf-b{font:inherit;font-size:15px;font-weight:700;letter-spacing:0;text-transform:none;text-decoration:none;color:inherit;background:var(--fc);border:1px solid var(--fl);border-radius:14px;min-height:44px;padding:0 16px;margin:0;width:auto;box-shadow:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center}
.pg-fin .pg-act .pgf-b{min-height:52px;flex:0 1 auto;background:var(--fin-solid,#26262e);color:#fff;border-color:rgba(255,255,255,.35);box-shadow:0 8px 22px rgba(0,0,0,.35)}.pg-fin .pg-act .pgf-go{flex:1 1 0;background:var(--fa);color:var(--fo);border-color:transparent;font-size:18px}.pg-fin .pg-act .pgf-go[aria-pressed=true]{background:var(--fin-solid,#26262e);color:#fff;border:2px solid var(--fa)}
.pg-fin button:focus-visible,.pg-fin a:focus-visible,.pg-fin summary:focus-visible{outline:3px solid var(--fa);outline-offset:2px}.pgf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@keyframes pgf-hop{0%{transform:translateY(70%) scale(.8);opacity:0}25%{opacity:1}60%{transform:translateY(-24%) scale(1.02,.98)}82%{transform:translateY(0) scale(1.1,.86)}100%{transform:none}}
@keyframes pgf-joy{to{transform:translateY(-9px)}}@keyframes pgf-in{from{opacity:0;transform:translateY(10px)}}@keyframes pgf-show{from{opacity:0}}@keyframes pgf-pat{from{transform:rotate(-9deg)}to{transform:rotate(7deg)}}@keyframes pgf-pat-r{from{transform:rotate(9deg)}to{transform:rotate(-7deg)}}
@media (max-height:700px){.pgf-stage{padding-top:20px}.pgf-aw{margin-top:10px}}
@media (orientation:landscape) and (max-height:520px){.pg-fin{max-width:none;padding-right:calc(50% + 8px)}}`;
  function addCss() { if (document.getElementById("pg-fin-css")) return; const st = document.createElement("style"); st.id = "pg-fin-css"; st.textContent = css; document.head.appendChild(st); }

  /* ---------- the pinned button row: the page keeps as much room under its last line as the row is high ---------- */
  let asked = false;
  function measure() { asked = false; let h = 0; document.querySelectorAll(".pg-act").forEach(r => { if (r.getClientRects().length) h = Math.max(h, r.offsetHeight); }); const v = h + "px", st = document.documentElement.style; if (st.getPropertyValue("--pg-act-pad") !== v) st.setProperty("--pg-act-pad", v); }
  const ask = () => { if (!asked) { asked = true; root.requestAnimationFrame(measure); } };
  const watch = () => { new root.MutationObserver(ask).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden"] }); root.addEventListener("resize", ask); measure(); };
  if (document.body) watch(); else document.addEventListener("DOMContentLoaded", watch);

  /* ---------- the ending ---------- */
  const AT = { rest: 200, third: 700, second: 1700, roll: 2000, first: 3300, award: 4300 }, SKEY = "party-games.finish";
  let cur = null, first = true, picture = null;                              // cur: the ending on the screen { key, t0, el, timers, o }
  const who = seat => (root.PGCrew && root.PGCrew.at(seat)) || { name: "Player " + (seat + 1), animal: "fox", color: "#EE4F3C" };
  const names = list => { const n = list.map(s => who(s).name); return n.length < 2 ? n.join("") : n.slice(0, -1).join(", ") + T(" and ") + n[n.length - 1]; };
  const snapOf = o => (o.game && o.game.isRoom && o.game.room ? o.game.room.snapshot : null);
  const elapsed = c => (c.skipped ? 99999 : Math.round(root.performance.now() - c.t0));

  function data(o) {
    const snap = snapOf(o), g = o.game, res = (snap && snap.result) || {};
    let ranking = o.ranking || res.ranking || null, awards = o.awards || res.awards || null;
    if (!snap && g && g.engine) { try { if (!ranking && g.engine.ranking) ranking = g.engine.ranking(g.state); if (!awards && g.engine.awards) awards = g.engine.awards(g.state); } catch (e) { console.error(e); } }
    const n = snap ? snap.players.length : g && g.names ? g.names.length : ranking ? ranking.reduce((a, x) => a + x.length, 0) : 1;
    if (o.together || !ranking) ranking = [Array.from({ length: n }, (_, i) => i)];
    return { snap, n, ranking, awards: pickAwards(awards, n), pod: podium(ranking), score: seat => { try { const s = o.score ? o.score(seat) : ""; return s == null ? "" : String(s); } catch (e) { return ""; } } };
  }
  function winLine(o, d) {
    if (o.together) return T(o.together.won ? "You did it!" : "Not this time");
    const w = d.ranking[0]; return w.length === d.n && d.n > 1 ? T("Everybody ties for first place") : w.length > 1 ? T("{names} share first place", { names: names(w) }) : T("{name} wins!", { name: who(w[0]).name });
  }
  const PAT = (color, right) => `<svg class="pgf-pat${right ? " r" : ""}" viewBox="0 0 96 48" aria-hidden="true"><g${right ? ' transform="translate(96 0) scale(-1 1)"' : ""} stroke="#2B2033" stroke-width="3.5" stroke-linejoin="round"><path d="M2 34C16 12 38 4 62 12l-5 14C40 21 24 26 12 44z" fill="${esc(color)}"/><path d="M56 8c10-7 26-4 32 6 3 6-1 9-5 8 1 5-4 7-8 4-1 5-7 5-9 1-9 3-17-12-10-19z" fill="${esc(color)}"/></g></svg>`;
  function stage(o, d) {
    const { blocks, rest, last } = d.pod, won = o.together ? !!o.together.won : true, sulker = last.length ? last[last.length - 1] : -1;
    const mood = (seat, i) => (o.together ? (won ? "cheer" : "sulk") : i === 0 ? "cheer" : last.includes(seat) ? "sulk" : "calm");
    const order = [1, 0, 2].filter(i => blocks[i]), floor1 = rest.length === 1, line = order.flatMap(i => blocks[i].seats).concat(floor1 ? rest.map(r => r.seat) : []), row = floor1 ? line : rest.length ? rest.map(r => r.seat) : line;
    const at = row.indexOf(sulker), friend = at > 0 ? row[at - 1] : at === 0 && row.length > 1 ? row[1] : -1;       // the neighbour who pats the one in last place
    const fig = (seat, size, i, delay) => `<span class="pgf-fig" style="--d:${delay}ms"><i>${root.PGCrew ? root.PGCrew.figureSvg(who(seat), { size, mood: mood(seat, i), pose: i === 0 && won ? "jump" : "stand" }) : ""}</i>${seat === sulker && friend >= 0 ? PAT(who(friend).color, at === 0) : ""}</span>`;
    const label = (seat, delay) => `<span class="pgf-txt" style="--d:${delay}ms"><span class="pgf-nm">${esc(who(seat).name)}</span>${d.score(seat) ? `<span class="pgf-sc">${esc(d.score(seat))}</span>` : ""}</span>`;
    const pad = [blocks.slice(1).some(b => b.seats.length > 1) ? 44 : 22, 8, 0], when = [AT.first, AT.second, AT.third], alone = blocks.length === 1;
    const col = i => { const b = blocks[i], k = b.seats.length, size = k === 1 ? (i ? 88 : 104) : k === 2 ? 76 : k <= 4 ? 60 : 50, dl = alone ? 500 : when[i];
      const same = k > 1 && b.seats.every(s => d.score(s) === d.score(b.seats[0]));                              // tied players on one block: their names on one line, their score once
      return `<div class="pgf-col${i === 0 ? " pgf-first" : ""}" style="flex-grow:${1 + (k - 1) * .4};${k > 1 ? "max-width:none" : ""}"><div class="pgf-figs">${b.seats.map((s, j) => fig(s, size, i, dl + j * 90)).join("")}</div>
        <div class="pgf-block" style="padding-bottom:${6 + pad[i]}px">${o.together ? "" : `<b>${b.place}</b>`}${k === 1 ? label(b.seats[0], dl) : `<span class="pgf-txt" style="--d:${dl}ms"><span class="pgf-nm" style="white-space:normal">${esc(b.seats.map(s => who(s).name).join(", "))}</span>${same && d.score(b.seats[0]) && !o.together ? `<span class="pgf-sc">${esc(d.score(b.seats[0]))}</span>` : ""}</span>`}${o.together && o.together.line ? `<span class="pgf-sc" style="white-space:normal;font-size:15px">${esc(o.together.line)}</span>` : ""}</div></div>`; };
    const ground = (r, size, k) => `<div class="pgf-col"><div class="pgf-figs">${fig(r.seat, size, 3, AT.rest + k * 110)}</div><div class="pgf-floor"><span class="pgf-txt" style="--d:${AT.rest}ms"><span class="pgf-nm">${r.place}. ${esc(who(r.seat).name)}</span>${d.score(r.seat) ? `<span class="pgf-sc">${esc(d.score(r.seat))}</span>` : ""}</span></div></div>`;
    return `<div class="pgf-stage" aria-hidden="true">${order.map(col).join("")}${floor1 ? ground(rest[0], 78, 0) : ""}</div>${rest.length > 1 ? `<div class="pgf-rest" aria-hidden="true">${rest.map((r, k) => ground(r, 62, rest.length - 1 - k)).join("")}</div>` : ""}`;
  }
  function spoken(o, d) {                                                    // the same result for a screen reader, in reading order
    if (o.together) return "";
    return `<ol class="pgf-sr">${d.pod.blocks.flatMap(b => b.seats.map(seat => ({ place: b.place, seat }))).concat(d.pod.rest).map(r => `<li>${esc(T("Place {n}", { n: r.place }))}: ${esc(who(r.seat).name)} ${esc(d.score(r.seat))}</li>`).join("")}</ol>`;
  }
  const num = x => String(Math.round(x * 10) / 10);
  function totals(d) {
    const sr = d.snap && d.snap.series; if (!sr || !sr.played) return "";
    const rows = d.snap.players.map((p, i) => ({ i, t: sr.scores[i] || 0 })).sort((a, b) => b.t - a.t || a.i - b.i);
    return `<table class="pgf-tot pgf-later" style="--d:${AT.award}ms"><caption>${esc(T("Running total"))} · ${esc(T("Game {i}/{t}", { i: sr.played, t: sr.total }))}</caption><tbody>${rows.map(r => `<tr${r.i === d.snap.you ? ' class="me"' : ""}><td>${esc(who(r.i).name)}</td><td>${num(r.t)}</td></tr>`).join("")}</tbody></table>`;
  }
  /* the pinned row, and the smaller buttons under the awards */
  function actions(o, d) {
    const s = d.snap, b = (id, label, go, extra) => `<button type="button" class="pgf-b${go ? " pgf-go" : ""}" ${id} ${extra || ""}>${esc(T(label))}</button>`;
    if (!s) return b('data-fin="again"', "Play again", true) + `<a class="pgf-b" href="../../">${esc(T("Another game"))}</a>`;
    return root.RoomShell.endRow(s);                                          // in a room the shell knows who may do what: Play again, I'm in, Next game
  }
  function more(o, d) {
    const b = (attr, label) => `<button type="button" class="pgf-b" ${attr}>${esc(T(label))}</button>`;
    return b('data-fin="save"', "Save picture") + (!d.snap && o.setup ? b('data-fin="setup"', "Change players") : "") + (d.snap ? b('data-rs="leave"', "Leave") : "");
  }

  function show(mount, o) {
    if (!mount) return; o = o || {}; addCss(); wantPicture();
    const d = data(o), snap = d.snap, g = o.game, sig = JSON.stringify([d.ranking, d.awards, o.title || "", o.together || 0, Array.from({ length: d.n }, (_, i) => [who(i), d.score(i)]), o.details || "", root.PGLang ? root.PGLang.get() : "en", (snap && snap.series && snap.series.scores) || 0]);
    const key = snap ? snap.code + ":" + snap.game : JSON.stringify([document.title, g && g.names, d.ranking, d.awards]);
    const now = root.performance.now(), same = cur && cur.key === key && (snap || now - cur.seen < 1500);           // the page redrew itself: carry on from here
    if (!same) {
      stop(); let before = ""; try { before = root.sessionStorage.getItem(SKEY); root.sessionStorage.setItem(SKEY, key); } catch (e) {}
      cur = { key, t0: now, seen: now, skipped: reduced() || (before === key && (first || !!snap)), timers: [], el: null, sig: "" };
      if (!cur.skipped) play(cur, o, d); else if (first && before !== key && !o.quiet) sound(() => root.PGMusic.sfx.win());
      cur.beat = root.setInterval(() => { if (cur && cur.el && cur.el.getClientRects().length) cur.seen = root.performance.now(); }, 400);
    }
    first = false; cur.o = o; cur.d = d; cur.seen = now;
    if (cur.el && cur.el.isConnected && cur.el.parentNode === mount && cur.sig === sig) { paintActions(); return; }
    const el = document.createElement("section"); el.className = "pg-fin"; el.setAttribute("aria-label", T("Final standings")); el.style.setProperty("--el", elapsed(cur) + "ms");
    const firstAt = d.pod.blocks.length === 1 ? 500 : AT.first;
    el.innerHTML = `<h2>${esc(o.title ? T(o.title) : T("Final standings"))}</h2><p class="pgf-win pgf-later" style="--d:${firstAt + 150}ms">${esc(winLine(o, d))}</p>${stage(o, d)}${spoken(o, d)}
      ${d.awards.length ? `<ul class="pgf-aw" aria-label="${esc(T("Awards"))}">${d.awards.map((a, k) => `<li class="pgf-later" style="--d:${AT.award + k * 160}ms">${root.PGCrew ? root.PGCrew.svg(who(a.seat), { size: 42, mood: "cheer" }) : "<i></i>"}<div><b>${esc(T(a.title, a.vars))}</b><span>${esc(who(a.seat).name)}${a.detail ? ": " + esc(T(a.detail, a.vars)) : ""}</span></div></li>`).join("")}</ul>` : ""}
      ${totals(d)}${o.details ? `<details class="pgf-later" style="--d:${AT.award}ms"><summary>${esc(T("All the numbers"))}</summary>${o.details}</details>` : ""}
      <div class="pgf-more pgf-later" style="--d:${AT.award}ms"></div><div class="pg-act pg-fin-act"></div>`;
    el.addEventListener("click", clicked);
    mount.replaceChildren(el); cur.el = el; cur.sig = sig; paintActions(); ask();
  }
  function paintActions() {
    const act = cur.el.querySelector(".pg-fin-act"), rest = cur.el.querySelector(".pgf-more"), a = actions(cur.o, cur.d), m = more(cur.o, cur.d);
    if (act._html !== a) { const f = act.contains(document.activeElement) && true; act.innerHTML = act._html = a; act._html = a; if (f) { const b = act.querySelector("button"); if (b) b.focus({ preventScroll: true }); } }
    if (rest._html !== m) { rest.innerHTML = m; rest._html = m; }
  }
  const sound = fn => { try { if (root.PGMusic) fn(); } catch (e) {} };
  function play(c, o, d) {
    if (o.quiet) return; const at = (ms, fn) => c.timers.push(setTimeout(() => sound(fn), ms)), M = root.PGMusic; if (!M) return;
    if (d.pod.blocks.length < 2) { at(600, () => { if (o.together && !o.together.won) M.sfx.bad(); else { M.sfx.win(); M.sfx.cheer(.7); } }); return; }
    M.duck(AT.first);
    if (d.pod.rest.length) at(AT.rest + 450, () => M.sfx.land(.3)); if (d.pod.blocks[2]) at(AT.third + 450, () => M.sfx.land(.5)); at(AT.second + 450, () => M.sfx.land(.7));
    at(AT.roll, () => M.sfx.drumroll((AT.first - AT.roll) / 1000)); at(AT.first + 60, () => { M.sfx.cheer(1); M.buzz([20, 40, 60]); }); at(AT.first + 250, () => M.sfx.win());
  }
  function stop() { if (!cur) return; cur.timers.forEach(clearTimeout); clearInterval(cur.beat); }
  function skip() { if (!cur || cur.skipped) return; const early = elapsed(cur) < AT.first, o = cur.o; cur.skipped = true; cur.timers.forEach(clearTimeout); cur.el.style.setProperty("--el", "99999ms"); if (early && !o.quiet) sound(() => { root.PGMusic.duck(false); root.PGMusic.sfx.cheer(.8); }); }
  function hide() { stop(); if (cur && cur.el) cur.el.remove(); cur = null; ask(); }
  const showing = () => !!(cur && cur.el && cur.el.isConnected && cur.el.getClientRects().length);
  function clicked(e) {
    const b = e.target.closest("[data-fin]"), other = e.target.closest("button,a,summary"); if (!b) { if (!other) skip(); return; }
    const o = cur.o;
    switch (b.dataset.fin) {
      case "again": { const g = o.game; hide(); if (o.again) o.again(); else if (g && g.restart) g.restart(); break; }
      case "setup": hide(); o.setup(); break;
      case "save": save(b); break;
    }
  }

  /* ---------- the picture ---------- */
  function wantPicture() {                                                   // save-picture.js is fetched when an ending comes up, so a page needs no extra script tag
    if (picture || !here) return; if (root.PartyPicture && root.PartyPicture.podium) { picture = Promise.resolve(); return; }
    picture = new Promise((ok, no) => { const s = document.createElement("script"); s.src = here.replace(/finish\.js/, "save-picture.js"); s.onload = ok; s.onerror = () => { picture = null; no(new Error("The picture could not be made.")); }; document.head.appendChild(s); }); picture.catch(() => {});
  }
  function solid(el) { for (; el; el = el.parentElement) { const c = root.getComputedStyle(el).backgroundColor, m = /rgba?\(([^)]+)\)/.exec(c), p = m && m[1].split(/[ ,/]+/).map(Number); if (p && (p[3] === undefined || p[3] > .9)) return c; } return null; }
  const light = c => { const p = (/rgba?\(([^)]+)\)/.exec(c) || [0, "0 0 0"])[1].split(/[ ,/]+/).map(Number); return (p[0] * 3 + p[1] * 6 + p[2]) / 10 > 140; };
  async function save(btn) {
    const c = cur, o = c.o, d = c.d, st = root.getComputedStyle(c.el), v = (k, no) => st.getPropertyValue(k).trim() || no, ink = st.color;
    btn.disabled = true;
    try {
      wantPicture(); await picture;
      await root.PartyPicture.podium({ file: (document.title || "party-game").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-"), game: document.title, line: winLine(o, d), sub: (o.together && o.together.line) || "", blocks: o.together ? [{ place: 0, seats: d.ranking[0] }] : d.pod.blocks, rest: o.together ? [] : d.pod.rest, last: o.together && !o.together.won ? d.ranking[0] : d.pod.last,
        who, score: o.together ? () => "" : d.score, awards: d.awards.map(a => ({ seat: a.seat, title: T(a.title, a.vars), detail: T(a.detail, a.vars) })), ink, paper: v("--fin-paper", solid(c.el) || (light(ink) ? "#1b1d26" : "#ffffff")), accent: v("--fin-accent", "#ffd34d"), onAccent: v("--fin-on-accent", "#1d1604"), font: st.fontFamily });
    } catch (e) { if (root.RoomShell) root.RoomShell.toast(e.message); else console.error(e); }
    btn.disabled = false;
  }
  root.PGFinish = Object.assign({ show, hide, showing, skip, measure, refresh() { if (cur && cur.el && snapOf(cur.o)) show(cur.el.parentNode, cur.o); } }, pure);
})(typeof window !== "undefined" ? window : globalThis);
