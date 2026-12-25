/* node games/toomany/test-words.js */
"use strict";
const assert = require("assert"), fs = require("fs"), path = require("path"), W = require("./words.js"), holes = s => (s.match(/\{\w+\}/g) || []).sort().filter((x, i, a) => a.indexOf(x) === i).join();
for (const [k, [en, zh]] of Object.entries(W)) { assert(en && zh, k); assert.equal(holes(en), holes(zh), k + ": the holes differ"); assert(en.length <= 130, k + " is too long: " + en.length); assert(!/[\u2014\u2192]/.test(en + zh), k); }
const src = fs.readFileSync(path.join(__dirname, "src/main.js"), "utf8"), used = new Set([...src.matchAll(/\bT\('(\w+)'/g)].map(m => m[1])); used.forEach(k => assert(W[k], "main.js uses a missing line: " + k));
const seen = {}; Object.entries(W).forEach(([k, [en, zh]]) => { if (seen[en]) assert.equal(seen[en], zh, k + ": the same English has two Chinese lines"); seen[en] = zh; });
console.log(Object.keys(W).length + " lines are fine");
