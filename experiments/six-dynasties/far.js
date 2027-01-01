// A piece as it is drawn from far: the same points, fewer triangles. Points closer together than h are taken as one (only among the same stuff, looking the same way); triangles that are long stay as they are.
// Gives the new list of corners, or null if it would not save enough to be worth it.
export function farIndex(s, h) {
  const { p, q, c, f, k, n } = s, one = new Int32Array(k).fill(-1), bits = 1 << Math.ceil(Math.log2(k * 1.6)), slot = new Int32Array(bits).fill(-1), A = new Int32Array(bits), B = new Int32Array(bits), out = new Uint32Array(n), H = 1 / h, long = (h * 5) ** 2; let m = 0;
  const side = i => { const x = q[i * 4], y = q[i * 4 + 1], z = q[i * 4 + 2], a = Math.abs(x), b = Math.abs(y), e = Math.abs(z); return e >= a && e >= b ? z > 0 ? 0 : 1 : a >= b ? x > 0 ? 2 : 3 : y > 0 ? 4 : 5; };
  const first = i => { if (one[i] >= 0) return one[i]; const a = Math.floor(p[i * 3] * H) * 4096 + Math.floor(p[i * 3 + 1] * H) | 0, b = (Math.floor(p[i * 3 + 2] * H) * 64 + c[i * 4 + 3]) * 8 + side(i) | 0; let j = (Math.imul(a, 0x9E3779B1) ^ Math.imul(b, 0x85EBCA6B)) >>> 0; j = (j ^ j >>> 15) & bits - 1; while (slot[j] >= 0 && (A[j] !== a || B[j] !== b)) j = j + 1 & bits - 1; if (slot[j] < 0) { slot[j] = i; A[j] = a; B[j] = b; } return one[i] = slot[j]; };
  const d = (i, j) => (p[i * 3] - p[j * 3]) ** 2 + (p[i * 3 + 1] - p[j * 3 + 1]) ** 2 + (p[i * 3 + 2] - p[j * 3 + 2]) ** 2;
  for (let i = 0; i < n; i += 3) { let a = f[i], b = f[i + 1], e = f[i + 2]; if (Math.max(d(a, b), d(b, e), d(e, a)) < long) { a = first(a); b = first(b); e = first(e); if (a === b || b === e || e === a) continue; } out[m] = a; out[m + 1] = b; out[m + 2] = e; m += 3; }
  return m < n * .75 ? out.subarray(0, m) : null;
}
