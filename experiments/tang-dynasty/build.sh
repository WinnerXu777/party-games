#!/bin/sh
# build.sh SITE NODE_MODULES: bundles the Tang city into SITE. The scans of ../canal-street are shared through the asset-base line of index.html.
set -e; cd "$(dirname "$0")"; mkdir -p "$1"
NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --minify --format=iife --log-level=warning --outfile="$1/page.bundle.js"; V=$(sha256sum "$1/page.bundle.js" | cut -c1-8)
sed "s/page.bundle.js/page.bundle.js?v=$V/" index.html > "$1/index.html"; rm -rf "$1/assets"; cp -R assets "$1/assets"
