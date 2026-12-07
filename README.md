# inkuby — sitio web

Sitio de inkuby: incubadora de proyectos con smart wallet, inkuby Quant, comercialización de proyectos y cobro del listing fee en cripto con NOWPayments. La identidad visual (petróleo y lima, tipografía Urbanist) sale del archivo de diseño `square-us-es.pen`.

Publicado en **https://se-pay.pages.dev** (Cloudflare Pages).

## Estructura

```
contracts/                 Contratos de las Safes (SignerGuard, DelayedRecovery) y sus pruebas
se-pay-landing/            Sitio generado (HTML estático listo para publicar)
  assets/styles.css        Estilos compartidos
  assets/app.js            Scripts compartidos (generado)
  assets/projects.js       Catálogo de proyectos (se edita a mano)
  assets/img/              Imágenes de proyectos y tarjeta
se-pay-landing-src/        Generador del sitio
  build.py                 Regenera todas las páginas del sitio
  *_body.html              Contenido de cada página
  *.js, *.css              Scripts y estilos que build.py combina
  inkuby/                  Identidad inkuby: estilos, portada, presentar proyecto, filantropía y scripts
  cloudflare/              Configuración de Cloudflare Pages
    wrangler.toml          Proyecto y almacenamiento KV
    functions/api/lead.js  Función que guarda los registros del formulario
    functions/api/listing/ Solicitud y estado del pago del listing fee
    functions/api/nowpayments/ipn.js  Webhook IPN de NOWPayments
    lib/listing.js         Lógica compartida del cobro (firma IPN, estados)
    test/                  Pruebas del cobro (node --test)
    exportar_registros.py  Descarga los registros a registros.csv
```

## Regenerar el sitio

```bash
cd se-pay-landing-src
python3 build.py
```

Para agregar o editar un proyecto, modifica `se-pay-landing/assets/projects.js` (no se regenera con `build.py`).

## Publicar en Cloudflare Pages

Desde una carpeta temporal con `wrangler.toml`, `functions/`, `lib/` y el sitio copiado en `public/`:

```bash
npx wrangler pages deploy --branch=main
```

`functions/_middleware.js` redirige todo `http://` a `https://` (301) y agrega HSTS. Si usas un dominio propio, activa también **SSL/TLS → Edge Certificates → Always Use HTTPS** en Cloudflare.

## Cobro del listing fee (NOWPayments)

`presentar-proyecto.html` recoge la solicitud, la muestra para revisión y abre una factura de NOWPayments por **US$15.000** (el cliente elige la criptomoneda). El webhook IPN verifica la firma `x-nowpayments-sig` (HMAC-SHA512) y marca la solicitud como pagada solo con estado `confirmed` o `finished`, en USD y por el importe completo.

1. En NOWPayments: crea la clave de API y el secreto IPN (Settings → Payments), y agrega la wallet de cobro.
2. En Cloudflare Pages → Settings → Variables and Secrets agrega como **secretos**:
   - `NOWPAYMENTS_API_KEY`
   - `NOWPAYMENTS_IPN_SECRET`
3. Opcionales: `SITE_URL` (dominio público), `NOWPAYMENTS_SANDBOX=true` para probar con api-sandbox, `LISTING_FEE_USD` (por defecto 15000).
4. La URL del IPN se envía en cada factura: `https://<tu-dominio>/api/nowpayments/ipn`.

Las solicitudes se guardan en KV con la clave `listing:<id>` (binding `LISTINGS` si existe; si no, `LEADS`). Nunca subas las claves al repositorio.

```bash
node --test se-pay-landing-src/cloudflare/test/listing.test.mjs
```

## Registros del formulario

Los registros se guardan en Workers KV (`se-pay-leads`). Para descargarlos:

```bash
cd se-pay-landing-src/cloudflare
python3 exportar_registros.py
```

`registros.csv` contiene datos personales y está excluido del repositorio.

## Aviso

Los proyectos, cifras y actividad que muestra el sitio son ilustrativos. Participar en proyectos tokenizados y en trading de criptoactivos es de alto riesgo.
