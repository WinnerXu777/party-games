#!/bin/sh
# ./build.sh SITE NODE_MODULES      three 0.187.0 and esbuild
set -e; cd "$(dirname "$0")"; cp index.html "$1/"; NODE_PATH="$2" "$2/.bin/esbuild" page.js --bundle --format=esm --minify --target=es2022 --outfile="$1/page.bundle.js" --log-level=warning
