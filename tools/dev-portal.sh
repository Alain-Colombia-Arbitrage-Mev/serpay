#!/usr/bin/env bash
# Levanta el portal completo en local: API en Go + panel/sitio en Next.js.
#
#   ./tools/dev-portal.sh            # API :8099 y web :3000
#   API_PORT=9000 WEB_PORT=4000 ./tools/dev-portal.sh
#
# La primera vez genera .env.local con la clave maestra y el token de admin
# (no se sube al repo). Pulsa Ctrl+C para parar los dos procesos.
set -euo pipefail
cd "$(dirname "$0")/.."

API_PORT="${API_PORT:-8099}"
WEB_PORT="${WEB_PORT:-3000}"

if [ ! -f .env.local ]; then
  umask 077
  {
    echo "MASTER_KEY=$(openssl rand -base64 32)"
    echo "ADMIN_TOKEN=$(openssl rand -hex 16)"
  } > .env.local
  echo "· creado .env.local con MASTER_KEY y ADMIN_TOKEN"
fi
set -a
. ./.env.local
set +a

export API_PORT WEB_PORT
export PORT="$API_PORT"
export STORAGE_DIR="${STORAGE_DIR:-$PWD/backend/.dev-data}"
export PUBLIC_URL="http://localhost:$API_PORT"
export PANEL_URL="http://localhost:$WEB_PORT/panel"
export ALLOWED_ORIGIN="http://localhost:$WEB_PORT"
export NEXT_PUBLIC_PORTAL_API="http://localhost:$API_PORT"

trap 'echo; echo "· parando…"; kill 0 2>/dev/null' EXIT INT TERM

echo "· API   →  http://localhost:$API_PORT  (admin: $ADMIN_TOKEN)"
(cd backend && go run ./cmd/api 2>&1 | sed 's/^/[api] /') &
echo "· web   →  http://localhost:$WEB_PORT/panel"
(./node_modules/.bin/next dev -p "$WEB_PORT" 2>&1 | sed 's/^/[web] /') &

# espera a que responda el API
for _ in $(seq 1 60); do
  curl -fsS "http://localhost:$API_PORT/health" >/dev/null 2>&1 && break
  sleep 1
done
echo
echo "Listo. Panel: http://localhost:$WEB_PORT/panel  ·  Revisión: /panel/admin (token $ADMIN_TOKEN)"
echo "El enlace mágico se imprime en esta terminal (no hay proveedor de correo en local)."
wait
