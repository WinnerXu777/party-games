/* Writes assets/games/muse/manifest.json from games/muse/content/cards.js (the scene text of each card is its image prompt).
   node tools/muse-manifest.js          rewrite the manifest
   node tools/muse-manifest.js --check  exit 1 if the manifest is out of date */
const fs = require("fs"), path = require("path"), cards = require("../games/muse/content/cards.js");
const ROOT = path.join(__dirname, ".."), FILE = path.join(ROOT, "assets/games/muse/manifest.json");
const STYLE = "Abstract painterly dream picture for a storytelling card game: simple strong shapes, soft layered paint and paper texture, a few luminous colours against a calm ground, gentle light, a little mysterious and open to many readings. Looks hand-painted and original, like a modern gouache or risograph print. Portrait 2:3. One clear focal idea, nothing busy. Palette leans on deep plum #1D1527, cream #F7EFE0, lamp amber #F2B84B, teal #5FD3C4 and rose #EF7B8F, but each card may use its own harmonious palette.";
const NEG = "text, letters, numbers, captions, watermark, signature, logo, human faces, realistic people, photorealism, 3d render, frame, border, card edge, copyrighted characters, existing game artwork";
const FIRST_TIER = 60;                                         // the first 60 cards are enough to start playing; the rest follow
const assets = [
  { id: "muse_cover", path: "cover.png", tier: 1, kind: "background", size: [640, 640], background: "opaque", wired: false, prompt: "Square box-art cover for a party-game shelf: the title \"Muse\" spelled exactly, in elegant serif lettering at the top, over a painterly dream scene of a tall open door floating above a calm lake, with golden ribbons and one lantern drifting through. Deep plum, cream and amber. Strong silhouette at 170 px." },
  { id: "muse_logo", path: "logo.png", tier: 1, kind: "sprite", size: [768, 256], background: "chroma", chroma: "#FF00FF", wired: false, prompt: "Title lettering reading exactly \"Muse\" in elegant serif letters, cream with a soft amber glow and slight depth. Wide image 3:1, centered, on a flat pure magenta #FF00FF background with no shadow on the background." },
  { id: "muse_bg", path: "bg.png", tier: 1, kind: "background", size: [1080, 1920], background: "opaque", wired: false, prompt: "Portrait phone background for a storytelling game: deep plum night with faint drifting paper textures and a few tiny amber stars. Very calm and low contrast in the middle where game UI sits, richer near the edges. No text, no characters." }
];
cards.forEach((c, i) => assets.push({ id: "muse_" + c.id, path: "cards/" + c.id + ".png", tier: i < FIRST_TIER ? 1 : 2, kind: "background", size: [512, 768], background: "opaque", wired: true,
  prompt: c.scene.charAt(0).toUpperCase() + c.scene.slice(1) + ". Mood words: " + c.tags.join(", ") + ". Do not draw any lettering." }));
const out = { version: 1, game: "Muse", view: "see BRIEF.md and docs/muse-images.md", generated_dir: "assets/games/muse/generated", raw_dir: "assets/games/muse/raw",
  how_to_build_a_prompt: "final prompt = style + ' ' + asset.prompt ; negative prompt = negative. Raw files go to raw/<asset.path>.",
  style: STYLE, negative: NEG,
  tiers: { "1": "Cover, logo, background and the first 60 cards: enough to play with real art.", "2": "The remaining cards." }, assets };
const text = JSON.stringify(out, null, 2) + "\n";
if (process.argv.includes("--check")) { let cur = ""; try { cur = fs.readFileSync(FILE, "utf8"); } catch (e) {} if (cur !== text) { console.error("assets/games/muse/manifest.json is out of date: run node tools/muse-manifest.js"); process.exit(1); } console.log("muse manifest up to date (" + assets.length + " assets)"); }
else { fs.mkdirSync(path.dirname(FILE), { recursive: true }); fs.writeFileSync(FILE, text); for (const d of ["raw", "generated"]) { const f = path.join(path.dirname(FILE), d, ".gitkeep"); fs.mkdirSync(path.dirname(f), { recursive: true }); if (!fs.existsSync(f)) fs.writeFileSync(f, ""); } console.log("wrote " + FILE + " (" + assets.length + " assets)"); }
