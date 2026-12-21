#!/usr/bin/env bash
# Levanta el stack de Docker (front + API + PostgreSQL) desde una copia en APFS.
#
#   ./tools/docker-up.sh            # build + up
#   ./tools/docker-up.sh --build    # solo build
#   down: docker compose -f /tmp/inkuby-docker/docker-compose.yml down
#
# El repo puede vivir en un volumen exFAT: Docker no puede leer los archivos ._*
# que crea macOS, así que el contexto se copia a $TMPDIR.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUILD="${TMPDIR:-/tmp}/inkuby-docker"

rm -rf "$BUILD"
mkdir -p "$BUILD"
rsync -a --exclude node_modules --exclude .next --exclude .open-next --exclude .git \
      --exclude '._*' --exclude '.DS_Store' --exclude '.dev-media' \
      "$ROOT/" "$BUILD/"
[ -f "$ROOT/.env" ] && cp "$ROOT/.env" "$BUILD/.env"

cd "$BUILD"
echo "→ construyendo y arrancando en $BUILD"
docker compose up -d --build "$@"
echo
APP_PORT_VALUE="$(grep -E '^APP_PORT=' "$BUILD/.env" 2>/dev/null | cut -d= -f2 || true)"
echo "· app  → http://localhost:${APP_PORT_VALUE:-3000}"
echo "· logs → docker compose -f $BUILD/docker-compose.yml logs -f app"
