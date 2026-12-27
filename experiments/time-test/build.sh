#!/bin/sh
# build.sh SITE : puts the page together. No bundling; three.js lies beside it. First: npm i in ../manor-stage-3d
set -e; cd "$(dirname "$0")"; mkdir -p "$1/three"; cp index.html page.js places.js story.js sound.js "$1/"
npx --prefix ../manor-stage-3d esbuild ../manor-stage-3d/node_modules/three/build/three.module.js --bundle --minify --format=esm --outfile="$1/three/three.module.min.js" --legal-comments=inline --log-level=error
