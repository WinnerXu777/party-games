#!/bin/sh
# build.sh SITE NODE_MODULES [look.js]: bundles a page into SITE. NODE_MODULES holds three 0.187.0 and esbuild; PEOPLE: folder of the dressed people (../people), their finished files go to SITE/kit
D=$(cd "$(dirname "$0")" && pwd); NODE_PATH="$2" "$2/.bin/esbuild" "$D/${3:-look.js}" --bundle --minify "--alias:people=${PEOPLE:-$D/../people}" --format=esm --log-level=warning --outfile="$1/page.bundle.js" && cp "$D/${4:-index.html}" "$1/index.html" && cp "$D/../people/skeleton.json" "$1/moves/"
