// The fields that show people the way to every place (nav.js). Working one out takes a slow server a fifth of a second and there are about a hundred,
// so they are made while the server is built and only read when it starts. Without the file everything still works, with a long pause in the first morning.
import { crc32, gzipSync, gunzip as gu } from 'node:zlib'; import { promisify } from 'node:util'; import { field } from '../../daily-life/nav.js'; const gunzip = promisify(gu);
const mark = net => crc32(new Uint8Array(net.Y.buffer), crc32(new Uint8Array(net.X.buffer))) >>> 0;
/** neighbours are nearly as far as each other, so only the difference is written, low and high bytes apart */
export function packWays(net, hubs) {
  hubs = [...new Set(hubs)]; const n = net.size, all = n * hubs.length, out = new Uint8Array(all * 2); hubs.forEach((h, k) => { const f = field(net, h); let was = 0; for (let i = 0; i < n; i++) { const d = (f[i] - was) & 65535, z = d & 32768 ? (65536 - d) * 2 - 1 : d * 2; was = f[i]; out[k * n + i] = z & 255; out[all + k * n + i] = z >> 8 & 255; } });
  const head = Buffer.from(JSON.stringify({ mark: mark(net), size: n, hubs }) + '\n'); return gzipSync(Buffer.concat([head, out]));
}
/** true if the file fits this ground */
export async function readWays(net, file) {
  const b = await gunzip(file), cut = b.indexOf(10), { mark: m, size: n, hubs } = JSON.parse(b.subarray(0, cut)), at = cut + 1, all = n * hubs.length; if (m !== mark(net) || n !== net.size || b.length !== at + all * 2) return false;
  for (let k = 0; k < hubs.length; k++) { if (net.fields.has(hubs[k])) continue; const f = new Uint16Array(n); let was = 0; for (let i = 0, a = at + k * n, c = a + all; i < n; i++) { const z = b[a + i] | b[c + i] << 8, d = z & 1 ? -((z + 1) >> 1) : z >> 1; was = f[i] = (was + d) & 65535; } net.fields.set(hubs[k], f); if (k % 8 === 7) await new Promise(r => setImmediate(r)); } return true;
}
