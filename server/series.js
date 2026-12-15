"use strict";
/* Series mode: points across several games. Pure functions, no I/O (see docs/superpowers/specs/2026-12-15-series-mode-design.md).
   A ranking is number[][]: best place first, seats that tied share an inner array, and every seat appears exactly once.
   With n players first place is worth n points and last place 1; tied seats share the average of the places they cover. */

const ORDERS = ["random", "host", "vote"];       // random: the server picks · host: the host picks · vote: three cards, everybody votes

function validRanking(groups, n) {
  if (!Array.isArray(groups) || !groups.length) return false;
  const seen = new Set();
  for (const g of groups) {
    if (!Array.isArray(g) || !g.length) return false;
    for (const s of g) { if (!Number.isInteger(s) || s < 0 || s >= n || seen.has(s)) return false; seen.add(s); }
  }
  return seen.size === n;
}

function pointsFor(groups, n) {
  const pts = Array(n).fill(0); let pos = 0;
  for (const g of groups) { const v = n - pos - (g.length - 1) / 2; g.forEach(s => { pts[s] = v; }); pos += g.length; }
  return pts;
}

/* A game can be part of a series when it can rank its players (E.ranking) and can seat two or more. Co-op and solo games set series:false or have no ranking. */
const eligible = E => !!E && typeof E.ranking === "function" && E.maxPlayers >= 2 && E.series !== false;

function newSeries(o) {
  o = o || {};
  if (!Number.isInteger(o.total) || o.total < 1 || o.total > 20) throw new Error("Pick a series of 1 to 20 games.");
  if (!Array.isArray(o.pool) || !o.pool.length) throw new Error("Pick at least one game for the series.");
  if (!ORDERS.includes(o.order)) throw new Error("Pick random games, or choose each game yourself (order).");
  return { total: o.total, played: 0, order: o.order, pool: o.pool.slice(), used: [], scores: {}, last: null, done: false };
}

function recordGame(series, o) {
  const n = o.ids.length;
  if (!validRanking(o.groups, n)) return series;
  const pts = pointsFor(o.groups, n), scores = Object.assign({}, series.scores), places = [];
  let pos = 0;
  for (const g of o.groups) { g.forEach(s => { places.push({ id: o.ids[s], place: pos + 1, points: pts[s] }); scores[o.ids[s]] = (scores[o.ids[s]] || 0) + pts[s]; }); pos += g.length; }
  const played = series.played + 1;
  return Object.assign({}, series, { scores, played, used: series.used.concat(o.gameId), last: { gameId: o.gameId, places }, done: played >= series.total });
}

function pickNext(series, engines, n, hasBots, rng) {
  const fit = series.pool.filter(id => { const E = engines[id]; return eligible(E) && E.minPlayers <= n && n <= E.maxPlayers && (!hasBots || typeof E.botDecide === "function"); });
  if (!fit.length) return null;
  let seen = new Set();
  for (const id of series.used) { seen.add(id); if (fit.every(x => seen.has(x))) seen = new Set(); }
  const fresh = fit.filter(id => !seen.has(id)), list = fresh.length ? fresh : fit;
  return list[Math.min(list.length - 1, Math.floor(rng() * list.length))];
}

/* The games that fit this table, and the ones not yet played in this lap of the list. */
function fitting(series, engines, n, hasBots) {
  const fit = series.pool.filter(id => { const E = engines[id]; return eligible(E) && E.minPlayers <= n && n <= E.maxPlayers && (!hasBots || typeof E.botDecide === "function"); });
  let seen = new Set();
  for (const id of series.used) { seen.add(id); if (fit.length && fit.every(x => seen.has(x))) seen = new Set(); }
  return { fit, fresh: fit.filter(id => !seen.has(id)) };
}
const shuffled = (list, rng) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.min(i, Math.floor(rng() * (i + 1))); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* The cards for a vote: up to k different games that fit, games not yet played first. */
function pickOffer(series, engines, n, hasBots, rng, k) {
  const { fit, fresh } = fitting(series, engines, n, hasBots), want = k || 3;
  const first = shuffled(fresh, rng).slice(0, want);
  return first.concat(shuffled(fit.filter(id => !first.includes(id)), rng)).slice(0, want);
}

/* A game that was cut short (the table voted to skip it): no points, no step toward the total, and not offered again straight away. */
function skipGame(series, gameId) {
  if (!series) return series;
  return Object.assign({}, series, { used: series.used.concat(gameId) });
}

function publicView(series, players) {
  if (!series) return null;
  const seatOf = id => players.findIndex(p => p.id === id);
  const last = series.last && { gameId: series.last.gameId, places: series.last.places.map(p => ({ seat: seatOf(p.id), place: p.place, points: p.points })).filter(p => p.seat >= 0) };
  return { total: series.total, played: series.played, order: series.order, pool: series.pool.slice(), done: series.done, scores: players.map(p => series.scores[p.id] || 0), last };
}

module.exports = { validRanking, pointsFor, eligible, newSeries, recordGame, pickNext, pickOffer, skipGame, publicView };
