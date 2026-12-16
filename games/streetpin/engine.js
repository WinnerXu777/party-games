/* Streetpin — dual street-view pin-drop duel with server deadline & 3-level bots */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const VALID_ROUNDS = [3, 5, 7];
  const ROUND_MS = 60000;
  const PIN_COLORS = ["#E85D3F", "#2E86AB", "#2A9D8F", "#9B5DE5", "#E9A03B", "#D84A7F"];

  const STRINGS = {
    title: "Streetpin",
    prompt: "Inspect both street views and drop your pin on the world map.",
    overTitle: "Expedition Complete"
  };

  // Rough continental land boxes for "easy" bots (no access to answer)
  const LAND_BOXES = [
    [35, 65, -10, 40],    // Europe
    [10, 50, 70, 145],    // Asia
    [25, 55, -125, -70],  // North America
    [-40, 10, -78, -38],  // South America
    [-34, 34, -15, 42],   // Africa
    [-42, -14, 115, 175]  // Oceania
  ];

  // Major world cities for "medium" bots (guessing blind, no access to answer)
  const MAJOR_CITIES = [
    [35.68, 139.76], [37.56, 126.97], [13.75, 100.50], [1.28, 103.85], [28.61, 77.20],
    [48.85, 2.35], [51.50, -0.12], [40.41, -3.70], [41.90, 12.49], [52.52, 13.40],
    [59.33, 18.06], [41.01, 28.97], [30.04, 31.23], [-33.92, 18.42], [6.52, 3.37],
    [40.71, -74.00], [34.05, -118.24], [43.65, -79.38], [19.43, -99.13], [-23.55, -46.63],
    [-34.60, -58.38], [-12.04, -77.04], [-33.86, 151.20], [-36.84, 174.76], [38.71, -9.14]
  ];

  function loadBank() {
    if (typeof require === "function") {
      try {
        const b = require("./content/spots.json");
        if (Array.isArray(b)) return b;
      } catch (e) {}
    }
    if (root && root.GameContent && Array.isArray(root.GameContent["streetpin/spots"])) {
      return root.GameContent["streetpin/spots"];
    }
    return [];
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const rad = d => (d * Math.PI) / 180;
    const dLat = rad(lat2 - lat1);
    const dLon = rad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function scoreForKm(km) {
    if (km <= 1) return 5000;
    return Math.max(0, Math.round(5000 * Math.exp(-km / 2000)));
  }

  function clampLat(lat) {
    return Math.max(-85, Math.min(85, lat));
  }

  function wrapLng(lng) {
    return ((((lng + 180) % 360) + 360) % 360) - 180;
  }

  function spotPhotos(spot) {
    if (spot && Array.isArray(spot.photos) && spot.photos.length >= 2) {
      return spot.photos.slice(0, 2).map(ph => ({
        url: ph.url,
        thumb: ph.thumb || ph.url,
        author: ph.author || "Contributor",
        license: ph.license || "CC BY-SA",
        source: ph.source || "Wikimedia Commons"
      }));
    }
    if (spot && spot.url) {
      const one = {
        url: spot.url,
        thumb: spot.thumb || spot.url,
        author: spot.author || "Contributor",
        license: spot.license || "CC BY-SA",
        source: spot.source || "Wikimedia Commons"
      };
      return [one, { ...one }];
    }
    return [];
  }

  function newGame(config, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const n = Math.max(2, Math.min(6, (config && config.players) | 0 || 2));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqRounds = config && config.options ? Number(config.options.rounds) : 5;
    const totalRounds = VALID_ROUNDS.includes(reqRounds) ? reqRounds : 5;

    const bank = loadBank();
    // Prefer spots from distinct cities when picking a deck
    const shuffled = shuffle(bank, rand);
    const deck = [];
    const usedLabels = new Set();
    for (let i = 0; i < shuffled.length && deck.length < totalRounds; i++) {
      if (!usedLabels.has(shuffled[i].label)) {
        usedLabels.add(shuffled[i].label);
        deck.push(shuffled[i]);
      }
    }
    for (let i = 0; i < shuffled.length && deck.length < totalRounds; i++) {
      if (!deck.includes(shuffled[i])) deck.push(shuffled[i]);
    }

    return {
      n,
      names,
      colors: PIN_COLORS.slice(0, n),
      options: { rounds: totalRounds },
      totalRounds: deck.length,
      deck,
      round: 0,
      phase: "guess", // "guess" | "reveal" | "over"
      pins: new Array(n).fill(null),
      scores: new Array(n).fill(0),
      totalKm: new Array(n).fill(0),
      roundWins: new Array(n).fill(0),
      lastReveal: null,
      history: [],
      winners: []
    };
  }

  function deadline(state) {
    if (state.phase === "guess") {
      return { key: "r" + state.round + ":guess", ms: ROUND_MS, action: { type: "timeUp" } };
    }
    return null;
  }

  function resolveRound(s, events) {
    const spot = s.deck[s.round];
    const results = [];
    let bestKm = Infinity;

    for (let i = 0; i < s.n; i++) {
      const pin = s.pins[i];
      if (pin) {
        const km = Math.round(haversineKm(pin.lat, pin.lng, spot.lat, spot.lng) * 10) / 10;
        const points = scoreForKm(km);
        if (km < bestKm) bestKm = km;
        results.push({ seat: i, lat: pin.lat, lng: pin.lng, km, points, closest: false });
      } else {
        results.push({ seat: i, lat: null, lng: null, km: null, points: 0, closest: false });
      }
    }

    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      if (r.km !== null && Math.abs(r.km - bestKm) < 0.05) {
        r.closest = true;
        s.roundWins[r.seat] += 1;
      }
      s.scores[r.seat] += r.points;
      s.totalKm[r.seat] += r.km !== null ? r.km : 20015;
    }

    const sorted = results.slice().sort((a, b) => {
      if (a.km === null && b.km === null) return a.seat - b.seat;
      if (a.km === null) return 1;
      if (b.km === null) return -1;
      return a.km - b.km || a.seat - b.seat;
    });

    const winnerSeats = sorted.filter(r => r.closest).map(r => r.seat);
    s.lastReveal = {
      round: s.round + 1,
      target: {
        lat: spot.lat,
        lng: spot.lng,
        label: spot.label,
        region: spot.region
      },
      guesses: sorted,
      photos: spotPhotos(spot)
    };
    s.history.push({
      round: s.round + 1,
      label: spot.label,
      region: spot.region,
      winners: winnerSeats,
      bestKm: Number.isFinite(bestKm) ? bestKm : null
    });
    s.phase = "reveal";
    events.push({
      type: "revealed",
      round: s.round + 1,
      label: spot.label,
      winners: winnerSeats,
      gained: results.map(r => r.points)
    });
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    const out = [];
    for (let i = 0; i < state.n; i++) {
      if (state.pins[i] === null) out.push(i);
    }
    return out;
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
    if (state.phase === "guess") {
      if (!Number.isInteger(p) || p < 0 || p >= state.n || state.pins[p] !== null) return [];
      return [
        { type: "pin", lat: 20, lng: 0 },
        { type: "pin", lat: 48.85, lng: 2.35 },
        { type: "pin", lat: 35.68, lng: 139.76 }
      ];
    }
    return [];
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");

    const s = {
      ...state,
      pins: state.pins.slice(),
      scores: state.scores.slice(),
      totalKm: state.totalKm.slice(),
      roundWins: state.roundWins.slice(),
      history: state.history.slice(),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "timeUp") {
      if (p !== null) throw new Error("Only the round clock can trigger timeUp.");
      if (s.phase !== "guess") throw new Error("No timer is running right now.");
      resolveRound(s, events);
      return { state: s, events };
    }

    if (!Number.isInteger(p) || p < 0 || p >= state.n) throw new Error("Unknown player.");

    if (action.type === "pin") {
      if (s.phase !== "guess") throw new Error("Pins are locked for this round.");
      if (s.pins[p] !== null) throw new Error("You have already locked in your pin.");
      const lat = Number(action.lat);
      const lng = Number(action.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) throw new Error("Drop a valid pin on the map.");
      if (lat < -90 || lat > 90) throw new Error("Latitude must be between -90 and 90.");
      const normLat = Math.round(lat * 10000) / 10000;
      const normLng = Math.round(wrapLng(lng) * 10000) / 10000;
      s.pins[p] = { lat: normLat, lng: normLng };
      events.push({ type: "pinned", player: p });

      if (s.pins.every(x => x !== null)) {
        resolveRound(s, events);
      }
      return { state: s, events };
    }

    if (action.type === "next") {
      if (s.phase !== "reveal") throw new Error("Wait for the reveal first.");
      if (p !== 0) throw new Error("Waiting for " + s.names[0] + " to continue.");
      if (s.round + 1 >= s.totalRounds) {
        const rk = ranking(s);
        s.winners = rk.length ? rk[0].slice() : [];
        s.phase = "over";
        events.push({ type: "over", winners: s.winners.slice() });
      } else {
        s.round += 1;
        s.phase = "guess";
        s.pins = new Array(s.n).fill(null);
        s.lastReveal = null;
        events.push({ type: "round", round: s.round + 1 });
      }
      return { state: s, events };
    }

    throw new Error("Unknown action: " + action.type);
  }

  function view(state, p) {
    const isSeat = Number.isInteger(p) && p >= 0 && p < state.n;
    const isRevealOrOver = state.phase === "reveal" || state.phase === "over";
    const spot = state.deck[state.round];
    const winner = state.phase === "over"
      ? (state.winners.length === 1 ? state.winners[0] : "draw")
      : null;

    // IMPORTANT: Never include lat, lng, label, region or other seats' pins during "guess".
    // Also omit `turn` because this is a simultaneous game (room-shell reads view.turn).
    return {
      n: state.n,
      names: state.names.slice(),
      colors: state.colors.slice(),
      options: { ...state.options },
      round: state.round,
      totalRounds: state.totalRounds,
      phase: state.phase,
      photos: spot ? spotPhotos(spot) : [],
      answered: state.pins.map(x => x !== null),
      myPin: isSeat && state.pins[p] ? { ...state.pins[p] } : null,
      scores: state.scores.slice(),
      totalKm: state.totalKm.slice(),
      roundWins: state.roundWins.slice(),
      seat: isSeat ? p : null,
      lastReveal: isRevealOrOver && state.lastReveal
        ? {
            round: state.lastReveal.round,
            target: { ...state.lastReveal.target },
            guesses: state.lastReveal.guesses.map(g => ({ ...g })),
            photos: state.lastReveal.photos.map(ph => ({ ...ph }))
          }
        : null,
      history: state.history.map(h => ({ ...h, winners: h.winners.slice() })),
      winners: state.winners.slice(),
      winner,
      strings: STRINGS
    };
  }

  function isOver(state) {
    return state.phase === "over";
  }

  function ranking(state) {
    const seats = [];
    for (let i = 0; i < state.n; i++) seats.push(i);
    const kmKey = s => Math.round(state.totalKm[s] * 10);
    seats.sort((a, b) => (state.scores[b] - state.scores[a]) || (kmKey(a) - kmKey(b)) || (a - b));
    const groups = [];
    for (let i = 0; i < seats.length; i++) {
      const s = seats[i];
      if (groups.length) {
        const prev = groups[groups.length - 1][0];
        if (state.scores[s] === state.scores[prev] && kmKey(s) === kmKey(prev)) {
          groups[groups.length - 1].push(s);
          continue;
        }
      }
      groups.push([s]);
    }
    return groups;
  }

  function bankCentroid(mem) {
    if (mem && mem.centroid) return mem.centroid;
    const bank = loadBank();
    let lat = 28;
    let lng = 12;
    if (bank.length) {
      let sumLat = 0;
      let sumLng = 0;
      for (let i = 0; i < bank.length; i++) {
        sumLat += bank[i].lat;
        sumLng += bank[i].lng;
      }
      lat = sumLat / bank.length;
      lng = sumLng / bank.length;
    }
    const c = { lat, lng };
    if (mem) mem.centroid = c;
    return c;
  }

  function botDecide(v, level, mem, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    if (v.phase === "reveal") return { type: "next" };
    const lv = level === "easy" || level === "hard" ? level : "medium";

    if (lv === "easy") {
      const box = LAND_BOXES[Math.floor(rand() * LAND_BOXES.length)];
      const lat = box[0] + rand() * (box[1] - box[0]);
      const lng = box[2] + rand() * (box[3] - box[2]);
      return { type: "pin", lat: Math.round(lat * 100) / 100, lng: Math.round(lng * 100) / 100 };
    }
    if (lv === "medium") {
      const city = MAJOR_CITIES[Math.floor(rand() * MAJOR_CITIES.length)];
      const lat = clampLat(city[0] + (rand() * 2 - 1) * 6);
      const lng = wrapLng(city[1] + (rand() * 2 - 1) * 6);
      return { type: "pin", lat: Math.round(lat * 100) / 100, lng: Math.round(lng * 100) / 100 };
    }
    // hard: guesses near the centroid of the spot bank (never peeks at the current answer)
    const c = bankCentroid(mem);
    const lat = clampLat(c.lat + (rand() * 2 - 1) * 12);
    const lng = wrapLng(c.lng + (rand() * 2 - 1) * 18);
    return { type: "pin", lat: Math.round(lat * 100) / 100, lng: Math.round(lng * 100) / 100 };
  }

  function autoplay(state, p) {
    if (state.phase === "reveal") return p === 0 ? { type: "next" } : null;
    if (state.phase === "guess" && Number.isInteger(p) && p >= 0 && p < state.n && state.pins[p] === null) {
      return { type: "pin", lat: 20, lng: 0 };
    }
    return null;
  }

  return {
    id: "streetpin",
    minPlayers: 2,
    maxPlayers: 6,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    deadline,
    ranking,
    onlineOptions: ["rounds"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide,
    _haversineKm: haversineKm,
    _scoreForKm: scoreForKm
  };
});
