// half.mjs FROM TO : the worked-out light at half the fineness, an eighth of the size, for phones (light-phone.json, light-phone.bin)
import fs from 'fs'; import zlib from 'zlib';
const [, , from, to] = process.argv, { min, n: [X, Y, Z], cell } = JSON.parse(fs.readFileSync(from + '/light.json')), a = zlib.gunzipSync(fs.readFileSync(from + '/light.bin')), x2 = X >> 1, y2 = Y >> 1, z2 = Z >> 1, b = new Uint8Array(x2 * y2 * z2 * 12);
let o = 0; for (let p = 0; p < 3; p++) for (let z = 0; z < z2; z++) for (let y = 0; y < y2; y++) for (let x = 0; x < x2; x++) for (let c = 0; c < 4; c++) { let s = 0; for (let k = 0; k < 8; k++) s += a[p * X * Y * Z * 4 + (((z * 2 + (k >> 2)) * Y + y * 2 + (k >> 1 & 1)) * X + x * 2 + (k & 1)) * 4 + c]; b[o++] = s / 8; }
fs.writeFileSync(to + '/light-phone.json', JSON.stringify({ min, n: [x2, y2, z2], cell: cell * 2 })); fs.writeFileSync(to + '/light-phone.bin', zlib.gzipSync(b, { level: 9 }));
