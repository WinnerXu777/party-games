/* Room shell: lets a pass-the-phone game page also run in a room (friends and computers on their own phones) with a few lines.

     <script src="../../platform/transport.js"></script>
     <script src="../../platform/room-shell.js"></script>
     ...
     const inRoom = RoomShell.boot("hex", game => { theGame = game; names = game.names.slice(); render(); });   // true when the URL has ?room=CODE
     if (!inRoom) { ...the normal pass-the-phone start... }

   `game` has the same shape as PartyGames.createLocal()'s object (view / act / actions / subscribe / names / isOver / save), so the page's
   own rendering keeps working, with these differences:
     - game.view(p) always returns THIS phone's view (the seat is fixed), whatever p is. game.me is the seat.
     - game.act(p, action) sends the move to the server and returns [] at once. The engine's plain-language errors come back through
       game.onError(message) (set it to your page's error display; the default shows a small toast). The new position arrives through
       game.subscribe(fn(events)), which is also how a move by someone else reaches the page: re-render there.
     - game.isRoom is true. Hide your own "new game" / "restart" buttons when it is.
   The shell adds a small pill at the top: the room code and who the table is waiting for. A tap on it opens the players, the vote to end the game, and Leave.
   It also sends the phone back to the lobby when the host returns the room there, and loads the page afresh when the host plays again.
   More for a game page (all optional, see docs/game-contract.md, "Room extras"):
     <button data-pg-next>Next round</button>     with the engine's autoNext(): show it on every phone. The shell draws the ring and the Wait button, and sends the tap
     game.nextOn        is such a button live now? game.watching: this phone only watches (game.me is null and view() is the public view)
     RoomShell.secret(true)                       hides the stickers while something secret is on the screen. PGMusic.at(v, { secret: [phases] }) already does it
   Everything the shell shows after a game without platform/finish.js is a row with Play again; with it, the row is part of the podium screen. */
(function (root) {
  "use strict";
  const PG = root.PartyGames, LOBBY = "../../lobby/";
  const q = new URLSearchParams(root.location ? root.location.search : "");
  let room = null, bar = null, panel = null, tray = null, end = null, conn = true, sheet = null, sheetOpen = false, shownFor = "", lastSnap = null, lastAt = 0, sheetFrom = null, wasMine = null;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function goLobby(code) { if (room) room.close(); root.location.replace(LOBBY + (code ? "?room=" + encodeURIComponent(code) : "")); }

  const CSS = `
#rs-bar{position:fixed;z-index:9000;top:calc(5px + env(safe-area-inset-top));left:8px;right:8px;display:flex;justify-content:center;align-items:center;gap:6px;pointer-events:none;font:600 13px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;letter-spacing:0;text-transform:none}
#rs-bar *,#rs-panel *,#rs-end *{box-sizing:border-box;letter-spacing:0;text-transform:none}#rs-bar button{position:relative;pointer-events:auto;font:inherit;margin:0;height:36px;min-height:36px;border:1px solid rgba(255,255,255,.22);border-radius:999px;background:rgba(20,20,24,.93);color:#fff;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3);transform:none}
#rs-bar button::after{content:"";position:absolute;inset:-5px 0}#rs-bar button:focus-visible{outline:3px solid #7fb2ff;outline-offset:2px}
#rs-pill{display:flex;align-items:center;gap:8px;min-width:0;padding:0 10px 0 13px}#rs-pill b{letter-spacing:.1em;font-weight:800}#rs-pill .rs-st{flex:0 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rs-pill .rs-off{color:#ffb4a8}#rs-pill.rs-mine{background:#ffd34d;color:#16140c;border-color:transparent}
#rs-pill .rs-g{opacity:.8;white-space:nowrap}#rs-bar .rs-clock{font-variant-numeric:tabular-nums;font-weight:800}#rs-pill i.rs-dn{flex:none;width:7px;height:7px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg);opacity:.75}
.rs-faces{display:flex;flex:none}.rs-f{position:relative;width:24px;height:24px;margin-left:-3px}.rs-f:first-child{margin-left:0}.rs-f .pgc-svg{display:block;width:24px;height:24px}.rs-f.wait .pgc-svg{filter:grayscale(1);opacity:.62}.rs-f u{position:absolute;right:-3px;bottom:-3px;width:12px;height:12px;border-radius:50%;background:#2fbf71;display:grid;place-items:center;text-decoration:none}.rs-f.wait u{background:#fff}.rs-f u svg{width:8px;height:8px;display:block}
.rs-f.late{animation:rs-wob .5s ease-in-out infinite alternate}@keyframes rs-wob{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}.rs-shake{animation:rs-shake .5s 2}@keyframes rs-shake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
#rs-re{flex:none;width:38px;padding:0;display:grid;place-items:center}#rs-re[hidden]{display:none}
body.rs-room{padding-top:calc(46px + env(safe-area-inset-top))}body.rs-room .topbar{position:relative!important;top:0!important}@media (min-height:701px){body.rs-room .sky{top:46px}}html body.racing.rs-room{padding-bottom:0!important}
#rs-tray,#rs-panel{position:fixed;z-index:9050;left:8px;right:8px;top:calc(48px + env(safe-area-inset-top));margin:0 auto;width:fit-content;max-width:min(calc(100vw - 16px),440px);background:#17171c;color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.5);font:500 15px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#rs-tray[hidden],#rs-panel[hidden]{display:none}
.rs-stk{display:flex;gap:2px;padding:6px;justify-content:center}.rs-stk button{width:52px;height:56px;min-height:56px;padding:2px;margin:0;border:0;border-radius:12px;background:none;box-shadow:none;cursor:pointer;flex:0 1 52px;min-width:44px}.rs-stk button:active{transform:scale(.9)}.rs-stk.rest{opacity:.45}.rs-stk .pgc-svg{width:100%;height:auto;display:block}
#rs-panel{width:min(calc(100vw - 16px),440px);max-height:calc(100dvh - 60px);overflow:auto;padding:12px 14px 14px}#rs-panel h3{margin:0 0 4px;font:inherit;font-size:16px;font-weight:700;color:inherit}#rs-panel p{margin:8px 0;font-size:14px;opacity:.8;color:inherit}
.rs-p{display:flex;align-items:center;gap:10px;min-height:46px;border-top:1px solid rgba(255,255,255,.12)}.rs-p .pgc-svg{flex:none}.rs-p span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-p span:first-of-type{flex:1;font-weight:600}.rs-p small{font-size:13px;font-weight:400;opacity:.72;margin-left:6px}
#rs-panel .rs-acts{display:grid;gap:8px;margin-top:10px}#rs-panel button,#rs-sheet button{font:inherit;font-weight:600;color:#fff;background:rgba(255,255,255,.12);border:0;border-radius:12px;min-height:44px;padding:0 14px;margin:0;cursor:pointer;box-shadow:none}#rs-panel [data-rs=skip][aria-pressed=true]{background:#ffd34d;color:#16140c}#rs-panel button:focus-visible,#rs-tray button:focus-visible,#rs-end button:focus-visible{outline:3px solid #7fb2ff;outline-offset:2px}#rs-panel .rs-leave{color:#ffb4a8}
#rs-end{position:fixed;z-index:8000;left:max(0px,calc(50% - 280px));right:max(0px,calc(50% - 280px));bottom:0;display:flex;flex-wrap:wrap;gap:8px 10px;padding:12px 14px calc(12px + env(safe-area-inset-bottom));pointer-events:none;font:600 16px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#rs-end[hidden]{display:none}#rs-end>*{pointer-events:auto}
#rs-end .pgf-b{font:inherit;min-height:52px;padding:0 16px;margin:0;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:#26262e;color:#fff;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.35)}#rs-end .pgf-go{flex:1 1 0;background:#ffd34d;color:#1d1604;border-color:transparent;font-size:18px}#rs-end .pgf-go[aria-pressed=true]{background:#26262e;color:#fff;border:2px solid #ffd34d}
#rs-end .pg-act-note{flex:1 0 100%;margin:0;padding:6px 10px;text-align:center;font-size:14px;color:#fff;background:rgba(18,18,24,.9);border-radius:10px}#rs-end .rs-stk{flex:1 0 100%;background:rgba(18,18,24,.9);border-radius:14px}body.rs-room:has(#rs-end:not([hidden])){padding-bottom:calc(var(--rs-end,80px) + 6px)!important}
.rs-pop{position:fixed;z-index:8990;top:calc(50px + env(safe-area-inset-top));width:76px;margin-left:-38px;text-align:center;pointer-events:none;font:700 13px/1.2 system-ui,sans-serif;color:#fff;animation:rs-pop 1.5s ease-out both}.rs-pop span{display:inline-block;max-width:92px;margin-top:-2px;padding:2px 7px;border-radius:9px;background:rgba(20,20,24,.88);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@keyframes rs-pop{0%{transform:translateY(18px) scale(.3);opacity:0}14%{transform:translateY(0) scale(1.18);opacity:1}24%{transform:scale(1)}80%{transform:translateY(8px);opacity:1}100%{transform:translateY(-6px) scale(.9);opacity:0}}
[data-pg-next].rs-live{position:relative;overflow:visible!important}.rs-ring{position:absolute;inset:-5px;border-radius:inherit;padding:4px;pointer-events:none;background:conic-gradient(var(--rs-ring,#ffd34d) calc(var(--p,0)*1turn),rgba(128,128,128,.35) 0);-webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.rs-tap{display:inline-block;margin-left:8px;font-size:.8em;opacity:.85;font-variant-numeric:tabular-nums}.rs-hold{flex:0 0 auto!important;font:600 15px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;min-height:44px;padding:0 16px;margin:8px auto 0;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:#26262e;color:#fff;cursor:pointer}.pg-act>.rs-hold{margin:0;min-height:52px}
body:has([aria-modal="true"].open,[aria-modal="true"].show,dialog[open]) #rs-bar{display:none}
#rs-watch{position:fixed;inset:0;z-index:7000;overflow:auto;padding:70px 18px 190px;background:#17171c;color:#fff;font:500 17px/1.4 system-ui,sans-serif}#rs-watch h2{margin:0 0 10px;font-size:24px}
@media (orientation:landscape) and (max-height:520px){#rs-bar{top:auto;right:auto;bottom:calc(6px + env(safe-area-inset-bottom));max-width:min(48vw,400px)}#rs-tray,#rs-panel{top:auto;bottom:calc(48px + env(safe-area-inset-bottom));right:auto;max-width:min(50vw,440px)}#rs-panel{max-height:calc(100dvh - 58px)}body.rs-room{padding-top:0;padding-bottom:58px}#rs-end{left:50%;right:0}.rs-pop{top:20px}}
#rs-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9100;display:none;justify-content:center;font:500 15px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#rs-sheet.open{display:flex}
#rs-sheet .rs-card{width:min(100%,460px);max-height:82vh;overflow:auto;background:#17171c;color:#fff;border-radius:18px 18px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.45)}
#rs-sheet h3{margin:0 0 2px;font-size:18px}#rs-sheet .rs-sub{margin:0 0 10px;opacity:.75;font-size:13px}
#rs-sheet .rs-row{display:grid;grid-template-columns:28px 1fr auto 52px;gap:8px;align-items:center;padding:9px 0;border-top:1px solid rgba(255,255,255,.12)}
#rs-sheet .rs-row.me{font-weight:700}#rs-sheet .rs-nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rs-sheet .rs-gain{color:#ffd34d}#rs-sheet .rs-tie{margin-left:6px;font-size:12px;font-weight:500;opacity:.7}#rs-sheet .rs-tot{text-align:right;font-variant-numeric:tabular-nums}
#rs-sheet .rs-head{display:grid;grid-template-columns:28px 1fr auto 52px;gap:8px;font-size:12px;opacity:.65;padding-bottom:4px}#rs-sheet .rs-head span:nth-child(n+3){text-align:right}
#rs-sheet .rs-act{display:flex;gap:8px;margin-top:12px}#rs-sheet button{padding:0 18px;border-radius:999px;background:#fff;color:#111;flex:1}#rs-sheet button.rs-go{background:#ffd34d}#rs-sheet button:focus-visible{outline:3px solid #7fb2ff;outline-offset:2px}`;
  function css() { if (document.getElementById("rs-css")) return; const st = document.createElement("style"); st.id = "rs-css"; st.textContent = CSS; document.head.appendChild(st); }
  if (root.PGLang && root.PGLang.add) root.PGLang.add({ "Waiting for {a} and {b}": "等待 {a} 和 {b}", "Waiting for {n}": "还差 {n} 人", "Watching": "观战中", "you": "你", "host": "房主", "computer": "电脑", "left": "已离开", "away": "离线", "choosing": "选择中", "in for another": "要再玩",
    "Nudge": "提醒", "Nudge {name}": "提醒 {name}", "Nudged!": "已提醒！", "{name} says: your turn!": "{name}：轮到你了！", "Room {code}": "房间 {code}", "Watching: {names}": "观战：{names}", "Vote to end this game": "投票结束本局", "Leave the room": "离开房间", "Leave this room?": "离开这个房间？",
    "Stickers": "表情", "Send a sticker": "发个表情", "Stickers from friends: on": "朋友的表情：开", "Stickers from friends: off": "朋友的表情：关", "Ha ha": "哈哈", "Wow": "哇", "Bravo": "鼓掌", "No way": "不会吧", "Phew": "好险", "Love it": "喜欢", "Wait": "等一下",
    "End this game? Your vote is the last one needed, so it ends now.": "结束本局？你的这一票是最后需要的一票，本局会立刻结束。", "You are watching. You play in the next game.": "你正在观战，下一局就能加入。", "Play again": "再来一局", "Another game": "换个游戏", "I'm in": "我要再玩", "You're in": "已加入", "In for another: {names}": "要再玩：{names}", "Everybody is in": "大家都要再玩", "Waiting for {name} to start": "等待 {name} 开始" });
  const T = (s, v) => root.PGLang ? root.PGLang.t(s, v) : v ? String(s).replace(/\{([a-zA-Z]+)\}/g, (m, k) => (k in v ? v[k] : m)) : s;   // English when lang.js is not loaded (Node tests)
  /* What the pill says, as plain data (tested in tools/test-sheet.js). snap.waiting is a list of seats, or null when it would give a secret away.
     faces: everybody with a tick or a pencil while several people act at the same time; only the one being waited for when it is one person's turn. */
  function pillModel(snap) {
    const v = snap.view || {}, over = snap.status === "over", me = snap.you, wait = snap.waiting || [], racing = !!(snap.arcade && snap.arcade.startAt != null), nm = i => (snap.players[i] ? snap.players[i].name : "?");
    const out = { text: "", mine: false, faces: [], over };
    if (over) { out.text = T("Game over"); return out; }
    if (racing || !wait.length) { if (snap.watching) out.text = T("Watching"); return out; }
    out.mine = wait.includes(me);
    const turn = wait.length === 1 && v.turn === wait[0], here = snap.players.map((p, i) => i).filter(i => !snap.players[i].left);
    out.faces = turn ? (out.mine ? [] : [{ seat: wait[0], wait: true }]) : here.map(i => ({ seat: i, wait: wait.includes(i) }));
    out.text = out.mine ? T("Your turn") : wait.length === 1 ? T("Waiting for {name}", { name: nm(wait[0]) }) : wait.length === 2 && (nm(wait[0]) + nm(wait[1])).length <= (out.faces.length < 4 ? 14 : 8) ? T("Waiting for {a} and {b}", { a: nm(wait[0]), b: nm(wait[1]) }) : T("Waiting for {n}", { n: wait.length });
    return out;
  }
  const LATE_MS = 15000, TICK = '<svg viewBox="0 0 10 10"><path d="M1.5 5.4 4 8 8.6 2.4" fill="none" stroke="#fff" stroke-width="2"/></svg>', PEN = '<svg viewBox="0 0 10 10"><path d="M1 9 2 6.2 7.4 .8 9.2 2.6 3.8 8z" fill="#33363f"/></svg>';
  const since = new Map();                                                 // seat -> since when the table has been waiting for it, on this phone's clock
  const crewNow = snap => (root.PGCrew ? root.PGCrew.forRoom(snap.players) : null);
  const isLate = seat => since.has(seat) && Date.now() - since.get(seat) >= LATE_MS;
  const tickClock = () => { const el = document.querySelector("#rs-bar .rs-clock"); if (el) el.textContent = clockText(+el.dataset.left - (Date.now() - +el.dataset.at)); };   // the server says how long was left when the snapshot arrived; the phone only counts down from there
  function paintBar(snap) {
    if (!bar) {
      css(); bar = document.createElement("div"); bar.id = "rs-bar"; document.body.appendChild(bar); document.body.classList.add("rs-room"); document.body.classList.toggle("pg-watching", !!snap.watching);
      bar.innerHTML = '<button type="button" id="rs-pill" data-rs="panel" aria-haspopup="dialog" aria-expanded="false"></button><button type="button" id="rs-re" data-rs="tray" aria-expanded="false" hidden></button>';
    }
    const pill = bar.firstChild, m = pillModel(snap), sr = snap.series, wait = snap.status === "playing" ? snap.waiting || [] : [], host = snap.host === snap.you, crew = crewNow(snap);
    [...since.keys()].forEach(k => { if (!wait.includes(k)) since.delete(k); }); wait.forEach(k => { if (!since.has(k)) since.set(k, Date.now()); });
    const game = sr && T("Game {i}/{t}", { i: m.over ? Math.max(sr.played, 1) : Math.min(sr.played + 1, sr.total), t: sr.total });
    const faces = crew && m.faces.length ? `<span class="rs-faces" aria-hidden="true">${m.faces.map(f => { const late = f.wait && isLate(f.seat) && f.seat !== snap.you; return `<span class="rs-f${f.wait ? " wait" : ""}${late ? " late" : ""}"${late && host && !snap.players[f.seat].bot ? ` data-nudge="${f.seat}"` : ""}>${root.PGCrew.svg(crew[f.seat], { size: 24, mood: f.wait ? "calm" : "cheer" })}<u>${f.wait ? PEN : TICK}</u></span>`; }).join("")}</span>` : "";
    const html = `<b>${esc(snap.code)}</b>` + (conn ? "" : `<span class="rs-off">${T("Reconnecting…")}</span>`) + (game ? `<span class="rs-g">${esc(game)}</span>` : "") + faces + (snap.clock && !m.over ? `<span class="rs-clock" aria-hidden="true" data-left="${Math.round(snap.clock.msLeft)}" data-at="${lastAt}"></span>` : "") + (m.text && conn ? `<span class="rs-st" role="status">${esc(m.text)}</span>` : "") + '<i class="rs-dn"></i>';
    pill.classList.toggle("rs-mine", m.mine);
    if (pill._html !== html) { pill.innerHTML = html; pill._html = html; }
    tickClock();
    paintPanel(); paintNext(); paintStickers();
  }

  /* ---------- the panel behind the pill ---------- */
  function paintPanel() {
    if (!panel || panel.hidden || !lastSnap) return;
    const snap = lastSnap, crew = crewNow(snap), host = snap.host === snap.you, wait = snap.status === "playing" ? snap.waiting || [] : [], sk = snap.skip, sr = snap.series;
    const rows = snap.players.map((p, i) => {
      const tags = [i === snap.you ? "you" : "", i === snap.host ? "host" : "", p.bot ? "computer" : ""].filter(Boolean).map(t => `<small>${T(t)}</small>`).join("");
      const st = p.left ? "left" : !p.connected ? "away" : wait.includes(i) ? "choosing" : (snap.ready || []).includes(i) ? "in for another" : "";
      return `<div class="rs-p">${crew ? root.PGCrew.svg(crew[i], { size: 34, mood: p.left ? "sulk" : "calm" }) : ""}<span>${esc(p.name)}${tags}</span>${st ? `<span>${T(st)}</span>` : ""}${host && !p.bot && i !== snap.you && wait.includes(i) ? `<button type="button" data-nudge="${i}" aria-label="${esc(T("Nudge {name}", { name: p.name }))}">${T("Nudge")}</button>` : ""}</div>`;
    }).join("");
    const html = `<h3 id="rs-pt">${esc(T("Room {code}", { code: snap.code }))}</h3>${rows}${(snap.watchers || []).length ? `<p>${esc(T("Watching: {names}", { names: snap.watchers.map(w => w.name).join(", ") }))}</p>` : ""}<div class="rs-acts">
      ${sr && sr.played > 0 ? `<button type="button" data-rs="scores">${T("Scores")}</button>` : ""}
      ${sk && !snap.watching ? `<button type="button" data-rs="skip" aria-pressed="${sk.mine}">${T("Vote to end this game")}${sk.votes ? " " + sk.votes + "/" + sk.need : ""}</button>` : ""}
      <button type="button" data-rs="stickers" aria-pressed="${stickersOn()}">${T(stickersOn() ? "Stickers from friends: on" : "Stickers from friends: off")}</button>
      <button type="button" class="rs-leave" data-rs="leave">${T("Leave the room")}</button></div>`;
    if (panel._html !== html) { const at = panel.contains(document.activeElement) ? document.activeElement.dataset.rs : null; panel.innerHTML = html; panel._html = html; if (at) { const b = panel.querySelector(`[data-rs="${at}"]`); if (b) b.focus({ preventScroll: true }); } }
  }
  function openPanel(on) {
    if (!panel) { panel = document.createElement("div"); panel.id = "rs-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-labelledby", "rs-pt"); document.body.appendChild(panel); }
    if (panel.hidden === !on) return; panel.hidden = !on; document.getElementById("rs-pill").setAttribute("aria-expanded", String(on));
    if (on) { openTray(false); paintPanel(); const b = panel.querySelector("button"); if (b) b.focus({ preventScroll: true }); } else document.getElementById("rs-pill").focus({ preventScroll: true });
  }

  /* ---------- after the game ----------
     The row of buttons, drawn here once and used in two places: by platform/finish.js under its podium, and by the shell itself under the games that do not have one yet. */
  function endRow(snap) {
    const b = (rs, label, go, extra) => `<button type="button" class="pgf-b${go ? " pgf-go" : ""}" data-rs="${rs}" ${extra || ""}>${esc(T(label))}</button>`, note = t => `<p class="pg-act-note" role="status">${esc(t)}</p>`;
    if (snap.watching) return note(T("You are watching. You play in the next game."));
    const host = snap.host === snap.you, sr = snap.series, ready = (snap.ready || []).filter(i => i !== snap.host), guests = snap.players.filter((p, i) => !p.bot && !p.left && i !== snap.host).length, names = ready.map(i => snap.players[i].name);
    const inLine = ready.length ? note(ready.length >= guests && guests > 1 ? T("Everybody is in") : T("In for another: {names}", { names: names.length < 2 ? names.join("") : names.slice(0, -1).join(", ") + T(" and ") + names[names.length - 1] })) : "";
    if (host) return inLine + (sr ? b("lobby", sr.done ? "Final scores" : "Next game", true) : b("rematch", "Play again", true) + b("lobby", "Another game"));
    const mine = ready.includes(snap.you);
    return (mine ? note(T("Waiting for {name} to start", { name: snap.players[snap.host].name })) : inLine) + b("ready", mine ? "You're in" : "I'm in", true, `aria-pressed="${mine}"`);
  }
  function paintEnd() {                                                     // runs after the page has drawn itself, so it can see whether the podium is up
    if (!lastSnap || !room) return; const snap = lastSnap, podium = !!(root.PGFinish && root.PGFinish.showing()), over = snap.status === "over";
    const html = over ? (podium ? "" : endRow(snap)) : snap.watching ? `<p class="pg-act-note" role="status">${esc(T("You are watching. You play in the next game."))}</p>${stickerRow()}` : "";
    if (!end) { if (!html) return; end = document.createElement("div"); end.id = "rs-end"; document.body.appendChild(end); if (root.ResizeObserver) new root.ResizeObserver(() => document.documentElement.style.setProperty("--rs-end", end.offsetHeight + "px")).observe(end); }
    end.hidden = !html; if (end._html !== html) { end.innerHTML = html; end._html = html; }
    if (over && !podium) trackSheet(snap);                                  // the running total is part of the podium screen; without one it opens as a sheet
  }

  /* ---------- a Next button that presses itself ---------- */
  function paintNext() {
    const x = lastSnap && lastSnap.next;
    document.querySelectorAll("[data-pg-next]").forEach(b => {
      let ring = b.querySelector(":scope > .rs-ring"), n = b.querySelector(":scope > .rs-tap"), hold = b.nextElementSibling && b.nextElementSibling.classList.contains("rs-hold") ? b.nextElementSibling : null;
      if (!x || lastSnap.watching) { b.classList.remove("rs-live"); [ring, n, hold].forEach(e => e && e.remove()); if (lastSnap && lastSnap.watching) b.hidden = true; return; }
      b.classList.add("rs-live"); if (!ring) { ring = document.createElement("i"); ring.className = "rs-ring"; b.appendChild(ring); }
      const left = x.msLeft - (Date.now() - lastAt), p = left > x.ms ? 0 : Math.min(1, 1 - left / x.ms); ring.style.setProperty("--p", p.toFixed(3)); ring.style.display = left > x.ms ? "none" : "";
      const tx = x.need > 1 && x.taps ? x.taps + "/" + x.need : ""; if (tx && !n) { n = document.createElement("small"); n.className = "rs-tap"; b.appendChild(n); } if (n) { if (!tx) n.remove(); else if (n.textContent !== tx) n.textContent = tx; }
      if (b.disabled !== x.mine) b.disabled = x.mine;
      const may = x.canWait && !x.mine && !x.held; if (!may && hold) hold.remove();
      if (may && !hold) { hold = document.createElement("button"); hold.type = "button"; hold.className = "rs-hold"; hold.dataset.rs = "wait"; hold.textContent = T("Wait"); b.after(hold); }
    });
  }

  /* ---------- stickers ---------- */
  const KINDS = ["laugh", "wow", "clap", "noway", "sweat", "heart"], KIND_NAME = { laugh: "Ha ha", wow: "Wow", clap: "Bravo", noway: "No way", sweat: "Phew", heart: "Love it" }, SKEY = "party-games.stickers";
  const KIND_MOOD = { laugh: "cheer", wow: "sweat", clap: "cheer", noway: "sulk", sweat: "sweat", heart: "cheer" };
  const O = 'stroke="#2B2033" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  const KIND_ART = {
    laugh: `<path d="M-46 2c-8 9-10 15-6 20s13 3 14-4-3-10-8-16zM46 2c8 9 10 15 6 20s-13 3-14-4 3-10 8-16z" fill="#6cc6ff" ${O}/>`,
    wow: `<path d="M34-58l5 15 15-6-7 14 14 7-15 4 4 15-13-9-9 12-1-16-16-1 12-10-10-12 16 2z" fill="#ffd34d" ${O}/>`,
    clap: `<g fill="#ffd9b0" ${O}><path d="M-22 58l-8-22c-2-6 6-9 8-3l3 8-2-17c0-6 8-7 9-1l3 15 3-14c2-6 9-4 8 2l-2 24c-1 10-16 16-22 8z"/><path d="M26 58l8-20c2-6-5-9-8-4l-4 8 3-16c0-6-7-7-9-1l-4 14z"/></g><path d="M-38 30l-9-6M42 30l9-6M2 14V4" fill="none" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/>`,
    noway: `<g transform="translate(38 36)"><circle r="19" fill="#ee4f3c" ${O}/><path d="M-9-9 9 9M9-9-9 9" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></g>`,
    sweat: "",
    heart: `<path d="M36 58C10 40 12 20 25 18c7-1 11 5 11 9 0-4 5-10 12-8 13 3 13 23-12 39z" fill="#ff5c8a" ${O}/>`
  };
  const sticker = (who, kind, size) => (root.PGCrew ? root.PGCrew.svg(who, { size, mood: KIND_MOOD[kind] }).replace("</svg>", KIND_ART[kind] + "</svg>") : "");
  const stickersOn = () => { try { return root.localStorage.getItem(SKEY) !== "off"; } catch (e) { return true; } };
  let secretPhase = false, secretSet = false, restUntil = 0;
  /* While this player is writing or has a secret on the screen, stickers neither show nor can be sent. */
  function busy() {
    const a = document.activeElement; if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && !/^(range|checkbox|radio|button)$/.test(a.type) || a && a.isContentEditable) return true;
    if (!lastSnap || lastSnap.watching || lastSnap.status !== "playing") return false;
    return secretSet || (secretPhase && (!lastSnap.waiting || lastSnap.waiting.includes(lastSnap.you)));
  }
  const myFace = () => { const s = lastSnap; if (!s) return null; if (s.you != null) { const c = crewNow(s); return c && c[s.you]; } const c = root.PGCrew && root.PGCrew.crew, m = c && c.mine(); return m || { animal: "fox", color: "#EE4F3C" }; };
  function stickerRow() { const me = myFace(); return me && stickersOn() ? `<div class="rs-stk" role="group" aria-label="${esc(T("Stickers"))}">${KINDS.map(k => `<button type="button" data-sticker="${k}" aria-label="${esc(T(KIND_NAME[k]))}">${sticker(me, k, 48)}</button>`).join("")}</div>` : ""; }
  function paintStickers() {
    const b = document.getElementById("rs-re"), me = myFace(); if (!b) return;
    const off = !me || !stickersOn() || busy() || !!(lastSnap.arcade && lastSnap.arcade.startAt != null && lastSnap.status === "playing" && !lastSnap.watching) || (lastSnap.watching && lastSnap.status === "playing"); if (b.hidden !== off) b.hidden = off; if (off) openTray(false);
    const html = me ? sticker(me, "laugh", 28) : ""; if (b._html !== html) { b.innerHTML = html; b._html = html; b.setAttribute("aria-label", T("Send a sticker")); }
  }
  function openTray(on) {
    if (!tray) { if (!on) return; tray = document.createElement("div"); tray.id = "rs-tray"; tray.hidden = true; document.body.appendChild(tray); }
    if (on) { openPanel(false); tray.innerHTML = stickerRow(); } tray.hidden = !on; const b = document.getElementById("rs-re"); if (b) b.setAttribute("aria-expanded", String(on));
  }
  function sendSticker(kind) {
    if (Date.now() < restUntil || !room) return; restUntil = Date.now() + 1000; room.react(kind).catch(x => toast(x.message));
    const rows = document.querySelectorAll(".rs-stk"); rows.forEach(r => r.classList.add("rest")); setTimeout(() => rows.forEach(r => r.classList.remove("rest")), 1000);
  }
  let popAt = 0;
  function popSticker(d) {
    if (!stickersOn() || busy() || !root.PGCrew || !KINDS.includes(d.kind) || document.hidden) return;
    const crew = lastSnap && crewNow(lastSnap), who = d.seat != null && crew && crew[d.seat] || root.PGCrew.forRoom([{ name: d.name, look: d.look }])[0];
    const el = document.createElement("div"), slots = [50, 26, 74, 38, 62, 14, 86]; el.className = "rs-pop"; el.setAttribute("aria-hidden", "true"); el.style.left = slots[popAt++ % slots.length] + "%";
    el.innerHTML = sticker(who, d.kind, 68) + `<span>${esc(d.name)}</span>`; document.body.appendChild(el); setTimeout(() => el.remove(), 1500);
  }
  function nudged(d) {
    toast(T("{name} says: your turn!", { name: d.from })); const p = document.getElementById("rs-pill"); if (p) { p.classList.remove("rs-shake"); void p.offsetWidth; p.classList.add("rs-shake"); }
    if (root.PGMusic) { root.PGMusic.buzz(200); root.PGMusic.sfx.tick(); }
  }

  /* ---------- a guest who watches ----------
     Most pages draw the public view well enough. One that cannot is covered by this plain board. */
  function watchBoard(snap) {
    let el = document.getElementById("rs-watch"); if (!el) { el = document.createElement("div"); el.id = "rs-watch"; document.body.appendChild(el); }
    const v = snap.view || {}, crew = crewNow(snap), sc = Array.isArray(v.scores) && v.scores.every(x => typeof x === "number") ? v.scores : null, wait = snap.waiting || [];
    el.innerHTML = `<h2>${esc(document.title)}</h2>${snap.players.map((p, i) => `<div class="rs-p">${crew ? root.PGCrew.svg(crew[i], { size: 34 }) : ""}<span>${esc(p.name)}</span><span>${wait.includes(i) ? T("choosing") : ""}</span>${sc ? `<b>${sc[i] == null ? "" : sc[i]}</b>` : ""}</div>`).join("")}`;
  }
  const fmt = n => (Math.round(n * 10) / 10).toString();
  const clockText = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  /* What the results sheet shows, as plain data (tested in tools/test-sheet.js). Places are shared by equal scores: 1, 1, 3. */
  function sheetModel(snap) {
    const sr = snap.series, over = snap.status === "over", counted = over && sr.counted === true, skipped = over && sr.counted === false;
    const nm = i => (snap.players[i] ? snap.players[i].name : "?"), mine = i => i === snap.you;
    const byTotal = () => {
      const order = snap.players.map((_, i) => i).sort((a, b) => (sr.scores[b] || 0) - (sr.scores[a] || 0) || a - b), rows = [];
      order.forEach((seat, k) => { const t = sr.scores[seat] || 0, first = order.findIndex(x => (sr.scores[x] || 0) === t); rows.push({ seat, name: nm(seat), place: first + 1, tied: order.filter(x => (sr.scores[x] || 0) === t).length > 1, gain: 0, total: t, me: mine(seat) }); });
      return rows;
    };
    if (counted && !sr.done) {
      const rows = sr.last.places.map(p => ({ seat: p.seat, name: nm(p.seat), place: p.place, tied: sr.last.places.filter(x => x.place === p.place).length > 1, gain: p.points, total: sr.scores[p.seat] || 0, me: mine(p.seat) }));
      return { title: T("Game {i} of {t}", { i: sr.played, t: sr.total }), sub: T("Places and points for this game, and the running total.") + (rows.some(r => r.tied) ? " " + T("Tied players share the points for the places they cover.") : ""), showPoints: true, pointsLabel: T("Points"), rows };
    }
    if (counted) {                                                          // the last game: the final table, ordered by the series total
      const gain = {}; sr.last.places.forEach(p => { gain[p.seat] = p.points; });
      const rows = byTotal().map(r => Object.assign(r, { gain: gain[r.seat] || 0 })), win = rows.filter(r => r.place === 1).map(r => r.name);
      const sub = win.length === 1 ? T("Winner: {name}", { name: win[0] }) : T("Winners: {names} (tied)", { names: win.slice(0, -1).join(", ") + T(" and ") + win[win.length - 1] });
      return { title: T("Final scores"), sub, showPoints: true, pointsLabel: T("Last game"), rows };
    }
    return { title: T(skipped ? "This game did not count" : "Series scores"), sub: skipped ? T("It gave no points. The totals are unchanged.") : T("{p} of {t} games played.", { p: sr.played, t: sr.total }), showPoints: false, pointsLabel: "", rows: byTotal() };
  }
  if (typeof document === "undefined") { if (typeof module !== "undefined") module.exports = { sheetModel, pillModel, endRow, clockText }; return; }   // loaded by a Node test: only the pure model
  function paintSheet(snap) {
    const sr = snap.series; if (!sr || sr.played < 1 && sr.counted !== false) { if (sheet) sheet.classList.remove("open"); return; }
    const host = snap.host === snap.you, over = snap.status === "over", counted = over && sr.counted === true, skipped = over && sr.counted === false;
    const sig = JSON.stringify([sr, sheetOpen, host, over, snap.you, snap.players.map(p => p.name), root.PGLang ? PGLang.get() : "en"]);
    if (sheet && sheet._sig === sig) return;                              // nothing changed (a player connecting must not rebuild the open sheet under someone's thumb)
    if (!sheet) { css(); sheet = document.createElement("div"); sheet.id = "rs-sheet"; sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true"); sheet.setAttribute("aria-label", T("Scores")); document.body.appendChild(sheet); }
    sheet._sig = sig;
    const m = sheetModel(snap);
    const rows = m.rows.map(r => `<div class="rs-row${r.me ? " me" : ""}"><span>${r.place}</span><span class="rs-nm">${esc(r.name)}${r.tied ? `<small class="rs-tie">${T("tied")}</small>` : ""}</span><span class="rs-gain">${m.showPoints ? "+" + fmt(r.gain) : ""}</span><span class="rs-tot">${fmt(r.total)}</span></div>`).join("");
    sheet.innerHTML = `<div class="rs-card"><h3>${esc(m.title)}</h3><p class="rs-sub">${esc(m.sub)}</p>
      <div class="rs-head"><span></span><span>${T("Player")}</span><span>${esc(m.pointsLabel)}</span><span>${T("Total")}</span></div>${rows}
      <div class="rs-act"><button data-rs="close">${T("Close")}</button>${over && host ? `<button class="rs-go" data-rs="lobby">${T(sr.done ? "Final scores" : "Next game")}</button>` : ""}</div></div>`;
    const wasOpen = sheet.classList.contains("open");
    if (sheetOpen && !wasOpen) sheetFrom = document.activeElement;
    sheet.classList.toggle("open", sheetOpen);
    if (sheetOpen) { if (!sheet.contains(document.activeElement)) { const b = sheet.querySelector("button"); if (b) b.focus(); } }
    else if (wasOpen) {                                                   // give focus back to what opened it, or to the Scores button
      const back = sheetFrom && sheetFrom !== document.body && document.contains(sheetFrom) ? sheetFrom : document.getElementById("rs-pill");
      sheetFrom = null; if (back && back.focus) back.focus();
    }
  }
  function trackSheet(snap) {                                           // open it once when a game ends (counted or not), whoever is looking
    const sr = snap.series;
    if (snap.status === "over" && sr && sr.counted !== null) { const key = sr.counted ? "g" + sr.played : "nc"; if (shownFor !== key) { shownFor = key; sheetOpen = true; } }
    paintSheet(snap);
  }
  setInterval(tickClock, 250);
  setInterval(() => { if (!room || !lastSnap) return; if (lastSnap.next) paintNext(); }, 100);
  setInterval(() => { if (room && lastSnap && lastSnap.status === "playing") paintBar(lastSnap); }, 1000);      // faces start to wobble, and the sticker button follows the keyboard
  document.addEventListener("focusin", () => { if (room && lastSnap) paintStickers(); }); document.addEventListener("focusout", () => setTimeout(() => { if (room && lastSnap) paintStickers(); }, 0));
  document.addEventListener("click", e => {                                  // first, before the page's own handlers
    if (!room || !lastSnap || !e.target.closest) return;
    const nx = e.target.closest("[data-pg-next]"), home = e.target.closest("a[href]"), stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (nx && lastSnap.next) { stop(); room.next().catch(x => toast(x.message)); return; }
    if (home && home.getAttribute("href") === "../../" && !e.metaKey && !e.ctrlKey) { stop(); openPanel(true); return; }      // "Games" in a room: leaving is a choice, not a slip
    if (panel && !panel.hidden && !e.target.closest("#rs-panel,#rs-pill")) openPanel(false);
    if (tray && !tray.hidden && !e.target.closest("#rs-tray,#rs-re")) openTray(false);
    const nd = e.target.closest("[data-nudge]"); if (nd) { stop(); room.nudge(+nd.dataset.nudge).then(() => toast("Nudged!"), x => toast(x.message)); return; }
    const st = e.target.closest("[data-sticker]"); if (st) { stop(); sendSticker(st.dataset.sticker); openTray(false); }
  }, true);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (panel && !panel.hidden) openPanel(false); if (tray && !tray.hidden) openTray(false); }
    if (!sheetOpen) return;
    if (e.key === "Escape") { sheetOpen = false; if (lastSnap) paintSheet(lastSnap); return; }
    if (e.key !== "Tab" || !sheet) return;                                // keep Tab inside the open sheet
    const bs = [...sheet.querySelectorAll("button")]; if (!bs.length) return;
    const first = bs[0], last = bs[bs.length - 1], at = document.activeElement;
    if (!sheet.contains(at)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && at === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-rs]"); if (!b || !room) return;
    if (b.dataset.rs === "close") { sheetOpen = false; if (lastSnap) paintSheet(lastSnap); }
    else if (b.dataset.rs === "panel") openPanel(!panel || panel.hidden);
    else if (b.dataset.rs === "tray") openTray(!tray || tray.hidden);
    else if (b.dataset.rs === "wait") room.next({ wait: true }).catch(x => toast(x.message));
    else if (b.dataset.rs === "stickers") { try { root.localStorage.setItem(SKEY, stickersOn() ? "off" : "on"); } catch (x) {} paintPanel(); paintStickers(); paintEnd(); }
    else if (b.dataset.rs === "rematch") { b.disabled = true; room.rematch().catch(x => { b.disabled = false; toast(x.message); }); }
    else if (b.dataset.rs === "ready") room.ready(b.getAttribute("aria-pressed") !== "true").catch(x => toast(x.message));
    else if (b.dataset.rs === "scores") { openPanel(false); sheetOpen = true; if (lastSnap) paintSheet(lastSnap); }
    else if (b.dataset.rs === "skip") { const sk = lastSnap && lastSnap.skip; if (sk && !sk.mine && sk.votes + 1 >= sk.need && !root.confirm(T("End this game? Your vote is the last one needed, so it ends now."))) return; room.skipVote().catch(x => toast(x.message)); }
    else if (b.dataset.rs === "lobby") room.lobby().catch(x => toast(x.message));
    else if (b.dataset.rs === "leave") { if (!root.confirm(T(lastSnap && (lastSnap.watching || lastSnap.status === "over") ? "Leave this room?" : "Leave this room? A computer will take your turns."))) return; const r = room; r.leave(); PG.clearSession(); room = null; root.location.replace(LOBBY); }
  });
  function toast(msg) {
    let t = document.getElementById("rs-toast");
    if (!t) { t = document.createElement("div"); t.id = "rs-toast"; t.setAttribute("role", "alert"); t.style.cssText = "position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:9001;background:#fff;color:#111;font:600 14px system-ui,sans-serif;padding:10px 16px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:min(92vw,420px)"; document.body.appendChild(t); }
    t.textContent = T(msg); t.style.display = "block"; clearTimeout(t._t); t._t = setTimeout(() => { t.style.display = "none"; }, 2600);
  }

  /* a createLocal-shaped object backed by the room */
  function adapter(r) {
    const subs = new Set(), stamps = new WeakMap();                        // when each snapshot arrived, to count the clock down from it
    stamps.set(r.snapshot, Date.now()); r.subscribe(snap => stamps.set(snap, Date.now()));
    const api = {
      isRoom: true, room: r,
      get watching() { return !!r.snapshot.watching; },
      get nextOn() { return !!r.snapshot.next && !r.snapshot.watching; },    // a [data-pg-next] button works on this phone right now
      get me() { return r.me; },
      get names() { return r.snapshot.players.map(p => p.name); },
      get players() { return r.snapshot.players.length; },
      get crew() { return root.PGCrew ? root.PGCrew.forRoom(r.snapshot.players) : null; },   // [{ name, animal, color }] by seat, when the page loads platform/crew.js
      view: () => r.view(),
      actions: () => (r.view() && r.view().canAct) || [],
      isOver: () => r.snapshot.status === "over",
      /* Milliseconds left on the server's round clock right now (engine deadline(), docs/game-contract.md), or null when nothing is timed.
         Every phone counts down from the same server time, and a refresh picks the clock up where it is. */
      clockLeft: () => { const c = r.snapshot && r.snapshot.clock; if (!c || r.snapshot.status !== "playing") return null; return Math.max(0, c.msLeft - (Date.now() - (stamps.get(r.snapshot) || Date.now()))); },
      clockKey: () => (r.snapshot && r.snapshot.clock && r.snapshot.clock.key) || null,
      act(p, action) { if (api.watching) { api.onError(T("You are watching. You play in the next game.")); return []; } r.act(action).catch(e => api.onError(e.message)); return []; },
      onError: toast,
      subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
      save: () => "", 
      restart() { const s = r.snapshot; if (s.host === s.you) (s.series && !s.series.done ? r.lobby() : r.rematch()).catch(e => api.onError(e.message)); },   // "Play again": the same game, or the next one of a series

      _emit(events) { subs.forEach(f => { try { f(events || [], null, null); } catch (e) { if (api.watching) watchBoard(r.snapshot); else console.error(e); } }); }
    };
    return api;
  }

  /* Everything the shell draws round a room, whoever owns the page. */
  function look(snap) {
    if (snap !== lastSnap) lastAt = Date.now();                             // drawing the same snapshot again (a change of language) must not wind the clocks back
    lastSnap = snap; paintBar(snap);
    const mine = snap.status === "playing" && !(snap.arcade && snap.arcade.startAt != null) && (snap.waiting || []).includes(snap.you);
    if (mine && wasMine === false && root.PGMusic) { root.PGMusic.sfx.tick(); root.PGMusic.buzz(20); }                        // a soft tick: it is your turn
    wasMine = mine; setTimeout(paintEnd, 0);
  }
  function wire() {
    room.onConnection(v => { conn = v; if (room) paintBar(room.snapshot); });
    room.onEvent((name, d) => { if (name === "react") popSticker(d); else if (name === "nudge") nudged(d); });
    if (root.PGMusic && root.PGMusic.at) { const at = root.PGMusic.at; root.PGMusic.at = (v, o) => { secretPhase = !!(v && o && o.secret && o.secret.includes(v.phase)); return at(v, o); }; }
    let queued = false; new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; if (room && lastSnap) { paintNext(); paintEnd(); } }); } }).observe(document.body, { childList: true, subtree: true });   // the page redraws itself whenever it likes
    if (root.PGLang) root.PGLang.onChange(() => { if (room) { look(room.snapshot); if (sheetOpen) paintSheet(room.snapshot); } });
  }
  /* For a page with its own room code (Midnight Manor, Dune Derby): call it once with the room from resumeRoom(). It adds the pill, stickers, nudges, the buttons after the game
     and the board for somebody who watches (board: true), and leaves everything else to the page. */
  function attach(r, o) {
    room = r; const number = r.snapshot.game, step = snap => { if (snap.status === "lobby") return; if (snap.game !== number) return root.location.reload(); look(snap); if (o && o.board && snap.watching) watchBoard(snap); };
    wire(); r.subscribe(step); step(r.snapshot);
  }
  /* Where a phone goes when its room is gone. A page that has kept its last result says so with window.PGKeep = code => address or null */
  const kept = code => { try { return (root.PGKeep && root.PGKeep(code)) || LOBBY; } catch (e) { return LOBBY; } };
  function boot(gameId, onGame) {
    const code = (q.get("room") || "").toUpperCase(); if (!code || !PG) return false;
    (async () => {
      const s = PG.loadSession();
      if (!s || s.code !== code) return goLobby(code);                 // an invite link for a room this phone has not joined: the lobby handles it
      try { room = await PG.resumeRoom({ server: s.server, code: s.code, token: s.token }); }
      catch (e) { PG.clearSession(); return root.location.replace(kept(code)); }
      const snap0 = room.snapshot; if (snap0.status === "lobby" || snap0.gameId !== gameId) return goLobby(code);
      const game = adapter(room), number = snap0.game, face = s => JSON.stringify([s.view, s.status, s.you, s.host, s.players, s.arcade]); let drawn = "", first = true, seats = "";
      const seat = () => { if (!root.PGCrew || !root.PGCrew.seat) return; const c = game.crew, sig = JSON.stringify(c); if (sig !== seats) { seats = sig; root.PGCrew.seat(c); } };
      seat(); if (root.PGMusic) root.PGMusic.room(game);                 // the tune plays on the host's phone only
      wire();
      room.onClose(msg => { toast(msg || T("The room closed.")); PG.clearSession(); room = null; setTimeout(() => root.location.replace(kept(code)), 1200); });
      room.subscribe((snap, events) => {
        if (snap.status === "lobby" || snap.gameId !== gameId) return goLobby(snap.code);
        if (snap.game !== number) return root.location.reload();            // the host played again: the page starts afresh, with nothing left over from the last game
        seat(); look(snap); if (sheetOpen) paintSheet(snap); if (document.getElementById("rs-watch")) watchBoard(snap);
        const now = face(snap); if (!first && ((events && events.length) || now !== drawn)) game._emit(events); drawn = now;       // a tap on Next, a vote or a new watcher changes only the pill: the page is left alone, animations and all
        if (root.PGFinish) root.PGFinish.refresh();
      });
      look(room.snapshot); drawn = face(room.snapshot);
      try { onGame(game); } catch (e) { if (!game.watching) throw e; watchBoard(room.snapshot); }
      first = false;
    })();
    return true;
  }
  root.RoomShell = { boot, attach, toast, sheetModel, pillModel, endRow, clockText, secret(on) { secretSet = on !== false; if (lastSnap) paintStickers(); } };
})(typeof window !== "undefined" ? window : globalThis);
