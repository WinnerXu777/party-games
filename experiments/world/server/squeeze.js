// Packs a long text without holding up the town: a slow server has a tenth of a processor, and what packing takes at one go everybody waits for.
import { createGzip } from 'node:zlib';
export const squeeze = (text, piece = 48e3, rest = 20) => new Promise((ok, bad) => {
  const z = createGzip({ level: 3 }), out = []; z.on('data', d => out.push(d)).on('end', () => ok(Buffer.concat(out))).on('error', bad); let i = 0;
  const go = () => { if (i >= text.length) return z.end(); const s = text.slice(i, i += piece); z.write(s, () => setTimeout(go, rest)); }; go();
});
