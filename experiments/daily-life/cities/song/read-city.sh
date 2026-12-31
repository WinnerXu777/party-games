#!/bin/sh
# read-city.sh SONG_DYNASTY_FOLDER NODE_MODULES: writes places.json. Run it again when the Song city changes.
cd "$(dirname "$0")" && T=$(mktemp -d) && sed "s#'CITY/#'$1/#" read-city.mjs > "$T/r.mjs" && "$2/.bin/esbuild" "$T/r.mjs" --bundle --platform=node --format=cjs --log-level=error --outfile="$T/r.cjs" && node "$T/r.cjs" "$1" "$PWD/places.json"
