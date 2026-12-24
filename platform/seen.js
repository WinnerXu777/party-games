/* Which questions, words and lots this phone has already seen, so the second game of an evening does not repeat the first.

     <script src="../../platform/seen.js"></script>        (before the page starts a game; the lobby loads it too)

   A page needs nothing else. platform/transport.js passes the list to the engine as options.avoid when a game starts, and stores what was used when it ends;
   in a room the host's phone supplies the list, and every phone remembers what the room has just seen. The engine does two things:

     newGame(config, rng)      const avoid = new Set(config.options.avoid || []), left = ALL.map((_, i) => i).filter(i => !avoid.has(i));
                               const from = left.length >= need ? left : ALL.map((_, i) => i);      // fewer than one game's worth left: start over
     used(state) -> [numbers]  the positions in ALL that this game showed

   Add new items at the END of a list: the numbers are positions.

     PGSeen.avoid("auction")          // the list for one game
     PGSeen.add("auction", [3, 17])   // remember these. If one of them was already on the list, the engine started over, so the list does too
     PGSeen.forget("auction")
   Checked in tools/test-finish.js. */
(function (root) {
  "use strict";
  const KEY = "party-games.seen.v1", MAX = 1000, TOP = 100000;
  /* a list of different whole numbers, at most 1,000 long: the server checks every list with this, because it comes from a phone */
  const clean = l => (Array.isArray(l) ? [...new Set(l.slice(0, MAX * 2).filter(x => Number.isInteger(x) && x >= 0 && x < TOP))].slice(-MAX) : []);
  const merge = (old, used) => { old = clean(old); used = clean(used); const had = new Set(old); return used.some(x => had.has(x)) ? used : clean(old.concat(used)); };
  function make(store) {
    const read = () => { try { const j = JSON.parse(store.getItem(KEY) || "{}"); return j && typeof j === "object" && !Array.isArray(j) ? j : {}; } catch (e) { return {}; } };
    const write = j => { try { store.setItem(KEY, JSON.stringify(j)); } catch (e) {} };
    return {
      avoid: id => clean(read()[id]),
      add(id, used) { if (!id || !clean(used).length) return; const j = read(); j[id] = merge(j[id], used); write(j); },
      forget(id) { const j = read(); delete j[id]; write(j); }
    };
  }
  const pure = { clean, merge, make, KEY, MAX };
  if (typeof document === "undefined") { if (typeof module !== "undefined" && module.exports) module.exports = pure; return; }
  let store = null; try { store = root.localStorage; } catch (e) {}
  root.PGSeen = Object.assign(pure, make(store || { getItem: () => null, setItem() {} }));
})(typeof window !== "undefined" ? window : globalThis);
