/* Arcade client: what a race game page uses to take part in a room race (design: docs/arcade-contract.md).

     const ac = ArcadeClient.create({ server, code, token });          // server/code/token: PartyGames.loadSession() or the room object
     await ac.sync();                                                  // a few request/response samples: how far the server clock is from this phone's
     ac.localTime(snapshot.arcade.startAt)                             // the moment (on clock()) the race starts, in this phone's own time
     ac.clock()                                                        // this phone's monotonic millisecond clock
     ac.press(frame, code)                                             // record one input, [frame, code], in the log
     ac.start(); ac.report(frame)                                      // begin sending once a second; tell it how far the local run has got
     ac.finish(frame)                                                  // the local run ended: keep sending until the server has acknowledged this frame
     ac.onStandings(fn)                                                // fn(runners) after every reply: everyone's score and distance
     ac.acked  ac.online  ac.offset  ac.rtt                            // read-only facts

   It never decides anything about the game. It keeps the whole input log, and every message carries everything from the last frame the server
   acknowledged, so a lost message, a slow reply or a dropped connection only delays the report: the next one repeats what was missing.
   Only one request is in flight at a time and the rate stays near one a second, which is what the server's per-token budget allows. */
(function (root) {
  "use strict";
  const clock = () => (root.performance && performance.timeOrigin ? performance.timeOrigin + performance.now() : Date.now());

  function create(o) {
    const url = (o.server || "").replace(/\/+$/, "") + "/api/rooms/" + encodeURIComponent(o.code) + "/arcade?token=" + encodeURIComponent(o.token);
    const samples = [], listeners = new Set(), log = [];
    let offset = 0, haveClock = false, acked = 0, reported = 0, finalFrame = null, timer = null, busy = false, online = true, backoff = 0, tickMs = 1000, stopped = false, lastError = "", last = null, doneSince = 0;

    async function post(body) {
      const t0 = clock();
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const t1 = clock(); let j = null; try { j = await r.json(); } catch (e) {}
      if (r.status === 429) { backoff = Date.now() + 1500; throw new Error("slow down"); }
      if (!r.ok) throw new Error((j && j.error) || "The server said no (" + r.status + ").");
      if (j && typeof j.now === "number") { samples.push({ rtt: t1 - t0, off: j.now - (t0 + t1) / 2, at: t1 }); if (samples.length > 24) samples.shift(); pick(); }
      return j;
    }
    function pick() {                                                      // the sample with the shortest round trip is the least distorted by queueing
      let best = null; samples.forEach(s => { if (!best || s.rtt < best.rtt) best = s; });
      if (best) { offset = best.off; haveClock = true; api.rtt = best.rtt; }
    }
    async function sync(n, gap) {
      n = n || 6; gap = gap == null ? 220 : gap;
      for (let i = 0; i < n; i++) { try { await post({ sync: true }); online = true; } catch (e) { if (e.message !== "slow down") online = false; } if (i < n - 1) await new Promise(r => setTimeout(r, gap)); }
      return api.offset;
    }
    function standings(j) { if (j && j.runners) { last = j; listeners.forEach(f => { try { f(j.runners, j); } catch (e) { console.error(e); } }); } }

    async function send() {
      if (busy || stopped || Date.now() < backoff) return;
      const upTo = finalFrame != null ? finalFrame : reported;
      if (upTo <= acked && finalFrame == null) return;                      // nothing new
      if (finalFrame != null && acked >= finalFrame) { if (!doneSince) doneSince = Date.now(); return; }
      busy = true;
      try {
        const j = await post({ sync: true, tick: { from: acked, upTo, log: log.filter(e => e[0] >= acked && e[0] < upTo) } });
        online = true; lastError = j.ok === false ? j.error : "";
        if (typeof j.acked === "number" && j.acked > acked) acked = j.acked;
        standings(j);
      } catch (e) { if (e.message !== "slow down") online = false; }
      busy = false;
    }
    const api = {
      get offset() { return offset; }, get acked() { return acked; }, get online() { return online; }, get haveClock() { return haveClock; }, get lastError() { return lastError; }, get log() { return log; }, get last() { return last; },
      rtt: null, clock, sync, post,
      serverNow() { return clock() + offset; },
      localTime(serverMs) { return serverMs - offset; },                      // a server timestamp, as a moment on this phone's clock()
      press(frame, code) { log.push([frame, code]); },
      report(frame) { reported = Math.max(reported, frame); },
      finish(frame) { finalFrame = frame; reported = Math.max(reported, frame); send(); },
      get finished() { return finalFrame != null && acked >= finalFrame; },
      resume(frame) { acked = reported = Math.max(acked, frame); },           // a reloaded phone carries on from what the server verified
      start(ms) { tickMs = ms || tickMs; if (!timer) timer = setInterval(send, tickMs); },
      stop() { stopped = true; clearInterval(timer); timer = null; },
      onStandings(fn) { listeners.add(fn); return () => listeners.delete(fn); }
    };
    return api;
  }
  root.ArcadeClient = { create, clock };
  if (typeof module !== "undefined" && module.exports) module.exports = root.ArcadeClient;
})(typeof window !== "undefined" ? window : globalThis);
