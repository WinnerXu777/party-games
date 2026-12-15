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
  const q = new URLSearchParams(root.location.search);
  let room = null, bar = null, conn = true;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function goLobby(code) { if (room) room.close(); root.location.replace(LOBBY + (code ? "?room=" + encodeURIComponent(code) : "")); }

  function css() {
    if (document.getElementById("rs-css")) return;
    const st = document.createElement("style"); st.id = "rs-css";
    st.textContent = "#rs-bar{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9000;max-width:calc(100vw - 16px);display:flex;gap:8px;align-items:center;" +
      "background:rgba(20,20,24,.9);color:#fff;font:600 13px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:6px 6px 6px 14px;border-radius:999px;box-shadow:0 4px 18px rgba(0,0,0,.35)}" +
      "#rs-bar b{letter-spacing:.12em}#rs-bar .rs-st{opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40vw}#rs-bar .rs-off{color:#ffb4a8}" +
      "#rs-bar button{font:inherit;min-height:36px;padding:0 14px;border-radius:999px;border:0;background:#fff;color:#111;cursor:pointer}#rs-bar button:focus-visible{outline:3px solid #7fb2ff;outline-offset:2px}" +
      "#rs-bar .rs-go{background:#ffd34d}body.rs-room{padding-bottom:64px}" +
      "body:has([aria-modal=\"true\"].open,[aria-modal=\"true\"].show,dialog[open]) #rs-bar{display:none}";
    document.head.appendChild(st);
  }
  function paintBar(snap) {
    if (!bar) { css(); bar = document.createElement("div"); bar.id = "rs-bar"; bar.setAttribute("role", "status"); document.body.appendChild(bar); document.body.classList.add("rs-room"); }
    const v = snap.view || {}, host = snap.host === snap.you, over = snap.status === "over" || v.phase === "over" || v.over;
    let st = "";
    if (over) st = host ? "Game over" : "Game over. Waiting for the host";
    else if (typeof v.turn === "number" && snap.players[v.turn]) st = v.turn === snap.you ? "Your turn" : "Waiting for " + esc(snap.players[v.turn].name);
    bar.innerHTML = `<b>${esc(snap.code)}</b>` + (conn ? "" : `<span class="rs-off">Reconnecting…</span>`) + (st ? `<span class="rs-st">${st}</span>` : "") +
      (over && host ? `<button class="rs-go" data-rs="lobby">Back to the lobby</button>` : "") + `<button data-rs="leave">Leave</button>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-rs]"); if (!b || !room) return;
    if (b.dataset.rs === "lobby") room.lobby().catch(x => toast(x.message));
    else if (b.dataset.rs === "leave") { if (!root.confirm("Leave this room? A computer will take your turns.")) return; const r = room; r.leave(); PG.clearSession(); room = null; root.location.replace(LOBBY); }
  });
  function toast(msg) {
    let t = document.getElementById("rs-toast");
    if (!t) { t = document.createElement("div"); t.id = "rs-toast"; t.setAttribute("role", "alert"); t.style.cssText = "position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:9001;background:#fff;color:#111;font:600 14px system-ui,sans-serif;padding:10px 16px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:min(92vw,420px)"; document.body.appendChild(t); }
    t.textContent = msg; t.style.display = "block"; clearTimeout(t._t); t._t = setTimeout(() => { t.style.display = "none"; }, 2600);
  }

  /* a createLocal-shaped object backed by the room */
  function adapter(r) {
    const subs = new Set();
    const api = {
      isRoom: true, room: r,
      get me() { return r.me; },
      get names() { return r.snapshot.players.map(p => p.name); },
      get players() { return r.snapshot.players.length; },
      view: () => r.view(),
      actions: () => (r.view() && r.view().canAct) || [],
      isOver: () => r.snapshot.status === "over",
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
      const game = adapter(room); let first = true;
      room.onConnection(v => { conn = v; if (room) paintBar(room.snapshot); });
      room.onClose(msg => { toast(msg || "The room closed."); PG.clearSession(); room = null; setTimeout(() => root.location.replace(LOBBY), 1200); });
      room.subscribe((snap, events) => {
        if (snap.status === "lobby" || snap.gameId !== gameId) return goLobby(snap.code);
        paintBar(snap); if (!first) game._emit(events);
      });
      paintBar(room.snapshot);
      onGame(game); first = false;
    })();
    return true;
  }
  root.RoomShell = { boot, toast };
})(typeof window !== "undefined" ? window : globalThis);
