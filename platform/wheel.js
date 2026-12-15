/* Wheel: a steering control for a touch screen. It turns a finger into one number, a steering level from -1 (full left) to +1 (full right), and
   tells the page whenever that number changes. It knows nothing about any game.

     const w = Wheel.create(hostElement, { mode: "dir", onChange: level => {...} });    // level is an integer -10..10
     w.setMode("wheel");  w.mode  w.level  w.destroy();

   Two modes (the page decides which one is the default and whether the player may switch):
     "dir"   drag to a direction. Touch anywhere in the pad and drag: the arrow follows your finger, and the car turns toward where the arrow points
             (straight up is straight on, sideways is full lock). Lift your finger and the car goes straight again. The point you first touched is the
             centre, and it follows your finger if you drag far, so the thumb never runs off the pad.
     "wheel" a steering wheel. Put a finger on the rim and turn it round, like a real wheel (a quarter of a turn is full lock). Let go and it
             springs back to the middle.
   The host element is only given a size by the page's own style. The pictures use the CSS variables --wheel-rim, --wheel-hub, --wheel-knob and
   --wheel-mark (colours), so every game draws it in its own style. Keys: left/right arrows (or A/D) nudge the level while held, and the page
   can also call set(level). There is no timing in here: the page reads the level at its own pace and sends at most a change every few frames. */
(function (root) {
  "use strict";
  const NS = "http://www.w3.org/2000/svg", DEAD = 6, MAXR = 70, FULL = 90 * Math.PI / 180, LOCK = 100 * Math.PI / 180;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

  function create(host, o) {
    o = o || {};
    let mode = o.mode === "wheel" ? "wheel" : "dir", level = 0, raw = 0, id = null, ax = 0, ay = 0, a0 = 0, rot = 0, rot0 = 0, spring = 0, keyDir = 0, dead = false;
    host.style.touchAction = "none"; host.style.userSelect = "none"; host.style.webkitUserSelect = "none"; host.style.position = host.style.position || "relative";
    host.setAttribute("role", "slider"); host.setAttribute("aria-label", o.label || "Steering. Drag to steer; arrow keys also work."); host.setAttribute("aria-valuemin", "-10"); host.setAttribute("aria-valuemax", "10"); host.setAttribute("aria-valuenow", "0"); host.tabIndex = 0;
    const svg = el("svg", { viewBox: "0 0 200 200", width: "100%", height: "100%", "aria-hidden": "true", preserveAspectRatio: "xMidYMid meet" }); svg.style.display = "block"; svg.style.pointerEvents = "none"; host.appendChild(svg);
    const wheel = el("g", {}, svg), dirG = el("g", {}, svg);
    // the wheel picture: a rim, three spokes, a hub and a mark at the top
    el("circle", { cx: 100, cy: 100, r: 86, fill: "none", stroke: "var(--wheel-rim,#333)", "stroke-width": 16 }, wheel);
    el("path", { d: "M100 100 L20 112 M100 100 L180 112 M100 100 L100 178", stroke: "var(--wheel-rim,#333)", "stroke-width": 11, "stroke-linecap": "round", fill: "none" }, wheel);
    el("circle", { cx: 100, cy: 100, r: 20, fill: "var(--wheel-hub,#555)" }, wheel);
    el("rect", { x: 94, y: 8, width: 12, height: 26, rx: 4, fill: "var(--wheel-mark,#e33)" }, wheel);
    // the direction picture: a ring, a dead-centre dot, and an arrow that follows the finger
    el("circle", { cx: 100, cy: 100, r: 88, fill: "none", stroke: "var(--wheel-rim,#333)", "stroke-width": 6, "stroke-dasharray": "3 9", opacity: 0.7 }, dirG);
    el("path", { d: "M100 12 L100 30 M12 100 L30 100 M188 100 L170 100", stroke: "var(--wheel-rim,#333)", "stroke-width": 5, "stroke-linecap": "round", opacity: 0.7 }, dirG);
    const arrow = el("g", {}, dirG); el("path", { d: "M100 100 L100 40", stroke: "var(--wheel-mark,#e33)", "stroke-width": 12, "stroke-linecap": "round" }, arrow); el("path", { d: "M80 56 L100 28 L120 56 Z", fill: "var(--wheel-mark,#e33)" }, arrow);
    const knob = el("circle", { cx: 100, cy: 100, r: 15, fill: "var(--wheel-knob,#555)" }, dirG);

    function emit(v) { v = Math.round(clamp(v, -1, 1) * 10); if (v !== level) { level = v; host.setAttribute("aria-valuenow", String(v)); if (o.onChange) o.onChange(level); } }
    function paint() {
      wheel.style.display = mode === "wheel" ? "" : "none"; dirG.style.display = mode === "dir" ? "" : "none";
      wheel.setAttribute("transform", "rotate(" + (rot * 180 / Math.PI).toFixed(1) + " 100 100)");
      const ang = raw * (FULL), len = id != null ? 46 : 0;
      arrow.setAttribute("transform", "rotate(" + (ang * 180 / Math.PI).toFixed(1) + " 100 100)"); arrow.style.opacity = id != null ? 1 : 0.35;
      knob.setAttribute("cx", (100 + Math.sin(ang) * len * (id != null ? 1 : 0)).toFixed(1)); knob.setAttribute("cy", (100 - Math.cos(ang) * len * (id != null ? 1 : 0)).toFixed(1));
    }
    const local = e => { const r = host.getBoundingClientRect(); return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2, r: r }; };
    const turnOf = (x, y) => Math.atan2(x, -y);                                    // 0 = straight up, positive = clockwise

    function down(e) {
      if (dead || id != null) return; e.preventDefault(); id = e.pointerId; try { host.setPointerCapture(id); } catch (x) {}
      const p = local(e); cancelAnimationFrame(spring);
      if (mode === "dir") { ax = e.clientX; ay = e.clientY; raw = 0; emit(0); }
      else { a0 = turnOf(p.x, p.y); rot0 = rot; }
      paint();
    }
    function move(e) {
      if (e.pointerId !== id) return;
      if (mode === "dir") {
        let dx = e.clientX - ax, dy = e.clientY - ay; const d = Math.sqrt(dx * dx + dy * dy);
        if (d > MAXR) { ax += dx * (d - MAXR) / d; ay += dy * (d - MAXR) / d; dx = e.clientX - ax; dy = e.clientY - ay; }
        raw = d < DEAD ? 0 : clamp(turnOf(dx, dy) / FULL, -1, 1);                    // pointing down (backwards) counts as full lock to that side
        emit(raw);
      } else {
        const p = local(e); let d = turnOf(p.x, p.y) - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        rot = clamp(rot0 + d, -LOCK, LOCK); rot0 = rot; a0 = turnOf(p.x, p.y); raw = rot / (LOCK * 0.9); emit(raw);
      }
      paint();
    }
    function up(e) {
      if (e.pointerId !== id) return; try { host.releasePointerCapture(id); } catch (x) {} id = null; raw = 0; emit(0);
      if (mode === "wheel") { const t0 = rot, start = performance.now(); const back = now => { const k = Math.min(1, (now - start) / 160); rot = t0 * (1 - k); if (id == null) { paint(); if (k < 1) spring = requestAnimationFrame(back); } }; if (matchMedia("(prefers-reduced-motion: reduce)").matches) rot = 0; else spring = requestAnimationFrame(back); }
      paint();
    }
    const typing = e => e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
    const onKey = e => {
      if (dead || typing(e) || !host.offsetParent || !/^(ArrowLeft|ArrowRight|a|d|A|D)$/.test(e.key) || e.repeat) return;
      keyDir = /Left|a|A/.test(e.key) ? -1 : 1; raw = keyDir; emit(raw); rot = keyDir * LOCK * 0.9; paint(); e.preventDefault();
    };
    const onKeyUp = e => { if (!dead && !typing(e) && /^(ArrowLeft|ArrowRight|a|d|A|D)$/.test(e.key)) { keyDir = 0; raw = 0; rot = 0; emit(0); paint(); } };
    host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move); host.addEventListener("pointerup", up); host.addEventListener("pointercancel", up);
    addEventListener("keydown", onKey); addEventListener("keyup", onKeyUp);
    host.addEventListener("contextmenu", e => e.preventDefault());
    paint();
    return {
      get mode() { return mode; }, get level() { return level; }, get active() { return id != null; },
      setMode(m) { mode = m === "wheel" ? "wheel" : "dir"; id = null; raw = 0; rot = 0; emit(0); paint(); },
      set(v) { raw = clamp(v / 10, -1, 1); emit(raw); rot = raw * LOCK * 0.9; paint(); },
      destroy() { dead = true; removeEventListener("keydown", onKey); removeEventListener("keyup", onKeyUp); cancelAnimationFrame(spring); host.innerHTML = ""; }
    };
  }
  root.Wheel = { create };
  if (typeof module !== "undefined" && module.exports) module.exports = root.Wheel;
})(typeof window !== "undefined" ? window : globalThis);
