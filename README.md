# INKUBY — sitio web

Sitio de INKUBY: banca de proyectos tokenizados en Avalanche, SE Quant, la red Vox Populi y crédito con la tarjeta INKUBY.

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
  incubadora.html          Portada (index.html): landing de la incubadora, página independiente con su propio CSS
  inkuby.css, inkuby.js    Estilos y scripts de las páginas nuevas (catálogo, ficha de proyecto con calculadora, marketing)
  nx_*_body.html           Contenido de las páginas nuevas (proyectos.html, proyecto.html, marketing.html)
  *_body.html              Contenido de cada página
  *.js, *.css              Scripts y estilos que build.py combina
  cloudflare/              Configuración de Cloudflare Pages
    wrangler.toml          Proyecto y almacenamiento KV del formulario
    functions/api/lead.js  Función que guarda los registros del formulario
    exportar_registros.py  Descarga los registros a registros.csv
```

## Regenerar el sitio

```bash
cd se-pay-landing-src
python3 build.py
```

La portada `index.html` se copia tal cual desde `incubadora.html` (diseño de Pencil, nodo S0rXl); sus imágenes están en `se-pay-landing/assets/img/inicio/`. `plataforma.html` es la portada completa de la plataforma (nodo a8QVw, cuerpo en `nx_plataforma_body.html`); la antigua portada oscura de la banca de proyectos se conserva como `plataforma-clasica.html`.

Para agregar o editar un proyecto, modifica `se-pay-landing/assets/projects.js` (no se regenera con `build.py`).

## Publicar en Cloudflare Pages

Desde una carpeta temporal con `wrangler.toml`, `functions/` y el sitio copiado en `public/`:

```bash
npx wrangler pages deploy --branch=main
```

`functions/_middleware.js` redirige todo `http://` a `https://` (301) y agrega HSTS. Si usas un dominio propio, activa también **SSL/TLS → Edge Certificates → Always Use HTTPS** en Cloudflare.

## Registros del formulario

Los registros se guardan en Workers KV (`se-pay-leads`). Para descargarlos:

```bash
cd se-pay-landing-src/cloudflare
python3 exportar_registros.py
```

`registros.csv` contiene datos personales y está excluido del repositorio.

## Aviso

Los proyectos, cifras y actividad que muestra el sitio son ilustrativos. Participar en proyectos tokenizados y en trading de criptoactivos es de alto riesgo.
