#!/bin/sh
# Renders tool/social-card.html to assets/social-card.jpg (1200x630), the
# default og:image. Needs macOS sips and Google Chrome,
# or another Chromium: set CHROME to its path.
# For a blog post's own image, pass: <slug> <title> <subtitle> <screenshot in assets/real, no .webp>
#   tool/render-social-card.sh my-post "Title" "Subtitle" en-light-budget
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"
OUT=assets/social-card.jpg
QUERY=""
if [ -n "$1" ]; then
  OUT="assets/blog/$1.jpg"
  QUERY="$(python3 -c 'import sys,urllib.parse as u; print("?"+u.urlencode(dict(zip(("title","sub","shot"),sys.argv[1:]))))' "$2" "$3" "$4")"
fi
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=5000 --allow-file-access-from-files \
  --screenshot="$TMP/card.png" "file://$PWD/tool/social-card.html$QUERY" >/dev/null 2>&1
sips -s format jpeg -s formatOptions 88 "$TMP/card.png" --out "$OUT" >/dev/null
rm -rf "$TMP"
echo "wrote $OUT"
