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
   The shell adds a small bar at the bottom (room code, whose turn, connection, Leave, and for the host "Back to the lobby" after the game),
   and sends the phone back to the lobby when the host returns the room there. See docs/game-contract.md (the shared lobby). */
(function (root) {
  "use strict";
  const PG = root.PartyGames, LOBBY = "../../lobby/";
  const q = new URLSearchParams(root.location ? root.location.search : "");
  let room = null, bar = null, conn = true, sheet = null, sheetOpen = false, shownFor = "", lastSnap = null, sheetFrom = null;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function goLobby(code) { if (room) room.close(); root.location.replace(LOBBY + (code ? "?room=" + encodeURIComponent(code) : "")); }

  function css() {
    if (document.getElementById("rs-css")) return;
    const st = document.createElement("style"); st.id = "rs-css";
    st.textContent = "#rs-bar{position:fixed;left:0;right:0;margin:0 auto;width:fit-content;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9000;max-width:calc(100vw - 16px);display:flex;flex-wrap:wrap;justify-content:center;gap:6px 8px;align-items:center;" +
      "background:rgba(20,20,24,.9);color:#fff;font:600 13px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:6px 6px 6px 12px;border-radius:22px;box-shadow:0 4px 18px rgba(0,0,0,.35)}" +
      "#rs-bar b{letter-spacing:.12em}#rs-bar .rs-st{opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100vw - 48px)}#rs-bar .rs-off{color:#ffb4a8}#rs-bar .rs-clock{font-variant-numeric:tabular-nums;font-weight:700;background:rgba(255,255,255,.16);border-radius:999px;padding:3px 9px}" +
      "#rs-bar button{font:inherit;min-height:36px;padding:0 12px;border-radius:999px;border:0;background:#fff;color:#111;cursor:pointer}#rs-bar button:focus-visible{outline:3px solid #7fb2ff;outline-offset:2px}" +
      "#rs-bar .rs-go,#rs-bar .rs-on{background:#ffd34d}body.rs-room{padding-bottom:104px}" +
      // games pin their action buttons to the bottom of the screen: lift them clear of the room bar (--rs-h is its height, set in paintBar)
      "body.rs-room .playbar,body.rs-room .actbar,body.rs-room .dock{padding-bottom:calc(var(--rs-h,48px) + 16px + env(safe-area-inset-bottom))}body.rs-room #btnVote{bottom:calc(var(--rs-h,48px) + 16px + env(safe-area-inset-bottom))}" +
      "@media (orientation:landscape) and (max-height:520px){body.rs-room .playbar,body.rs-room .actbar,body.rs-room .dock{padding-bottom:calc(var(--rs-h,44px) + 10px + env(safe-area-inset-bottom))}}" +
      "@media (orientation:landscape) and (max-height:520px){#rs-bar{left:8px;right:auto;margin:0;bottom:calc(6px + env(safe-area-inset-bottom));max-width:min(48vw,400px)}body.rs-room{padding-bottom:64px}#rs-bar button{min-height:32px}#rs-sheet .rs-card{max-height:92vh}}" +
      "body:has([aria-modal=\"true\"].open,[aria-modal=\"true\"].show,dialog[open]) #rs-bar{display:none}" +
      "#rs-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9100;display:none;justify-content:center;font:500 15px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#rs-sheet.open{display:flex}" +
      "#rs-sheet .rs-card{width:min(100%,460px);max-height:82vh;overflow:auto;background:#17171c;color:#fff;border-radius:18px 18px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.45)}" +
      "#rs-sheet h3{margin:0 0 2px;font-size:18px}#rs-sheet .rs-sub{margin:0 0 10px;opacity:.75;font-size:13px}" +
      "#rs-sheet .rs-row{display:grid;grid-template-columns:28px 1fr auto 52px;gap:8px;align-items:center;padding:9px 0;border-top:1px solid rgba(255,255,255,.12)}" +
      "#rs-sheet .rs-row.me{font-weight:700}#rs-sheet .rs-nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rs-sheet .rs-gain{color:#ffd34d}#rs-sheet .rs-tie{margin-left:6px;font-size:12px;font-weight:500;opacity:.7}#rs-sheet .rs-tot{text-align:right;font-variant-numeric:tabular-nums}" +
      "#rs-sheet .rs-head{display:grid;grid-template-columns:28px 1fr auto 52px;gap:8px;font-size:12px;opacity:.65;padding-bottom:4px}#rs-sheet .rs-head span:nth-child(n+3){text-align:right}" +
      "#rs-sheet .rs-act{display:flex;gap:8px;margin-top:12px}#rs-sheet button{font:inherit;min-height:44px;padding:0 18px;border-radius:999px;border:0;background:#fff;color:#111;cursor:pointer;flex:1}#rs-sheet button.rs-go{background:#ffd34d}#rs-sheet button:focus-visible{outline:3px solid #7fb2ff;outline-offset:2px}";
    document.head.appendChild(st);
  }
  const T = (s, v) => root.PGLang ? root.PGLang.t(s, v) : v ? String(s).replace(/\{([a-zA-Z]+)\}/g, (m, k) => (k in v ? v[k] : m)) : s;   // English when lang.js is not loaded (Node tests)
  function paintBar(snap) {
    if (!bar) { css(); bar = document.createElement("div"); bar.id = "rs-bar"; bar.setAttribute("role", "status"); document.body.appendChild(bar); document.body.classList.add("rs-room");
      const measure = () => document.documentElement.style.setProperty("--rs-h", bar.offsetHeight + "px");   // it wraps to two rows on narrow screens and long series
      if (root.ResizeObserver) new root.ResizeObserver(measure).observe(bar); }
    const v = snap.view || {}, host = snap.host === snap.you, over = snap.status === "over" || v.phase === "over" || v.over;
    let st = "";
    const sr = snap.series, srLine = sr ? (over ? (sr.counted === false ? T("Game not counted") : T("Game {i}/{t}", { i: Math.max(sr.played, 1), t: sr.total }) + (sr.done ? T(", done") : "")) : T("Game {i}/{t}", { i: Math.min(sr.played + 1, sr.total), t: sr.total })) : "";
    if (over) st = T(host ? "Game over" : "Game over. Waiting for the host");
    else if (typeof v.turn === "number" && snap.players[v.turn]) st = v.turn === snap.you ? T("Your turn") : T("Waiting for {name}", { name: esc(snap.players[v.turn].name) });
    const sk = !over && snap.status === "playing" && snap.skip, skipBtn = sk ? `<button data-rs="skip" aria-pressed="${sk.mine}" aria-label="${esc(T("Vote to skip this game"))}"${sk.mine ? ' class="rs-on"' : ""}>${T("Skip")}${sk.votes ? " " + sk.votes + "/" + sk.need : ""}</button>` : "";
    bar.innerHTML = `<b>${esc(snap.code)}</b>` + (conn ? "" : `<span class="rs-off">${T("Reconnecting…")}</span>`) + (srLine ? `<span class="rs-st">${esc(srLine)}</span>` : "") + (snap.clock && !over ? `<span class="rs-clock" aria-hidden="true" data-left="${Math.round(snap.clock.msLeft)}" data-at="${Date.now()}">${clockText(snap.clock.msLeft)}</span>` : "") + (st ? `<span class="rs-st">${st}</span>` : "") +
      (sr && sr.played > 0 ? `<button data-rs="scores">${T("Scores")}</button>` : "") + skipBtn +
      (over && host ? `<button class="rs-go" data-rs="lobby">${T(sr ? (sr.done ? "Final scores" : "Next game") : "Back to the lobby")}</button>` : "") + `<button data-rs="leave">${T("Leave")}</button>`;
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
  if (typeof document === "undefined") { if (typeof module !== "undefined") module.exports = { sheetModel, clockText }; return; }   // loaded by a Node test: only the pure model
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
      const back = sheetFrom && sheetFrom !== document.body && document.contains(sheetFrom) ? sheetFrom : document.querySelector('#rs-bar [data-rs="scores"]');
      sheetFrom = null; if (back && back.focus) back.focus();
    }
  }
  function trackSheet(snap) {                                           // open it once when a game ends (counted or not), whoever is looking
    const sr = snap.series; lastSnap = snap;
    if (snap.status === "over" && sr && sr.counted !== null) { const key = sr.counted ? "g" + sr.played : "nc"; if (shownFor !== key) { shownFor = key; sheetOpen = true; } }
    paintSheet(snap);
  }
  setInterval(() => { const el = document.querySelector("#rs-bar .rs-clock"); if (el) el.textContent = clockText(+el.dataset.left - (Date.now() - +el.dataset.at)); }, 250);   // the server says how long is left; the phone only counts down
  document.addEventListener("keydown", e => {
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
    else if (b.dataset.rs === "scores") { sheetOpen = true; if (lastSnap) paintSheet(lastSnap); }
    else if (b.dataset.rs === "skip") { const sk = lastSnap && lastSnap.skip; if (sk && !sk.mine && sk.votes + 1 >= sk.need && !root.confirm(T("Skip this game? Your vote is the last one needed, so it ends now."))) return; room.skipVote().catch(x => toast(x.message)); }
    else if (b.dataset.rs === "lobby") room.lobby().catch(x => toast(x.message));
    else if (b.dataset.rs === "leave") { if (!root.confirm(T("Leave this room? A computer will take your turns."))) return; const r = room; r.leave(); PG.clearSession(); room = null; root.location.replace(LOBBY); }
  });
  function toast(msg) {
    let t = document.getElementById("rs-toast");
    if (!t) { t = document.createElement("div"); t.id = "rs-toast"; t.setAttribute("role", "alert"); t.style.cssText = "position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:9001;background:#fff;color:#111;font:600 14px system-ui,sans-serif;padding:10px 16px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:min(92vw,420px)"; document.body.appendChild(t); }
    t.textContent = T(msg); t.style.display = "block"; clearTimeout(t._t); t._t = setTimeout(() => { t.style.display = "none"; }, 2600);
  }

  /* a createLocal-shaped object backed by the room */
  function adapter(r) {
    const subs = new Set(), stamps = new WeakMap();                        // when each snapshot arrived, to count the clock down from it
    stamps.set(r.snapshot, Date.now()); r.subscribe(snap => stamps.set(snap, Date.now()));
    const api = {
      isRoom: true, room: r,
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
      act(p, action) { r.act(action).catch(e => api.onError(e.message)); return []; },
      onError: toast,
      subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
      save: () => "", restart() { if (r.snapshot.host === r.me) r.lobby().catch(e => api.onError(e.message)); },
      _emit(events) { subs.forEach(f => { try { f(events || [], null, null); } catch (e) { console.error(e); } }); }
    };
    return api;
  }

  function boot(gameId, onGame) {
    const code = (q.get("room") || "").toUpperCase(); if (!code || !PG) return false;
    (async () => {
      const s = PG.loadSession();
      if (!s || s.code !== code) return goLobby(code);                 // an invite link for a room this phone has not joined: the lobby handles it
      try { room = await PG.resumeRoom({ server: s.server, code: s.code, token: s.token }); }
      catch (e) { PG.clearSession(); return root.location.replace(LOBBY); }
      const snap0 = room.snapshot; if (snap0.status === "lobby" || snap0.gameId !== gameId) return goLobby(code);
      const game = adapter(room); let first = true, seats = "";
      const seat = () => { if (!root.PGCrew || !root.PGCrew.seat) return; const c = game.crew, sig = JSON.stringify(c); if (sig !== seats) { seats = sig; root.PGCrew.seat(c); } };
      seat(); if (root.PGMusic) root.PGMusic.room(game);                 // the tune plays on the host's phone only
      room.onConnection(v => { conn = v; if (room) paintBar(room.snapshot); });
      room.onClose(msg => { toast(msg || T("The room closed.")); PG.clearSession(); room = null; setTimeout(() => root.location.replace(LOBBY), 1200); });
      room.subscribe((snap, events) => {
        if (snap.status === "lobby" || snap.gameId !== gameId) return goLobby(snap.code);
        seat(); paintBar(snap); trackSheet(snap); if (!first) game._emit(events);
      });
      paintBar(room.snapshot); trackSheet(room.snapshot);
      if (root.PGLang) root.PGLang.onChange(() => { if (room) { paintBar(room.snapshot); trackSheet(room.snapshot); } });
      onGame(game); first = false;
    })();
    return true;
  }
  root.RoomShell = { boot, toast, sheetModel, clockText };
})(typeof window !== "undefined" ? window : globalThis);
