#!/bin/sh
# Bundle the trial page (three.js comes from ../node_modules: run `npm i` there first).
cd "$(dirname "$0")" && ../node_modules/.bin/esbuild trial.js --bundle --minify --format=esm --outfile=trial.bundle.js --legal-comments=eof --target=es2022
