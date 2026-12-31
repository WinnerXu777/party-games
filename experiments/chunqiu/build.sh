#!/bin/sh
# build.sh SITE NODE_MODULES: puts the Chunqiu city (Wu and Yue, about 500 BCE) into the folder SITE, with everything it needs.
set -e
cd "$(dirname "$0")"; mkdir -p "$1"
NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js"
cp -r tex light.json light.bin "$1/"; node tools/half.mjs . "$1"
V=$(sha256sum "$1/page.bundle.js" | cut -c1-8); sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html"
