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
  clean-junk.mjs                 borra archivos AppleDouble (._*) antes de construir
test/listing.test.mjs            pruebas del cobro del listing fee
```

## Pricing & Project Economics

Página `/pricing` (enlazada en el menú Programa y en el footer) con:

- Tarjetas Starter/Growth/Enterprise ($10.000/$15.000/$20.000) y rangos sin solapamiento.
- Categorías de proyecto con porcentaje configurable; sin porcentaje aprobado muestran
  «Tarifa personalizada».
- Infraestructura operativa incluida en cuatro grupos.
- **Project Economics Simulator**: slider $1M–$20M, capital a levantar y desglose en vivo
  (fee, comisión, costo total, capital neto), con aritmética en centavos compartida entre
  cliente y servidor.
- Configuración administrable en `/panel/admin/pricing` (tramos, porcentajes, condiciones del
  fee y seguro del Vault) con audit log.
- **Rentabilidad interna** en `/panel/admin/profitability`: costos por servicio, costos por
  proyecto, comisión con override y margen bruto. Solo administración.

Migraciones: `db/migrations` (0001 a 0005) con `node tools/db-migrate.mjs`.

## Subida de proyectos

Formulario **multi-paso** en `/panel/nuevo` (categoría → negocio y retorno → datos → revisión) con borrador en
`localStorage` para no perder lo avanzado al cerrar o recargar.

Categorías cerradas: **Real Estate**, **Productos digitales** y **Productos financieros**.

Reglas de elegibilidad (validadas en el cliente y en la API):

| Regla | Resultado |
|---|---|
| Categoría fuera de las tres | `422 categoria_no_permitida` |
| Interés anual menor al **20 %** | `422 retorno_minimo` |
| Restaurante o comida rápida no declarado como cadena (≥ 2 locales) | `422 comida_sin_cadena` |

**Real Estate**: comisión de Inkuby del **5 % sobre el capital desembolsado**, con liberación por
**2 o 4 etapas** que deben sumar 100 % (`422 etapas_invalidas` si no). El capital recaudado se
envía al vault del proyecto o por pay-out internacional. El porcentaje de Inkuby es la misma
comisión (no hay cargos paralelos).

**Material de marketing**: brochure PDF, vídeo profesional, logo, banner e imagen de portada;
todos se guardan cifrados en R2 y se muestran en la ficha pública.

**Registro** (`/registro`): alta en 3 pasos para **persona o empresa** con datos internacionales
(documento/fiscal, dirección, ciudad, código postal, teléfono) y contacto por correo, **WhatsApp**
y **Telegram**. Se guarda en la tabla `registrations`.

## Docker

```bash
cp docker.env.example .env    # define MASTER_KEY, SESSION_SECRET, ADMIN_TOKEN
./tools/docker-up.sh          # app (front + API) + PostgreSQL + migraciones
# app → http://localhost:3000   logs → docker compose -f $TMPDIR/inkuby-docker/docker-compose.yml logs -f app
```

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
| `RESEND_API_KEY` | envío del enlace mágico del panel (dominio inkuby.com verificado) |
| `EMAIL_FROM` | remitente del correo (`inkuby <hola@inkuby.com>`) |
| `OKX_API_KEY` / `OKX_API_SECRET` / `OKX_API_PASSPHRASE` | lectura de tesorería |
| `OKX_INST_TYPE` | `SWAP` (por defecto) o `SPOT` |

El binding KV `LEADS` (`wrangler.jsonc`) apunta al mismo namespace que usaba la versión anterior.

## Cobro del listing fee (NOWPayments)

`/presentar-proyecto` recoge la solicitud, la muestra para revisión y abre una factura de NOWPayments
por **US$15.000** (el cliente elige la criptomoneda). El webhook IPN verifica la firma
`x-nowpayments-sig` (HMAC-SHA512) y marca la solicitud como pagada solo con estado `confirmed` o
`finished`, en USD y por el importe completo. Las solicitudes se guardan en KV con la clave
`listing:<id>` (binding `LISTINGS` si existe; si no, `LEADS`). Nunca subas las claves al repositorio.

## Aviso

Los proyectos, cifras y actividad que muestra el sitio son ilustrativos. Participar en proyectos
tokenizados y en trading de criptoactivos es de alto riesgo.
