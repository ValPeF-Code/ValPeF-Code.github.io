#!/usr/bin/env bash
set -euo pipefail
SITE="$(cd "$(dirname "$0")" && pwd)"
GAMES="$(dirname "$SITE")"
cd "$SITE"
git add -A
if ! git diff --cached --quiet; then
  git commit -q -m "Update site"
fi
git push -q origin main
if [ "${1:-}" = "zips" ]; then
  gh release upload games --clobber \
    "$GAMES"/hyperspace/builds/Hyperspace-{windows,macos}.zip \
    "$GAMES"/hyperspace/builds/Hyperspace-android.apk \
    "$GAMES"/tennis/builds/Tennis-{windows,macos}.zip \
    "$GAMES"/hyperspace/builds/Hyperspace-linux.deb \
    "$GAMES"/tennis/builds/Tennis-linux.deb \
    "$GAMES"/garden/builds/MYgarden-windows.exe \
    "$GAMES"/garden/builds/MYgarden-linux.deb \
    "$GAMES"/garden/builds/MYgarden-macos.zip \
    "$GAMES"/garden/builds/MYgarden-android.apk
fi
echo "Published: https://valpef.com.ar"
