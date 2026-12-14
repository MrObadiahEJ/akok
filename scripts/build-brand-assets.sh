#!/usr/bin/env bash
# Rebuild the shipped brand derivatives from the client-supplied traced SVGs.
#
# The sources in public/logo/ are the client's traces, not production masters.
# They are heavy (the foundation badge is 2.4 MB of paths) and two of them carry
# the photographic background of the reference render, so the interface uses
# small WebP derivatives cropped to the mark.
#
# Maintainer tool: requires inkscape and ImageMagick. Not part of `npm run build`.
# Idempotent: running it twice produces the same files.
set -euo pipefail

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
SRC="$ROOT/public/logo"
OUT="$ROOT/public/brand"
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

for tool in inkscape convert python3; do
  command -v "$tool" >/dev/null || { echo "build-brand-assets: missing $tool" >&2; exit 1; }
done

mkdir -p "$OUT"

# 1. Group emblem: drop the full-canvas white background path, crop to the
#    emblem (the lockup text stays in the typographic wordmark), render 256 px.
python3 - "$SRC/akok-group.svg" "$TMP/group.svg" <<'PY'
import re, sys
src, dst = sys.argv[1], sys.argv[2]
svg = open(src).read()
svg = re.sub(r'<path[^>]*d="M1024 0v1024H0V0Z"[^>]*/>', '', svg, count=1)
svg = re.sub(r'viewBox="[^"]*"', 'viewBox="90 20 850 700"', svg, count=1)
open(dst, 'w').write(svg)
PY
inkscape --export-type=png --export-filename="$TMP/group-512.png" --export-width=512 "$TMP/group.svg" >/dev/null 2>&1
convert "$TMP/group-512.png" -resize 128x -strip -quality 82 -define webp:method=6 \
  "$OUT/akok-group-mark-128.webp"

# 2. Immobilier: crop away the office photograph, keep the emblem and wordmark.
python3 - "$SRC/akok-immobilier-investissement.svg" "$TMP/immo.svg" <<'PY'
import re, sys
src, dst = sys.argv[1], sys.argv[2]
svg = open(src).read()
svg = re.sub(r'viewBox="[^"]*"', 'viewBox="350 100 360 340"', svg, count=1)
open(dst, 'w').write(svg)
PY
inkscape --export-type=png --export-filename="$TMP/immo-512.png" --export-width=512 "$TMP/immo.svg" >/dev/null 2>&1
convert "$TMP/immo-512.png" -resize 192x -strip -quality 82 -define webp:method=6 \
  "$OUT/akok-immobilier-192.webp"

# 3. Foundation: the badge is circular, so the black corners of the reference
#    trace are cropped by the circular plate in CSS; the whole canvas is kept.
inkscape --export-type=png --export-filename="$TMP/fond-512.png" --export-width=512 \
  "$SRC/akok-fondation.svg" >/dev/null 2>&1
convert "$TMP/fond-512.png" -resize 192x -strip -quality 82 -define webp:method=6 \
  "$OUT/akok-fondation-192.webp"

# 4. Sécurité: the trace is transparent; trim to the badge, fit it inside a
#    square canvas and ship it like the other entity marks. The client asked for
#    the supplied badge to appear in the interface.
inkscape --export-type=png --export-filename="$TMP/sec-1024.png" --export-width=1024 \
  "$SRC/akok-securite.svg" >/dev/null 2>&1
convert "$TMP/sec-1024.png" -trim +repage -resize 192x192 -background none \
  -gravity center -extent 192x192 -strip -quality 74 -define webp:method=6 \
  "$OUT/akok-securite-192.webp"

printf 'build-brand-assets: wrote %s\n' "$(cd "$OUT" && ls -1 | tr '\n' ' ')"
