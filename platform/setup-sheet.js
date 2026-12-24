/* Setup screens: the options card moves into a bottom sheet, with a one-line summary above the pinned Start button.
   A game opts in by putting data-sheet on its options card and loading this file. Styles are in ui.css.
   The card is never moved in the DOM, so the game's own ids and listeners keep working, and it survives re-renders. */
(() => {
  "use strict";
  let open = false, bar = null, queued = false, returnFocus = false;
  const root = document.documentElement;
  const zh = () => /^zh/i.test(root.lang || "");
  const short = s => String(s || "").replace(/\s*[（(].*?[)）]/g, "").replace(/\s+/g, " ").trim();
  const shown = el => !!el && el.getClientRects().length > 0;

  function summary(card) {
    const parts = [];
    card.querySelectorAll("select").forEach(s => {
      const o = s.options[s.selectedIndex]; if (!o) return;
      const name = s.dataset.sum;                     // data-sum="Seer" when the value alone would not make sense
      parts.push(name ? name + " " + short(o.text).toLowerCase() : short(o.text));
    });
    card.querySelectorAll("[data-sum-chips]").forEach(g => {
      const all = g.querySelectorAll("button"), on = g.querySelectorAll("button.on, button.active, button[aria-pressed=true]");
      if (all.length) parts.push(on.length === all.length ? (zh() ? "全部" : "all ") + (g.dataset.sumChips || "") : on.length + " / " + all.length + " " + (g.dataset.sumChips || ""));
    });
    card.querySelectorAll("[data-sum-toggle]").forEach(t => { if (t.matches(".on")) parts.push(t.dataset.sumToggle); });
    return parts.join(" · ");
  }

  function close() { open = false; returnFocus = true; apply(); }
  function apply() {
    queued = false;
    const card = document.querySelector("[data-sheet]");
    const start = document.getElementById("btnStart");
    const onSetup = !!card && shown(start);
    root.classList.toggle("has-setup-sheet", onSetup);
    if (!onSetup) { open = false; if (bar) bar.hidden = true; root.classList.remove("setup-sheet-open"); return; }
    if (!bar) {
      bar = document.createElement("button");
      bar.type = "button"; bar.className = "setup-summary"; bar.setAttribute("aria-haspopup", "dialog");
      bar.innerHTML = "<span></span><b></b>";
      bar.addEventListener("click", () => { open = true; apply(); const f = document.querySelector("[data-sheet] select, [data-sheet] button, [data-sheet] input"); if (f) f.focus({ preventScroll: true }); });
      document.body.appendChild(bar);
    }
    bar.hidden = false;
    const text = summary(card), change = zh() ? "修改" : "change";
    const [span, b] = bar.children;
    if (span.textContent !== text) span.textContent = text;
    if (b.textContent !== change) b.textContent = change;
    bar.setAttribute("aria-label", (zh() ? "修改设置：" : "Change options: ") + text);
    const h = start.getBoundingClientRect().height;
    root.style.setProperty("--start-h", Math.round(h) + "px");
    if (!card.querySelector(":scope > .setup-done")) {
      const done = document.createElement("button");
      done.type = "button"; done.className = "setup-done"; done.addEventListener("click", close);
      card.appendChild(done);
    }
    const done = card.querySelector(":scope > .setup-done"), label = zh() ? "完成" : "Done";
    if (done.textContent !== label) done.textContent = label;
    if (!card.previousElementSibling || !card.previousElementSibling.classList.contains("setup-shade")) {
      const shade = document.createElement("div");
      shade.className = "setup-shade"; shade.addEventListener("click", close);
      card.before(shade);
    }
    root.classList.toggle("setup-sheet-open", open);
    if (open) { card.setAttribute("role", "dialog"); card.setAttribute("aria-modal", "true"); }
    else { card.removeAttribute("role"); card.removeAttribute("aria-modal"); if (returnFocus) bar.focus({ preventScroll: true }); }
    returnFocus = false;
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(apply); } };
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden", "lang"] });
  document.addEventListener("change", queue);
  document.addEventListener("click", queue);
  document.addEventListener("keydown", e => { if (open && e.key === "Escape") close(); });
  addEventListener("resize", queue);
  queue();
})();
