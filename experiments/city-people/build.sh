#!/bin/sh
# build.sh SITE [page.js|with_houses.js]: bundles a page. Once before: npm i --prefix SITE/.. three@0.187.0 esbuild. with_houses.js needs ../city-pieces/kit beside this folder
D=$(cd "$(dirname "$0")" && pwd); P=${2:-page.js}; NODE_PATH="$1/../node_modules" "$1/../node_modules/.bin/esbuild" "$D/$P" --bundle --minify --format=esm --outfile="$1/page.bundle.js" --log-level=error || exit 1
[ "$P" = page.js ] && cp "$D/index.html" "$1/" || sed 's/<script src="page.bundle.js">/<script type="module" src="page.bundle.js">/' "$D/../city-pieces/kit/index.html" > "$1/index.html"
