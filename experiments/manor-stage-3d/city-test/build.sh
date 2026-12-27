#!/bin/sh
# Bundle the page (three.js comes from ../node_modules: run `npm i` there first).
cd "$(dirname "$0")" && ../node_modules/.bin/esbuild trial.js --bundle --minify --format=esm --outfile=page.bundle.js --legal-comments=eof --target=es2022
../node_modules/.bin/esbuild unpack.worker.js --bundle --minify --format=iife --outfile=unpack.bundle.js --legal-comments=eof --target=es2022
