#!/bin/sh
# build.sh SITE NODE_MODULES: bundles the Shang city into the folder SITE, with its pictures. NODE_MODULES holds three 0.187.0 and esbuild.
cd "$(dirname "$0")" && mkdir -p "$1/tex" && for f in page maker; do NODE_PATH="$2" "$2/.bin/esbuild" $f.js --bundle --minify --format=iife --log-level=warning --outfile="$1/$f.bundle.js" || exit 1; done
cp tex/*.webp "$1/tex/" && V=$(cat "$1"/*.bundle.js | sha256sum | cut -c1-8) && sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html"
