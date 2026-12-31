#!/bin/sh
# Puts page.js and three.js into one file. Needs node; run once: npm install --no-save three@0.187.0 esbuild
cd "$(dirname "$0")" && ${ESBUILD:-npx esbuild} page.js --bundle --minify --format=esm --target=es2022 --outfile=page.bundle.js --log-level=warning
