#!/bin/sh
# read-city.sh SONG_DYNASTY_FOLDER NODE_MODULES: writes places.json. Run it again when the Song city or edits.mjs changes.
cd "$(dirname "$0")" && T=$(mktemp -d) && mkdir "$T/city" && node edits.mjs "$1" "$T/city" && sed "s#'CITY/#'$T/city/#" read-city.mjs > "$T/r.mjs" && "$2/.bin/esbuild" "$T/r.mjs" --bundle --platform=node --format=cjs --log-level=error --outfile="$T/r.cjs" && node "$T/r.cjs" "$T/city" "$PWD/places.json"
