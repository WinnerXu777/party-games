/* node games/toomany/test-words.js */
"use strict";
const assert = require("assert"), fs = require("fs"), path = require("path"), W = require("./words.js"), holes = s => (s.match(/\{\w+\}/g) || []).sort().filter((x, i, a) => a.indexOf(x) === i).join();
for (const [k, [en, zh]] of Object.entries(W)) { assert(en && zh, k); assert.equal(holes(en), holes(zh), k + ": the holes differ"); assert(en.length <= (/^paper_\w+_\d/.test(k) ? 200 : 130), k + " is too long: " + en.length); assert(!/[\u2014\u2192]/.test(en + zh), k); }
/* a name used twice would silently show the later line */
{ const seen = new Set(); for (const [, k] of fs.readFileSync(path.join(__dirname, "words.js"), "utf8").matchAll(/(?:^\s*|\], )(\w+): \[/gm)) { assert(!seen.has(k), k + " is there twice"); seen.add(k); } const K = require("./tasks.js"), copied = Object.keys(W).filter(k => { const [, w, q] = k.match(/^(thing_|where_)(\w+)$/) || []; return w && K.WAYS[q] && W[k] === W[w + K.like(q)]; }); assert.equal(seen.size, Object.keys(W).length - copied.length); }      // another way to do a step has the names of the step itself
const src = ["main.js", "gate.js", "last.js", "check.js", "rules.js", "lastpage.js", "pad.js"].map(f => fs.readFileSync(path.join(__dirname, "src", f), "utf8")).join("\n"), used = new Set([...src.matchAll(/'(\w+)'/g)].map(m => m[1]).concat([...src.matchAll(/\bW\.(\w+)/g)].map(m => m[1])).filter(k => W[k])), starts = [...src.matchAll(/'(\w+_)'/g)].map(m => m[1]).concat("b_", "hue_", "hat_", "story_");
[...src.matchAll(/\bT\('(\w+)'(?=[,)])/g)].forEach(m => assert(W[m[1]], "main.js uses a missing line: " + m[1])); Object.keys(W).forEach(k => assert(used.has(k) || starts.some(p => k.startsWith(p)) || k === "title", "nobody uses the line " + k));
const seen = {}; Object.entries(W).forEach(([k, [en, zh]]) => { if (seen[en]) assert.equal(seen[en], zh, k + ": the same English has two Chinese lines"); seen[en] = zh; });
console.log(Object.keys(W).length + " lines are fine");
