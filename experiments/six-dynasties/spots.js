// Where the light must be known for those who move or stand about: one place for each who stays, and one every two metres on the way of each who walks.
// The page and tools/bake.js both ask here, so that the numbers fit.
export function spots(folk, walks, under) {
  const p = folk.map(f => [f.x, f.y, f.z + (/^(kneel|pray|crouch)/.test(f.act || '') ? .5 : f.beast ? .5 : 1)]), from = [];
  for (const w of walks) { const l = [0]; for (let i = 1; i < w.way.length; i++) l.push(l[i - 1] + Math.hypot(w.way[i][0] - w.way[i - 1][0], w.way[i][1] - w.way[i - 1][1])); const L = l.at(-1), n = Math.max(2, Math.ceil(L / 2) + 1); from.push({ at: p.length, n, l }); for (let k = 0; k < n; k++) { const s = L * k / (n - 1); let i = 1; while (i < l.length - 1 && s > l[i]) i++; const u = (s - l[i - 1]) / (l[i] - l[i - 1]), a = w.way[i - 1], b = w.way[i], x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u; p.push([x, y, (w.z ?? under(x, y, 2) ?? 0) + 1]); } }
  return { p, from };
}
