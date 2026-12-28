#!/bin/sh
# build.sh SITE NODE_MODULES: bundles the page into SITE. NODE_MODULES holds three 0.187.0 and esbuild. SITE also needs code/ and sky/, see README.md
cd "$(dirname "$0")" && NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js" && cp index.html "$1/"
