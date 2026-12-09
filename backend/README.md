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

- **Cifrado en reposo**: cada proyecto tiene una clave de datos AES-256; se guarda *envuelta* con la
  clave maestra (`MASTER_KEY`, 32 bytes en base64). Los archivos se cifran en bloques de 1 MiB con
  AES-256-GCM y un AAD que liga el archivo a su proyecto (`proyecto:archivo`). En R2 solo hay
  ciphertext; la descarga se descifra en streaming desde la API.
- **Persistencia**: D1 por su API HTTP (el contenedor no tiene binding nativo). Sin D1 configurado
  cae a memoria, útil para desarrollo.
- **Pagos**: la factura se crea con la API de NOWPayments y el webhook se valida con
  HMAC-SHA512 sobre el JSON con claves ordenadas.

## Endpoints

| Método | Ruta | Quién | Qué hace |
|---|---|---|---|
| GET | `/health` | público | estado del servicio |
| GET | `/api/categories` | público | categorías del catálogo |
| GET | `/api/projects?status=&category=&limit=` | público | proyectos (por defecto publicados) |
| GET | `/api/projects/{id}` | público | ficha del proyecto |
| POST | `/api/projects` | admin | crea un borrador y su clave de datos |
| PATCH | `/api/projects/{id}` | admin | actualiza la ficha |
| POST | `/api/projects/{id}/files` | admin | sube y cifra brochure/vídeo/imagen |
| GET | `/api/files/{id}` | público si está publicado | descarga descifrada |
| POST | `/api/projects/{id}/checkout` | público | factura NOWPayments del listing fee |
| POST | `/api/payments/ipn` | NOWPayments | webhook firmado |

Las rutas de administración piden el header `X-Admin-Token`. La autenticación de clientes
(enlace mágico por email + wallet) llega en la siguiente iteración y sustituirá ese token en el panel.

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

## Pruebas

```bash
go test ./...
```
