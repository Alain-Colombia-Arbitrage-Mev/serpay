#!/usr/bin/env python3
"""Genera las imagenes y los datos del slider de inversionistas para inkuby.

Fuente: la seccion "Slider inferior" del diseno square-us-es.pen
(nodos hCN1S = 50 tarjetas y OL8j0 = vista animada), volcada a cards.json.
Produce:
  se-pay-landing/assets/img/comunidad/retratos/<slug>.webp   (160x160)
  se-pay-landing/assets/img/comunidad/banderas/<cc>.webp     (64x64)
  se-pay-landing-src/inkuby/investors_demo.js                (datos del slider)

Uso: python3 tools/make_inversionistas.py /ruta/cards.json
"""
import json, os, re, sys, unicodedata, urllib.request, io
from PIL import Image

SP = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
SITE = os.path.join(SP, "..", "se-pay-landing") + "/"
DESIGN = "/Volumes/KINGSTON/images/inkuby-comunidad/"
OUT_IMG = os.path.join(SITE, "assets/img/comunidad")

FLAGS = {"co": "co", "uy": "uy", "ar": "ar", "ec": "ec", "br": "br", "pe": "pe",
         "cr": "cr", "es": "es", "cl": "cl", "mexico-bandera-903": "mx"}


def slug(txt):
    t = unicodedata.normalize("NFKD", txt).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def square(im, size, top=0.12):
    w, h = im.size
    s = min(w, h)
    left = (w - s) // 2
    top_px = int(max(0, min(h - s, (h - s) * (0.5 + top))))
    return im.crop((left, top_px, left + s, top_px + s)).resize((size, size), Image.LANCZOS)


def fetch(url, size=320):
    url = re.sub(r"w=\d+", "w=%d" % size, url)
    url += "&h=%d&fit=crop&crop=faces" % size
    req = urllib.request.Request(url, headers={"User-Agent": "inkuby-build/1.0"})
    with urllib.request.urlopen(req, timeout=45) as r:
        return Image.open(io.BytesIO(r.read())).convert("RGB")


def main(cards_path):
    cards = json.load(open(cards_path))
    os.makedirs(os.path.join(OUT_IMG, "retratos"), exist_ok=True)
    os.makedirs(os.path.join(OUT_IMG, "banderas"), exist_ok=True)

    flags = {}
    for f in set(c["flag"].split("/")[-1] for c in cards):
        cc = next(v for k, v in FLAGS.items() if f.startswith(k))
        is_bandera = f != "mexico-bandera-903.png"
        path = DESIGN + ("banderas-slider/" + f if is_bandera else f)
        im = Image.open(path).convert("RGB")
        im.resize((64, 64), Image.LANCZOS).save(
            os.path.join(OUT_IMG, "banderas", cc + ".webp"), "WEBP", quality=88, method=6)
        flags[f] = "assets/img/comunidad/banderas/%s.webp" % cc

    seen, out = {}, []
    for c in cards:
        name, country = c["name"].split(" \u00b7 ")
        s = slug(name)
        seen[s] = seen.get(s, 0) + 1
        if seen[s] > 1:
            s += "-%d" % seen[s]
        rel = "assets/img/comunidad/retratos/%s.webp" % s
        src = c["photo"]
        if src.startswith("images/"):
            im = Image.open(DESIGN + src.replace("images/inkuby-comunidad/", "")).convert("RGB")
        else:
            im = fetch(src)
        square(im, 160).save(os.path.join(SITE, rel), "WEBP", quality=82, method=6)

        amount, project = c["sub"].replace("US$", "").split(" \u00b7 ")
        date = c["meta"].split("\u00b7")[0].strip()
        out.append({"name": name, "country": country, "amount": int(amount.replace(".", "")),
                    "project": project, "at": date, "photo": rel,
                    "flag": flags[c["flag"].split("/")[-1]]})

    js = ("/* Perfiles ilustrativos del diseno square-us-es.pen (slider inferior).\n"
          "   Generado por tools/make_inversionistas.py: no editar a mano. */\n"
          "const INV_DEMO=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    open(os.path.join(SP, "inkuby/investors_demo.js"), "w").write(js)
    total = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(OUT_IMG) for f in fs)
    print("%d tarjetas - %.0f KB de imagenes - %d banderas" % (len(out), total / 1024, len(flags)))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "/tmp/cards.json")
