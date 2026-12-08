# inkuby en Next.js

Migración del sitio estático de `se-pay-landing/` a **Next.js 15 (App Router)**, desplegado en
**Cloudflare** con [OpenNext](https://opennext.js.org/cloudflare).

## Estructura

```
app/
  layout.jsx              shell: <head>, fuentes, CSS, Defs, Nav, Footer, Community, Toast y scripts
  page.jsx                Inicio
  <ruta>/page.jsx         Proyectos, Tecnología, Negocio, Crédito, Remesas, Trading, Tesorería,
                          Red, Vox Populi, Safe, Filantropía, Presentar/Lanzar proyecto, Registro…
  api/lead                POST  guarda el registro del formulario en KV (LEADS)
  api/listing/checkout    POST  solicitud + factura NOWPayments del listing fee
  api/listing/status      GET   estado del pago por id
  api/nowpayments/ipn     POST  webhook IPN firmado (HMAC-SHA512)
  api/tesoreria           GET   lectura pública de OKX
components/               Defs, Nav, Footer, Community, Toast
lib/                      listing (cobro), cf (bindings), nav-data
public/assets/            estilos, scripts, imágenes y datos del sitio original
tools/html2jsx.py         conversor HTML → JSX usado para traer las páginas
middleware.js             http → https
next.config.mjs           redirecciones *.html → ruta limpia y cabecera HSTS
wrangler.jsonc            Worker, assets y binding KV
```

## Scripts

```bash
npm run dev        # http://localhost:3000
npm run build      # build de Next
npm start          # sirve el build
npm run cf:build   # build para Cloudflare (.open-next/)
npm run cf:deploy  # build + deploy del Worker
```

## Comportamiento del sitio actual

El markup de las 18 páginas está convertido a JSX, pero la interactividad (simuladores, agente,
slider de inversionistas, formularios, terminal Quant) sigue en `public/assets/app.js` y
`public/assets/projects.js`, cargados con `next/script` igual que en el sitio original. Por eso los
enlaces de la navegación son `<a>` (recarga completa): al cambiar a `next/link` hay que portar antes
esos comportamientos a componentes cliente.

Siguiente paso recomendado: portar por partes — slider de inversionistas, calculadoras, agente,
formularios y terminal — y entonces cambiar la navegación a `next/link`.

## Variables y secretos (Cloudflare)

| Nombre | Uso |
|---|---|
| `NOWPAYMENTS_API_KEY` | crear la factura del listing fee |
| `NOWPAYMENTS_IPN_SECRET` | verificar la firma del webhook |
| `SITE_URL` | base de las URLs de retorno e IPN |
| `LISTING_FEE_USD` | importe (15.000 por defecto) |
| `NOWPAYMENTS_SANDBOX` | `true` para api-sandbox |
| `OKX_API_KEY` / `OKX_API_SECRET` / `OKX_API_PASSPHRASE` | lectura de tesorería |
| `OKX_INST_TYPE` | `SWAP` (por defecto) o `SPOT` |

El binding KV `LEADS` está en `wrangler.jsonc` (mismo namespace que la versión Pages).
