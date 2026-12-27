#!/bin/sh
# build.sh SITE: bundles the page into SITE (three and esbuild come from the manor's folder)
cd "$(dirname "$0")" && B=../../manor-stage-3d/node_modules && NODE_PATH=$B $B/.bin/esbuild page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js" && cp index.html "$1/"
