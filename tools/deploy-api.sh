#!/usr/bin/env bash
# Despliega la API de Go en Cloudflare Containers.
#
# El repo vive en un disco exFAT, donde Docker no puede leer los archivos ._*
# que crea macOS; por eso se compila desde una copia en APFS (/tmp).
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"
BUILD=/tmp/inkuby-api-build

rm -rf "$BUILD"
mkdir -p "$BUILD"
rsync -a --exclude node_modules --exclude data --exclude '._*' --exclude '.git' \
  backend/ "$BUILD/"

cd "$BUILD"
# WRANGLER_HOME evita escribir en ~/Library/Preferences, pero mantenemos HOME real
# para que Docker encuentre el plugin de buildx.
export WRANGLER_HOME="${WRANGLER_HOME:-/tmp/wrhome}"
echo "→ construyendo y desplegando inkuby-portal (contenedor Go)…"
"$ROOT/node_modules/.bin/wrangler" deploy --config wrangler.jsonc "$@"
