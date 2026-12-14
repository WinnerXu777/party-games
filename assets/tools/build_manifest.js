// Generates assets/manifest.json.  Edit prompts here, then run:  node assets/tools/build_manifest.js
const fs = require("fs");
const STYLE = "Cute casual mobile-game illustration. Chunky, friendly shapes; clean flat-vector look with soft cel shading and a small highlight; medium-thick warm dark-brown outline (#2B1A12); warm desert-sunset palette (peach, apricot, sand, terracotta) with a few saturated accent colors; slightly exaggerated, rounded proportions; must stay readable when shown at 64 px tall.";
const STYLE25 = "Premium mobile board-game art in a polished 2.5D / soft 3D look, like a high-end stylised toy: plump, rounded, chunky forms; soft clay-and-vinyl materials with a little subsurface glow; gentle global illumination and soft ambient occlusion; small crisp specular highlights; warm key light from the upper left, cool soft fill, subtle rim light; rich but cohesive desert-sunset palette (peach, apricot, sand, terracotta) with a few saturated accent colors; very clean edges, no noise; must stay readable when shown at 64 px.";
const NEG25 = "text, letters, numbers (unless the prompt asks for them), logos, watermark, signature, photorealistic uncanny detail, flat unlit look, inconsistent lighting direction, baked ground shadow or floor, noisy texture, harsh outlines, blurry edges, extra limbs, cropped subject, border or frame, background gradient";
const NEG = "text, letters, numbers (unless the prompt asks for them), logos, watermark, signature, photorealism, 3D render, glossy plastic look, thin hairline outlines, blurry edges, extra limbs, cropped subject, drop shadow on the background, background gradient, border or frame";
const CHROMA = "Place the subject on a perfectly flat, solid, single-color chroma-key background of {KEY}: no gradient, no floor shadow, no glow, no texture. The subject itself must not contain that background color.";

const camels = [
  {id:"poppy",  name:"Poppy",  hex:"#E63946", color:"red",    n:1, key:"#00FF00", mood:"fiery and competitive"},
  {id:"indigo", name:"Indigo", hex:"#2F6FED", color:"blue",   n:2, key:"#00FF00", mood:"cool and calm"},
  {id:"jade",   name:"Jade",   hex:"#1FA971", color:"green",  n:3, key:"#FF00FF", mood:"cheerful and bubbly"},
  {id:"plum",   name:"Plum",   hex:"#8E44AD", color:"purple", n:4, key:"#00FF00", mood:"sassy"},
  {id:"sunny",  name:"Sunny",  hex:"#F2B705", color:"yellow", n:5, key:"#00FF00", mood:"goofy and excitable"}
];
const TOP = "seen from DIRECTLY ABOVE (top-down, bird's-eye view, no perspective), facing RIGHT: a rounded oval body with one round hump showing as a slightly lighter circle in the middle, a long neck and a small head with a cream muzzle pointing right, two ears, four short rounded legs poking out from the corners of the body (two on each long side), and a small tail tuft at the left end. The whole camel is one compact oval about twice as long as it is wide.";
const A = [];
const chroma = k => CHROMA.replace("{KEY}", k);
const racerLook = c => `${c.name}, a small, cute racing camel ${TOP} Caramel-tan fur (#D9A55B). On its back, around the hump, a ${c.color} (${c.hex}) rectangular saddle blanket with white trim, and on the hump a round white badge showing the number ${c.n} in ${c.color}. A matching ${c.color} headband around the head. Personality: ${c.mood}.`;
const rogues = [
  {id:"dusk", name:"Dusk", glyph:"a crescent moon", n:"black", fur:"charcoal black (#3D3D49) fur with slightly lighter charcoal highlights", blanket:"dark indigo-black blanket with silver trim", badge:"a round silver badge with a white crescent moon", band:"silver headband", mood:"mysterious and mischievous, a rogue camel that runs the WRONG way", key:"#00FF00"},
  {id:"dawn", name:"Dawn", glyph:"a sun", n:"white", fur:"creamy white (#F4EFE6) fur with soft grey-blue shading", blanket:"pale gold blanket with white trim", badge:"a round gold badge with a little black sun", band:"gold headband", mood:"cheeky and bright, a rogue camel that runs the WRONG way", key:"#00FF00"}
];
const rogueLook = r => `${r.name}, a small, cute ${r.n} rogue racing camel ${TOP} ${r.fur}. On its back, around the hump, a ${r.blanket}, and on the hump ${r.badge}. A ${r.band}. Personality: ${r.mood}.`;
const cast = [...camels.map(c => ({id:c.id, look:racerLook(c), key:c.key, who:c.name})), ...rogues.map(r => ({id:r.id, look:rogueLook(r), key:r.key, who:r.name, rogue:true}))];

for (const c of cast) {
  A.push({id:`camel_${c.id}`, path:`camels/${c.id}.png`, tier:1, kind:"sprite", size:[256,256], background:"chroma", chroma:c.key, wired:true,
    prompt:`Square game character sprite. ${c.look} Centered, filling about 90% of the frame width. ${chroma(c.key)}`,
    notes:"Generate this FIRST for every camel (it is the character reference for the other poses). The game rotates the sprite to follow the track, so the camel MUST face exactly RIGHT, perfectly horizontal, and be seen from straight above. Keep the badge exactly as specified." + (c.rogue ? " Rogues run the opposite way round the track and carry riders backwards; they must read as clearly black / white next to the five colored racers." : "")});
}
for (const c of cast) {
  A.push({id:`camel_${c.id}_cheer`, path:`camels/${c.id}_cheer.png`, tier:2, kind:"sprite", size:[256,256], background:"chroma", chroma:c.key, wired:true, reference:`camels/${c.id}.png`,
    prompt:`Use the attached reference image: the SAME character, same colors, outline, proportions, blanket and badge. New pose, still seen from directly above and facing RIGHT: celebrating, head thrown up with mouth open in a cheer, front legs stretched out wide, tail flicking, a few tiny golden sparkles around it. Centered, filling about 90% of the frame width. ${chroma(c.key)}`,
    notes:"Shown on the island podium when this camel wins the race. Same orientation rules as the base sprite."});
}
for (const c of cast) {
  A.push({id:`camel_${c.id}_run`, path:`camels/${c.id}_run.png`, tier:2, kind:"strip", size:[1024,256], frames:4, background:"chroma", chroma:c.key, wired:true, reference:`camels/${c.id}.png`, align:"center",
    prompt:`Use the attached reference image: the SAME character, same colors, outline, proportions, blanket and badge. Make a horizontal sprite sheet: exactly 4 frames in ONE row, evenly spaced, equal size, no overlap, wide empty gaps between frames, same scale in every frame. Each frame is the camel seen from directly above, facing RIGHT, in a trotting cycle: (1) left front and right back legs reaching forward, other two pushed back, (2) all legs gathered under the body, (3) right front and left back legs reaching forward, the others pushed back, (4) all legs gathered again with the body slightly stretched. Head bobs a little. Image aspect ratio 4:1. ${chroma(c.key)}`,
    notes:"Looped while the camel hops along the track. Frames are re-centered by the post-processing script, but each frame must be a separate, non-touching figure and the body must stay in the middle of the frame."});
}
A.push(
 {id:"board_tile_a", path:"board/tile_sand_a.png", tier:1, kind:"background", size:[256,256], background:"opaque", wired:true,
  prompt:"Top-down game board space: a square slab of warm sandy stone seen from directly above, slightly rounded corners filling the whole image edge to edge, soft hand-painted sand texture with a few tiny pebbles and ripples, a thin lighter bevel at the top edge. Keep the centre calm and uncluttered because a camel stands on it. No numbers, no arrows.",
  notes:"Drawn behind every other track space. Cropped by the game's rounded corners. Generate two variants so the board looks checkered; see board_tile_b."},
 {id:"board_tile_b", path:"board/tile_sand_b.png", tier:1, kind:"background", size:[256,256], background:"opaque", wired:true, reference:"board/tile_sand_a.png",
  prompt:"Use the attached reference image: the same style and size of sandy stone slab seen from directly above, but a little darker and more terracotta (#E9B872), with a different arrangement of pebbles and ripples. Fills the whole image edge to edge. Calm centre, no numbers, no arrows.",
  notes:"Alternates with tile A in a checkerboard."},
 {id:"board_island", path:"board/island.png", tier:1, kind:"background", size:[1024,512], background:"opaque", wired:true,
  prompt:"Top-down view of a lush oasis garden island, wide landscape image seen from directly above: a soft green lawn with darker green tufts, a sandy golden rim around the edge, a few tiny palm tops, flowers and rocks near the corners. The centre and the upper strip must stay calm and uncluttered because game pieces are drawn on top. Aspect ratio 2:1. Fills the image edge to edge.",
  notes:"The island in the middle of the loop. The pyramid, dice and labels are drawn over it, so keep it quiet."},
 {id:"board_backdrop", path:"board/backdrop.png", tier:2, kind:"background", size:[1024,1024], background:"opaque", wired:true,
  prompt:"Seamless-looking top-down desert sand surface seen from directly above, warm peach-apricot sand with soft wind ripples and a few faint footprints, very low contrast so it sits quietly behind a game board. Fills the whole image edge to edge. No objects, no horizon.",
  notes:"Fills the area behind the track. Low contrast, please."},
 {id:"board_finish_line", path:"board/finish_line.png", tier:1, kind:"sprite", size:[512,96], background:"chroma", chroma:"#FF00FF", wired:true,
  prompt:`A black-and-white checkered finish line strip seen from directly above, lying flat across a track: two rows of crisp checks, with a little soft shadow along the edges so it looks painted on sand. Wide image, aspect ratio about 5:1. ${chroma("#FF00FF")}`,
  notes:"Laid across the border between space 16 and space 1."},
 {id:"tile_oasis", path:"tiles/oasis.png", tier:1, kind:"sprite", size:[256,256], background:"chroma", chroma:"#FF00FF", wired:true,
  prompt:`Round game token seen from directly above: a tiny oasis, a round blue pond with a lighter rim, two small palm trees with lush green fronds whose tops show from above, a few sparkles, sitting on a circular patch of sand. Circular silhouette, centered. ${chroma("#FF00FF")}`,
  notes:"A helpful trap marker (the camel gets one extra step). Drawn at about 40 px across, so keep the shape bold and round. Magenta key because of the green fronds."},
 {id:"tile_quicksand", path:"tiles/quicksand.png", tier:1, kind:"sprite", size:[256,256], background:"chroma", chroma:"#00FF00", wired:true,
  prompt:`Round game token seen from directly above: a quicksand pit, a round swirl of darker golden-brown sand spiralling inward, a few small bubbles and ripples, tiny dust puffs. Slightly ominous but still cute. Circular silhouette, centered. ${chroma("#00FF00")}`,
  notes:"A sneaky trap marker (the camel slips back and ends up underneath). Same size rules as the oasis."},
 {id:"ui_pyramid", path:"ui/pyramid.png", tier:2, kind:"sprite", size:[256,256], background:"chroma", chroma:"#00FF00", wired:false,
  prompt:`Square game icon: a golden sandstone pyramid-shaped dice shaker, brick lines, a small round opening on top with a die peeking out. Front view, centered. ${chroma("#00FF00")}`, notes:"Planned for the Roll button and the island."},
 {id:"ui_coin", path:"ui/coin.png", tier:2, kind:"sprite", size:[128,128], background:"chroma", chroma:"#FF00FF", wired:false,
  prompt:`Single shiny gold coin, front view, raised rim, a simple camel-head profile embossed in the middle. ${chroma("#FF00FF")}`, notes:"Planned: replaces the coin emoji."},
 {id:"ui_logo", path:"ui/logo.png", tier:2, kind:"sprite", size:[768,256], background:"chroma", chroma:"#00FF00", wired:false,
  prompt:`Game logo wordmark that reads exactly "Dune Derby" (two words, correct spelling). Chunky rounded golden letters with a thick warm-brown outline and a slight 3D bevel, a small cartoon camel head peeking over the D. Centered, wide image 3:1. ${chroma("#00FF00")}`,
  notes:"The only asset that may contain text. Check the spelling carefully."},
 {id:"fx_dust", path:"fx/dust_puff.png", tier:2, kind:"strip", size:[512,128], frames:4, background:"chroma", chroma:"#00FF00", wired:false, align:"center",
  prompt:`Horizontal sprite sheet of exactly 4 frames in one row, evenly spaced: a cartoon dust puff seen from above growing and fading, soft cream-colored cloud shapes with a light outline, frame 1 small, frame 4 large and thin. Aspect ratio 4:1. ${chroma("#00FF00")}`, notes:"Planned: replaces the CSS dust puff."},
 {id:"fx_sparkle", path:"fx/sparkle.png", tier:2, kind:"sprite", size:[128,128], background:"chroma", chroma:"#00FF00", wired:false,
  prompt:`A single four-point golden sparkle star with a soft white center. ${chroma("#00FF00")}`, notes:"Planned for oasis and win effects."},
 {id:"app_icon", path:"ui/app_icon.png", tier:2, kind:"background", size:[512,512], background:"opaque", wired:false,
  prompt:"Square app icon: a smiling cartoon camel head wearing a red headband, centered on a warm sunset-orange background with a pale sun circle behind it. Fills the whole square, no rounded-corner mask, no text.", notes:"For the home-screen icon later."}
);

/* =====================================================================
   TIER 3: POLISHED 2.5D / 3D PASS
   Same game, richer look. Uses style_25d instead of style (see "style" on each asset).
   ===================================================================== */
const P = "polish";
const CAM25 = "ONE shared camera for every 2.5D asset: a high three-quarter view, about 50 degrees above the horizon, orthographic (no wide-angle distortion); key light from the upper left, soft cool fill from the right; the game draws its own soft ground shadow, so do NOT paint a cast shadow or ground under the subject.";
const dirs = {e:"facing RIGHT (east), a three-quarter side view", s:"facing DOWN toward the viewer (south), front three-quarter view", w:"facing LEFT (west), a three-quarter side view", n:"facing UP, away from the viewer (north), seen from behind and above"};
const look25 = {
  poppy:"a plump, stylised 3D toy camel with soft caramel fur (#D9A55B), cream muzzle, big shiny eyes, one round hump, a plush red (#E63946) saddle blanket with white piping and a round white badge showing the number 1, and a red headband. Cheeky, fiery expression",
  indigo:"a plump, stylised 3D toy camel with soft caramel fur (#D9A55B), cream muzzle, big shiny eyes, one round hump, a plush blue (#2F6FED) saddle blanket with white piping and a round white badge showing the number 2, and a blue headband. Calm, half-lidded expression",
  jade:"a plump, stylised 3D toy camel with soft caramel fur (#D9A55B), cream muzzle, big shiny eyes, one round hump, a plush green (#1FA971) saddle blanket with white piping and a round white badge showing the number 3, and a green headband. Bubbly, open-mouth smile",
  plum:"a plump, stylised 3D toy camel with soft caramel fur (#D9A55B), cream muzzle, big shiny eyes, one round hump, a plush purple (#8E44AD) saddle blanket with white piping and a round white badge showing the number 4, and a purple headband. Sassy, one eyebrow raised",
  sunny:"a plump, stylised 3D toy camel with soft caramel fur (#D9A55B), cream muzzle, big shiny eyes, one round hump, a plush yellow (#F2B705) saddle blanket with white piping and a round white badge showing the number 5, and a yellow headband. Goofy, tongue poking out a little",
  dusk:"a plump, stylised 3D toy camel with charcoal-black fur (#3D3D49) and soft lighter highlights, one round hump, a dark indigo-black blanket with silver piping and a round silver badge with a white crescent moon, and a silver headband. Mysterious, mischievous grin. It is a rogue camel that runs the wrong way",
  dawn:"a plump, stylised 3D toy camel with creamy white fur (#F4EFE6) and soft grey-blue shading, one round hump, a pale-gold blanket with white piping and a round gold badge with a little black sun, and a gold headband. Cheeky, bright expression. It is a rogue camel that runs the wrong way"
};
const keyOf = {poppy:"#00FF00", indigo:"#00FF00", jade:"#FF00FF", plum:"#00FF00", sunny:"#00FF00", dusk:"#00FF00", dawn:"#00FF00"};
const ids25 = Object.keys(look25);
const P3 = [];
for (const id of ids25) {
  P3.push({id:`camel25_${id}_e`, path:`camels25/${id}_e.png`, tier:3, style:P, kind:"sprite", size:[320,320], background:"chroma", chroma:keyOf[id], wired:false, align:"center",
    prompt:`Square game character sprite: ${look25[id]}. ${dirs.e}. Full body, all four feet visible, centered, filling about 85% of the frame. ${CAM25} ${chroma(keyOf[id])}`,
    notes:"Generate this FIRST for each camel: it is the character reference for the other three directions and the extras. Keep the badge exactly as specified."});
  for (const d of ["s","w","n"]) {
    P3.push({id:`camel25_${id}_${d}`, path:`camels25/${id}_${d}.png`, tier:3, style:P, kind:"sprite", size:[320,320], background:"chroma", chroma:keyOf[id], wired:false, align:"center", reference:`camels25/${id}_e.png`,
      prompt:`Use the attached reference image: the SAME character, same proportions, colors, materials, blanket, badge and headband. New view: ${dirs[d]}. Same camera angle and lighting as the reference. Full body, centered, filling about 85% of the frame. ${CAM25} ${chroma(keyOf[id])}`,
      notes:"One of four directions (e = right, s = down, w = left, n = up). On the board a racer uses the direction it is heading along that side of the loop; a rogue uses the OPPOSITE one, because it runs backwards. Keep scale and body height identical across the four."});
  }
  P3.push({id:`camel25_${id}_cheer`, path:`camels25/${id}_cheer.png`, tier:3, style:P, kind:"sprite", size:[320,320], background:"chroma", chroma:keyOf[id], wired:false, align:"center", reference:`camels25/${id}_e.png`,
    prompt:`Use the attached reference image: the SAME character. New pose: celebrating a win, front hooves in the air, head tossed up, mouth open in a cheer, tiny golden sparkles around it. ${dirs.s}. Centered, filling about 85% of the frame. ${CAM25} ${chroma(keyOf[id])}`,
    notes:"Winner pose on the podium (front view)."});
}
for (const id of ids25) {
  P3.push({id:`camel25_${id}_run_e`, path:`camels25/${id}_run_e.png`, tier:3, style:P, kind:"strip", size:[1280,320], frames:4, background:"chroma", chroma:keyOf[id], wired:false, align:"center", reference:`camels25/${id}_e.png`,
    prompt:`Use the attached reference image: the SAME character. Horizontal sprite sheet of exactly 4 frames in ONE row, evenly spaced, equal size, no overlap, wide empty gaps, same scale and same body position in every frame. Each frame is a trotting cycle, ${dirs.e}: (1) front legs reaching forward, (2) legs gathered under the body, (3) back legs reaching forward, (4) legs gathered again; the hump and head bob slightly. Image aspect ratio 4:1. ${CAM25} ${chroma(keyOf[id])}`,
    notes:"East-facing trot loop. Optional: other directions can be added later (use the same pattern with _s, _w, _n)."});
}
P3.push(
 {id:"board25_tile_a", path:"board25/tile_a.png", tier:3, style:P, kind:"sprite", size:[256,256], background:"chroma", chroma:"#FF00FF", wired:false, align:"center",
  prompt:`A single raised board space: a chunky rounded-square slab of warm sandstone, top face light sand with a soft hand-painted texture, a visible thick front edge (darker terracotta) giving it clear depth, small chipped corners. High three-quarter view, centered, the top face fills about 80% of the width. Calm, uncluttered top because a camel stands on it. No numbers. ${CAM25} ${chroma("#FF00FF")}`,
  notes:"The 16 track spaces. The game places a number and an arrow on top. Generate A, then B as a variation."},
 {id:"board25_tile_b", path:"board25/tile_b.png", tier:3, style:P, kind:"sprite", size:[256,256], background:"chroma", chroma:"#FF00FF", wired:false, align:"center", reference:"board25/tile_a.png",
  prompt:`Use the attached reference image: the same slab, same size, same camera and lighting, but slightly darker and more terracotta on top, with a different arrangement of pebbles and cracks. ${CAM25} ${chroma("#FF00FF")}`, notes:"Alternates with tile A like a checkerboard."},
 {id:"board25_island", path:"board25/island.png", tier:3, style:P, kind:"sprite", size:[1024,640], background:"chroma", chroma:"#FF00FF", wired:false, align:"center",
  prompt:`A lush oasis island, a raised chunky rounded-rectangle block of grass with a golden-sand rim and visible rocky side, soft green lawn on top, a few small palms and flowers only in the far corners; the large middle and the top band stay flat and empty for game pieces. Wide image, aspect ratio 8:5. ${CAM25} ${chroma("#FF00FF")}`,
  notes:"Sits in the middle of the loop. The pyramid, dice and labels are drawn on top, so keep the middle quiet."},
 {id:"board25_frame", path:"board25/track_frame.png", tier:3, style:P, kind:"sprite", size:[1024,768], background:"chroma", chroma:"#FF00FF", wired:false, align:"center",
  prompt:`A rectangular raised wooden-and-stone frame for a board game track, a rounded rectangle ring about as thick as one board space, warm sandstone with terracotta trim and small gold corner studs, EMPTY inside and outside (the inside will show the island, the ring holds 16 spaces). Aspect ratio 4:3. ${CAM25} ${chroma("#FF00FF")}`,
  notes:"Optional chunky frame that holds the 16 spaces together."},
 {id:"board25_finish", path:"board25/finish_gate.png", tier:3, style:P, kind:"sprite", size:[512,384], background:"chroma", chroma:"#FF00FF", wired:false, align:"center",
  prompt:`A finish gate over a track: two chunky wooden posts with a black-and-white checkered banner across the top, tassels and two little flags, and a checkered strip lying on the ground between the posts. Seen from the high three-quarter view, centered, wide image 4:3. ${CAM25} ${chroma("#FF00FF")}`, notes:"Straddles the line between space 16 and space 1."},
 {id:"board25_podium", path:"board25/podium.png", tier:3, style:P, kind:"sprite", size:[512,320], background:"chroma", chroma:"#FF00FF", wired:false, align:"center",
  prompt:`A three-step winners' podium in golden sandstone with small stars on the front, the middle step tallest. Empty (no characters). ${CAM25} ${chroma("#FF00FF")}`, notes:"The winner stands on it at the end."},
 {id:"token25_oasis", path:"tiles25/oasis.png", tier:3, style:P, kind:"sprite", size:[256,256], background:"chroma", chroma:"#FF00FF", wired:false, align:"center",
  prompt:`A tiny 3D oasis game token: a round chunky disc of sand with a glossy blue pond, two plump palm trees with glossy green fronds, sparkles. ${CAM25} ${chroma("#FF00FF")}`, notes:"Helpful trap marker. Bold, readable at 48 px."},
 {id:"token25_quicksand", path:"tiles25/quicksand.png", tier:3, style:P, kind:"sprite", size:[256,256], background:"chroma", chroma:"#00FF00", wired:false, align:"center",
  prompt:`A tiny 3D quicksand game token: a round chunky disc of golden-brown sand with a deep spiralling whirlpool in the middle, a few bubbles and a half-sunk little bone. Slightly ominous but cute. ${CAM25} ${chroma("#00FF00")}`, notes:"Sneaky trap marker."},
 {id:"prop_palm", path:"props/palm.png", tier:3, style:P, kind:"sprite", size:[256,320], background:"chroma", chroma:"#FF00FF", wired:false, align:"bottom",
  prompt:`A single plump stylised palm tree with a curved trunk and glossy green fronds. ${CAM25} ${chroma("#FF00FF")}`, notes:"Scenery around the board. Bottom-aligned."},
 {id:"prop_cactus", path:"props/cactus.png", tier:3, style:P, kind:"sprite", size:[192,256], background:"chroma", chroma:"#FF00FF", wired:false, align:"bottom",
  prompt:`A cute round saguaro cactus with two arms and a tiny pink flower. ${CAM25} ${chroma("#FF00FF")}`, notes:"Scenery."},
 {id:"prop_rocks", path:"props/rocks.png", tier:3, style:P, kind:"sprite", size:[256,192], background:"chroma", chroma:"#00FF00", wired:false, align:"bottom",
  prompt:`A little cluster of three smooth sandstone rocks with a tuft of dry grass. ${CAM25} ${chroma("#00FF00")}`, notes:"Scenery."},
 {id:"prop_tent", path:"props/tent.png", tier:3, style:P, kind:"sprite", size:[320,256], background:"chroma", chroma:"#00FF00", wired:false, align:"bottom",
  prompt:`A striped terracotta-and-cream bazaar tent with a little pennant, door open, a cushion and a lantern in front. ${CAM25} ${chroma("#00FF00")}`, notes:"Scenery."},
 {id:"prop_grandstand", path:"props/grandstand.png", tier:3, style:P, kind:"sprite", size:[512,256], background:"chroma", chroma:"#00FF00", wired:false, align:"bottom",
  prompt:`A small wooden grandstand with bunting, filled with tiny simple cheering desert-folk spectators in colorful clothes, no faces in detail. Seen from the front three-quarter view. ${CAM25} ${chroma("#00FF00")}`, notes:"Scenery for the top of the board."},
 {id:"scene_backdrop", path:"scenes/desert_backdrop.png", tier:3, style:P, kind:"background", size:[1080,1920], background:"opaque", wired:false,
  prompt:"Tall phone-sized background: a soft out-of-focus stylised 3D desert at golden hour seen from above and slightly ahead, rolling dunes, warm peach-to-apricot light, long soft shadows, gentle atmospheric haze, a few distant palms. Very low contrast and no objects in the center, because the game board sits on top. Portrait 9:16.",
  notes:"Behind the whole screen."},
 {id:"scene_splash", path:"scenes/splash.png", tier:3, style:P, kind:"background", size:[1080,1920], background:"opaque", wired:false,
  prompt:"Portrait 9:16 key art: five colorful stylised 3D toy camels (red, blue, green, purple, yellow) racing toward the viewer round a curved sandy track at sunset, a black camel and a white camel running the opposite way between them, dust and confetti flying, a grandstand and palm trees behind. Large clear area at the top for the logo. No text.",
  notes:"Home-screen / splash art."},
 {id:"scene_share", path:"scenes/share_card.png", tier:3, style:P, kind:"background", size:[1200,630], background:"opaque", wired:false,
  prompt:"Wide 1200x630 social-share art: a close three-quarter view of two stylised 3D toy camels (one red, one white) neck and neck on a sandy track, big sunset sun behind, dust and sparkles, empty area on the left third for a title. No text.",
  notes:"Link-preview image."}
);
/* ---- UI kit ---- */
const UI = (id, path, size, key, prompt, notes, extra = {}) => P3.push(Object.assign({id, path, tier:3, style:P, kind:"sprite", size, background:"chroma", chroma:key, wired:false, align:"center", prompt:prompt + " " + chroma(key), notes}, extra));
const UIC = "Polished mobile-game UI element in the same soft 3D toy style: glossy candy-like surfaces, thick warm-brown rim, subtle inner bevel and a bright top highlight. Straight-on view (no tilt), no text.";
UI("ui_btn_primary","ui25/btn_primary.png",[384,128],"#FF00FF",`A wide rounded-rectangle button, glossy golden-yellow with a lighter top highlight and a darker gold lip along the bottom edge. Empty (no label). ${UIC}`,"Main call-to-action button. Keep the corners generous. Text is added by the game.",{nine_slice:[48,40,48,52]});
UI("ui_btn_primary_pressed","ui25/btn_primary_pressed.png",[384,128],"#FF00FF",`The same button, pressed in: slightly darker, the bottom lip squashed thin. Empty. ${UIC}`,"Pressed state.",{reference:"ui25/btn_primary.png",nine_slice:[48,40,48,52]});
UI("ui_btn_secondary","ui25/btn_secondary.png",[384,128],"#FF00FF",`A wide rounded-rectangle button, glossy chocolate-brown wood with a lighter top highlight and a darker lip. Empty. ${UIC}`,"Secondary buttons (leg bet, race bet, tile).",{nine_slice:[48,40,48,52]});
UI("ui_panel","ui25/panel.png",[512,512],"#FF00FF",`A rounded dialog panel: warm cream parchment inside a thick carved brown wooden frame with gold corner studs, soft inner shadow. Empty inside. ${UIC}`,"Background of the pop-up sheets. Must stretch cleanly.",{nine_slice:[72,72,72,72]});
UI("ui_player_card","ui25/player_card.png",[256,192],"#FF00FF",`A small rounded card holder with a brown wooden frame and a cream inner area, a tiny golden ring at the top left. Empty. ${UIC}`,"Player scoreboard cards. A highlighted twin is ui_player_card_active.",{nine_slice:[40,40,40,40]});
UI("ui_player_card_active","ui25/player_card_active.png",[256,192],"#FF00FF",`The same card but glowing: a bright golden rim and a soft warm glow, slightly lifted. Empty. ${UIC}`,"Whose turn it is.",{reference:"ui25/player_card.png",nine_slice:[40,40,40,40]});
UI("ui_chip_leg","ui25/leg_plaque.png",[256,160],"#FF00FF",`A small rounded rectangular plaque in plain pale metal with a thin brown rim and a tiny camel-hoof emblem at the top; empty center for a number. ${UIC}`,"Leg-bet tile (the game tints it with the camel color and adds the value 5, 3 or 2).");
UI("ui_card_race","ui25/race_card.png",[192,256],"#FF00FF",`A playing-card-style secret bet card, back side: deep terracotta with a gold camel-head emblem in the center and an ornate border. ${UIC}`,"Secret race bet card back.");
UI("ui25_pyramid","ui25/pyramid.png",[320,320],"#00FF00",`A chunky golden sandstone pyramid dice shaker with brick lines, a round opening at the top and an ivory die peeking out, glossy and toy-like. ${CAM25}`,"Roll button and the island. (Replaces the tier-2 flat pyramid.)");
for (const [id, nm, hex] of [["poppy","red","#E63946"],["indigo","blue","#2F6FED"],["jade","green","#1FA971"],["plum","purple","#8E44AD"],["sunny","yellow","#F2B705"]])
  UI(`ui25_die_${id}`,`ui25/die_${id}.png`,[160,160],id==="jade"?"#FF00FF":"#00FF00",`A single chunky glossy ${nm} (${hex}) six-sided die with rounded corners and soft white inset edges, blank faces (no pips, no numbers), seen from the high three-quarter view. ${CAM25}`,`Racing die for ${id}. The game draws the rolled value on top.`);
UI("ui25_die_grey","ui25/die_grey.png",[160,160],"#FF00FF",`A single chunky glossy six-sided die split down the middle: one half jet black, the other half ivory white, rounded corners, blank faces (no pips, no numbers), high three-quarter view. ${CAM25}`,"The grey die that moves the rogue camels.");
UI("ui25_coin","ui25/coin.png",[192,192],"#FF00FF",`A shiny gold coin with a raised rim and a simple camel-head profile embossed in the middle. Front view. ${UIC}`,"Replaces the coin emoji. (Replaces the tier-2 flat coin.)");
UI("ui_coin_stack","ui25/coin_stack.png",[192,192],"#FF00FF",`A neat stack of five shiny gold coins with a few more scattered beside it. ${CAM25}`,"Optional: for the scoreboard.");
UI("ui_trophy","ui25/trophy.png",[256,256],"#FF00FF",`A glossy golden trophy cup with two handles and a small camel emblem, sparkles. ${UIC}`,"Winner screen.");
for (const [id, label] of [["leg","a small checkered flag on a pole"],["race","a closed envelope with a gold wax seal"],["tile","a small palm tree growing out of a sand tile"],["eye","a friendly open eye"],["help","a question mark inside a circle"],["close","an X inside a circle"],["menu","three horizontal bars"]])
  UI(`ui_icon_${id}`,`ui25/icon_${id}.png`,[128,128],"#FF00FF",`A single UI icon of ${label}. ${UIC}`,"Action icon, readable at 28 px.");
for (const [n, sym] of [[1,"a star"],[2,"a diamond"],[3,"a club"],[4,"a spade"],[5,"a circle"],[6,"a triangle"]])
  UI(`ui_token_p${n}`,`ui25/token_p${n}.png`,[128,128],"#FF00FF",`A round jeweled player token with ${sym} symbol embossed in white, a distinct jewel color (player ${n} of 6, all six clearly different), glossy. ${UIC}`,"Player markers. Must stay distinguishable for colour-blind players, so the symbol must be crisp.");
UI("ui_logo25","ui25/logo.png",[1024,384],"#FF00FF",`Game logo wordmark that reads exactly "Dune Derby" (two words, correct spelling), chunky inflated 3D golden letters with a thick warm-brown outline, glossy highlights, little sparkles, a plump cartoon camel peeking over the letter D. Wide 8:3. Straight-on view. No other text.`,"The only asset that may contain text. Check the spelling carefully. (Replaces the tier-2 flat logo.)");
UI("ui_app_icon25","ui25/app_icon.png",[512,512],"#FF00FF",`App icon: a plump stylised 3D toy camel head with a red headband and a big grin, front view, on a glowing sunset-orange rounded square with a pale sun circle behind it. No text. Fill the whole rounded square.`,"Home-screen icon.");
UI("fx25_confetti","fx25/confetti.png",[1024,256],"#FF00FF",`A horizontal sheet of 12 separate bright confetti pieces (ribbons, stars, circles) in red, blue, green, purple, yellow and white, well spaced. Aspect 4:1. ${UIC}`,"Cut up by the game for the win celebration.");
UI("fx25_sparkle","fx25/sparkle.png",[128,128],"#00FF00",`A single soft four-point golden sparkle with a white glowing center. ${UIC}`,"Oasis and win effects.");
UI("fx25_dust","fx25/dust.png",[512,128],"#00FF00",`4 frames in one row, evenly spaced: a soft stylised dust puff growing and fading, creamy volumetric cloud shapes, frame 1 small, frame 4 large and thin. Aspect 4:1. ${UIC}`,"Landing puff.",{kind:"strip",frames:4});

A.push(...P3);
const audio = [
  ["hoof_hop","0.3 s","Soft hoof thump on sand with a light 'boing', one per hop"],
  ["die_rattle","0.9 s","Wooden dice rattling inside a hollow shaker, ending with a thunk"],
  ["coin_clink","0.4 s","Bright coin clink, pleasant, not harsh"],
  ["sand_slide","0.6 s","Sand sliding and a tiny sad 'womp' (quicksand)"],
  ["oasis_chime","0.8 s","Sparkly water-drop chime (oasis)"],
  ["ui_tap","0.1 s","Soft wooden button tap"],
  ["leg_end_jingle","1.5 s","Short upbeat jingle when a leg ends"],
  ["crowd_cheer","2.5 s","Friendly crowd cheer for the finish"],
  ["win_fanfare","3 s","Playful brass fanfare for the winner"],
  ["desert_wind_loop","20 s loop","Very quiet desert wind loop, seamless"],
  ["music_loop","60 s loop","Light, bouncy, sunny background music with hand percussion, seamless loop, can sit under chatter"]
].map(([id,len,desc]) => ({id:"sfx_"+id, path:`audio/${id}.mp3`, length:len, description:desc, tool:"audio generator or sound library (NOT an image model)", wired:false, license:"must be original or properly licensed; record the source"}));


const MODEL_RULES = "glTF binary (.glb), +Y up, camel faces +Z, origin at the centre of the feet, real-world-ish scale (a camel is about 1 unit long), PBR materials, one 1024px texture set at most, no animation unless stated, clean quads/triangles, no hidden or intersecting geometry.";
const models = [
  ...ids25.map(id => ({id:`model_camel_${id}`, path:`models/camel_${id}.glb`, tris_max:15000, tool:"3D generator (e.g. Meshy / image-to-3D, from camels25/" + id + "_e.png)", wired:false,
    prompt:`Stylised plump toy camel, ${look25[id]}. Standing neutral pose, four legs on the ground, symmetrical, readable silhouette. ${MODEL_RULES}`,
    notes:"Use the 2.5D east-facing sprite as the image reference so the 3D model matches the 2D art. Optional extras if the tool can do it: a rigged version with idle, trot (loop) and cheer clips."})),
  {id:"model_pyramid", path:"models/pyramid_shaker.glb", tris_max:6000, tool:"3D generator", wired:false, prompt:`Golden sandstone pyramid dice shaker with an opening at the top. ${MODEL_RULES}`, notes:"Optional shake animation."},
  {id:"model_die", path:"models/die.glb", tris_max:2000, tool:"3D generator", wired:false, prompt:`Chunky six-sided die with rounded corners, blank white faces, no pips (the game draws values). ${MODEL_RULES}`, notes:"The game tints it per camel."},
  {id:"model_tile", path:"models/track_tile.glb", tris_max:2000, tool:"3D generator", wired:false, prompt:`Chunky rounded-square sandstone slab, flat top. ${MODEL_RULES}`, notes:"16 are placed around the loop."},
  {id:"model_palm", path:"models/palm.glb", tris_max:6000, tool:"3D generator", wired:false, prompt:`Plump stylised palm tree. ${MODEL_RULES}`, notes:"Scenery."},
  {id:"model_podium", path:"models/podium.glb", tris_max:3000, tool:"3D generator", wired:false, prompt:`Three-step winners podium in golden sandstone. ${MODEL_RULES}`, notes:""},
  {id:"model_trophy", path:"models/trophy.glb", tris_max:5000, tool:"3D generator", wired:false, prompt:`Golden trophy cup with two handles. ${MODEL_RULES}`, notes:""}
];

const m = {
  version:3, view:"top-down", game:"Dune Derby", generated_dir:"assets/generated", raw_dir:"assets/raw",
  how_to_build_a_prompt:"final prompt = style + ' ' + asset.prompt ; negative prompt (if the tool has one) = negative. If the tool has no negative prompt field, append 'Avoid: ' + negative.",
  style:STYLE, negative:NEG,
  style_polish:STYLE25, negative_polish:NEG25, styles_note:"Assets with \"style\": \"polish\" use style_polish and negative_polish instead of style and negative.",
  tiers:{"1":"Needed for the game to look great. Generate these first.","2":"Nice to have. Generate after tier 1 is verified in the game.","3":"Polish pass: richer 2.5D art, a full UI kit and 3D models. Only start after tier 1 works in the game; most of it needs a small code hookup (see README)."},
  assets:A, models, audio
};
fs.writeFileSync(require("path").join(__dirname, "..", "manifest.json"), JSON.stringify(m, null, 2) + "\n");
console.log(A.length, "image assets,", models.length, "models,", audio.length, "audio,", A.filter(a=>a.tier===1).length, "tier-1,", A.filter(a=>a.wired).length, "wired");
