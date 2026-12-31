#!/bin/sh
# build.sh SITE NODE_MODULES: bundles the Temple Quarter page into SITE.
# NODE_MODULES holds three 0.187.0 and esbuild. SITE needs code/, fine/, sky/, and optional light/ from canal-street.
cd "$(dirname "$0")" && NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js" && V=$(sha256sum "$1/page.bundle.js" | cut -c1-8) && sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html" && mkdir -p "$1/light" && cp light/* "$1/light/"
