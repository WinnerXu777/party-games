#!/bin/sh
# build.sh SITE NODE_MODULES: bundles the page into SITE. NODE_MODULES holds three 0.187.0 and esbuild
cd "$(dirname "$0")" && NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js" && cp index.html "$1/"
# the artifact host refuses .bin files to some visitors: keep them as text (see bin-text.js)
find "$1/" -type f \( -name '*.bin' -o -name '*.bin.gz' \) | while read -r f; do base64 -w0 "$f" > "$f.txt" && rm "$f"; done
