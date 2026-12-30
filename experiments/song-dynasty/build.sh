#!/bin/sh
# build.sh SITE NODE_MODULES: makes the Song city ready to serve in the folder SITE.
# NODE_MODULES holds three@0.187.0 and esbuild. The pictures in art/ come from make/ (see README.md).
cd "$(dirname "$0")" && mkdir -p "$1" && cp -r art "$1/" && NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js" && V=$(sha256sum "$1/page.bundle.js" | cut -c1-8) && sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html"
