#!/bin/sh
# build.sh SITE NODE_MODULES: bundles the Market Square & Tea House quarter page into SITE.
# NODE_MODULES holds three 0.187.0 and esbuild. SITE shares code/, fine/, sky/ from canal-street via asset-base.
cd "$(dirname "$0")" && NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js" && V=$(sha256sum "$1/page.bundle.js" | cut -c1-8) && sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html"
