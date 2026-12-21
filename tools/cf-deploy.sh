#!/usr/bin/env bash
# Despliega el sitio Next.js a Cloudflare (Worker + assets) con OpenNext.
#
# El repositorio vive en un volumen exFAT: macOS crea archivos AppleDouble (._*)
# al escribir y OpenNext los trata como módulos, así que el build se hace en una
# copia temporal en APFS y desde ahí se publica.
#
# Uso:  tools/cf-deploy.sh                      (build + deploy)
#       SKIP_BUILD=1 tools/cf-deploy.sh         (solo deploy del build existente)
#       NEXT_PUBLIC_PORTAL_API=https://api.inkuby.com tools/cf-deploy.sh
#         (conecta el panel con la API; sin la variable el panel queda «en preparación»)
set -euo pipefail

# El panel lee esta variable en tiempo de build para hablar con la API del portal.
export NEXT_PUBLIC_PORTAL_API="${NEXT_PUBLIC_PORTAL_API:-}"

SRC="$(cd "$(dirname "$0")/.." && pwd)"
TMP="${TMPDIR:-/tmp}/inkuby-next-build"

mkdir -p "$TMP"
rsync -a --checksum --delete --exclude node_modules --exclude .next --exclude .open-next \
      --exclude '._*' --exclude '.DS_Store' "$SRC/" "$TMP/"

# node_modules se copia la primera vez y se refresca si cambió package-lock.json
if [ ! -d "$TMP/node_modules" ] || [ "$SRC/package-lock.json" -nt "$TMP/node_modules/.copied" ]; then
  echo "· copiando node_modules"
  rsync -a --delete "$SRC/node_modules/" "$TMP/node_modules/"
  touch "$TMP/node_modules/.copied"
fi

cd "$TMP"
if [ "${SKIP_BUILD:-}" != "1" ]; then
  # Build limpio: no reutilizar .next/.open-next de despliegues anteriores.
  rm -rf .next .open-next
  ./node_modules/.bin/opennextjs-cloudflare build
fi
./node_modules/.bin/wrangler deploy "$@"
