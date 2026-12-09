# Portal de clientes · backend (Go)

API del portal de inkuby: proyectos que buscan financiación, archivos cifrados (brochure PDF,
vídeos e imágenes) y cobro del listing fee con NOWPayments. Pensado para correr como contenedor en
Cloudflare (Containers) junto al sitio Next.js de la raíz del repositorio.

## Arquitectura

```
Next.js (Worker)  ──►  API Go (contenedor)  ──►  R2      archivos cifrados
      │                        │
      │                        ├──►  D1     proyectos y archivos (API HTTP)
      │                        └──►  NOWPayments  factura del listing fee
      └── panel del cliente (/panel)
```

- **Portada**: al subir una imagen se guarda como portada del proyecto (`cover_file_id`) y el
  catálogo público la usa como fondo de la tarjeta.
- **CSRF**: las escrituras con cookie de sesión exigen `Origin` del sitio configurado; los webhooks
  de NOWPayments se validan con su firma.
- **Cifrado en reposo**: cada proyecto tiene una clave de datos AES-256; se guarda *envuelta* con la
  clave maestra (`MASTER_KEY`, 32 bytes en base64). Los archivos se cifran en bloques de 1 MiB con
  AES-256-GCM y un AAD que liga el archivo a su proyecto (`proyecto:archivo`). En R2 solo hay
  ciphertext; la descarga se descifra en streaming desde la API.
- **Persistencia**: D1 por su API HTTP (el contenedor no tiene binding nativo). Sin D1 configurado
  cae a memoria, útil para desarrollo.
- **Objetos**: R2 si hay credenciales; si no, disco local (`STORAGE_DIR`, también cifrado) para
  desarrollo y pruebas.
- **Pagos**: la factura se crea con la API de NOWPayments y el webhook se valida con
  HMAC-SHA512 sobre el JSON con claves ordenadas.

## Endpoints

| Método | Ruta | Quién | Qué hace |
|---|---|---|---|
| GET | `/health` | público | estado del servicio |
| GET | `/api/categories` | público | categorías del catálogo |
| GET | `/api/portal/config` | público | tarifa del listing fee y categorías |
| GET | `/api/projects?status=&category=&limit=` | público | proyectos (por defecto publicados) |
| GET | `/api/projects/{id}` | público | ficha del proyecto |
| POST | `/api/projects` | admin | crea un borrador y su clave de datos |
| PATCH | `/api/projects/{id}` | admin | actualiza la ficha |
| POST | `/api/projects/{id}/files` | admin | sube y cifra brochure/vídeo/imagen |
| GET | `/api/files/{id}` | público si está publicado | descarga descifrada (con soporte de `Range` para vídeo) |
| POST | `/api/projects/{id}/checkout` | público | factura NOWPayments del listing fee (exige brochure) |
| DELETE | `/api/projects/{id}` | dueño/admin | borra un borrador y sus archivos |
| POST | `/api/payments/ipn` | NOWPayments | webhook firmado |

### Acceso de clientes

- `POST /api/auth/email` con `{"email": "..."}` crea un enlace de un solo uso (30 min). Si no hay
  `RESEND_API_KEY`, el enlace se registra en el log y se devuelve en `dev_link` (solo para desarrollo).
- `GET /api/auth/verify?token=...` canjea el enlace por una cookie de sesión firmada (30 días) y
  redirige al panel.
- `GET /api/auth/me`, `POST /api/auth/logout`, `GET /api/my/projects`.
- **Wallet**: `GET /api/auth/wallet/challenge?address=0x…` devuelve un mensaje EIP-191 con nonce de
  10 minutos; `POST /api/auth/wallet/verify` con `{address, signature, nonce}` valida la firma
  (recuperación secp256k1) y abre sesión con `wallet:0x…`. El panel muestra «Entrar con wallet» si el
  navegador tiene una extensión.
- `/api/auth/me` devuelve `email` o `wallet` según cómo se entró.

Sin `ADMIN_TOKEN` las rutas de administración usan la sesión del dueño: cada proyecto guarda
`owner_email` y solo su dueño (o el admin con `X-Admin-Token`) puede editarlo o subir archivos.

## Desarrollo local

```bash
cp .env.example .env      # rellena MASTER_KEY y ADMIN_TOKEN
docker compose up --build # API en :8080 y MinIO en :9001
```

```bash
# clave maestra de ejemplo
openssl rand -base64 32

curl -s localhost:8080/health
curl -s localhost:8080/api/categories
```

También puedes correrlo sin contenedor: `go run ./cmd/api`.

## D1

```bash
npx wrangler d1 create inkuby-portal
npx wrangler d1 execute inkuby-portal --remote --file=./schema.sql
```

Copia `database_id` a `D1_DATABASE_ID` y usa un API token con permiso de D1 para `D1_API_TOKEN`.

## R2

Bucket `inkuby-media`. Crea un token de R2 (Object Read & Write) y exporta
`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` y `R2_ACCOUNT_ID`.

## Cloudflare Containers

Requiere plan Workers de pago y la función *Containers* habilitada en la cuenta. El despliegue se
hará con `wrangler` apuntando a la imagen del `Dockerfile`; queda pendiente de habilitar en el panel.

## Panel (Next.js)

- `/panel` — acceso con enlace mágico y lista de proyectos del cliente.
- `/panel/nuevo` — ficha del proyecto (título, resumen, sector, país, categoría, caps, retorno, plazo, ticket).
- `/panel/admin` — revisión del equipo: token de administración, cola por estado, publicar y
  devolver a borrador.
- `/panel/proyecto/[id]` — documentos (brochure, vídeo, imagen), estado, edición de la ficha y pago
  del listing fee. Al volver de NOWPayments (`?pago=ok`) refresca el estado cada 5 s hasta que el
  webhook lo confirma.

El panel apunta al API con `NEXT_PUBLIC_PORTAL_API`; en desarrollo cae a `http://localhost:8099`. Si la
variable no está definida al construir, `/panel` muestra «Panel en preparación» en vez de fallar.

Flujo local completo:

```bash
# terminal 1
cd backend && MASTER_KEY=$(openssl rand -base64 32) ADMIN_TOKEN=dev PORT=8099 \
  PUBLIC_URL=http://localhost:8099 PANEL_URL=http://localhost:3000/panel go run ./cmd/api

# terminal 2
NEXT_PUBLIC_PORTAL_API=http://localhost:8099 npm run dev
```

## Pruebas

```bash
go test ./...
```
