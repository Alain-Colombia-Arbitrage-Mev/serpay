# inkuby — sitio web (Next.js)

Sitio de inkuby: incubadora de proyectos con smart wallet, inkuby Quant, comercialización de
proyectos y cobro del listing fee en cripto con NOWPayments. La identidad visual (petróleo y lima,
tipografía Urbanist) sale del archivo de diseño `square-us-es.pen`.

Aplicación **Next.js 15 (App Router)** desplegada en **Cloudflare** con
[OpenNext](https://opennext.js.org/cloudflare):
**https://inkuby.com** (Worker `se-pay-next`). `www.inkuby.com` responde 301 al dominio sin `www`,
y `https://se-pay-next.guardcolombia.workers.dev` queda como URL de previsualización.

## Estructura

```
app/
  layout.jsx                     shell: <head>, fuentes, CSS, Defs, Nav, Footer y caja flotante
  page.jsx                       Inicio
  <ruta>/page.jsx                Proyectos, Tecnología, Negocio, Crédito, Remesas, Trading,
                                 Tesorería, Red, Vox Populi, Safe, Filantropía, Presentar/Lanzar
                                 proyecto, Registro, Economía de las apps, Proyecto
  api/lead                       POST  guarda el registro del formulario en KV (LEADS)
  api/listing/checkout           POST  solicitud + factura NOWPayments del listing fee
  api/listing/status             GET   estado del pago por id
  api/nowpayments/ipn            POST  webhook IPN firmado (HMAC-SHA512)
  api/tesoreria                  GET   lectura pública de OKX
components/                      Defs, Nav, Footer, Community, InvestorsFloat
lib/                             listing (cobro), cf (bindings), nav-data
public/assets/                   estilos, scripts, imágenes, investors.json y retratos del slider
tools/
  cf-deploy.sh                   build OpenNext + deploy desde una copia en APFS (ver abajo)
  exportar_registros.py          descarga los registros del formulario a registros.csv
  clean-junk.mjs                 borra archivos AppleDouble (._*) antes de construir
backend/                         API del portal de clientes en Go (contenedor)
  cmd/api                        arranque del servicio HTTP
  internal/                      config, crypto (cifrado en reposo), media (R2), store (D1), api, payments
  Dockerfile                     imagen del contenedor
  schema.sql                     tablas D1 (proyectos y archivos)
  docker-compose.yml             desarrollo local con MinIO
contracts/                       Contratos de las Safes (SignerGuard, DelayedRecovery) y pruebas
test/listing.test.mjs            pruebas del cobro del listing fee
```

## Probar el portal en local

```bash
./tools/dev-portal.sh
```

Levanta la API en `:8099` y el sitio en `:3000`, genera `.env.local` con la clave maestra y el token
de administración (no se sube), y muestra el enlace mágico en la terminal. Panel en
<http://localhost:3000/panel>, revisión del equipo en </panel/admin>.

## Portal de clientes

En construcción: panel para que un cliente suba su proyecto (ficha, brochure PDF y vídeos), pague el
listing fee con NOWPayments y quede publicado con categorías y ranking. El diseño completo está en
[backend/README.md](backend/README.md).

- **Almacenamiento**: Cloudflare R2 (`inkuby-media`), cifrado en reposo con AES-256-GCM y claves por
  proyecto envueltas con una clave maestra.
- **Datos**: Cloudflare D1 (`schema.sql`), acceso por la API HTTP desde el contenedor.
- **API**: Go 1.26 + contenedor (Dockerfile) para Cloudflare Containers.
- **Pagos**: NOWPayments (factura + webhook firmado), igual que el flujo actual de `presentar-proyecto`.
- **Catálogo**: `/proyectos` tiene filtros de categoría (**Recomendado**, **Alto rendimiento**, Energía,
  Logística, Agro, Inmobiliario, Tecnología, Impacto) y ordena por afinidad (`score`). Los proyectos
  publicados desde el portal compiten en los mismos filtros y abren en `/oportunidad/<id>`.

Estado actual:

| Pieza | Estado |
|---|---|
| API Go (proyectos, archivos cifrados, cobro) | Hecha y probada en local |
| Cifrado + subida/descarga (R2 o disco) | Verificado de punta a punta con un PDF |
| Enlace mágico por email y sesión | Hecho (envío real con Resend pendiente de clave) |
| Panel `/panel` (login, alta, documentos, pago) | Hecho y probado en local |
| Wallet (firma EIP-191) | Hecha y probada |
| Despliegue del contenedor | Pendiente de habilitar Containers |

Despliegue del API: `./tools/deploy-api.sh` (ver [backend/deploy/README.md](backend/deploy/README.md)).
Ya está validado el Worker con contenedor y la imagen; falta que el token de Cloudflare tenga
**Containers · Edit** (y R2/D1 · Edit). Sin ese permiso el deploy responde
`You need 'containers:write'`.

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de Next
npm start          # sirve el build
node --test test/listing.test.mjs   # pruebas del cobro
tools/cf-deploy.sh # build OpenNext + wrangler deploy
```

## Tarjeta flotante de inversionistas

Abajo a la izquierda: entra deslizándose a los ~2,5 s, se queda 7 s, sale y vuelve a los ~5,5 s con
otro aporte. Muestra retrato con bandera, `Nombre · País`, `Importe · Proyecto` y fecha.

- Controles: `‹ Pausar ›` para moverse por los perfiles y `×` (o `Esc`) para desactivarla en la sesión.
- Se detiene mientras el cursor o el foco están sobre la tarjeta y con la pestaña en segundo plano.
- En móvil se coloca por encima de la burbuja de comunidad, que no se mueve.
- No aparece en las páginas con formulario (`/registro`, `/presentar-proyecto`).

Los datos salen de `public/assets/investors.json`; si está vacío rota los 50 perfiles del diseño
(`square-us-es.pen`, nodos `hCN1S` y `OL8j0`). Al publicar aportes reales basta con llenar ese JSON:
las fotos y banderas admiten URL o emoji.

## Estilos y Tailwind

El sitio usa su propia hoja de estilos (`public/assets/styles.css`, clases `ik-*`) y además tiene
**Tailwind CSS v4** disponible para lo nuevo.

- Se carga en `app/tailwind.css` **sin preflight**, para no tocar el reset ni los estilos existentes.
- Tokens de marca listos para usar: `bg-petrol`, `text-lime`, `bg-paper`, `text-muted`, `border-line`,
  `font-sans`, `font-mono`, `rounded-card`, `shadow-card` (definidos en `@theme`).
- Las utilidades conviven con las clases actuales; la migración puede hacerse componente a componente
  sin romper nada.

## Dominio

`inkuby.com` y `www.inkuby.com` son *custom domains* del Worker (definidos en `wrangler.jsonc`), con
DNS y certificado gestionados por Cloudflare; la zona `inkuby.com` está en la misma cuenta. Al
desplegar, `wrangler` crea el registro y el certificado. Si otro proyecto (por ejemplo el Pages
anterior) tiene tomado el hostname, hay que liberarlo antes.

## Despliegue en Cloudflare

```bash
tools/cf-deploy.sh                 # build + deploy
SKIP_BUILD=1 tools/cf-deploy.sh    # solo deploy del último build
```

El build se hace en `$TMPDIR/inkuby-next-build` porque el repositorio puede vivir en un volumen
exFAT: macOS crea archivos AppleDouble (`._*`) que rompen el bundle de OpenNext.

Secretos del Worker (`wrangler secret put <NOMBRE> --config wrangler.jsonc`):

| Nombre | Uso |
|---|---|
| `NOWPAYMENTS_API_KEY` | crear la factura del listing fee |
| `NOWPAYMENTS_IPN_SECRET` | verificar la firma del webhook |
| `SITE_URL` | base de las URLs de retorno e IPN |
| `LISTING_FEE_USD` | importe (15.000 por defecto) |
| `NOWPAYMENTS_SANDBOX` | `true` para api-sandbox |
| `OKX_API_KEY` / `OKX_API_SECRET` / `OKX_API_PASSPHRASE` | lectura de tesorería |
| `OKX_INST_TYPE` | `SWAP` (por defecto) o `SPOT` |

El binding KV `LEADS` (`wrangler.jsonc`) apunta al mismo namespace que usaba la versión anterior.

## Cobro del listing fee (NOWPayments)

`/presentar-proyecto` recoge la solicitud, la muestra para revisión y abre una factura de NOWPayments
por **US$15.000** (el cliente elige la criptomoneda). El webhook IPN verifica la firma
`x-nowpayments-sig` (HMAC-SHA512) y marca la solicitud como pagada solo con estado `confirmed` o
`finished`, en USD y por el importe completo. Las solicitudes se guardan en KV con la clave
`listing:<id>` (binding `LISTINGS` si existe; si no, `LEADS`). Nunca subas las claves al repositorio.

## Registros del formulario

```bash
python3 tools/exportar_registros.py
```

`registros.csv` contiene datos personales y está excluido del repositorio.

## Contratos

`contracts/` contiene los contratos de las Safes y sus pruebas (ver `contracts/README.md` si existe).
No forman parte del despliegue del sitio.

## Aviso

Los proyectos, cifras y actividad que muestra el sitio son ilustrativos. Participar en proyectos
tokenizados y en trading de criptoactivos es de alto riesgo.
