cd /tmp/film; npx esbuild $1.js --bundle --format=esm --outfile=out/$1.js --alias:three=/tmp/film/node_modules/three --log-level=error && sed "s#shell.js#$1.js#" page.html > $1.html
