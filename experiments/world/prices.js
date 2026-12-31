// What things cost. The rules of world-sim (systems/market/book.py), with one change: supply is what lies on the shelves, measured in days,
// because our shops order what they sell. With the usual stock the factor is 1; with empty shelves it climbs to 3, with full ones it falls to a half.
export const LOW = 0.5, HIGH = 3, WHOLESALE = 0.8, EXPORT = 0.95, TODAY = 0.3;
const { min, max, ceil, floor, round } = Math;
export const scarcity = (demand, supply) => max(LOW, min(HIGH, (demand + 1) / (supply + 1)));
export const smooth = (before, today) => (1 - TODAY) * before + TODAY * today;
/** coins for n pieces: over the counter, between tradespeople, from a boat, to a boat */
export const ask = (good, factor, n = 1) => max(1, ceil(good.value * factor * good.markup * n - 1e-9));
export const wholesale = (good, factor, n = 1) => max(1, round(good.value * factor * WHOLESALE * n));
export const landed = (good, n = 1) => max(1, ceil(good.value * good.landed * n - 1e-9));
export const shipped = (good, n = 1) => max(1, floor(good.value * EXPORT * n + 1e-9));
/** how many pieces can be had for so many coins */
export const affordable = (good, factor, coins) => { let n = floor(coins / (good.value * factor * good.markup)); while (n > 0 && ask(good, factor, n) > coins) n--; return max(0, n); };
