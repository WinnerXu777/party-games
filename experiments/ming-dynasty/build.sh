#!/bin/sh
# build.sh SITE NODE_MODULES: bundles the Ming city into the folder SITE, with its pictures. NODE_MODULES holds three 0.187.0 and esbuild.
set -e; cd "$(dirname "$0")"; mkdir -p "$1"; NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js"; V=$(sha256sum "$1/page.bundle.js" | cut -c1-8); sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html"; cp -r tex sky "$1/"
