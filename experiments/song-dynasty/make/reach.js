// Run in the page (see README.md): floods the city from the street by the same rules as walking, and lists rooms nobody can reach.
(() => {
  const S = 0.25, { free, groundAt, rooms } = window.song, seen = new Map(), todo = [[0, -80, 0]], key = (i, j, z) => (i + 1000) * 4e6 + (j + 1000) * 1000 + Math.round((z + 3) * 3), at = new Map();
  while (todo.length) {
    const [i, j, z] = todo.pop(), k = key(i, j, z); if (seen.has(k)) continue; seen.set(k, z); const c = i * 4096 + j; if (!at.has(c)) at.set(c, []); at.get(c).push(z);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { let h = z, ok = true; for (const t of [0.5, 1]) { const x = (i + a * t) * S, y = (j + b * t) * S, g = groundAt(x, y, h); if (!free(x, y, g) || g < h - 1.4) { ok = false; break; } h = g; } if (ok && Math.abs(i) < 420 && j > -400 && j < 560) todo.push([i + a, j + b, h]); }
  }
  const miss = rooms.filter(([, x, y, z]) => { const i = Math.round(x / S), j = Math.round(y / S); for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) for (const h of at.get((i + a) * 4096 + j + b) || []) if (Math.abs(h - z) < 0.5) return false; return true; });
  return { cells: seen.size, rooms: rooms.length, unreached: miss.map(([n, x, y, z]) => `${n} at ${x.toFixed(1)}, ${y.toFixed(1)}, ${z.toFixed(1)}`) };
})()
