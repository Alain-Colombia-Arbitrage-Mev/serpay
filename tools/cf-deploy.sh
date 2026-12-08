#!/usr/bin/env bash
# Despliega el sitio Next.js a Cloudflare (Worker + assets) con OpenNext.
#
# El repositorio vive en un volumen exFAT: macOS crea archivos AppleDouble (._*)
# al escribir y OpenNext los trata como módulos, así que el build se hace en una
# copia temporal en APFS y desde ahí se publica.
#
# Uso:  tools/cf-deploy.sh            (build + deploy)
#       SKIP_BUILD=1 tools/cf-deploy.sh   (solo deploy del build existente)
set -euo pipefail

SRC="$(cd "$(dirname "$0")/.." && pwd)"
TMP="${TMPDIR:-/tmp}/inkuby-next-build"

mkdir -p "$TMP"
rsync -a --delete --exclude node_modules --exclude .next --exclude .open-next \
      --exclude '._*' --exclude '.DS_Store' "$SRC/" "$TMP/"

if [ ! -d "$TMP/node_modules" ]; then
  echo "· copiando node_modules (solo la primera vez)"
  rsync -a "$SRC/node_modules/" "$TMP/node_modules/"
fi

cd "$TMP"
if [ "${SKIP_BUILD:-}" != "1" ]; then
  ./node_modules/.bin/opennextjs-cloudflare build
fi
./node_modules/.bin/wrangler deploy "$@"
