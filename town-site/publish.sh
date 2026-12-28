#!/bin/sh
# publish.sh NAME FOLDER: puts a finished page (FOLDER, with index.html at its top) at NAME/ of the town test site.
# Files that are gone from FOLDER go from the site too. Search engines are asked to stay away. Commit and push afterwards: Render builds by itself.
set -e; cd "$(dirname "$0")"; [ -f "$2/index.html" ] || { echo "no index.html in $2"; exit 1; }
case "$1" in ''|*[!a-z0-9-]*) echo "bad name"; exit 1;; esac
rm -rf "./$1"; mkdir "$1"; cp -R "$2/." "$1/"
grep -q 'name="robots"' "$1/index.html" || sed -i '0,/<meta charset="utf-8">/s//<meta charset="utf-8"><meta name="robots" content="noindex,nofollow">/' "$1/index.html"
grep -q 'name="robots"' "$1/index.html" || { echo "could not add the robots line"; exit 1; }
find "$1" -type f -size +50M -print; echo "$1: $(find "$1" -type f | wc -l) files, $(du -sb "$1" | cut -f1) bytes"
