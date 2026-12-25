#!/usr/bin/env node
/* Generates, for every upcoming game:
     games/<id>/BRIEF.md            rules, theme, screens and the engine contract (what the frontend can rely on)
     assets/games/<id>/manifest.json image asset list with ready-to-use prompts
     games/<id>/fixtures/ and content/ folders
   and the registry games.json that drives the home page.
   Edit the data below and re-run:  node tools/scaffold-games.js
   (BRIEF.md files and manifests are overwritten. Files in fixtures/, content/, index.html are never touched.) */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");

/* ---------------- shared prompt pieces ---------------- */
const NEG = "text or letters (unless the prompt asks for them), watermark, signature, photorealism, blurry edges, extra limbs, cropped subject, border or frame, drop shadow on the background, background gradient";
const CHROMA = k => ` Place the subject on a perfectly flat, solid, single-color chroma-key background of ${k}: no gradient, no floor shadow, no glow, no texture. The subject must not contain that color.`;
const MODEL_SIZES = {sq: [640, 640]};

/* ---------------- the games ---------------- */
const G = [
{
  id: "odd", name: "Odd One Out", min: 3, max: 10, modes: ["pass", "room"],
  pitch: "Everyone gets the same secret word except one person. Give one-word clues, then vote out the odd one.",
  theme: {name: "Stakeout", bg: "#0F2A33", ink: "#FFE9B8", accent: "#FFB347", extra: "#1E5560", display: "Permanent Marker", body: "Nunito", vibe: "A midnight stakeout: deep teal, a warm spotlight cone, one orange suspect standing out in a crowd of identical teal ones, hand-marker lettering."},
  rules: [
    "Each round the engine deals a secret word to every player except one, the odd one, who gets a different but related word (so they cannot tell at first). Players do not know who is odd, including the odd player.",
    "Clue round: in turn order every player says one word out loud that fits their secret word. The phone only shows whose turn it is and a timer; clues are spoken, not typed.",
    "After 2 clue rounds there is a short discussion, then everyone votes on who is odd (a vote cannot be for yourself).",
    "If the odd one is found (strictly the most votes, ties count as not found) they get one chance to guess the table's word. A correct guess still wins them the round.",
    "Scoring: odd survives or guesses right, odd +3. Odd caught and wrong, each correct voter +1. First to 10 points wins."
  ],
  config: "{ players, names, options: { wordPack: 'general', targetScore: 10, clueRounds: 2 } }",
  phases: ["deal (each player privately sees their word)", "clues (turn order, spoken)", "discuss", "vote", "guess (odd only)", "result", "over"],
  view: "{ phase, round, me, myWord (only in deal), turn (player index in clues), clueRound, voted: [bool per player], votes (only in result), odd (only in result/over), tableWord (only in result/over), scores: [], deadline? }",
  actions: ["{ type:'seen' } player confirms they looked at their word (deal)", "{ type:'clueDone' } the current speaker finished their clue (clues)", "{ type:'startVote' }", "{ type:'vote', target }", "{ type:'guess', word } (odd only)", "{ type:'next' } go to next round"],
  events: ["dealt", "clueTurn {player}", "voteCast {player}", "revealed {odd, votes}", "guessResult {correct}", "scored {deltas}"],
  hidden: "Each player's own word and who is odd. The odd player's view must not reveal that they are odd until result.",
  screens: ["Pass-the-phone gate", "Word reveal (hold or tap to reveal, then hide)", "Clue turn with timer and a row of players showing who has spoken", "Vote grid of players", "Odd's guess screen (word field + suggestions)", "Result with the reveal moment (spotlight on the odd one)", "Scoreboard / game over", "How to play"],
  content: ["content/words.json: 120 word pairs [common, odd] across 6 themed packs (food, places, animals, jobs, objects, activities). Each pair must be close enough to confuse (e.g. 'tea' / 'coffee'). Original wording, family friendly."],
  art: [
    ["avatars_a", "A horizontal sprite sheet of exactly 5 separate cartoon suspects in one row, evenly spaced, same size and style, each a bust (head and shoulders) with a distinct hat, hairstyle and skin tone, simple flat shapes in teal and warm tones. Aspect 5:1.", [1280, 256], "#FF00FF", {frames: 5}],
    ["avatars_b", "A horizontal sprite sheet of exactly 5 more separate cartoon suspects in one row, evenly spaced, same style as the first sheet but different people. Aspect 5:1.", [1280, 256], "#FF00FF", {frames: 5, reference: "avatars_a.png"}],
    ["spotlight", "A soft warm spotlight cone shining down, translucent, brightest at the top fading to nothing at the bottom, transparent-looking glow shape.", [512, 768], "#FF00FF"],
    ["magnifier", "A chunky detective magnifying glass, brass rim, clear lens with a small glint, cartoon style.", [256, 256], "#FF00FF"],
    ["badge_odd", "A round orange 'odd one' badge with a single question-mark silhouette, no letters other than the question mark.", [256, 256], "#FF00FF"]
  ],
  sfx: ["clue_tick", "vote_cast", "reveal_sting (suspenseful)", "caught_win", "odd_escapes"]
},
{
  id: "wolf", name: "Werewolf Night", min: 6, max: 15, modes: ["pass", "room"],
  pitch: "Hidden roles, night and day phases. The village votes someone out. The phone is the narrator.",
  theme: {name: "Moonlit village", bg: "#1B1B4B", ink: "#E9E4FF", accent: "#F4EFD0", extra: "#3A2F7A", display: "Cinzel", body: "Lora", vibe: "A storybook night village: indigo sky, a pale moon, black pine silhouettes, warm lit windows, carved-serif lettering."},
  rules: [
    "Secret roles: werewolves (about a quarter of the players), a seer, a doctor, and plain villagers. The engine deals roles and runs the narrator.",
    "Night: the phone calls roles one at a time. Werewolves agree a victim, the seer peeks at one player's team, the doctor protects one player.",
    "Dawn: the phone announces who died (if the doctor saved the victim, nobody died). The dead stay out and do not talk.",
    "Day: everyone discusses, then votes to eliminate one player; strict plurality, a tie means nobody is eliminated.",
    "Villagers win when all werewolves are out. Werewolves win when they equal or outnumber the villagers."
  ],
  config: "{ players, names, options: { wolves: auto, seer: true, doctor: true, revealRoleOnDeath: true } }",
  phases: ["roleReveal", "night (steps: wolves, seer, doctor)", "dawn", "discuss", "vote", "voteResult", "over"],
  view: "{ phase, me, myRole (private), myTeammates (wolves only), alive: [bool], night: { step, youActNow, options: [player idx] , seerResult? }, dawn: { died: [idx], saved: bool }, vote: { voted: [bool] }, voteResult: { votes, eliminated, role? }, winner? , rolesRevealed? (over only) }",
  actions: ["{ type:'seen' } (roleReveal)", "{ type:'nightPick', target } (wolves/seer/doctor on their step)", "{ type:'nightSkip' }", "{ type:'advance' } continue after dawn or results", "{ type:'vote', target }", "{ type:'startVote' }"],
  events: ["roleDealt", "nightStep {step}", "died {player}", "saved", "voteCast {player}", "eliminated {player, role}", "gameOver {winner}"],
  hidden: "Roles, who wolves picked, doctor choice, seer result. In pass-the-phone mode each role picks in turn behind a 'close your eyes' gate; frontends must never show picks on screen to the table.",
  screens: ["Pass-the-phone gate", "Role card reveal", "Night narrator screen ('Everyone close your eyes') with calm animation", "Role pick screens (wolves, seer, doctor) with player grid", "Dawn announcement", "Discussion timer", "Vote grid and result", "Game over with all roles revealed", "How to play"],
  content: [],
  art: [
    ["moon", "A big pale cream full moon with soft craters and a faint glow ring, storybook style.", [512, 512], "#00FF00"],
    ["pines", "A wide horizontal strip of black pine-tree silhouettes of varying height, flat shapes, nothing else. Aspect 4:1.", [2048, 512], "#00FF00", {seamless: "mirror"}],
    ["role_wolf", "A round role card emblem: a snarling wolf head in cream on dark indigo, ornate border.", [320, 320], "#FF00FF"],
    ["role_seer", "A round role card emblem: an open eye inside a crystal ball, cream on dark indigo, ornate border.", [320, 320], "#FF00FF"],
    ["role_doctor", "A round role card emblem: a cross and a small heart on dark indigo, ornate border.", [320, 320], "#FF00FF"],
    ["role_villager", "A round role card emblem: a little cottage with a lit window on dark indigo, ornate border.", [320, 320], "#FF00FF"],
    ["tombstone", "A small cute rounded tombstone with a cross, a few flowers.", [256, 256], "#FF00FF"]
  ],
  sfx: ["night_ambience (loop)", "wolf_howl", "dawn_rooster", "vote_drum", "elimination_sting", "village_wins", "wolves_win"]
},
{
  id: "m24", name: "Make 24 Race", min: 2, max: 12, modes: ["room", "pass"],
  pitch: "Everyone sees the same four cards. First valid solution wins the round.",
  theme: {name: "Graph paper", bg: "#F4FBFF", ink: "#1B2333", accent: "#2B5BD7", extra: "#FF6B6B", display: "Caveat", body: "Patrick Hand", vibe: "The same school-notebook family as Calculate 24 (see games/calculate-24/index.html for the exact look): graph paper, blue ballpoint, red pen, pencil, with a stopwatch and speed lines for the race."},
  rules: [
    "Each round the engine shows the same four numbers (1 to 13) to everyone; every puzzle is guaranteed solvable.",
    "Players race to build an expression using all four numbers exactly once with + - x / and brackets that equals 24 (fractions allowed, division by zero is invalid).",
    "The first valid answer wins the round (+1). A wrong answer locks that player out for 3 seconds. After 40 seconds with no winner, a hint number-pair is shown and after 70 seconds the round is skipped.",
    "First to 7 round wins takes the game.",
    "Pass-the-phone variant (one shared screen): each player has a big buzzer zone; first buzz gets 15 seconds to enter their answer on the shared keypad."
  ],
  config: "{ players, names, options: { targetWins: 7, lockoutSeconds: 3 } }",
  phases: ["countdown", "playing", "roundOver", "over"],
  view: "{ phase, round, numbers: [4 ints], scores: [], lockedOut: [bool], buzzed: player|null (pass variant), winner? , solution? (roundOver), deadline }",
  actions: ["{ type:'submit', expr: '8/(3-8/3)' } expression string; engine parses it, checks numbers used once and the value", "{ type:'buzz' } (pass variant)", "{ type:'next' }", "{ type:'timeUp' }"],
  events: ["roundStarted", "wrongAnswer {player, reason}", "roundWon {player, expr}", "lockout {player}", "hint {pair}", "gameOver {winner}"],
  hidden: "None, except in the pass variant who may answer now.",
  screens: ["Lobby / player count", "Countdown 3-2-1", "Race screen: four number cards, operator keys, bracket keys, expression line, per-player lockout indicators", "Round result with the solution written like homework", "Scoreboard / game over", "How to play"],
  content: [],
  art: [
    ["stopwatch", "A cute hand-drawn stopwatch with a blue ballpoint outline, a red pen second hand and a yellow highlighter ring.", [256, 256], "#00FF00"],
    ["speed_lines", "Three red ballpoint speed lines streaking to the left, hand drawn.", [512, 256], "#00FF00"],
    ["gold_star", "A hand-drawn yellow star sticker with a slightly crumpled paper look.", [256, 256], "#00FF00"],
    ["pencil", "A yellow pencil lying diagonally, slightly worn eraser, hand-drawn style.", [512, 128], "#00FF00"]
  ],
  sfx: ["buzz", "correct_chime", "wrong_buzz", "tick_last_10", "round_win"]
},
{
  id: "dice", name: "Liar's Dice", min: 2, max: 8, modes: ["pass", "room"],
  pitch: "Everyone rolls dice in secret. Take turns bidding how many of a face are on the whole table, or call the liar.",
  theme: {name: "Tavern table", bg: "#1F5B3F", ink: "#F4D58D", accent: "#F4D58D", extra: "#7A4A21", display: "Rye", body: "Lora", vibe: "A candle-lit tavern: green felt, dark wood, brass lettering, ivory dice with black pips, a leather cup."},
  rules: [
    "Each player starts with 5 dice and secretly rolls them under a cup.",
    "In turn, a player makes a bid: a quantity and a face ('four 3s' means at least four 3s among ALL dice on the table). A new bid must raise the quantity, or keep the quantity and raise the face.",
    "Instead of bidding you may call 'liar' on the previous bid. All cups are lifted and counted. If the bid was true the caller loses a die; if false the bidder loses a die. 1s are wild (count as any face) unless the option is turned off; a bid on 1s is not allowed in the default rules.",
    "The loser of a challenge starts the next round. A player with no dice is out. Last player with dice wins."
  ],
  config: "{ players, names, options: { startDice: 5, onesWild: true } }",
  phases: ["rolling (each sees own dice)", "bidding", "reveal", "over"],
  view: "{ phase, me, turn, myDice: [ints] (private), diceCounts: [per player], bid: {by, qty, face}|null, history: [bids], reveal?: { dice: [[...] per player], counted, bidTrue, loser }, winner? }",
  actions: ["{ type:'seen' } (finished looking at own dice)", "{ type:'bid', qty, face }", "{ type:'call' }", "{ type:'next' }"],
  events: ["rolled", "bid {player, qty, face}", "called {player}", "revealed {...}", "lostDie {player}", "eliminated {player}", "gameOver {winner}"],
  hidden: "Each player's dice until a call.",
  screens: ["Pass-the-phone gate", "Peek at my dice under a cup (tap to lift, tap to drop)", "Bidding screen: current bid, bid history, quantity stepper and face picker, 'Liar!' button", "Dramatic reveal with all dice shown and counted", "Players list with dice icons remaining", "Game over", "How to play"],
  content: [],
  art: [
    ["die_faces", "A horizontal sprite sheet of exactly 6 ivory six-sided dice in one row showing faces 1 to 6, evenly spaced, same size, black pips, soft shading, brass-rimmed corners. Aspect 6:1.", [1536, 256], "#FF00FF", {frames: 6}],
    ["cup", "A leather dice cup turned upside down, stitched seam, brass band, three-quarter view.", [320, 320], "#FF00FF"],
    ["candle", "A small lit candle in a brass holder with a soft flame.", [192, 256], "#FF00FF"],
    ["coaster", "A round wooden coaster with a brass ring, empty center.", [256, 256], "#FF00FF"],
    ["liar_stamp", "A bold red ink stamp mark shaped like a hand pointing outward, rough edges, no letters.", [320, 320], "#00FF00"]
  ],
  sfx: ["dice_rattle", "cup_slam", "bid_tap", "gasp", "die_lost", "winner_cheer"]
},
{
  id: "spies", name: "Word Grid Spies", min: 4, max: 10, modes: ["pass", "room"],
  pitch: "Two teams, a grid of words. Spymasters know which words are theirs and give one-word clues.",
  theme: {name: "Case file", bg: "#E6CC9A", ink: "#3A2A14", accent: "#C23B3B", extra: "#2E5E9E", display: "Special Elite", body: "Special Elite", vibe: "A manila case file on a desk: typewriter type, paper clips, red and blue ink stamps, coffee ring."},
  rules: [
    "Two teams (red, blue) share a 5x5 grid of 25 words. A secret key says which words belong to red (9 or 8), blue (8 or 9), are bystanders (7) or are the assassin (1). The team with more words goes first.",
    "Each team has one spymaster who sees the key. On their turn the spymaster gives one single-word clue and a number (how many words relate).",
    "Their team guesses words one at a time by tapping them (at most number + 1 guesses). A team word reveals and they may continue; a bystander ends the turn; the other team's word ends the turn and helps them; the assassin ends the game and that team loses.",
    "First team to reveal all their words wins."
  ],
  config: "{ players, names, options: { teams: assigned by engine or chosen, wordPack: 'general' } }",
  phases: ["teamSetup", "spymasterClue", "guessing", "over"],
  view: "{ phase, team: me's team, role: 'spymaster'|'operative', turnTeam, clue: {word, count}|null, guessesLeft, grid: [ { word, revealedAs?: 'red'|'blue'|'bystander'|'assassin', key?: (spymaster view only, or when over) } x25 ], remaining: { red, blue }, winner? }",
  actions: ["{ type:'assign' } (engine assigns teams and spymasters; or { type:'chooseSpymaster', team, player })", "{ type:'clue', word, count }", "{ type:'guess', index }", "{ type:'endTurn' }"],
  events: ["clueGiven", "revealed {index, as}", "turnEnded", "assassin {team}", "gameOver {winner}"],
  hidden: "The key grid. In pass-the-phone mode a spymaster peeks at the key with hold-to-peek, while the table looks away; operatives never see it.",
  screens: ["Team setup", "Spymaster key peek screen (hold to peek, auto-hide)", "Clue entry (word + number) with validation (the word must not be on the board; one word)", "Board: 5x5 cards that flip with team-coloured agent art", "Turn banner and remaining counts", "Game over with the full key revealed", "How to play"],
  content: ["content/words.json: 400 single words (nouns), original selection, mixed difficulty, no proper nouns that are trademarks."],
  art: [
    ["folder", "A manila file folder, slightly open, a paper clip on the corner, top-down view.", [512, 384], "#FF00FF"],
    ["card_back", "A blank cream index card with a thin top rule and soft paper texture, top-down view.", [320, 224], "#FF00FF"],
    ["agent_red", "A flat cartoon spy agent silhouette in a red trench coat and hat, front view, ink-stamp look.", [256, 256], "#00FF00"],
    ["agent_blue", "The same style cartoon spy agent silhouette in a blue trench coat and hat, front view.", [256, 256], "#00FF00", {reference: "agent_red.png"}],
    ["bystander", "A plain tan cardboard figure of an ordinary citizen, flat ink-stamp look.", [256, 256], "#FF00FF"],
    ["assassin", "A black ink-stamp skull-and-dagger emblem, bold and simple.", [256, 256], "#FF00FF"],
    ["stamp_top_secret", "A red rubber-stamp rectangle with rough edges and the words TOP SECRET inside, slightly rotated.", [512, 192], "#00FF00"]
  ],
  sfx: ["card_flip", "typewriter_key", "stamp_thud", "assassin_sting", "team_wins"]
},
{
  id: "char", name: "Pass the Charades", min: 4, max: 20, modes: ["pass"],
  pitch: "A deck of prompts, a timer and team scores. Act it out, your team guesses, pass the phone.",
  theme: {name: "Theatre", bg: "#8E1F2F", ink: "#F7DD9A", accent: "#F7DD9A", extra: "#6E1523", display: "Abril Fatface", body: "Lora", vibe: "A theatre stage: red velvet curtains with gold tassels, spotlight, gilded frames, programme-style lettering."},
  rules: [
    "Players split into teams. The phone is held by the actor, who sees a prompt (a movie, an animal, an action, a person) and acts it out without speaking while their team guesses.",
    "A 60-second timer runs. The actor taps Correct (+1 for the team) or Skip (next prompt, limited to 3 skips per turn).",
    "When time is up the phone passes to the next team. After everyone has acted 2 times, the highest score wins.",
    "Prompt decks by category with an easy / hard setting; no prompt repeats in a game."
  ],
  config: "{ players, names, options: { teams: 2, turnSeconds: 60, rounds: 2, categories: ['movies','animals','actions','people'], skips: 3 } }",
  phases: ["teamSetup", "ready (actor takes the phone)", "acting", "turnResult", "over"],
  view: "{ phase, team, actor, prompt (only to the actor view: acting phase), category, secondsLeft (frontend clock from deadline), skipsLeft, turnScore, scores: [per team], turnsLeft }",
  actions: ["{ type:'start' } actor taps ready", "{ type:'correct' }", "{ type:'skip' }", "{ type:'timeUp' }", "{ type:'next' }"],
  events: ["turnStarted", "correct {prompt}", "skipped", "turnEnded {score}", "gameOver {winner}"],
  hidden: "The current prompt (only the actor's phone shows it; the team must not see the screen).",
  screens: ["Team setup", "Hand-over screen ('Actor, take the phone, face away from the team')", "Acting screen: prompt, big timer ring, Correct and Skip", "Turn result: prompts guessed this turn", "Scoreboard between turns", "Game over", "How to play"],
  content: ["content/prompts.json: 300 prompts across movies, animals, actions, people, with an 'easy'|'hard' tag. Original, family friendly, generic titles (no trademarked character names)."],
  art: [
    ["curtains", "A pair of red velvet stage curtains tied back with gold tassels, framing an empty stage, symmetric, front view. Portrait.", [1080, 1920], null],
    ["mask_comedy", "A gold comedy theatre mask, shiny, smiling, ornate.", [256, 256], "#00FF00"],
    ["mask_tragedy", "A gold tragedy theatre mask, shiny, sad, ornate, same style as the comedy mask.", [256, 256], "#00FF00", {reference: "mask_comedy.png"}],
    ["spotlight_floor", "A soft warm circle of spotlight light on a dark wooden stage floor, top-down.", [512, 512], "#00FF00"],
    ["ticket", "A vintage gold theatre ticket stub, perforated edge, empty for text.", [384, 192], "#00FF00"]
  ],
  sfx: ["timer_tick", "timer_end_buzzer", "correct_ding", "skip_swish", "applause"]
},
{
  id: "doodle", name: "Telephone Doodle", min: 4, max: 10, modes: ["pass", "room"],
  pitch: "Write a phrase, the next person draws it, the next describes the drawing, and so on. Reveal the chain at the end.",
  theme: {name: "Kraft paper and crayon", bg: "#C8A27A", ink: "#3C2A1E", accent: "#E55D4F", extra: "#2F6FED", display: "Permanent Marker", body: "Patrick Hand", vibe: "Brown kraft paper, wax crayons, tape, scribbles, marker lettering. Messy on purpose and joyful."},
  rules: [
    "Every player starts a chain by writing a short phrase. Chains are passed on: the next player draws the phrase, the next player writes what they think the drawing shows, then the next draws that, and so on.",
    "Each player only sees the one item before theirs in the chain, never the whole chain.",
    "After every chain has gone through every player (or after N steps), chains are revealed one at a time as a storybook, with each author named.",
    "There is no winner: players vote their favourite chain for fun (optional crown)."
  ],
  config: "{ players, names, options: { drawSeconds: 60, writeSeconds: 40, promptSeed: 'free'|'suggested' } }",
  phases: ["write (everyone writes a starting phrase)", "round (draw or describe, alternating)", "reveal (chain by chain)", "over"],
  view: "{ phase, round, task: 'write'|'draw'|'describe', input: (previous item shown to this player: text or strokes), submitted: [bool per player], reveal: { chainOwner, items: [ {by, kind:'text'|'drawing', data} ], index } , deadline }",
  actions: ["{ type:'submitText', text }", "{ type:'submitDrawing', strokes: [ { color, width, points: [[x,y]...] } ] } normalised 0..1 coordinates", "{ type:'revealNext' }", "{ type:'crown', chain }"],
  events: ["submitted {player}", "roundAdvanced", "revealStep {chain, index}", "crowned {chain}"],
  hidden: "Everything except the one previous item shown to the current player.",
  screens: ["Pass-the-phone gate", "Write screen (phrase suggestions)", "Draw screen: canvas with finger drawing, 6 crayon colours, 3 brush sizes, undo, clear, timer", "Describe screen showing the previous drawing", "Waiting for others", "Reveal: chain as a flip-through storybook", "Game over", "How to play"],
  content: ["content/phrases.json: 150 funny starter phrases ('a cat teaching yoga'), original."],
  art: [
    ["crayons", "A bunch of six wax crayons in different colours, loosely fanned, hand-drawn look.", [384, 384], "#00FF00"],
    ["tape", "A strip of translucent washi tape, slightly torn at the ends.", [384, 96], "#00FF00"],
    ["scribble_frame", "A wobbly hand-drawn crayon rectangle frame, empty inside, thick uneven line.", [640, 480], "#00FF00"],
    ["paper_texture", "Seamless-feeling brown kraft paper texture with faint fibres, top-down, very low contrast.", [1024, 1024], null],
    ["eraser", "A chunky pink eraser, worn, hand-drawn.", [256, 160], "#00FF00"]
  ],
  sfx: ["crayon_scribble", "paper_flip", "timer_end", "reveal_drumroll", "laugh_chime"]
},
{
  id: "caption", name: "Caption Clash", min: 3, max: 10, modes: ["pass", "room"],
  pitch: "A prompt appears, everyone secretly writes a funny answer, the judge picks the winner.",
  theme: {name: "Comic pop", bg: "#FFD93D", ink: "#1A1A1A", accent: "#E5383B", extra: "#2F6FED", display: "Bangers", body: "Nunito", vibe: "Comic-book pop art: bright yellow, halftone dots, thick black outlines, speech bubbles, POW bursts."},
  rules: [
    "Each round one player is the judge. The engine shows a prompt (a fill-in-the-blank or a situation).",
    "Everyone else secretly writes one funny answer (max 80 characters). When all are in, answers are shown anonymously and shuffled to the judge.",
    "The judge picks the funniest. That author scores a point and is named. The judge role rotates.",
    "First to 5 points wins. Optional house rule: each player may swap their prompt once per game."
  ],
  config: "{ players, names, options: { targetScore: 5, answerChars: 80, packs: ['everyday','work','school'] } }",
  phases: ["prompt", "writing", "judging", "roundResult", "over"],
  view: "{ phase, judge, prompt, submitted: [bool], answers: [ {id, text} ] (shuffled, only in judging, no authors), pick?, winnerAuthor? (roundResult), scores: [] }",
  actions: ["{ type:'submit', text } (not the judge)", "{ type:'pick', answerId } (judge only)", "{ type:'next' }"],
  events: ["promptShown", "submitted {player}", "judgingStarted", "picked {author, text}", "scored", "gameOver {winner}"],
  hidden: "Authors of answers until the judge picks; in pass-the-phone mode the writing screens are separate turns behind gates.",
  screens: ["Pass-the-phone gate", "Prompt + write box with character count", "Waiting", "Judge screen: answers as speech bubbles to tap", "Round result with POW burst on the winner", "Scoreboard / game over", "How to play"],
  content: ["content/prompts.json: 200 original prompts (mix of fill-in-the-blank and situations), family friendly."],
  art: [
    ["pow_burst", "A bold comic POW starburst shape, yellow and red with a black outline, no letters.", [384, 384], "#00FF00"],
    ["bubble", "An empty white comic speech bubble with a black outline and a tail at the bottom left.", [512, 320], "#00FF00"],
    ["halftone", "A seamless halftone dot pattern in deep yellow on lighter yellow, comic print look.", [512, 512], null],
    ["judge_gavel", "A chunky cartoon gavel with a comic outline and small impact lines.", [320, 320], "#00FF00"],
    ["crown", "A cartoon golden crown, comic outline, sparkles.", [256, 256], "#00FF00"]
  ],
  sfx: ["pop", "answer_in", "judge_drumroll", "winner_pow", "next_whoosh"]
},
{
  id: "dial", name: "Spectrum Dial", min: 4, max: 12, modes: ["pass", "room"],
  pitch: "One player sees a secret spot on a scale like hot to cold. They give a clue and the team sets the dial.",
  theme: {name: "Retro radio", bg: "#0E6E6E", ink: "#FFF3D6", accent: "#FF7A45", extra: "#12807F", display: "Bungee", body: "Nunito", vibe: "A 1960s radio panel: teal metal, cream lettering, brass bezels, an orange needle, glowing scale."},
  rules: [
    "Each round shows a spectrum with two poles (for example 'Hot' and 'Cold', 'Ordinary job' and 'Cool job').",
    "The psychic secretly sees where a target sits on the scale (0 to 100, a small scoring band around it). They give a clue (a short phrase, spoken or typed) that points at that spot.",
    "The team discusses and the guesser slides the dial and locks it in. Then the target is revealed.",
    "Scoring by distance: inside the centre band 4 points, next band 3, next 2, otherwise 0. Rotate the psychic. First team to 10 wins; or play co-op for a high score."
  ],
  config: "{ players, names, options: { targetScore: 10, mode: 'team'|'coop', typedClue: false } }",
  phases: ["psychicPeek", "clue", "guessing", "reveal", "over"],
  view: "{ phase, psychic, poles: [left, right], target (psychic only, before reveal; and in reveal), clue, dial (0..100, live), locked: bool, reveal: { target, bands: [..], points }, scores }",
  actions: ["{ type:'seen' }", "{ type:'clue', text } (optional if spoken)", "{ type:'setDial', value } (live)", "{ type:'lock' }", "{ type:'next' }"],
  events: ["targetSet", "clueGiven", "dialMoved {value}", "locked", "revealed {target, points}", "gameOver {winner}"],
  hidden: "The target value until reveal; hold-to-peek for the psychic in pass mode.",
  screens: ["Pass-the-phone gate to the psychic", "Peek view: the dial with the target band visible", "Clue entry (or 'say it aloud')", "Guess view: the dial with a draggable needle, hidden target", "Reveal: the cover opens, bands light up, points tally", "Scoreboard", "How to play"],
  content: ["content/spectrums.json: 150 [leftPole, rightPole] pairs, original, family friendly (like 'Bad pizza topping' / 'Great pizza topping')."],
  art: [
    ["dial_face", "A big semicircular radio dial face seen from the front: teal panel, cream tick marks and a brass bezel, empty centre, no numbers.", [768, 448], "#FF00FF"],
    ["needle", "A slim orange dial needle with a round brass hub, drawn pointing straight up.", [128, 384], "#FF00FF"],
    ["target_bands", "A semicircular arc divided into 5 coloured bands (orange, yellow, cream, yellow, orange) like a bullseye wedge, drawn centred, no text.", [768, 448], "#FF00FF"],
    ["knob", "A big chunky cream radio knob with a brass edge and a notch, front view.", [256, 256], "#FF00FF"],
    ["cover_flap", "A teal metal cover flap that hides the dial, with two small hinge screws.", [768, 448], "#FF00FF"]
  ],
  sfx: ["knob_click", "static_burst", "lock_clunk", "reveal_ding", "score_bells"]
},
{
  id: "clue", name: "One Word Clue", min: 3, max: 8, modes: ["pass", "room"],
  pitch: "Everyone secretly writes one clue word for a mystery word. Duplicate clues cancel out. One player guesses.",
  theme: {name: "Sticky notes", bg: "#FFF8E7", ink: "#3C2A1E", accent: "#FF7A9A", extra: "#FFE680", display: "Permanent Marker", body: "Patrick Hand", vibe: "A pastel corkboard of sticky notes: pink, yellow, mint, scribbled in marker, pushpins and tape."},
  rules: [
    "Co-op. Each round one player is the guesser. The other players see the same mystery word (the guesser looks away).",
    "Everyone except the guesser secretly writes ONE single-word clue. Clues that are the same (or the same root, such as 'run' and 'running') cancel each other out and are crossed off.",
    "Remaining clues are shown to the guesser, who gets one guess. Correct: +1 card. Wrong: lose this card and one more from the deck. A pass costs nothing but gives no card.",
    "Play 13 rounds; try to beat your best score."
  ],
  config: "{ players, names, options: { rounds: 13, wordPack: 'general' } }",
  phases: ["pick guesser", "writeClues (non-guessers)", "review (non-guessers flag duplicates)", "guess", "result", "over"],
  view: "{ phase, round, guesser, word (non-guessers only, hidden from the guesser), submitted: [bool], clues: [ {text, crossedOut?: bool, by? (result only)} ] (review/guess/result), guess, correct?, score }",
  actions: ["{ type:'seen' }", "{ type:'clue', word }", "{ type:'flag', index } (mark as duplicate/invalid during review)", "{ type:'confirmReview' }", "{ type:'guess', word } or { type:'pass' }", "{ type:'next' }"],
  events: ["clueIn {player}", "crossedOut {index, reason}", "guessMade {word}", "result {correct}", "gameOver {score}"],
  hidden: "The mystery word from the guesser; clue authors until result.",
  screens: ["Pass-the-phone gate", "Guesser look-away screen", "Mystery word reveal for clue writers", "Write one clue (single-word validation)", "Review screen with the stack of sticky notes where duplicates get crossed out", "Guess screen", "Result with the word flipping over", "Final score with a rating line", "How to play"],
  content: ["content/words.json: 300 single words, original, mixed difficulty."],
  art: [
    ["note_pink", "A square pink sticky note with a curled corner and a soft shadow-free flat look, blank.", [320, 320], "#00FF00"],
    ["note_yellow", "A square yellow sticky note, same style as the pink one, blank.", [320, 320], "#FF00FF", {reference: "note_pink.png"}],
    ["note_mint", "A square mint-green sticky note, same style as the pink one, blank.", [320, 320], "#FF00FF", {reference: "note_pink.png"}],
    ["pushpin", "A round red push pin seen from above at an angle, glossy.", [160, 160], "#00FF00"],
    ["cross_out", "A hand-drawn red marker cross-out scribble, loose and wide, transparent middle.", [384, 256], "#00FF00"],
    ["cork", "A top-down corkboard texture, seamless-feeling, low contrast.", [1024, 1024], null]
  ],
  sfx: ["marker_write", "note_stick", "cross_out_scribble", "correct_ding", "wrong_thud"]
},
{
  id: "bluff", name: "Bluff Cards", min: 3, max: 8, modes: ["pass", "room"],
  pitch: "Play cards face down and claim their rank. Anyone can call your bluff. First to empty their hand wins.",
  theme: {name: "Card room", bg: "#5B1A2B", ink: "#F7E7C6", accent: "#E8C77A", extra: "#3E0F1D", display: "Playfair Display", body: "Lora", vibe: "A private card room: burgundy baize, gold edging, dark wood, soft lamp light, elegant serif type."},
  rules: [
    "A standard 52-card deck is dealt to all players. The first player plays 1 to 4 cards face down and claims their rank ('two Kings'). Cards are never shown unless challenged.",
    "The next player must play cards claiming the same rank (or the next rank up if the Rank Climb option is on) or call 'Bluff!' on the previous play.",
    "If called, the cards are turned over. If any card does not match the claim the player who played them takes the entire pile; if all match, the caller takes the pile.",
    "A player who takes the pile starts the next round. First player to play their last card without being caught wins."
  ],
  config: "{ players, names, options: { rankClimb: false, maxPlay: 4 } }",
  phases: ["playing", "challenge reveal", "over"],
  view: "{ phase, me, turn, hand: [cards] (private), handCounts: [], pileSize, claim: { by, rank, count }|null, lastReveal?: { cards, truthful, taker }, winner? }",
  actions: ["{ type:'play', cards: [indexes into hand], rank }", "{ type:'bluff' }", "{ type:'next' }"],
  events: ["played {player, count, rank}", "bluffCalled {by}", "revealed {cards, truthful}", "tookPile {player, size}", "gameOver {winner}"],
  hidden: "Hands, and the true identity of the played cards until challenged.",
  screens: ["Pass-the-phone gate", "Hand fan (tap to select up to 4)", "Table: pile, last claim, players' card counts, Play and Bluff buttons", "Reveal flip animation", "Game over", "How to play"],
  content: [],
  art: [
    ["card_back", "A playing card back: burgundy with a gold diamond lattice pattern and ornate border, front view, no letters.", [320, 448], "#00FF00"],
    ["card_face", "A blank ivory playing card face with rounded corners and a thin gold inner border, empty center, for overlaying rank and suit.", [320, 448], "#00FF00"],
    ["suits", "A horizontal sheet of exactly 4 playing-card suit symbols in one row (spade, heart, diamond, club), clean and elegant, black and red, evenly spaced. Aspect 4:1.", [1024, 256], "#00FF00", {frames: 4}],
    ["baize", "A burgundy felt card-table surface texture, top-down, subtle, slightly lighter in the centre.", [1080, 1920], null],
    ["chip", "A gold-rimmed burgundy poker-style chip, front view, no letters.", [192, 192], "#00FF00"]
  ],
  sfx: ["card_deal", "card_slap", "bluff_call_sting", "pile_sweep", "win_chime"]
},
{
  id: "eights", name: "Crazy Eights Plus", min: 2, max: 6, modes: ["pass", "room"],
  pitch: "A shedding card game with a standard deck and optional house-rule cards. Bots can fill empty seats.",
  theme: {name: "Diner", bg: "#B8F0DE", ink: "#1B2333", accent: "#E5383B", extra: "#FFFFFF", display: "Righteous", body: "Nunito", vibe: "A 1950s diner: mint and cherry red, chrome, checkerboard floor tiles, milkshake and jukebox details, rounded retro lettering."},
  rules: [
    "Deal 7 cards (5 with 5 or more players). Flip one card to start the discard pile.",
    "On your turn play a card matching the top card by suit or rank, or an Eight (wild: choose the suit). If you cannot play, draw until you can (or draw one and pass, option).",
    "Optional house cards: 2 = next player draws 2; Queen = skip; Ace = reverse direction. Toggleable.",
    "First to empty their hand wins the round and scores the points left in the others' hands (8 = 50, faces = 10, others pip value); first to 100 wins.",
    "Bots: the engine provides a simple bot policy so empty seats play automatically."
  ],
  config: "{ players, names, bots: [bool per seat], options: { houseCards: true, drawUntilPlayable: true, targetScore: 100 } }",
  phases: ["playing", "suitPick", "roundOver", "over"],
  view: "{ phase, me, turn, hand: [cards] (private), handCounts: [], top: card, chosenSuit?, drawPile: n, direction, penaltyPending?: n, legal: [hand indexes], scores, roundWinner? }",
  actions: ["{ type:'play', cardIndex, suit? } (suit required for an Eight)", "{ type:'draw' }", "{ type:'pass' }", "{ type:'next' }"],
  events: ["dealt", "played {player, card}", "drew {player, n}", "suitChosen {suit}", "skipped {player}", "reversed", "roundOver {winner, points}", "gameOver {winner}"],
  hidden: "Hands. Bots act via engine.botMove(state, p) and appear as normal players.",
  screens: ["Setup (players, bots, house rules)", "Pass-the-phone gate", "Table: your hand fan, discard pile, players with card counts, direction arrow", "Suit picker for an Eight", "Round result", "Game over", "How to play"],
  content: [],
  art: [
    ["card_back", "A playing card back: cherry red with a white retro star pattern and a chrome border, front view, no letters.", [320, 448], "#00FF00"],
    ["card_face", "A blank white playing card face with rounded corners and a thin red inner border, empty centre.", [320, 448], "#00FF00"],
    ["suits", "A horizontal sheet of exactly 4 playing-card suit symbols in one row (spade, heart, diamond, club), chunky retro style, evenly spaced. Aspect 4:1.", [1024, 256], "#00FF00", {frames: 4}],
    ["checker_floor", "A seamless black-and-white diner checkerboard floor, slight 3/4 perspective is NOT wanted: top-down, flat.", [1024, 1024], null],
    ["jukebox", "A cute retro jukebox in mint and chrome with glowing arches, front view.", [384, 512], "#FF00FF"],
    ["milkshake", "A tall pink milkshake glass with a cherry and a striped straw.", [192, 320], "#00FF00"]
  ],
  sfx: ["card_deal", "card_play", "draw_flip", "skip_sting", "reverse_whoosh", "win_jingle"]
},
{
  id: "blind", name: "Blind Hand", min: 2, max: 5, modes: ["pass", "room"],
  pitch: "A co-op card game where you see everyone's cards except your own and give hints to build something together.",
  theme: {name: "Night fireworks", bg: "#0B1030", ink: "#F4F1FF", accent: "#FF5E7E", extra: "#FFD166", display: "Fredoka", body: "Nunito", vibe: "A summer festival night: deep navy sky, glowing paper lanterns, fireworks in pink, gold, cyan, green and violet, soft bokeh."},
  rules: [
    "Five colours of fireworks, each built by playing cards numbered 1 to 5 in order. Each player holds 4 cards (5 with 2 or 3 players) but sees only OTHER players' cards (the cards face outward).",
    "On your turn do one of: give a hint (spend a hint token: point to all of one colour or all of one number in another player's hand), discard a card (regain a hint token and draw), or play a card from your own hand to a firework.",
    "A correct play extends that colour's firework. A wrong play costs one of 3 fuses (lives); losing all fuses ends the game. Completing a colour (5) restores a hint token.",
    "The game ends when all five fireworks are complete (perfect 25), fuses run out, or the deck runs out and each player gets one last turn. Score = sum of the firework heights."
  ],
  config: "{ players, names, options: { colours: 5, hintTokens: 8, fuses: 3 } }",
  phases: ["playing", "lastRound", "over"],
  view: "{ phase, me, turn, others: [ {player, hand: [ {colour, number, knowsColour, knowsNumber} ]} ] (NOT my own cards), myHint: [ {colourHint?, numberHint?} ] for each card in my hand (what I know, never the card itself), fireworks: {colour: height}, hintTokens, fuses, deckSize, discard: [cards], log: [recent moves], score }",
  actions: ["{ type:'hint', to, kind:'colour'|'number', value }", "{ type:'play', cardIndex }", "{ type:'discard', cardIndex }"],
  events: ["hinted {from, to, kind, value, positions}", "played {player, card, ok}", "discarded {player, card}", "fuseLost", "fireworkComplete {colour}", "gameOver {score}"],
  hidden: "Each player's own hand. Frontends must NEVER render myHand identities; only the hint knowledge. In pass-the-phone mode, other players' cards are shown to the holder only.",
  screens: ["Pass-the-phone gate", "Table: fireworks rising columns, other players' hands facing the viewer, my hand as card backs with hint pips", "Hint picker (colour or number)", "Play/discard confirm", "Move log", "Game over with the score tier text and a fireworks finale", "How to play"],
  content: [],
  art: [
    ["lantern", "A glowing round paper lantern in warm orange, hanging from a string, festival style.", [256, 384], "#00FF00"],
    ["firework_rows", "A horizontal sheet of exactly 5 firework bursts in one row, each a different colour (pink, gold, cyan, green, violet), evenly spaced, same size, glowing starburst shapes. Aspect 5:1.", [1280, 256], "#00FF00", {frames: 5}],
    ["card_back", "A navy playing card back with gold starburst pattern, rounded corners, no letters.", [320, 448], "#00FF00"],
    ["fuse", "A small cartoon fuse with a glowing spark, curved, used as a life icon.", [192, 192], "#00FF00"],
    ["night_sky", "A deep navy night sky with soft distant bokeh lights and faint stars, calm, portrait.", [1080, 1920], null],
    ["token_hint", "A glowing round hint token in gold with a lightbulb symbol, front view.", [192, 192], "#00FF00"]
  ],
  sfx: ["firework_launch", "firework_burst", "fuse_hiss", "hint_ping", "discard_whoosh", "finale"]
},
{
  id: "missions", name: "Operation Redact", min: 5, max: 10, modes: ["pass", "room"],
  pitch: "Hidden teams. Each round a leader picks a crew, everyone votes, and the crew secretly succeeds or sabotages.",
  theme: {name: "Classified briefing", bg: "#2E3A46", ink: "#E9EDF2", accent: "#C23B3B", extra: "#4A5968", display: "Oswald", body: "Nunito", vibe: "A classified briefing room: slate grey, redacted black bars, red stamps, blueprint maps, condensed stencil type."},
  rules: [
    "Players are secretly Loyal or Saboteur (about one third saboteurs; saboteurs know each other). There are 5 missions.",
    "Each mission a leader proposes a crew of a stated size. Everyone votes approve or reject in secret, revealed together. A rejected crew passes the leadership; 5 rejections in a row and the saboteurs win.",
    "An approved crew secretly plays 'success' or 'sabotage' (Loyals must play success). One sabotage fails the mission (two needed on mission 4 with 7 or more players).",
    "First side to 3 mission wins takes the game. If the Loyals win 3 missions the saboteurs get one chance to name the commander for an upset win (optional)."
  ],
  config: "{ players, names, options: { assassinTwist: false } }",
  phases: ["roleReveal", "propose", "vote", "voteResult", "mission", "missionResult", "over"],
  view: "{ phase, me, myRole (private), knownSaboteurs (saboteurs only), leader, missionNo, crewSize, crew: [], votes (voteResult only: per player approve/reject), missionResults: [success|fail], failVotes (missionResult only: count, not who), rejections, winner? }",
  actions: ["{ type:'seen' }", "{ type:'propose', crew: [players] }", "{ type:'vote', approve }", "{ type:'mission', success }", "{ type:'next' }"],
  events: ["roleDealt", "crewProposed {leader, crew}", "voteRevealed {votes}", "missionPlayed", "missionResult {success, fails}", "leaderChanged", "gameOver {winner}"],
  hidden: "Roles, individual mission cards (only the count of sabotage cards is public).",
  screens: ["Pass-the-phone gate", "Role dossier reveal", "Crew selection grid", "Vote buttons then the simultaneous reveal board", "Mission card choice (success / sabotage) behind a gate", "Mission result with redaction animation", "Game over with roles unredacted", "How to play"],
  content: [],
  art: [
    ["dossier", "A closed grey-green dossier folder with a red 'CLASSIFIED' band, stencil look, top-down.", [512, 384], "#FF00FF"],
    ["redaction_bar", "A thick black redaction bar with slightly rough ends, horizontal.", [512, 96], "#FF00FF"],
    ["stamp_approved", "A green rubber stamp mark reading nothing, just a bold check mark inside a rough rounded rectangle.", [320, 224], "#FF00FF"],
    ["stamp_rejected", "A red rubber stamp mark: a bold X inside a rough rounded rectangle.", [320, 224], "#00FF00"],
    ["map_blueprint", "A slate-blue tactical map of an abstract city grid with faint contour lines, calm, low contrast, portrait.", [1080, 1920], null],
    ["badge_loyal", "A round steel agent badge with a star, front view.", [256, 256], "#FF00FF"],
    ["badge_saboteur", "A round dark steel badge with a cracked red star, front view, same style as the loyal badge.", [256, 256], "#00FF00", {reference: "badge_loyal.png"}]
  ],
  sfx: ["stamp_thud", "vote_flip", "mission_success", "mission_fail", "tension_loop", "winner_sting"]
},
{
  id: "fleet", name: "Hidden Fleet", min: 2, max: 2, modes: ["pass", "room"],
  pitch: "Two players each hide ships on a grid and take turns guessing coordinates.",
  theme: {name: "Blueprint", bg: "#123A7A", ink: "#D8E8FF", accent: "#E5484D", extra: "#1F57B3", display: "Share Tech Mono", body: "Share Tech Mono", vibe: "A naval blueprint: royal-blue paper, white linework, a coordinate grid, red hit markers, a stamped compass rose."},
  rules: [
    "Each player secretly places a fleet on a 10x10 grid: ships of length 5, 4, 3, 3 and 2, horizontal or vertical, not overlapping.",
    "Players take turns calling a coordinate. The engine answers Hit, Miss, or Sunk (naming the ship class).",
    "First player to sink all enemy ships wins. Option: salvo mode (one shot per remaining ship per turn).",
    "Pass-the-phone: each player places their fleet privately, then the phone is passed after every shot with a gate that hides the other player's board."
  ],
  config: "{ players: 2, names, options: { fleet: [5,4,3,3,2], salvo: false } }",
  phases: ["placing (each player)", "battle", "over"],
  view: "{ phase, me, turn, myBoard: { ships: [ {x,y,len,dir,sunk, hits:[...] } ], shotsAgainstMe: [ {x,y,hit} ] }, enemyBoard: { shots: [ {x,y,result:'hit'|'miss'|'sunk'} ], sunkShips: [len] }, placementLegal?, winner?, lastShot? }",
  actions: ["{ type:'place', ships: [ {len, x, y, dir:'h'|'v'} ] }", "{ type:'fire', x, y }", "{ type:'ready' }"],
  events: ["placed {player}", "shot {by, x, y, result}", "sunk {by, len}", "turnChanged", "gameOver {winner}"],
  hidden: "Each fleet's position until sunk (or game over).",
  screens: ["Pass-the-phone gate", "Placement: drag ships onto the grid with rotate, auto-place and clear", "Battle: enemy radar grid to tap, own mini grid, last-shot readout", "Hit/miss/sunk animation", "Game over with both fleets revealed", "How to play"],
  content: [],
  art: [
    ["grid_paper", "A royal-blue blueprint grid paper with fine white lines, subtle paper fibre, top-down, portrait.", [1080, 1920], null],
    ["ship_5", "A top-down white-line blueprint drawing of a battleship, length 5 cells (aspect 5:1), outline style.", [1280, 256], "#FF00FF"],
    ["ship_4", "A top-down white-line blueprint drawing of a cruiser, length 4 cells (aspect 4:1), same style.", [1024, 256], "#FF00FF", {reference: "ship_5.png"}],
    ["ship_3", "A top-down white-line blueprint drawing of a destroyer, length 3 cells (aspect 3:1), same style.", [768, 256], "#FF00FF", {reference: "ship_5.png"}],
    ["ship_2", "A top-down white-line blueprint drawing of a patrol boat, length 2 cells (aspect 2:1), same style.", [512, 256], "#FF00FF", {reference: "ship_5.png"}],
    ["peg_hit", "A red marker peg seen from above, glossy.", [128, 128], "#00FF00"],
    ["peg_miss", "A white marker peg seen from above, glossy.", [128, 128], "#FF00FF"],
    ["compass", "A stamped compass rose in white lines, clean and elegant.", [384, 384], "#FF00FF"]
  ],
  sfx: ["radar_ping", "splash_miss", "explosion_hit", "ship_sunk", "victory_horn"]
},
{
  id: "potato", name: "Hot Potato Prompts", min: 3, max: 12, modes: ["pass"],
  pitch: "A hidden fuse is ticking. Answer a prompt, pass the phone, and whoever holds it at the boom takes the penalty.",
  theme: {name: "Fuse orange", bg: "#FF6B2C", ink: "#FFFFFF", accent: "#FFD93D", extra: "#1A1A1A", display: "Bowlby One", body: "Nunito", vibe: "A cartoon bomb party: hazard orange, black bomb, yellow sparks, bold chunky lettering, comic shake and wobble."},
  rules: [
    "A category prompt appears ('Name a fruit', 'Things in a kitchen'). A hidden fuse with a random length (15 to 45 seconds) starts.",
    "The holder says an answer out loud (no repeats within the round), then passes the phone and taps Next. The prompt changes each pass.",
    "When the fuse runs out the bomb goes off in the current holder's hands: they take the penalty (a point, or a dare card). Rounds continue; fewest penalty points after N rounds wins.",
    "The phone must never show how much fuse is left, only that the sparks are getting faster in the last seconds (a subtle audio and visual cue)."
  ],
  config: "{ players, names, options: { rounds: 5, fuseMin: 15, fuseMax: 45, dares: false, categories: ['everyday','food','places'] } }",
  phases: ["ready", "burning", "boom", "roundResult", "over"],
  view: "{ phase, holder, prompt, passes, spark: 0..1 (rises only in the last seconds, never exposes the exact time), boomOn?: player, penalty: [per player], round, dare? }",
  actions: ["{ type:'start' }", "{ type:'pass' } holder says an answer then passes", "{ type:'tick', ms } (frontend clock: engine decides when the fuse is out)", "{ type:'next' }"],
  events: ["fuseLit", "passed {from, to, prompt}", "boom {player}", "penalty {player}", "gameOver {winner}"],
  hidden: "The fuse length.",
  screens: ["Setup", "Ready (hold the phone)", "Burning: big prompt, big Pass button, the bomb animating with growing shake", "Boom explosion and penalty", "Round scoreboard", "Game over", "How to play"],
  content: ["content/prompts.json: 200 category prompts ('Name a ...'), original, family friendly.", "content/dares.json (optional): 60 harmless dares."],
  art: [
    ["bomb", "A cute cartoon round black bomb with a glossy highlight, a short rope fuse and a bright yellow spark, front view.", [384, 384], "#FF00FF"],
    ["spark_frames", "A horizontal sprite sheet of exactly 4 fuse spark frames in one row, bright yellow and orange sparks, evenly spaced, increasing in size. Aspect 4:1.", [1024, 256], "#00FF00", {frames: 4}],
    ["explosion", "A cartoon explosion cloud with a starburst in yellow, orange and white, outlined, no letters.", [512, 512], "#00FF00"],
    ["soot_face", "A sooty blackened cartoon face with big white eyes and a dazed look, for the penalty screen.", [320, 320], "#00FF00"],
    ["hazard_stripes", "A seamless diagonal black-and-yellow hazard stripe pattern, bold and flat.", [512, 512], null]
  ],
  sfx: ["fuse_hiss_loop", "pass_pop", "fuse_faster_loop", "boom", "penalty_trombone"]
},
{
  id: "manor", name: "Midnight Manor", min: 2, max: 6, modes: ["pass", "room"], roomOptions: [{key: "dice", label: "Dice per turn", choices: [{v: 1, label: "One die (slower, more tunnels)"}, {v: 2, label: "Two dice (faster)"}]}], engineReady: true, frontendReady: true, coverTitle: "the Chinese title 子夜深宅 in large brush-calligraphy characters with the small English subtitle \"Midnight Manor\" beneath it, both spelled exactly",
  pitch: "A murder at midnight in a lantern-lit garden mansion. The house is rebuilt every game: search its halls, question your friends with clever guesses, and name who did it, with what, and where.",
  theme: {name: "Lacquer and lantern", bg: "#1B1215", ink: "#F4EBD9", accent: "#D9A441", extra: "#B3261E", display: "Ma Shan Zheng (brush titles) and Noto Serif SC", body: "Noto Serif SC for Chinese, Crimson Pro for English", vibe: "A Jiangnan garden mansion on a moonless night: lacquer black and deep red, vermilion pillars, lantern gold, rice-paper cream, jade green, carved lattice windows, ink-brush lettering, a little wink in the illustrations. Mysterious and cosy rather than horror. Every name is shown in Chinese characters with a small English gloss beneath. Original characters and places."},
  rules: [
    "2 to 6 detectives. Secretly, the case file holds one suspect, one weapon and one room. The other 18 of the 21 cards are dealt out evenly (some hands are one card longer).",
    "The mansion is generated fresh each game: nine rooms on a 25x25 grid, each a random rectangle inside its zone, with doors cut into the walls. The four corner rooms are joined by secret tunnels, diagonally (Apothecary to Rockery Grotto, Star Tower to Opera Stage).",
    "On your turn: roll one die (option: two), then move through hallways to any square within that many steps, or step through a door into a room. Other detectives block hallway squares, never rooms. At the very start of a turn, if you are in a corner room you may use its tunnel instead of rolling.",
    "In a room you may make one suggestion per turn: name a suspect and a weapon (the room is the one you are in). Clockwise from you, the first detective holding any of the three named cards must show you one of them, privately. Nobody else sees which. If nobody can, say so.",
    "At any point in your turn you may accuse: name suspect, weapon and room. Right: you win. Wrong: you are out, but you keep your cards and still must disprove suggestions. The last detective standing also wins.",
    "You cannot roll after making a suggestion, and you cannot make a second suggestion in the same turn. Ending a turn without doing anything is allowed."
  ],
  config: "{ players: 2..6, names?: [..], seed?: number, options: { dice: 1 | 2 (default 1), seed?: number } }   // a seed rebuilds the same mansion and case, for tests and rematches",
  phases: ["start (roll or tunnel)", "move (after rolling)", "act (suggest / accuse / end turn)", "disprove (another detective is choosing a card)", "over"],
  view: "{ phase:'start'|'move'|'act'|'disprove'|'over', turn, me, board:{size,tiles[y][x]:{type:'hallway'|'door'|'start'|'room',roomId,startKey?},rooms:{[id]:{id,name,py,en,x,y,w,h,anchor,doors:[{x,y,entryX,entryY}],tunnelTo,flavor}},starts,tunnelPairs}, players:[{index,name,suspectId,eliminated,position:{type:'tile',x,y}|{type:'room',roomId},handSize,isTurn}], roll, dice:[..], moved, suggested, reachable:[{key,kind:'tile'|'room',x?,y?,roomId?,steps}] (only for the player whose turn it is), hand:[{id,name,type:'suspect'|'weapon'|'room'}] (private), canAct:[action], pending:{suggester,disprover,suspect,weapon,room,options:[card]} (options only for the disprover), reveal:{by,card} (only for the suggester, until their turn ends), winner, over, solution (only when over), message, log:[strings], cards:{suspects:[{id,name(中文),py,en,glyph,color,accent,startKey}],weapons:[{id,name,py,en}],rooms:[{id,name,py,en,flavor}]} }",
  actions: ["{ type:'roll' }", "{ type:'tunnel' } (only at the very start of the turn, from a corner room)", "{ type:'move', to: reachable[i].key } e.g. 'tile:12,7' or 'room:trophy'", "{ type:'suggest', suspect, weapon } (the room is the one you stand in)", "{ type:'disprove', card } (by the detective who was asked; card is one of pending.options)", "{ type:'accuse', suspect, weapon, room }", "{ type:'endTurn' }"],
  events: ["rolled {player, dice, total}", "moved {player, from, to, steps}", "tunnel {player, from, to}", "suggested {player, suspect, weapon, room}", "disproverAsked {disprover}", "disproved {by, to}  (never names the card)", "undisproved", "accused {player, suspect, weapon, room, correct}", "eliminated {player}", "turn {player}", "gameOver {winner}  (winner null if everyone is out)"],
  hidden: "The case file (until the game ends), every hand, and which card was shown to the suggester. Events and the log never name the card shown; only `view(suggester).reveal` does.",
  screens: ["Setup: number of detectives, names, suspects assigned in order, 1 or 2 dice", "Pass-the-phone gate before every private screen (hand, disprove choice, reveal)", "Table: the mansion board (zoomable and pannable on a phone), pawns, room labels, tunnel badges, glowing reachable squares and rooms", "Action bar: Roll, Use tunnel, Suggest, Accuse, End turn, with only the legal ones enabled (`canAct`)", "Your hand: cards fanned at the bottom", "Suggest dialog (suspect and weapon pickers; the room is shown)", "Accuse dialog (suspect, weapon, room, with a clear 'this ends the game for you if wrong' warning)", "Disprove screen for the card holder: choose which matching card to show", "Reveal screen for the suggester: the card shown, with who showed it", "Detective notebook: checklist of every suspect, weapon and room, saved per seat, one tap to cycle blank / crossed off / maybe", "Log drawer (the story so far)", "Game over: the case file revealed card by card, the winner, play again", "How to play"],
  content: ["content/flavor.json: for each of the 6 suspects a two-sentence original bio and a short catchphrase, each in Chinese with an English translation; for each of the 9 rooms and 6 weapons a one-sentence description in Chinese with an English translation; 30 'case opening' lines for the log; 12 lines for the game-over screen. All original, playful rather than gory, family friendly. Have a native Chinese speaker check the Chinese before it ships."],
  art: [
    ["portrait_hongxiu", "A bust portrait of Lady Hongxiu (红袖夫人), a poised widow in her forties in a deep red silk qipao-style jacket with long flowing sleeves, hair in a neat bun with a gold hairpin, calm unreadable eyes. Painted in the style of a Chinese gongbi illustration with soft gouache colour. Three-quarter view. An original character, not based on any film, game or existing board-game character.", [512, 512], "#00FF00"],
    ["portrait_jin", "A bust portrait of Shopkeeper Jin (金掌柜), a plump cheerful shopkeeper in a gold brocade changshan jacket and a small round black cap, holding a small abacus, shrewd twinkling eyes. Same gongbi-gouache style and framing as portrait_hongxiu. An original character.", [512, 512], "#00FF00", {reference: "portrait_hongxiu.png"}],
    ["portrait_bai", "A bust portrait of Secretary Bai (白师爷), a thin pale clerk in a plain off-white scholar's gown with a thin moustache and a brush pen tucked behind one ear, quiet watchful look. Same gongbi-gouache style and framing as portrait_hongxiu. An original character.", [512, 512], "#00FF00", {reference: "portrait_hongxiu.png"}],
    ["portrait_qingzhu", "A bust portrait of Doctor Qingzhu (青竹郎中), a calm travelling physician in a bamboo-green robe with a woven herb satchel strap and a small jade pendant, a sprig of bamboo in the collar. Same gongbi-gouache style and framing as portrait_hongxiu. An original character.", [512, 512], "#FF00FF", {reference: "portrait_hongxiu.png"}],
    ["portrait_lan", "A bust portrait of Captain Lan (蓝镖头), a broad-shouldered escort captain with a short beard and a scar across one eyebrow, in a deep-blue martial jacket with cloth-button fastenings and a leather wrist guard. Same gongbi-gouache style and framing as portrait_hongxiu. An original character.", [512, 512], "#00FF00", {reference: "portrait_hongxiu.png"}],
    ["portrait_zishan", "A bust portrait of Scholar Zishan (紫衫书生), a lanky young scholar in a violet robe with a folded paper fan and a scroll under one arm, slightly absent-minded smile, a small ink smudge on his cheek. Same gongbi-gouache style and framing as portrait_hongxiu. An original character.", [512, 512], "#00FF00", {reference: "portrait_hongxiu.png"}],
    ["pawn_hongxiu", "A glossy round lacquer game token like a xiangqi or Go piece, deep red with a thin gold rim and a carved shallow ring, seen from a slight angle above, soft highlight. NO characters or letters on it (the game overlays a character).", [192, 192], "#00FF00"],
    ["pawn_jin", "The same glossy round lacquer game token in golden-orange.", [192, 192], "#00FF00", {reference: "pawn_hongxiu.png"}],
    ["pawn_bai", "The same glossy round lacquer game token in ivory white.", [192, 192], "#00FF00", {reference: "pawn_hongxiu.png"}],
    ["pawn_qingzhu", "The same glossy round lacquer game token in jade green.", [192, 192], "#FF00FF", {reference: "pawn_hongxiu.png"}],
    ["pawn_lan", "The same glossy round lacquer game token in royal blue.", [192, 192], "#00FF00", {reference: "pawn_hongxiu.png"}],
    ["pawn_zishan", "The same glossy round lacquer game token in violet purple.", [192, 192], "#00FF00", {reference: "pawn_hongxiu.png"}],
    ["weapon_tea", "A delicate blue-and-white porcelain teacup with a lid and saucer, a faint curl of suspicious green steam, painted in the same gongbi-gouache style as the portraits, three-quarter view.", [384, 384], "#FF00FF"],
    ["weapon_ruyi", "A carved pale-green jade ruyi scepter with a cloud-shaped head and a red silk tassel, same gongbi-gouache style, three-quarter view.", [384, 384], "#FF00FF"],
    ["weapon_scissors", "A pair of old embroidery scissors shaped like a crane with long thin blades, a thread of red silk caught in them, same gongbi-gouache style, three-quarter view.", [384, 384], "#00FF00"],
    ["weapon_silk", "A long white silk sash lightly coiled, with a faint embroidered plum-blossom edge, same gongbi-gouache style, three-quarter view.", [384, 384], "#00FF00"],
    ["weapon_abacus", "A heavy iron abacus with dark wood frame and black bead rows, one bead missing, same gongbi-gouache style, three-quarter view.", [384, 384], "#00FF00"],
    ["weapon_censer", "A bronze three-legged incense burner with dragon-head handles and a thin trail of smoke, same gongbi-gouache style, three-quarter view.", [384, 384], "#00FF00"],
    ["room_yaofang", "A top-down illustrated floor plan of a traditional Chinese apothecary: a long counter, a wall of small labelled drawers (no readable text), clay pots, hanging dried herbs, a mortar and pestle. Square, fills the whole frame, no text.", [512, 512], null],
    ["room_datang", "A top-down illustrated floor plan of a grand hall in a Chinese mansion: polished dark floor, a central carpet, a carved screen, red pillars at the corners, a big hanging lantern shadow, an eight-immortals table. Square, no text.", [512, 512], null],
    ["room_guanxing", "A top-down illustrated floor plan of a round star-gazing tower: a bronze armillary sphere in the middle, star charts on a circular wooden floor, lanterns around the edge. Square, no text.", [512, 512], null],
    ["room_chashi", "A top-down illustrated floor plan of a tea room: low tables on bamboo mats, a tea tray with small cups, a charcoal stove with a kettle, cushions, a hanging scroll shadow. Square, no text.", [512, 512], null],
    ["room_zhangfang", "A top-down illustrated floor plan of a counting house: a big desk with ledgers and an abacus, brush stands, a strongbox, stacked account books. Square, no text.", [512, 512], null],
    ["room_zangjing", "A top-down illustrated floor plan of a sutra pavilion: tall shelves of scrolls, a rolling ladder, a reading table with an oil lamp, a locked camphor chest. Square, no text.", [512, 512], null],
    ["room_xitai", "A top-down illustrated floor plan of an opera stage: a raised wooden stage with a painted backdrop, costume racks at the sides, drums and gongs, red curtains. Square, no text.", [512, 512], null],
    ["room_citang", "A top-down illustrated floor plan of an ancestral hall: an altar table with rows of memorial tablets, incense burners, white candles, kneeling cushions on a stone floor. Square, no text.", [512, 512], null],
    ["room_jiashan", "A top-down illustrated floor plan of a rockery grotto in a garden: weathered Taihu rocks forming winding passages, a small pond with lotus leaves, a stone bridge. Square, no text.", [512, 512], null],
    ["tile_hallway", "A seamless top-down tile of a courtyard floor of grey stone slabs with a faint pattern of rope-like inlay, calm and low contrast so pawns read well on top.", [256, 256], null, {seamless: "mirror"}],
    ["tile_door", "A top-down circular moon-gate doorway threshold tile: a red wooden door ajar seen from above in a round stone frame, brass studs, facing downwards.", [192, 192], "#00FF00"],
    ["tile_start", "A top-down round gold-and-red ring with a small inner cloud motif carved into dark stone, for a starting square.", [192, 192], "#00FF00"],
    ["tunnel_badge", "A round bronze badge with a dark arched cave mouth between two rocks and a tiny lantern, the symbol for a secret tunnel.", [192, 192], "#00FF00"],
    ["card_back", "The back of a playing card: lacquer red with a gold border and an ornate pattern of lattice windows and a crescent moon, centred, portrait 2:3.", [512, 768], null],
    ["notebook_paper", "A seamless tile of cream rice-paper notebook page with faint vertical red column lines like a traditional ledger, subtle fibres, portrait.", [512, 512], null, {seamless: "mirror"}],
    ["die_faces", "A horizontal strip of exactly 6 ivory dice faces showing 1 to 6 pips in one row, rounded squares, pips in red (the one-pip in a larger red circle), evenly spaced. Aspect 6:1.", [1536, 256], "#FF00FF", {frames: 6}],
    ["stamp_solved", "A circular red seal stamp in the style of a Chinese chop, containing the two characters 结案 in seal script, slightly rotated, ink texture, distressed edges.", [384, 384], "#00FF00"],
    ["stamp_wrong", "A rectangular vermilion seal stamp containing the two characters 错认 in seal script, slightly rotated, ink texture, distressed edges.", [512, 256], "#00FF00"],
    ["manor_exterior", "A moonlit Jiangnan-style garden mansion seen from the front: white walls and dark tiled upturned roofs, a round moon gate, red lanterns glowing on the eaves, a willow, drifting mist, a full moon. No people. No text. Wide 4:3.", [1024, 768], null]
  ],
  sfx: ["wooden_door_creak", "footsteps_stone", "dice_roll", "tunnel_slide", "card_flip", "reveal_guzheng_sting", "accuse_drumroll", "case_closed_gong", "wrong_buzz", "night_crickets_loop", "bamboo_flute_loop"]
},
{
  id: "blackjack", name: "Twenty-One", min: 1, max: 6, modes: ["pass", "room"],
  pitch: "Beat the dealer to 21 without going over. Hit, stand, double down, split. Play chips only, no money.",
  theme: {name: "Velvet table", bg: "#0E3B2E", ink: "#FBF3DC", accent: "#E3B341", extra: "#7A1F2B", display: "Playfair Display", body: "Nunito", vibe: "A quiet card-room table: deep green felt, an oval betting line in gold thread, burgundy chip stacks, ivory cards with a small crest on the back."},
  rules: [
    "Standard 52-card shoe of 4 decks, reshuffled when fewer than a quarter remain. Each player starts with 500 play chips. There is no money anywhere in the game.",
    "Each round every player places a bet (min 10, max 100, in steps of 10). Then each player and the dealer get two cards; one dealer card stays face down.",
    "Card values: 2 to 10 as printed, J Q K 10, an Ace 11 or 1 (whichever is best without going over 21).",
    "A player's two-card 21 is a blackjack and pays 3 to 2 unless the dealer also has one (a push, the bet comes back).",
    "In seat order a player can Hit (take a card), Stand, Double (double the bet, take exactly one card, only on the first two cards) or Split (a pair becomes two hands with a second equal bet, once per round, split aces get one card each). Over 21 is a bust and loses at once.",
    "The dealer then reveals and draws to 16 or less and stands on every 17 (including soft 17). A winning hand pays 1 to 1; a tie is a push.",
    "A player with no chips is out. The game is over after the chosen number of rounds (default 10) or when everyone is out. Most chips wins. With 1 player it is a solo session scored by chips won."
  ],
  config: "{ players, names, options: { rounds: 10, startingChips: 500, minBet: 10, maxBet: 100 } }",
  phases: ["betting (everyone bets at once, secretly until the deal)", "playing (seat order)", "dealer (dealer plays out)", "payout", "over"],
  view: "{ phase, round, me, turn, chips: [], bets: [] (hidden others' until dealt), hands: [[ {cards:[...], bet, state:'active'|'stood'|'bust'|'blackjack'|'doubled'} ]] per player, dealer: { cards: [first card shown, second hidden as null until the dealer plays], total? }, myActions: ['hit','stand','double','split'], outcome (payout phase: per player per hand result and net chips), winner? }",
  actions: ["{ type:'bet', amount } (betting)", "{ type:'hit' }", "{ type:'stand' }", "{ type:'double' }", "{ type:'split' }", "{ type:'next' } (payout to next round)"],
  events: ["betPlaced {player}", "dealt", "cardDrawn {player, hand, card}", "stood {player}", "busted {player, hand}", "dealerCard {card}", "dealerBust", "payout {player, hand, result, net}", "gameOver {winner}"],
  hidden: "The dealer's face-down card until the dealer plays. Other players' bets until everyone has bet (optional; fine to show once placed).",
  screens: ["Setup (players, rounds, starting chips)", "Betting (chip buttons, repeat last bet)", "Table: dealer on top, hands in a row, active hand highlighted, action buttons Hit/Stand/Double/Split", "Dealer reveal", "Round payout", "Final standings", "How to play"],
  content: [],
  art: [
    ["cardback", "A playing-card back, burgundy with a small gold crest in the middle and a thin gold border, portrait, no letters.", [512, 768], "#00FF00"],
    ["chips", "A sprite sheet of exactly 5 round casino-style chips in a row, evenly spaced, denominations shown only by colour and edge pattern (white, red, green, black, gold), no numbers or letters. Aspect 5:1.", [1280, 256], "#FF00FF", {frames: 5}],
    ["felt", "A seamless dark green felt table texture with a faint oval gold-thread betting line, top-down, no letters.", [768, 512], null]
  ],
  sfx: ["card_deal", "chip_stack", "card_flip", "bust_thud", "blackjack_chime", "win_jingle"]
},
{
  id: "holdem", name: "Hold'em Night", min: 2, max: 8, modes: ["pass", "room"],
  pitch: "Texas hold'em with play chips. Two hole cards, five on the table, best five-card hand wins the pot. Fill empty seats with computer players.",
  theme: {name: "Back room", bg: "#1A1A2E", ink: "#F3EEE0", accent: "#E4572E", extra: "#2E8B6A", display: "Abril Fatface", body: "Nunito", vibe: "A smoky back-room game: dark navy, a round green felt table under a single hanging lamp, warm orange light pools, chunky chip stacks, bold poster lettering."},
  rules: [
    "No-limit Texas hold'em with play chips only. There is no money anywhere in the game. Everyone starts with 1000 chips; blinds start at 10/20 and double every 8 hands (option).",
    "The dealer button moves left each hand. The two players left of it post the small and big blind (heads-up: the button posts the small blind and acts first before the flop).",
    "Each player gets two private hole cards. Betting rounds: pre-flop, flop (3 shared cards), turn (1), river (1). On their turn a player can Fold, Check (if nothing to call), Call, Raise (at least the size of the last raise, up to all their chips) or go All-in.",
    "A player who is all-in can only win the part of the pot they covered (side pots are built by the engine).",
    "At showdown the best five-card hand from the seven available wins; ties split the pot (the odd chip goes to the first player left of the button). Hand ranks from best: straight flush, four of a kind, full house, flush, straight, three of a kind, two pair, pair, high card.",
    "A player with no chips is out. The last player with chips wins, or the player with the most chips after the chosen number of hands."
  ],
  config: "{ players, names, options: { startingChips: 1000, smallBlind: 10, blindsDoubleEvery: 8, maxHands: 0 } }",
  phases: ["hand (betting rounds: preflop, flop, turn, river)", "showdown", "handOver", "over"],
  view: "{ phase, round: 'preflop'|'flop'|'turn'|'river', hand, me, turn, button, myCards (private, 2), board: [], pot, sidePots: [], chips: [], bets: [] (this round), folded: [bool], allIn: [bool], toCall (for me), minRaise, maxRaise, legal: ['fold','check','call','raise','allin'], showdown?: [{player, cards, handName, won}], winners?, blinds: {small, big}, winner? }",
  actions: ["{ type:'fold' }", "{ type:'check' }", "{ type:'call' }", "{ type:'raise', to } (total bet for this round)", "{ type:'allin' }", "{ type:'next' } (after showdown)"],
  events: ["handStarted {button}", "blindsPosted", "dealt", "action {player, kind, amount}", "boardCards {cards}", "showdown {results}", "potAwarded {player, amount}", "eliminated {player}", "gameOver {winner}"],
  hidden: "Hole cards of every player until showdown (and folded hands are never shown). The undealt deck.",
  screens: ["Setup (players, chips, blinds)", "Table: oval felt, players around it with chip counts and the dealer button, board in the middle, pot", "My cards (tap to peek in pass-the-phone mode, always visible in rooms)", "Action bar: Fold / Check or Call amount / Raise with a slider and quick buttons (min, half pot, pot, all-in)", "Showdown reveal with the winning five highlighted and the hand name", "Hand result", "Final standings", "How to play with a hand-ranking cheat sheet"],
  content: [],
  art: [
    ["cardback", "A playing-card back, navy with an orange lamp-shaped crest in the middle and a thin cream border, portrait, no letters.", [512, 768], "#00FF00"],
    ["chips", "A sprite sheet of exactly 5 round casino-style chips in a row, evenly spaced, denominations shown by colour and edge pattern only (white, red, blue, green, black), no numbers or letters. Aspect 5:1.", [1280, 256], "#FF00FF", {frames: 5}],
    ["lamp", "A single hanging pendant lamp with a wide cone shade, warm light glow below, dark background elements only, no letters.", [512, 384], "#00FF00"],
    ["button", "A round white dealer button disc with a thin gold rim, blank, no letters.", [256, 256], "#FF00FF"]
  ],
  sfx: ["card_deal", "chip_stack", "check_tap", "all_in_push", "fold_swish", "pot_win"]
},
{
  id: "minigolf", name: "Putt Garden", min: 1, max: 6, modes: ["pass", "room"],
  pitch: "Eighteen tiny holes with walls, sand, water and bumpers. Aim and putt; fewest strokes wins.",
  theme: {name: "Putt garden", bg: "#D9F2C2", ink: "#1F3D2B", accent: "#FF7A3D", extra: "#4AA3DF", display: "Baloo 2", body: "Nunito", vibe: "A sunny crazy-golf garden: bright grass greens, painted wooden walls in candy colours, a striped windmill and a little pond, round cheerful lettering."},
  rules: [
    "Eighteen holes, nine in the Garden (by day) and nine at the Night Fair, each a small top-down course in a 100 by 160 unit space (a hole may be taller, course.h). A round is 3, 6 or 9 holes in one place or in both, or all 18. Holes have walls, and some have sand (slows the ball a lot), water (the ball returns to where it was hit from, plus one penalty stroke), bumpers, slopes, ice, windmills and gates, drawbridges, pipes, loops and a second, easier cup that costs extra strokes.",
    "On a turn you set a direction (angle) and power (0 to 100) and putt. The engine simulates the whole shot with fixed time steps (no randomness) and returns the path so the page can animate it.",
    "The ball goes in if it reaches the cup at a speed below the cup limit; a faster ball skips over. A hole ends for a player when the ball is in. A player may take at most 8 strokes on a hole (then it counts 8 and they are picked up).",
    "options.play 'turns' (one phone, or a single player): one ball at a time, the farthest from the cup next. 'together' (the default for two or more players in a room): everybody putts whenever they are ready and balls never touch. Each hole has 60 seconds; whoever is not in by then scores one stroke more than they took, and at least two over par.",
    "Mills and drawbridges move one step for each stroke a player has taken on the hole, so everyone meets the same sequence.",
    "Score is total strokes over the holes, lowest wins; each hole also shows par. Ties share the win. A solo player plays against par."
  ],
  config: "{ players, names, options: { holes: 9 (3, 6, 9 or 18), course: 'garden' ('garden', 'fair' or 'both'; 18 is always both), play: 'together' ('together' or 'turns'; one player is always 'turns') } }",
  phases: ["aim (turns: the current player putts; together: everybody who is not in)", "holeOver (hole scorecard, after the page has animated the last putt)", "over"],
  view: "{ id, phase, hole, holes, me, turn (turns only), names, options: { holes, course, play }, course: { name, place: 'garden'|'fair', no: 0 to 17, scene, w, h, par, tee:[x,y], cup:[x,y], cupRadius, ballRadius, walls:[[x1,y1,x2,y2]], sand: [rect [x,y,w,h] or corner points], water: [same], bumpers:[[x,y,r]], outline:[[x,y]], slopes:[{ area, push:[ax,ay] }], bridges:[[x,y,w,h]] (drawing only), ice: [areas], pipes:[{ in, r, out, dir }], loops:[{ in, out, half, min }], decks:[{ area, down, next }] (drawbridges), drums, mills:[{ kind:'windmill'|'gate', at, len, blades, step, angle }], cup2?:{ at, extra } }, balls: [[x,y]|null] per player (null = holed), strokes: [] this hole, done: [bool], scorecard: [[strokes per hole]], pars: [], totals: [], lastShot? (turns only): { player, path: [[x,y]] one point every dt seconds, dt (1/30), bounces: [{ i (path index), kind:'wall'|'bumper'|'pipe'|'loop', n? (which bumper or pipe) }], result: 'rolled'|'water'|'holed'|'out', strokes, extra? (went in cup2), mills?: [angles during the putt], decks?: [down during the putt] }, winner?, awards? (over) }. In 'together' there is no turn and no lastShot; instead shots: [last putt of each seat or null] (the lastShot fields plus n, which counts up over the whole game, and last on the final putt of a hole), inOrder: [seats in the order they holed out], late: [bool], horn: seat|null, trails (holeOver: per seat, the lines each ball took), and myMills / myDecks for where the mills and drawbridges stand for this player (GameEngine.courseOf(view) puts them into course).",
  actions: ["{ type:'putt', angle, power } (angle in degrees 0 to 360, 0 = right, 90 = down; power 0 to 100) (aim; turns: current player only; together: anybody not yet in)", "{ type:'next' } (after holeOver)", "{ type:'horn' } (together: once a hole, for a player whose ball is in)", "{ type:'timeUp' } (together: the hole's clock only, from deadline(state); never a player)"],
  events: ["putt {player, angle, power}", "bounced {x, y}", "splash {player}", "holed {player, strokes}", "horn {player}", "timeUp {late: [seats]}", "holeOver {hole}", "gameOver {winner, tie}"],
  hidden: "Nothing is hidden. Everyone sees every ball and every shot.",
  screens: ["Setup (players, holes)", "Course view with a drag-to-aim line from the ball (angle and power), a Putt button, other players' balls in their colours, strokes and par at the top", "Shot animation following lastShot.path, or each of shots[] in together", "Hole scorecard after each hole", "Final scorecard with a winner", "How to play"],
  content: ["content/courses.json: 18 original holes, nine with place 'garden' and nine with place 'fair', in the format described under view.course (coordinate space w=100, h=160 unless the hole says otherwise, y grows downward). Each place runs from easy to hard. Keep every hole solvable; Claude's tests simulate a computer player on every hole, so a hole that cannot be holed in 8 strokes by it will be sent back."],
  art: [
    ["ball", "A small white golf ball with a faint shadow, top-down, no letters.", [128, 128], "#FF00FF"],
    ["windmill", "A cute striped miniature windmill seen from above, four blades, candy colours, no letters.", [384, 384], "#FF00FF"],
    ["flag", "A little red flag on a thin pole in a golf cup, top-down angled, no letters.", [256, 256], "#FF00FF"],
    ["grass", "A seamless bright striped mown grass texture, top-down, light and dark green stripes, no objects, no letters.", [512, 512], null]
  ],
  sfx: ["putt_tap", "wall_bounce", "bumper_boing", "splash", "cup_drop", "hole_cheer"]
},
{
  id: "draw", name: "涂鸦猜词 Doodle Guess", min: 3, max: 10, modes: ["pass", "room"],
  roomOptions: [{key: "rounds", label: "Turns each", choices: [{v: 1, label: "1 turn each (quick)"}, {v: 2, label: "2 turns each"}, {v: 3, label: "3 turns each (long)"}]}, {key: "seconds", label: "Drawing time", choices: [{v: 60, label: "60 seconds"}, {v: 90, label: "90 seconds"}, {v: 120, label: "120 seconds (relaxed)"}]}, {key: "difficulty", label: "Difficulty", choices: [{v: "mixed", label: "Mixed words"}, {v: "easy", label: "Easy words"}, {v: "hard", label: "Hard words"}]}],
  coverTitle: "the Chinese title 涂鸦猜词 in large cheerful hand-drawn characters with the small English subtitle \"Doodle Guess\" beneath it, both spelled exactly",
  pitch: "一个人画，大家猜。Draw the secret Chinese word on your phone while your friends race to guess it. Words from food and animals to idioms.",
  theme: {name: "Night market lanterns", bg: "#FFE9B0", ink: "#3B1F1A", accent: "#D7263D", extra: "#1B7F79", display: "ZCOOL KuaiLe", body: "Noto Sans SC", vibe: "A cheerful night-market stall: warm lantern-yellow paper, red paper lanterns on strings, jade-green accents, a chalky drawing board in a bamboo frame, rounded playful Chinese lettering."},
  rules: [
    "The whole game is in Chinese. Every word to draw is Chinese; guesses are typed in Chinese (simplified characters). Interface labels are Chinese first with a small English line under each, so a mixed table can still play.",
    "Each turn one player is the drawer. The drawer privately picks one of three Chinese words (each shows its category and difficulty: easy, medium, hard) and draws it on a shared canvas. The drawer may not write letters, numbers or any characters on the drawing.",
    "Everyone else guesses by typing. They see the number of characters in the word and, as time passes, some characters are revealed. Wrong guesses are visible to everyone; a guess that is close (same length and several of the same characters) is marked as close. A correct guess is announced without showing the word, and that player stops guessing for the turn.",
    "Scoring per turn: the 1st correct guesser gets 5, the 2nd 3, the 3rd 2, any later one 1. The drawer gets 2 for every correct guesser. Each player may make at most 8 guesses per turn.",
    "A turn ends when everyone has guessed it (or passed), or when the drawer's time is up. Then the word is shown to everyone. After every player has drawn the chosen number of times, the highest score wins.",
    "Computer players do not take part in this game (they cannot see drawings), so it is for people only."
  ],
  config: "{ players, names, options: { rounds: 2, seconds: 90, difficulty: 'mixed' } }  (rounds = turns each as drawer; difficulty: 'easy' | 'mixed' | 'hard')",
  phases: ["pick (drawer chooses 1 of 3 words)", "draw (drawing and guessing)", "reveal (word shown, scores)", "over"],
  view: "{ phase, turnNo (1-based turn counter; there is deliberately no `turn` key, because several people act at once), totalTurns, me, drawer, names, scores: [], seconds, choices?: [{ word, category, difficulty }] (drawer, pick only), word? (drawer during draw; everyone in reveal/over), category, difficulty, wordLength, hint: [char or null per position], hintLevel (0 to 2), strokes: [{ color, width, points: [[x,y]] }] (x and y are integers 0 to 1000 on a 4:3 board, so 1000 wide and 750 high), guesses: [{ player, text?, close?, correct? }] (text is absent when correct), solved: [bool], passed: [bool], guessesLeft (for me), results? (reveal: [{ player, points }]), winner? (over) }",
  actions: ["{ type:'pick', index } (drawer, pick)", "{ type:'stroke', color, width, points: [[x,y]] } (drawer; at most 400 points a stroke, 150 strokes a turn)", "{ type:'undo' } and { type:'clear' } (drawer)", "{ type:'hint' } (drawer's page sends it at about 40% and 70% of the time; reveals one more character each)", "{ type:'guess', text } (anyone but the drawer)", "{ type:'pass' } (a guesser gives up for this turn)", "{ type:'timeUp' } (drawer's page when the clock ends; the server also sends it for an absent drawer)", "{ type:'next' } (reveal to the next turn)"],
  events: ["wordPicked", "stroke {n}", "strokesChanged", "guessed {player, correct, close}", "hint {level}", "turnOver {word}", "gameOver {winner}"],
  hidden: "The word until it is guessed or the turn is over: only the drawer sees it. Guessers see length and revealed characters only.",
  screens: ["Setup (players, turns each, drawing time, difficulty)", "Word pick for the drawer (three cards, hide them from others in pass-the-phone mode)", "Drawing board for the drawer: big canvas, colour palette (8 colours), 3 brush sizes, undo, clear, a countdown ring", "Guessing screen: the live drawing (re-render from view.strokes), character slots showing the hint, a Chinese-friendly text field with a send button, the guess feed", "Reveal: the word big in brush lettering, who guessed in what order, points", "Final scoreboard", "How to play (Chinese with English)"],
  content: ["content/words.json is written by Claude (about 300 Chinese words with category, difficulty and accepted alternatives). Do not edit it; ask for changes in NEEDS.md."],
  art: [
    ["lanterns", "A string of 5 red paper lanterns hanging from a thin cord across the top, gold tassels, cartoon style, plain background elements only, no letters.", [1280, 256], "#00FF00"],
    ["board_frame", "A drawing-board frame: four bamboo poles forming a rectangle border with rope lashings at the corners, empty centre, cartoon style, no letters.", [1024, 768], "#00FF00"],
    ["brush", "A chunky cartoon calligraphy brush with a black tip and a bamboo handle, diagonal, no letters.", [256, 256], "#FF00FF"],
    ["seal_correct", "A round red chop-seal stamp with a single bold tick mark inside, slightly rotated, no letters.", [256, 256], "#FF00FF"],
    ["avatars", "A horizontal sprite sheet of exactly 5 separate cheerful cartoon faces in one row, evenly spaced, same size, each with a distinct hairstyle and skin tone, simple flat shapes in warm tones. Aspect 5:1.", [1280, 256], "#FF00FF", {frames: 5}]
  ],
  sfx: ["pen_scratch", "guess_ding", "wrong_buzz", "hint_pop", "turn_gong", "win_drum"]
},
];

/* ---------------- playable entries (hand built) ---------------- */
const PLAYABLE = [
  {id: "derby", name: "Dune Derby", min: 2, max: 6, status: "playable", path: "games/dune-derby/", pitch: "Bet on camels as they race round the dunes. Two rogue camels run the wrong way.", modes: ["pass", "room"], theme: {bg: "#F4A768", ink: "#2B1A12", accent: "#FFC24D"}},
  {id: "c24", name: "Calculate 24", min: 1, max: 6, status: "playable", path: "games/calculate-24/", pitch: "Make 24 from four numbers using plus, minus, times and divide.", modes: ["solo"], theme: {bg: "#FFFEFA", ink: "#2B5BD7", accent: "#D63B3B"}},
  {id: "manor3d", name: "3D Manor", min: 1, max: 6, status: "playable", path: "experiments/manor-stage-3d/", pitch: "Walk the manor's opera stage at night in 360 degrees. Hold the joystick to stroll between 13 viewpoints, drag to look around, and listen: lanterns flicker, fireflies drift and a zither plays.", modes: ["solo"], cover: "assets/games/manor3d/generated/cover.webp", theme: {name: "Lacquer and lantern", bg: "#1B1215", ink: "#F4EBD9", accent: "#D9A441"}},
  {id: "toomany", name: "One Too Many", min: 2, max: 4, status: "playable", path: "games/toomany/", pitch: "A horror escape room for friends, each on their own phone. You walk into the manor together, and one lantern too many walks with you.", modes: ["room"], cover: "assets/games/toomany/generated/cover.webp", theme: {name: "One lamp in the dark", bg: "#120B0D", ink: "#F4EBD9", accent: "#D9A441"},
    roomOptions: [{key: "scares", label: "Loud shocks", choices: [{v: "full", label: "On"}, {v: "soft", label: "Off (still creepy)"}]}]}
];

/* ---------------- generators ---------------- */
const w = (p, s) => { fs.mkdirSync(path.dirname(p), {recursive: true}); fs.writeFileSync(p, s); };
const bullets = a => a.map(x => `- ${x}`).join("\n");
const num = a => a.map((x, i) => `${i + 1}. ${x}`).join("\n");

function brief(g) {
  const t = g.theme;
  return `# ${g.name}

> Generated from \`tools/scaffold-games.js\`. Do not edit this file. If something is missing or wrong, write it in \`games/${g.id}/NEEDS.md\` and Claude will update the brief and the engine.

**Players:** ${g.min === g.max ? g.min : g.min + " to " + g.max}   **Modes:** ${g.modes.map(m => ({pass: "pass the phone", room: g.engineReady ? "own phones (room code, in the shared lobby)" : "own phones (room code, later)", solo: "single player"}[m])).join(", ")}
**Owner split:** Antigravity builds \`games/${g.id}/index.html\`, art, fixtures and content. ${g.engineReady ? "Claude has **already written and tested** \`games/" + g.id + "/engine.js\` (run \`node games/" + g.id + "/test-engine.js\`), so build against the real engine from the start; fixtures are still welcome for screenshots." + (g.frontendReady ? " Claude has also built a **working first frontend** at `games/" + g.id + "/index.html` (pass the phone, with drawn placeholders for every image). Your job is polish and art: keep the flow and the engine calls, make it beautiful, and replace the placeholders. The page already reads generated art from `assets/games/" + g.id + "/generated/available.json` using the file names in the manifest, so generated images appear as soon as they exist." : "") : "Claude writes \`games/" + g.id + "/engine.js\` and its tests."} Read \`docs/game-contract.md\` first.

${g.pitch}

## Rules (what the engine implements)

${bullets(g.rules)}

## Theme: ${t.name}

${t.vibe}

| | |
|---|---|
| Background | \`${t.bg}\` |
| Text | \`${t.ink}\` |
| Accent | \`${t.accent}\` |
| Secondary | \`${t.extra}\` |
| Display font | ${t.display} (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | ${t.body} |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (\`href="../../"\`) in a corner, drawn in this game's style.

## Screens to build

${bullets(g.screens)}

Also: a how-to-play sheet, a settings sheet (sound on/off, reduced motion respected), and a clear way to restart.

## Engine contract

Config passed to \`newGame\`:

\`\`\`
${g.config}
\`\`\`

Phases: ${g.phases.join(" → ")}

\`view(state, p)\` returns (fields marked private are only present for the player who may see them):

\`\`\`
${g.view}
\`\`\`

Actions accepted by \`act(state, p, action)\`:

${bullets(g.actions)}

Events returned from \`act\` (for animation; the UI must also render correctly from \`view()\` alone):

${bullets(g.events.map(e => "`" + e + "`"))}

Hidden information: ${g.hidden}

The shapes above are the contract. ${g.engineReady ? "The engine already matches them (see `engine.js`; its tests show every case)." : "Claude implements the engine to match."} ${g.engineReady ? "Build against the real engine; to screenshot a state quickly, write a sample \`view\` to \`games/" + g.id + "/fixtures/<phase>.json\`." : "Build the frontend against fixtures in \`games/" + g.id + "/fixtures/\` (one JSON file per phase containing a sample \`view\`), then switch to the real engine once \`engine.js\` exists."} Use \`PartyGames.createLocal(GameEngine, config)\` from \`platform/transport.js\`.

${g.reference ? '## Reference\n\n' + g.reference + '\n\n' : ''}## Content to write

${g.content.length ? bullets(g.content) : "None."}

## Art

Image prompts: \`assets/games/${g.id}/manifest.json\`. Generate, drop raw files in \`assets/games/${g.id}/raw/\`, run \`python3 assets/tools/postprocess.py --dir assets/games/${g.id}\`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A \`cover.png\` (1:1) is used on the home page shelf.

Sound ideas (optional, a different tool): ${g.sfx.map(s => "`" + s + "`").join(", ")}.

## Definition of done

${num([
  "Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.",
  "Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.",
  "Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.",
  "Pass-the-phone gate shown before any private screen. No secret is visible while the phone changes hands.",
  "Illegal actions show the engine's error message in plain words.",
  "A refresh does not lose the game (use `game.save()` and localStorage in try/catch).",
  "Fixtures exist for every phase and match the view shapes above.",
  "No external requests except Google Fonts. No secrets in the repo.",
  "Committed on branch `ag/" + g.id + "`, with a short note listing anything the engine needs."
])}

When the game is ready, Claude flips its entry in \`games.json\` to \`playable\`.
`;
}

function manifest(g) {
  const t = g.theme;
  const style = `${t.vibe} Polished mobile-game art: clean, readable at 64 px, consistent lighting and outline weight across the set. Palette anchored on ${t.bg}, ${t.ink}, ${t.accent} and ${t.extra}.`;
  const A = [];
  const add = (id, p, tier, kind, size, key, prompt, notes, extra = {}) => A.push(Object.assign({id: `${g.id}_${id}`, path: p, tier, kind, size, background: key ? "chroma" : "opaque", ...(key ? {chroma: key} : {}), wired: false, prompt: prompt + (key ? CHROMA(key) : ""), notes: notes || ""}, extra));
  add("cover", "cover.png", 1, "background", [640, 640], null, `Square box-art cover for the home-page shelf of a party-game site: ${g.coverTitle || `the game title "${g.name}" spelled exactly`}, in ${t.display}-style lettering, over a bold illustration that says what the game is (${g.pitch}). ${t.vibe} Title in the upper area, illustration below, strong silhouette that works at 170 px.`, "Shown on the home page. The only image that must contain text: check the spelling.");
  add("logo", "logo.png", 1, "sprite", [768, 256], "#FF00FF", `Title lettering reading exactly ${g.coverTitle ? g.coverTitle : `"${g.name}"`} in the style of ${t.display}, in ${t.ink} and ${t.accent}, with a slight outline and depth. Wide image 3:1, centered.`, "In-game header art. Check spelling.");
  add("bg", "bg.png", 1, "background", [1080, 1920], null, `Portrait phone background for the game: ${t.vibe} Very calm and low contrast in the middle where game UI sits, richer near the edges. No text, no characters.`, "Behind every screen.");
  g.art.forEach(([id, desc, size, key, extra]) => {
    const ex = extra || {};
    const kind = ex.frames ? "strip" : key ? "sprite" : "background";
    const o = {};
    if (ex.frames) { o.frames = ex.frames; o.align = "center"; }
    if (ex.seamless) o.seamless = ex.seamless;
    if (ex.reference) o.reference = ex.reference;
    add(id, `${id}.png`, 2, kind, size, key, desc, "", o);
  });
  return {
    version: 1, game: g.name, view: "see BRIEF.md", generated_dir: `assets/games/${g.id}/generated`, raw_dir: `assets/games/${g.id}/raw`,
    how_to_build_a_prompt: "final prompt = style + ' ' + asset.prompt ; negative prompt = negative. If an asset has 'reference', attach that already-approved image so it matches. Raw files go to raw/<asset.path>.",
    style, negative: NEG,
    tiers: {"1": "Cover, logo and background: do these first (the cover also shows on the home page).", "2": "Game-specific art."},
    assets: A
  };
}

function main() {
  G.sort((a, b) => (b.id === "manor") - (a.id === "manor"));   /* the author's own game leads the shelf */
  const registry = [];
  PLAYABLE.forEach(p => registry.push(p));
  G.forEach(g => {
    w(path.join(ROOT, "games", g.id, "BRIEF.md"), brief(g));
    w(path.join(ROOT, "assets", "games", g.id, "manifest.json"), JSON.stringify(manifest(g), null, 2) + "\n");
    for (const d of ["fixtures"].concat(g.content.length ? ["content"] : [])) { const f = path.join(ROOT, "games", g.id, d, ".gitkeep"); if (!fs.existsSync(f)) w(f, ""); }
    for (const d of ["raw", "generated"]) { const f = path.join(ROOT, "assets", "games", g.id, d, ".gitkeep"); if (!fs.existsSync(f)) w(f, ""); }
    registry.push({id: g.id, name: g.name, min: g.min, max: g.max, status: "soon", path: `games/${g.id}/`, brief: `games/${g.id}/BRIEF.md`, pitch: g.pitch, modes: g.modes, roomOptions: g.roomOptions, theme: {name: g.theme.name, bg: g.theme.bg, ink: g.theme.ink, accent: g.theme.accent}});
  });
  /* games Antigravity added with their own BRIEF.md (not in the data above): read the registry entry from the brief */
  const known = new Set(G.map(g => g.id)), builtPaths = new Set(PLAYABLE.map(p => p.path));
  for (const id of fs.readdirSync(path.join(ROOT, "games")).sort()) {
    const bf = path.join(ROOT, "games", id, "BRIEF.md");
    if (known.has(id) || builtPaths.has(`games/${id}/`) || !fs.existsSync(bf) || !fs.existsSync(path.join(ROOT, "games", id, "index.html"))) continue;
    const b = fs.readFileSync(bf, "utf8"), pl = /\*\*Players:\*\*\s*(\d+)(?:\s*to\s*(\d+))?/.exec(b), col = k => { const m = new RegExp("\\|\\s*" + k + "\\s*\\|\\s*`(#[0-9A-Fa-f]{3,8})`").exec(b); return m && m[1]; };
    const lines = b.split("\n"), at = lines.findIndex(l => l.startsWith("**Owner split:**")), pitch = at >= 0 ? (lines.slice(at + 1).find(l => l.trim()) || "").trim() : "";
    registry.push({id, name: (/^#\s+(.+)$/m.exec(b) || [0, id])[1].replace(/\s*\(`[^`]*`\).*$/, "").trim(), min: pl ? +pl[1] : 2, max: pl ? +(pl[2] || pl[1]) : 8, status: "soon", path: `games/${id}/`, brief: `games/${id}/BRIEF.md`, pitch,
      modes: /own phones/.test(b) ? ["pass", "room"] : ["pass"], theme: {bg: col("Background") || "#222", ink: col("Text") || "#fff", accent: col("Accent") || "#ccc"}});
  }
  /* a game is playable when its page and its rules engine both exist, and it is a room game when its page follows the room (platform/room-shell.js) */
  const ON_OFF = [{v: true, label: "On"}, {v: false, label: "Off"}];
  const ROOM_OPTIONS = {
    bank: [{key: "target", label: "Target score", choices: [{v: 3000, label: "3,000"}, {v: 2000, label: "2,000 (quick)"}, {v: 5000, label: "5,000 (long)"}]}],
    fence: [{key: "size", label: "Meadow size", choices: [{v: 5, label: "5 by 5"}, {v: 4, label: "4 by 4 (quick)"}, {v: 6, label: "6 by 6 (long)"}]}],
    drop: [{key: "specials", label: "Special discs (Anvil and Shifter)", choices: [{v: true, label: "On"}, {v: false, label: "Off"}]}],
    odd: [{key: "lang", label: "Words", choices: [{v: "en", label: "English"}, {v: "zh", label: "Chinese"}]}, {key: "targetScore", label: "Points to win", choices: [{v: 5, label: "5"}, {v: 10, label: "10"}]}],
    spies: [{key: "timer", label: "Turn timer", choices: [{v: 0, label: "Off"}, {v: 90, label: "90 seconds"}]}],
    quiz: [{key: "rounds", label: "Rounds", choices: [{v: 10, label: "10"}, {v: 5, label: "5 (quick)"}, {v: 15, label: "15 (long)"}]}, {key: "lang", label: "Language", def: "both", choices: [{v: "both", label: "English and Chinese"}, {v: "en", label: "English"}, {v: "zh", label: "Chinese"}]}],
    clock: [{key: "targetScore", label: "Points to win", choices: [{v: 5, label: "5"}, {v: 3, label: "3 (quick)"}, {v: 8, label: "8 (long)"}]}, {key: "fadeAfterMs", label: "Dial fades after", choices: [{v: 2000, label: "2 seconds"}, {v: 1000, label: "1 second (hard)"}, {v: 3000, label: "3 seconds (easy)"}]}],
    beat: [{key: "lives", label: "Lives each", choices: [{v: 1, label: "1 (sudden death)"}, {v: 2, label: "2"}, {v: 3, label: "3 (relaxed)"}]}, {key: "bpm", label: "Tempo", choices: [{v: 120, label: "Medium"}, {v: 90, label: "Slow"}, {v: 150, label: "Fast"}]}],
    auction: [{key: "rounds", label: "Lots", choices: [{v: 8, label: "8 lots"}, {v: 6, label: "6 lots (quick)"}, {v: 10, label: "10 lots"}, {v: 12, label: "12 lots (long)"}]}, {key: "startingCoins", label: "Starting coins", choices: [{v: 100, label: "100"}, {v: 60, label: "60 (tight)"}, {v: 150, label: "150 (loose)"}]}],
    breeze: [{key: "rounds", label: "Rounds", choices: [{v: 5, label: "5 rounds"}, {v: 3, label: "3 rounds (quick)"}, {v: 7, label: "7 rounds (long)"}]}],
    bumpisland: [{key: "each", label: "Characters each", choices: [{v: 1, label: "1"}, {v: 2, label: "2 (up to 4 players)"}, {v: 3, label: "3 (2 players only)"}]}, {key: "map", label: "Island", choices: [{v: "surprise", label: "Surprise"}, {v: "round", label: "Round floe"}, {v: "long", label: "Long floe"}, {v: "pinball", label: "Pinball ice"}, {v: "ring", label: "Ring"}, {v: "twin", label: "Twin floes"}]}, {key: "mode", label: "How we play", choices: [{v: "party", label: "Party"}, {v: "classic", label: "Classic"}]}],
    boomhill: [{key: "mode", label: "How we shoot", crowd: {from: 4, def: "volley"}, choices: [{v: "turns", label: "Turns (one at a time)"}, {v: "volley", label: "Volley (all aim in secret, fire together)"}]}],
    lonely: [{key: "rounds", label: "Rounds", choices: [{v: 8, label: "8"}, {v: 5, label: "5 (quick)"}, {v: 12, label: "12 (long)"}]}],
    claim: [{key: "land", label: "Land", choices: [{v: "surprise", label: "Surprise"}, {v: "open", label: "Open country"}, {v: "island", label: "Island"}, {v: "river", label: "River valley"}, {v: "crescent", label: "Crescent"}, {v: "twins", label: "Two islands"}]}, {key: "ground", label: "Ground", choices: [{v: "mixed", label: "Mixed (gold, forest and mountains)"}, {v: "plain", label: "Plain"}]}, {key: "size", label: "Board size", choices: [{v: "auto", label: "Fits the table"}, {v: "small", label: "Small"}, {v: "large", label: "Large"}]}],
    lantern: [{key: "map", label: "Map", choices: [{v: "surprise", label: "Surprise"}, {v: "village", label: "Village"}, {v: "harbour", label: "Harbour (ferry)"}, {v: "hill", label: "Hill Town (one-way stairs)"}, {v: "market", label: "Night Market (crowds hide footprints)"}]}],
    chain: [{key: "rounds", label: "Rounds", choices: [{v: 5, label: "5"}, {v: 3, label: "3 (quick)"}, {v: 8, label: "8 (long)"}]}],
    ballpark: [{key: "rounds", label: "Questions", choices: [{v: 5, label: "5"}, {v: 8, label: "8"}, {v: 12, label: "12 (long)"}]}],
    scramble: [{key: "rounds", label: "Rounds", choices: [{v: 3, label: "3"}, {v: 5, label: "5 (long)"}]}],
    muse: [{key: "laps", label: "Turns as Storyteller", choices: [{v: 1, label: "One each"}, {v: 2, label: "Two each (long)"}]}],
    gomoku: [{key: "size", label: "Board size", choices: [{v: 15, label: "15 by 15"}, {v: 13, label: "13 by 13 (quick)"}, {v: 19, label: "19 by 19 (long)"}]}, {key: "swap", label: "Swap rule (the second player may take over Black after the first stone)", choices: [{v: false, label: "Off"}, {v: true, label: "On"}]}],
    echo: [{key: "maxRounds", label: "Longest pattern", choices: [{v: 8, label: "8 rounds"}, {v: 6, label: "6 rounds (quick)"}, {v: 10, label: "10 rounds (long)"}]}],
    glowpath: [{key: "length", label: "Run length", choices: [{v: 60, label: "60 seconds"}, {v: 45, label: "45 seconds"}, {v: 30, label: "30 seconds (quick)"}]}],
    ridgeleap: [{key: "length", label: "Race length", choices: [{v: 45, label: "45 seconds"}, {v: 60, label: "60 seconds"}, {v: 30, label: "30 seconds (quick)"}]}],
    brolly: [{key: "length", label: "Race length", choices: [{v: 45, label: "45 seconds"}, {v: 60, label: "60 seconds"}, {v: 30, label: "30 seconds (quick)"}]}],
    skidway: [{key: "twist", label: "Steering twist", choices: [{v: "twist", label: "Surprise flips (left and right swap now and then)"}, {v: "off", label: "Off (normal steering)"}, {v: "backwards", label: "Always reversed"}]}, {key: "length", label: "Race limit", choices: [{v: 90, label: "90 seconds"}, {v: 60, label: "60 seconds (quick)"}, {v: 120, label: "120 seconds (long)"}]}],
    pennant: [{key: "length", label: "Race length", choices: [{v: 45, label: "45 seconds"}, {v: 60, label: "60 seconds"}, {v: 30, label: "30 seconds (quick)"}]}],
    blind: [{key: "hintTokens", label: "Hint tokens", choices: [{v: 8, label: "8 (classic)"}, {v: 6, label: "6 (harder)"}, {v: 4, label: "4 (hard)"}]}, {key: "fuses", label: "Fuses", choices: [{v: 3, label: "3 (classic)"}, {v: 2, label: "2 (risky)"}]}],
    timeline: [{key: "lives", label: "Lives each", choices: [{v: 2, label: "2 (hard)"}, {v: 3, label: "3"}, {v: 4, label: "4 (relaxed)"}]}, {key: "targetScore", label: "Points to win", choices: [{v: 6, label: "6"}, {v: 8, label: "8"}, {v: 12, label: "12"}]}],
    /* In the lists below the first choice is what a room plays when the host changes nothing, and it matches what the game did before the list existed. */
    wolf: [{key: "seer", label: "Seer", choices: ON_OFF}, {key: "doctor", label: "Doctor", choices: ON_OFF}, {key: "revealRoleOnDeath", label: "Show the role of whoever is out", choices: ON_OFF}],
    m24: [{key: "targetWins", label: "Wins needed", choices: [{v: 7, label: "7"}, {v: 5, label: "5 (quick)"}, {v: 10, label: "10 (long)"}]}],
    dice: [{key: "startDice", label: "Dice each", choices: [{v: 5, label: "5 dice"}, {v: 3, label: "3 dice (quick)"}]}, {key: "onesWild", label: "Ones are wild", choices: ON_OFF}],
    char: [{key: "turnSeconds", label: "Each turn lasts", choices: [{v: 60, label: "60 seconds"}, {v: 45, label: "45 seconds"}, {v: 90, label: "90 seconds"}]}, {key: "rounds", label: "Rounds", choices: [{v: 2, label: "2"}, {v: 1, label: "1 (quick)"}, {v: 3, label: "3 (long)"}]}],
    doodle: [{key: "drawSeconds", label: "Drawing time", choices: [{v: 60, label: "60 seconds"}, {v: 45, label: "45 seconds (quick)"}, {v: 90, label: "90 seconds"}]}, {key: "mode", label: "How we play", choices: [{v: "normal", label: "Normal"}, {v: "secret", label: "Secret: you can't see your own lines"}, {v: "copycat", label: "Copycat: draw from memory"}]}],
    caption: [{key: "targetScore", label: "Points to win", choices: [{v: 5, label: "5"}, {v: 3, label: "3 (quick)"}, {v: 7, label: "7 (long)"}]}, {key: "voting", label: "Who votes", choices: [{v: "judge", label: "One judge, taking turns"}, {v: "all", label: "Everybody"}]}, {key: "packs", label: "Prompt packs", choices: [{v: ["everyday", "work", "school"], label: "All packs"}, {v: ["everyday"], label: "Everyday"}, {v: ["work"], label: "Work"}, {v: ["school"], label: "School"}]}],
    dial: [{key: "mode", label: "How we play", choices: [{v: "team", label: "Two teams"}, {v: "coop", label: "All together"}]}, {key: "targetScore", label: "Points to win", choices: [{v: 10, label: "10"}, {v: 5, label: "5 (quick)"}, {v: 15, label: "15 (long)"}]}],
    clue: [{key: "rounds", label: "Rounds", choices: [{v: 13, label: "13"}, {v: 7, label: "7 (quick)"}]}],
    bluff: [{key: "rankClimb", label: "Claim the next rank up", choices: [{v: false, label: "Off"}, {v: true, label: "On"}]}],
    eights: [{key: "targetScore", label: "Points to win", choices: [{v: 100, label: "100"}, {v: 1, label: "One round (quick)"}, {v: 50, label: "50"}]}, {key: "houseCards", label: "House cards (+2, skip, reverse)", choices: ON_OFF}],
    fleet: [{key: "salvo", label: "Salvo (a shot for each ship afloat)", choices: [{v: false, label: "Off"}, {v: true, label: "On (quick)"}]}],
    potato: [{key: "rounds", label: "Rounds", choices: [{v: 5, label: "5"}, {v: 3, label: "3 (quick)"}, {v: 7, label: "7 (long)"}]}, {key: "dares", label: "Dares", choices: [{v: false, label: "Off"}, {v: true, label: "On"}]}],
    blackjack: [{key: "rounds", label: "Rounds", choices: [{v: 10, label: "10"}, {v: 5, label: "5 (quick)"}]}],
    holdem: [{key: "maxHands", label: "Length", choices: [{v: 0, label: "Until one player is left"}, {v: 10, label: "10 hands (quick)"}, {v: 20, label: "20 hands"}]}],
    minigolf: [{key: "holes", label: "Holes", choices: [{v: 9, label: "9 holes"}, {v: 3, label: "3 holes (quick)"}, {v: 6, label: "6 holes"}, {v: 18, label: "18 holes (both places)"}]},
      {key: "course", label: "Course", unless: {holes: 18}, choices: [{v: "garden", label: "Garden"}, {v: "fair", label: "Night Fair"}, {v: "both", label: "Both: day into night"}]},
      {key: "play", label: "How we play", players: 2, choices: [{v: "together", label: "Everybody at once"}, {v: "turns", label: "One at a time"}]}],
    deepsea: [{key: "dives", label: "Dives", choices: [{v: 3, label: "3"}, {v: 2, label: "2 (quick)"}]}],
    fakenews: [{key: "rounds", label: "Rounds", choices: [{v: 6, label: "6"}, {v: 4, label: "4 (quick)"}, {v: 10, label: "10 (long)"}]}, {key: "category", label: "Stories about", choices: [{v: "mixed", label: "Everything"}, {v: "words", label: "Rare words"}, {v: "history", label: "Odd history"}, {v: "science", label: "Science"}, {v: "laws", label: "Strange laws"}, {v: "animals", label: "Wild animals"}]}],
    fib: [{key: "rotations", label: "Turns each", choices: [{v: 1, label: "1 turn each (quick)"}, {v: 2, label: "2 turns each"}]}],
    hottake: [{key: "rounds", label: "Rounds", choices: [{v: 8, label: "8"}, {v: 6, label: "6 (quick)"}, {v: 12, label: "12 (long)"}]}, {key: "pack", label: "Topics", choices: [{v: "all", label: "All topics"}, {v: "food", label: "Food"}, {v: "daily", label: "Daily life"}, {v: "pop", label: "Pop culture"}, {v: "tech", label: "Tech"}, {v: "social", label: "Social"}]}],
    likely: [{key: "rounds", label: "Rounds", choices: [{v: 10, label: "10"}, {v: 5, label: "5 (quick)"}, {v: 15, label: "15 (long)"}]}, {key: "pack", label: "Prompt packs", choices: [{v: "all", label: "All packs"}, {v: "everyday", label: "Everyday"}, {v: "adventure", label: "Adventure"}, {v: "quirky", label: "Quirky"}, {v: "party", label: "Party"}, {v: "wholesome", label: "Wholesome"}, {v: "chaotic", label: "Chaotic"}]}],
    hex: [{key: "size", label: "Board size", choices: [{v: 9, label: "9 by 9"}, {v: 7, label: "7 by 7 (quick)"}, {v: 11, label: "11 by 11 (long)"}]}],
    mancala: [{key: "stonesPerPit", label: "Stones in each pit", choices: [{v: 4, label: "4"}, {v: 5, label: "5 (long)"}]}],
    skull: [{key: "targetWins", label: "Wins needed", choices: [{v: 2, label: "2"}, {v: 1, label: "1 (quick)"}, {v: 3, label: "3 (long)"}]}],
    wager: [{key: "rounds", label: "Rounds", choices: [{v: 7, label: "7"}, {v: 5, label: "5 (quick)"}, {v: 10, label: "10 (long)"}]}]
  };
  /* What the home page shelves and the lobby tiles show. Each row: minutes at the usual settings, moods, the quick settings and how long they take.
     The minutes are estimates, not measurements. Moods: laugh, think, fast, bluff, draw, table (cards and boards). */
  const INFO = {
    derby: [15, "table bluff"], c24: [5, "think"], manor3d: [5, ""], toomany: [10, "think"], manor: [30, "think table bluff", {dice: 2}, 20],
    odd: [12, "laugh bluff"], wolf: [20, "bluff laugh"], m24: [8, "think fast", {targetWins: 5}, 6], dice: [15, "bluff table", {startDice: 3}, 8],
    spies: [15, "think bluff"], char: [15, "laugh", {rounds: 1}, 8], doodle: [15, "draw laugh", {drawSeconds: 45}, 10], caption: [12, "laugh", {targetScore: 3}, 7],
    dial: [15, "think laugh", {targetScore: 5}, 8], clue: [15, "think", {rounds: 7}, 8], bluff: [10, "bluff table"], eights: [15, "table", {targetScore: 1}, 5],
    blind: [15, "think table"], missions: [20, "bluff"], fleet: [12, "think table", {salvo: true}, 8], potato: [8, "laugh fast", {rounds: 3}, 5],
    blackjack: [12, "table", {rounds: 5}, 6], holdem: [30, "table bluff", {maxHands: 10}, 12], minigolf: [8, "fast", {holes: 3}, 3], draw: [12, "draw fast", {rounds: 1}, 6],
    auction: [10, "think bluff", {rounds: 6}, 8], ballpark: [6, "think laugh", {rounds: 5}, 6], bank: [10, "table", {target: 2000}, 7], beat: [6, "fast", {lives: 1}, 4],
    boomhill: [8, "fast", {mode: "volley"}, 6], breeze: [6, "fast", {rounds: 3}, 4], brolly: [3, "fast", {length: 30}, 2], bumpisland: [8, "fast laugh", {each: 1}, 6],
    chain: [10, "laugh", {rounds: 3}, 6], circuit: [5, "think"], claim: [10, "think table"], clock: [6, "fast", {targetScore: 3}, 4],
    deepsea: [10, "table", {dives: 2}, 7], drop: [5, "think table"], echo: [5, "think fast", {maxRounds: 6}, 4], fakenews: [12, "laugh bluff", {rounds: 4}, 8],
    fence: [8, "think table", {size: 4}, 5], fib: [12, "bluff laugh", {rotations: 1}, 12], glowpath: [3, "fast", {length: 30}, 2], gomoku: [10, "think table", {size: 13}, 8],
    hex: [10, "think table", {size: 7}, 6], hottake: [10, "laugh", {rounds: 6}, 7], ladder: [5, "think"], lantern: [15, "think bluff"],
    likely: [10, "laugh", {rounds: 5}, 5], lonely: [6, "think bluff", {rounds: 5}, 4], mancala: [8, "think table"], muse: [20, "laugh think", {laps: 1}, 20],
    pennant: [3, "fast", {length: 30}, 2], quickdraw: [3, "fast"], quiz: [6, "think", {rounds: 5}, 3], ridgeleap: [3, "fast", {length: 30}, 2],
    scramble: [8, "think", {rounds: 3}, 8], skidway: [4, "fast", {length: 60}, 3], skull: [12, "bluff table", {targetWins: 1}, 6], timeline: [12, "think", {targetScore: 6}, 8],
    ultgrid: [10, "think table"], wager: [12, "think bluff", {rounds: 5}, 9]
  };
  /* The six to try first, and the games that work well with one phone on the table (the others play best with a phone each). */
  const START = ["bumpisland", "minigolf", "caption", "quiz", "doodle", "dice"];
  const ONE_PHONE = new Set(["c24", "manor3d", "circuit", "ladder", "quickdraw", "char", "potato", "gomoku", "hex", "drop", "ultgrid", "mancala", "fence", "claim", "bank", "echo", "beat", "clock", "m24", "minigolf", "bumpisland"]);
  registry.forEach(r => {
    if (PLAYABLE.some(p => p.id === r.id)) return;                       // hand-built entries keep their own settings
    const dir = path.join(ROOT, "games", r.id), page = path.join(dir, "index.html");
    if (fs.existsSync(path.join(dir, "engine.js")) && fs.existsSync(page)) {
      r.status = "playable";
      const html = fs.readFileSync(page, "utf8");
      r.modes = ["pass"].concat(/room-shell\.js|resumeRoom/.test(html) ? ["room"] : []);
      if (ROOM_OPTIONS[r.id]) r.roomOptions = ROOM_OPTIONS[r.id]; else if (G.find(g => g.id === r.id) && G.find(g => g.id === r.id).roomOptions) r.roomOptions = G.find(g => g.id === r.id).roomOptions;
    }
    const cov = `assets/games/${r.id}/generated/cover.png`, covWebp = cov.replace(/\.png$/, ".webp");   // tools/webp-covers.py makes the small copy for big covers
    if (fs.existsSync(path.join(ROOT, covWebp))) r.cover = covWebp;
    else if (fs.existsSync(path.join(ROOT, cov)) && !r.cover) r.cover = cov;
  });
  const META = {bank: {pitch: "Roll, set aside, and decide whether to bank. Bust and you lose the turn."}, fence: {pitch: "Draw fences on a grid of posts. Close a field to claim it and go again."}, drop: {pitch: "Four in a row with a twist: each player has an Anvil and a Shifter."}, quiz: {pitch: "Fast questions on your own phone, in English and Chinese. Quicker right answers score more.", accent: "#FFD23F"},
    lonely: {pitch: "Everyone secretly picks a number. The lowest number nobody else picked wins the round.", bg: "#141821", ink: "#F6F1E3", accent: "#E5A93B"},
    claim: {pitch: "Claim tiles and wall off pockets of land. Empty land you fully enclose counts for you.", bg: "#7A2A1A", ink: "#FFFDF8", accent: "#F2C56B"},
    lantern: {pitch: "One of you is a hidden Thief slipping between lantern posts. The rest chase by footprints and sound.", bg: "#0D1518", ink: "#DCE8E6", accent: "#F4B942"},
    chain: {pitch: "Three random words, one sentence each, then vote for your favourite line.", bg: "#7A1F3D", ink: "#FFFDF8", accent: "#E9C46A"},
    ballpark: {pitch: "Guess a real-world number before the clock runs out. Closest to the truth wins the round.", bg: "#121C22", ink: "#F4F1E8", accent: "#E9C46A"},
    scramble: {pitch: "Seven letters for everyone. Only the words nobody else found score.", bg: "#B8422A", ink: "#FFFDF8", accent: "#FFE3A8"},
    muse: {pitch: "Tell a tale about a secret picture. Everyone slips in a picture that fits, then guesses which was yours. Too obvious or too strange scores nothing.", bg: "#1D1527", ink: "#F7EFE0", accent: "#F2B84B"},
    gomoku: {pitch: "Take turns putting stones on the board. The first to line up five in a row wins.", bg: "#1C2623", ink: "#F3ECDC", accent: "#F0C35A"},
    echo: {pitch: "Watch the glowing pattern, then echo it back before the clock runs out. Every round adds a step.", bg: "#0D0F1A", ink: "#F8FAFC", accent: "#06B6D4"}};
  registry.forEach(r => { const m = META[r.id]; if (m) { if (!r.pitch) r.pitch = m.pitch; if (m.accent) r.theme.accent = m.accent; if (m.bg) r.theme.bg = m.bg; if (m.ink) r.theme.ink = m.ink; } if (r.id === "drop") r.theme.accent = "#FF5A5F"; if (r.id === "potato") r.theme.bg = "#C45222"; });   // the home page draws white text on this; the art palette keeps the brighter orange
  registry.forEach(r => {
    const i = INFO[r.id]; delete r.start; delete r.one; delete r.quick; delete r.noBots;
    if (i) { r.minutes = i[0]; r.mood = i[1] ? i[1].split(" ") : []; if (i[2]) r.quick = {set: i[2], minutes: i[3]}; }
    if (START.includes(r.id)) r.start = START.indexOf(r.id) + 1;
    if (ONE_PHONE.has(r.id) || !(r.modes || []).includes("room")) r.one = true;
    const f = path.join(ROOT, r.path, "engine.js");                       // the lobby says so before a host adds computers to a game that has none
    if ((r.modes || []).includes("room") && fs.existsSync(f) && !require(f).botDecide) r.noBots = true;
  });
  const ZH = require("./zh-games.js");
  registry.forEach(r => { const z = ZH[r.id]; r.content = (z && z.content) || "any"; if (z) { r.nameZh = z.name; r.pitchZh = z.pitch; if (z.hideInZh) r.hideInZh = true; } });
  const f = path.join(ROOT, "games.json");
  let old = {}; try { JSON.parse(fs.readFileSync(f, "utf8")).games.forEach(x => old[x.id] = x); } catch (e) {}
  registry.forEach(r => { const o = old[r.id]; if (o) { if (o.status === "playable") r.status = "playable"; if (o.cover && !/\.webp$/.test(r.cover || "")) r.cover = o.cover; if (o.hidden != null) r.hidden = o.hidden; } });
  /* games without built-in cover art on the home page stay hidden until a cover exists */
  const HAS_BUILTIN = new Set(["bank", "fence", "drop", "quiz", "lonely", "claim", "lantern", "chain", "ballpark", "scramble", "echo", "muse" /* generic cover until their art exists */, "manor", "derby", "c24", "odd", "wolf", "m24", "dice", "spies", "char", "doodle", "caption", "dial", "clue", "fleet", "potato"]);
  registry.forEach(r => { if (r.hidden == null && !HAS_BUILTIN.has(r.id)) r.hidden = true; });
  registry.forEach(r => { if (r.status === "playable") delete r.hidden; });   /* every game people can play is on the shelf (a plain colour cover until its art exists); only unfinished prototypes stay hidden */
  w(f, JSON.stringify({note: "Registry for the home page. Set status to 'playable' when a game ships; set 'cover' to a generated cover image path; remove 'hidden' to show a game on the shelf.", games: registry}, null, 2) + "\n");
  console.log(G.length + " game workspaces, " + registry.length + " registry entries");
}
main();
