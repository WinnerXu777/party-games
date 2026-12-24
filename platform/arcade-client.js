/* Arcade client: what a race game page uses to take part in a room race, to show the other runners, and to run alone (medals, run of the day) (design: docs/arcade-contract.md).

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

  /* ---------------- the others on your own screen ----------------
     const riv = ArcadeClient.rivals(["z", "lane"]);   riv.take(runners)       // after every standings reply: keeps the two newest verified samples of each runner
     riv.at(seat, frame)                                                       // where that runner probably is at this frame: the newest sample, moved on at the speed between the two */
  function rivals(keys, maxAhead) {
    const by = {}, cap = maxAhead == null ? 150 : maxAhead;
    return {
      runners: [],
      take(rs) { this.runners = rs || []; for (const r of this.runners) { const k = by[r.seat] || (by[r.seat] = { prev: null, cur: null, shown: {} }); if (!k.cur || r.f > k.cur.f) { k.prev = k.cur; k.cur = r; } else if (r.f < k.cur.f) { by[r.seat] = { prev: null, cur: r, shown: {} }; } else k.cur = r; } },
      at(seat, frame, ease) {
        const k = by[seat]; if (!k || !k.cur || !k.cur.f) return null; const c = k.cur, p = k.prev, out = { seat, done: c.done, out: !!c.out, r: c };
        const ahead = c.done ? 0 : Math.max(0, Math.min(cap, frame - c.f)), df = p && c.f > p.f ? c.f - p.f : 0;
        for (const q of keys) { const want = c[q] + (df ? (c[q] - p[q]) / df * ahead : 0), was = k.shown[q]; out[q] = k.shown[q] = was == null || Math.abs(want - was) > 60 ? want : was + (want - was) * (ease == null ? 0.12 : ease); }        // glide to the new place instead of jumping
        return out;
      },
      clear() { for (const q in by) delete by[q]; this.runners = []; }
    };
  }
  root.ArcadeClient = { create, clock, rivals };

  /* ---------------- racing alone: medals, the run of the day, an instant restart ----------------
     const solo = ArcadeSolo.create({ id: "glowpath", medals: GLOW_MEDALS, gap: n => n + " points",      // medals: { "60": [bronze, silver, gold, maker] }, made by tools/race-medals.js
                                      run({ seed, quick, daily }) { ... } });                          // the page starts a run for one player; quick: no gate and no countdown
     solo.mount({ name: "Run of the day", note: "60 seconds" })          // puts the daily card on the setup screen and the restart button on the play screen
     solo.on(true)                                                       // this run is a solo run: shows the restart button
     solo.begin()                                                        // the run really started (uses up a try of the day)
     solo.finish(score, key)                                             // fills #between: the medal, how far the next one is, your best, Again / New course / Done
     solo.badge(score, key)                                              // the medal line alone, as markup
     Everything is kept on this phone only. The day is the phone's own date, so everyone who plays today gets the same course. */
  const NAMES = ["No medal yet", "Bronze", "Silver", "Gold", "Maker's medal"], LOW = ["", "bronze", "silver", "gold", "the maker's medal"];
  const DISC = [["#8a8f98", "#5d626b"], ["#E2A06A", "#A8622E"], ["#EEF3F8", "#9AA8B6"], ["#FFE27A", "#E0A21A"], ["#8FF0D8", "#1E9C8A"]];
  const medalOf = (cuts, n) => { let i = 0; if (cuts && n != null) while (i < 4 && n >= cuts[i]) i++; return i; };
  function medalSvg(i, size) {
    const c = DISC[i] || DISC[0], s = size || 40; if (!i) return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="22" r="12" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="4 4"/></svg>`;
    const rib = i === 4 ? ["#7B4FE0", "#4FB3F0"] : ["#D8433B", "#2F6FD0"];
    return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><path d="M11 1h8l4 13h-8z" fill="${rib[0]}"/><path d="M29 1h-8l-4 13h8z" fill="${rib[1]}"/><circle cx="20" cy="25" r="13" fill="${c[1]}"/><circle cx="20" cy="24" r="12" fill="${c[0]}"/><circle cx="20" cy="24" r="9" fill="none" stroke="${c[1]}" stroke-width="1.6"/>${i === 4 ? `<path d="M20 16.5l2.3 4.8 5.2.7-3.8 3.6 1 5.2-4.7-2.6-4.7 2.6 1-5.2-3.8-3.6 5.2-.7z" fill="#fff"/>` : `<text x="20" y="29" font-size="14" font-weight="900" font-family="system-ui,sans-serif" text-anchor="middle" fill="${c[1]}">${4 - i}</text>`}</svg>`;
  }
  const today = d => { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const seedOf = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };
  const RKEY = "party-games.races.v1", TRIES = 3;
  const CSS = `.as-medal{display:flex;align-items:center;gap:12px;text-align:left;justify-content:center}.as-medal b{display:block;font-size:18px}.as-medal span{font-size:14px;opacity:.9}
.as-box{display:flex;flex-direction:column;gap:12px}.as-hero{display:flex;justify-content:center;align-items:flex-end;gap:14px;min-height:114px}.as-hero svg{display:block}.as-shelf{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0;padding:0;list-style:none}
.as-shelf li{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;border-radius:14px;border:2px solid color-mix(in srgb,currentColor 18%,transparent);font-size:13px;font-weight:700;text-align:center}.as-shelf li.no svg{opacity:.32;filter:grayscale(.6)}.as-shelf li.top{border-color:currentColor;background:rgba(255,255,255,.1)}
.as-shelf li.top svg{animation:aspop .5s cubic-bezier(.2,.9,.25,1.3) both .25s}@keyframes aspop{from{transform:scale(.2) rotate(-40deg)}}@media (prefers-reduced-motion:reduce){.as-shelf li.top svg{animation:none}}.as-line{text-align:center;font-weight:700;margin:0}
.as-day{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center}.as-day p{margin:2px 0 0;font-size:13px;opacity:.85}.as-day .btn{min-height:46px;font-size:16px;padding:0 16px}
#asRestart{position:absolute;left:8px;bottom:8px;z-index:6;width:46px;height:46px;border-radius:50%;border:2px solid rgba(255,255,255,.55);background:rgba(10,16,30,.5);color:#fff;display:grid;place-items:center;padding:0;cursor:pointer}`;
  function createSolo(o) {
    const doc = root.document, $ = q => doc.querySelector(q), read = () => { try { return JSON.parse(localStorage.getItem(RKEY)) || {}; } catch (e) { return {}; } }, write = d => { try { localStorage.setItem(RKEY, JSON.stringify(d)); } catch (e) {} };
    const st = { on: false, daily: false, seed: 0, begun: false };
    const day = () => { const d = (read().daily || {})[o.id]; return d && d.date === today() ? d : { date: today(), tries: [] }; };
    const saveDay = d => { const all = read(); (all.daily = all.daily || {})[o.id] = d; write(all); };
    const cutsOf = key => (o.medals || {})[key] || null, bestKey = key => o.id + ":" + key;
    function medalLine(n, key) {
      const cuts = cutsOf(key), i = medalOf(cuts, n); if (!cuts) return "";
      const next = i < 4 ? (n == null ? o.none || "Finish to earn a medal" : o.gap(Math.max(1, cuts[i] - n)) + " to " + LOW[i + 1]) : "The best medal there is";
      return `<div class="as-medal" data-medal="${i}">${medalSvg(i, 52)}<div><b>${NAMES[i]}</b><span>${next}</span></div></div>`;
    }
    /* all four medals with what each one takes, the ones you have in colour */
    function shelf(n, key) {
      const cuts = cutsOf(key), i = medalOf(cuts, n); if (!cuts) return "";
      return `<ul class="as-shelf">${cuts.map((c, k) => `<li class="${k + 1 === i ? "top" : k + 1 > i ? "no" : ""}">${medalSvg(k + 1, 40)}<span>${o.show ? o.show(c) : c}</span></li>`).join("")}</ul>`;
    }
    const hero = (n, key) => { const C = root.PGCrew, i = medalOf(cutsOf(key), n); return C && C.figureSvg ? `<div class="as-hero">${C.figureSvg(C.at(0), { size: 112, pose: i ? "jump" : "stand", mood: i ? "cheer" : "calm" })}</div>` : ""; };
    function drawDay() {
      const el = $("#asDay"); if (!el) return; const d = day(), left = TRIES - d.tries.length, best = d.tries.length ? Math.max(...d.tries.map(x => x == null ? -1 : x)) : -1, key = o.dayKey;
      el.innerHTML = `${medalSvg(best >= 0 ? medalOf(cutsOf(key), best) : 0, 44)}<div><b>${st.label.name}</b><p>${best >= 0 ? "Today's best: " + (o.show ? o.show(best) : best) + ". " : ""}${left ? (left === TRIES ? "The same for everyone today. Best of three." : left + (left === 1 ? " try" : " tries") + " left.") : "All three tries used. A new one comes tomorrow."}</p></div><button type="button" class="btn" ${left ? "" : "disabled"}>Run</button>`;
      el.querySelector("button").onclick = () => start({ seed: seedOf(today() + ":" + o.id), daily: true });
    }
    function start(c) {
      if (c.daily && day().tries.length >= TRIES) { drawDay(); return; }
      st.on = true; st.daily = !!c.daily; st.seed = c.seed; st.begun = false; o.run({ seed: c.seed, quick: !!c.quick, daily: st.daily });
    }
    const api = {
      get active() { return st.on; }, get daily() { return st.daily; }, get seed() { return st.seed; },
      mount(label) {
        st.label = label; const css = doc.createElement("style"); css.textContent = CSS; doc.head.appendChild(css);
        const c = doc.createElement("div"); c.className = "card as-day"; c.id = "asDay"; doc.querySelector("#setup .card").after(c); drawDay();
        const b = doc.createElement("button"); b.type = "button"; b.id = "asRestart"; b.hidden = true; b.setAttribute("aria-label", "Start this run again"); b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.2-5.1" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M8.6 2.6L6.8 7.6l5 1.2z" fill="currentColor"/></svg>';
        b.addEventListener("click", () => { if (st.on) start({ seed: st.seed, quick: true, daily: st.daily && day().tries.length < TRIES }); }); (label.canvas ? $(label.canvas).parentNode : $("#play")).appendChild(b);
        const place = () => { const cv = $("#cv"); if (!cv || !cv.offsetHeight) return; const p = b.offsetParent || $("#play"), r = cv.getBoundingClientRect(), q = p.getBoundingClientRect(); b.style.bottom = "auto"; b.style.left = r.left - q.left + 8 + "px"; b.style.top = r.top - q.top + 8 + "px"; };
        st.place = place; addEventListener("resize", () => { if (!b.hidden) place(); });
      },
      start, refresh: drawDay,
      on(yes, seed) { st.on = !!yes; if (seed != null) st.seed = seed; if (!yes) st.daily = false; const b = $("#asRestart"); if (b) { b.hidden = !yes; if (yes) requestAnimationFrame(st.place); } },
      begin() { if (!st.on || st.begun) return; st.begun = true; if (st.daily) { const d = day(); d.tries.push(null); saveDay(d); } },
      badge: medalLine,
      finish(n, key) {                                                                     // n: the number the medals are measured in, or null for a run that earns none
        let box = $("#asBox"); if (!box) { box = doc.createElement("div"); box.id = "asBox"; box.className = "as-box"; $("#btnNext").closest(".screen").append(box); }
        const next = $("#btnNext"); (next.closest(".pg-act") || next).hidden = st.on; box.innerHTML = (st.on ? hero(n, key) : "") + medalLine(n, key) + (st.on ? shelf(n, key) : ""); if (!st.on) return;
        const all = read(), best = all.best = all.best || {}, k = bestKey(key), was = best[k]; let line = "";
        if (n != null) { if (st.daily) { const d = day(); if (d.tries.length) { const w = Math.max(-1, ...d.tries.slice(0, -1).map(x => x == null ? -1 : x)); d.tries[d.tries.length - 1] = n; saveDay(d); line = w < 0 ? "" : n > w ? "Your best run today." : "Today's best is still " + (o.show ? o.show(w) : w) + "."; } }
          else line = was == null ? "Your first time here." : n > was ? "New best! " + o.gap(n - was) + " better." : n === was ? "Exactly your best." : o.gap(was - n) + " behind your best.";
          if (was == null || n > was) { const now = read(); (now.best = now.best || {})[k] = n; write(now); } }
        const left = st.daily ? TRIES - day().tries.length : 1, again = st.daily && !left ? "" : `<button type="button" class="btn" data-as="again">${st.daily ? "Run again (" + left + " left)" : "Run again"}</button>`;
        const more = st.daily ? "" : `<button type="button" class="btn alt" data-as="new">${o.fresh || "New course"}</button>`, doneBtn = `<button type="button" class="btn alt" data-as="done">Done</button>`;
        box.innerHTML += (line ? `<p class="as-line">${line}</p>` : "") + (again ? doneBtn : "") + `<div class="pg-act">${more}${again || doneBtn}</div>`;                     // the pinned row: ui.css
        box.onclick = e => { const b = e.target.closest("[data-as]"); if (!b) return; const w = b.dataset.as; if (w === "again") start({ seed: st.seed, quick: true, daily: st.daily }); else if (w === "new") start({ seed: Math.floor(Math.random() * 4294967296), quick: true }); else { api.on(false); drawDay(); o.done(); } };
      }
    };
    return api;
  }
  root.ArcadeSolo = { create: createSolo, medalOf, medalSvg, seedOf, today, TRIES };
  if (typeof module !== "undefined" && module.exports) module.exports = Object.assign({}, root.ArcadeClient, { solo: root.ArcadeSolo });
})(typeof window !== "undefined" ? window : globalThis);
