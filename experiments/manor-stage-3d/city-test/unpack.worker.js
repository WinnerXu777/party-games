// Beside the drawing: reads the files of a part, or takes the bytes it is given, and hands back the finished arrays (unpack.js).
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { opened, read, shaper } from './unpack.js';
onmessage = async ({ data: { id, head, options, room, light, keep } }) => {
  try {
    await MeshoptDecoder.ready; const t = performance.now(), get = u => (u === null ? null : typeof u === 'string' ? read(u, () => {}, keep) : opened(u)), [f, m] = await Promise.all([get(room), get(light)]), t1 = performance.now(), d = shaper(head, options)(f, m);
    postMessage({ id, d, took: { read: t1 - t, unpack: performance.now() - t1 } }, [d.index.buffer, d.spot.buffer, d.norA.buffer, d.litA.buffer]);
  } catch (e) { postMessage({ id, error: String(e && e.message || e) }); }
};
