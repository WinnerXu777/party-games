/* node games/toomany/art/face.js [out folder]    draws face.html with Chromium and saves face-calm.webp and face-scare.webp (needs playwright) */
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), out = process.argv[2] || path.join(__dirname, "../img");
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  await Promise.all(["calm", "scare"].map(async k => { const p = await b.newPage(); p.on("pageerror", e => console.error(e.message)); await p.goto("file://" + path.join(__dirname, "face.html") + "?" + k); await p.waitForFunction(() => window.done, null, { timeout: 90000 }); const u = await p.evaluate(() => document.getElementById("c").toDataURL("image/webp", 0.86)); fs.writeFileSync(path.join(out, "face-" + k + ".webp"), Buffer.from(u.split(",")[1], "base64")); }));
  await b.close();
})();
