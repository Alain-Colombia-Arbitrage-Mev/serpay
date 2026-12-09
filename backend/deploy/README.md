# Despliegue del API (Cloudflare Containers)

La API de Go corre dentro de un contenedor gestionado por un Worker (`worker/index.js`).
Wrangler construye la imagen con el `Dockerfile` de la carpeta padre y la publica en
`api.inkuby.com`.

```bash
# desde la raíz del repo
CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=1993a0eaf7f6e3e6f7fd7b3b3f377d6c \
  ./tools/deploy-api.sh
```

El script copia `backend/` a `/tmp/inkuby-api-build` (APFS) porque el repo vive en exFAT y
Docker no puede leer los archivos `._*` que crea macOS.

## Permisos del token

El token de Cloudflare necesita, además de los actuales:

| Permiso | Para |
|---|---|
| **Containers · Edit** | publicar la imagen y crear el contenedor |
| Workers Scripts · Edit | el Worker que expone el contenedor (ya lo tiene) |
| Workers R2 Storage · Edit | leer/escribir `inkuby-media` |
| D1 · Edit | persistir proyectos y archivos |
| Zone · DNS · Edit | registro de `api.inkuby.com` |

Sin `containers:write` el despliegue falla con
`You need 'containers:write', try logging in again or creating an appropiate API token`.

## Secretos del Worker

```bash
cd /tmp/inkuby-api-build
wrangler secret put MASTER_KEY      # 32 bytes en base64 (openssl rand -base64 32)
wrangler secret put ADMIN_TOKEN
wrangler secret put R2_ACCESS_KEY_ID
wrangler secret put R2_SECRET_ACCESS_KEY
wrangler secret put D1_API_TOKEN
wrangler secret put NOWPAYMENTS_API_KEY
wrangler secret put NOWPAYMENTS_IPN_SECRET
wrangler secret put RESEND_API_KEY   # opcional, para el enlace mágico
```

Los valores no secretos (URLs, bucket, cuenta, IDs de D1) van en `wrangler.jsonc`.

## Conectar el sitio con la API

```bash
# una vez desplegado el API y con DNS en api.inkuby.com
NEXT_PUBLIC_PORTAL_API=https://api.inkuby.com ./tools/cf-deploy.sh
```

Verificado en un build de preflight: el HTML de `/proyectos` sale con
`data-api="https://api.inkuby.com"` y los chunks del panel incluyen la URL.

## Estado

- Configuración validada (`wrangler deploy --dry-run`): imagen construida y contenedor detectado.
- Despliegue real pendiente del permiso **Containers · Edit** en el token.
