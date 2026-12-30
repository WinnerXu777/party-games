#!/bin/sh
# build.sh SITE NODE_MODULES: bundles Spring & Autumn Wu-Yue River Town (春秋 · 吴越水城, ~500 BCE) into SITE.
cd "$(dirname "$0")" && NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js" && V=$(sha256sum "$1/page.bundle.js" | cut -c1-8) && sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html"
