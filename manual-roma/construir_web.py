"""Genera manual-roma.html (una sola página) a partir de los Markdown del manual.

Uso:  pip install markdown  &&  python manual-roma/construir_web.py
"""
import base64
import html
import pathlib
import re

import markdown

BASE = pathlib.Path(__file__).resolve().parent
CAP = sorted((BASE / "capitulos").glob("*.md"))
APE = sorted((BASE / "apendices").glob("*.md"))

PARTES = [
    ("Marco general", [1]),
    ("Historia por épocas", [2, 3, 4, 5, 6, 7]),
    ("Estado, derecho y guerra", [8, 9, 10, 11]),
    ("Sociedad", [12, 13, 14, 15, 16, 17]),
    ("Vida cotidiana", [18, 19, 20, 21, 22, 23, 24]),
    ("Economía y comunicaciones", [25, 26]),
    ("Religión y pensamiento", [27, 28, 29]),
    ("Cultura", [30, 31, 32]),
]
ATAJOS = [("Historia", "c02"), ("Estado", "c08"), ("Sociedad", "c12"), ("Vida cotidiana", "c18"),
          ("Economía", "c25"), ("Religión", "c27"), ("Cultura", "c30"), ("Apéndices", "apA"), ("Índice", "indice")]


def ident(stem):
    m = re.match(r"(\d\d)-", stem)
    if m:
        return "c" + m.group(1)
    m = re.match(r"([A-F])-", stem)
    return "ap" + m.group(1) if m else "indice"


def enlaces(texto):
    def rep(m):
        destino = m.group(1)
        return "](#" + ident(pathlib.Path(destino).stem) + ")"
    return re.sub(r"\]\(((?:\.\./)?(?:capitulos/|apendices/)?[\w-]+\.md)\)", rep, texto)


def convertir(path):
    lineas = path.read_text(encoding="utf-8").splitlines()
    titulo = lineas[0].lstrip("# ").strip()
    cuerpo = [l for l in lineas[1:] if not l.startswith("[←") and not l.startswith("[Índice") and not l.startswith("[← Índice")]
    h = markdown.markdown(enlaces("\n".join(cuerpo)), extensions=["tables", "sane_lists", "md_in_html"])
    h = re.sub(r"<(/?)h([2-4])>", lambda m: f"<{m.group(1)}h{int(m.group(2)) + 1}>", h)
    h = h.replace("<table>", '<div class="scroll"><table>').replace("</table>", "</table></div>")
    h = re.sub(r'<a href="(https?://[^"]+)">', r'<a href="\1" rel="noopener">', h)
    h = re.sub(r'src="\.\./img/([\w.-]+\.svg)"', lambda m: 'src="data:image/svg+xml;base64,' + base64.b64encode((BASE / "img" / m.group(1)).read_bytes()).decode() + '"', h)
    h = h.replace('src="../img/arte/', 'src="img/arte/')
    return titulo, h


secciones, titulos = [], {}
for p in CAP + APE:
    t, h = convertir(p)
    i = ident(p.stem)
    titulos[i] = t
    num, nombre = (t.split(". ", 1) + [""])[:2] if i.startswith("c") else (t.split(". ", 1)[0].replace("Apéndice ", ""), t.split(". ", 1)[1])
    secciones.append(
        f'<section class="cap" id="{i}"><header><span class="num">{html.escape(num)}</span>'
        f'<h2>{html.escape(nombre)}</h2></header>{h}<p class="arriba"><a href="#indice">Volver al índice</a></p></section>'
    )

indice = []
for parte, nums in PARTES:
    items = "".join(f'<li><a href="#c{n:02d}">{html.escape(titulos[f"c{n:02d}"])}</a></li>' for n in nums)
    indice.append(f"<div><h3>{parte}</h3><ol>{items}</ol></div>")
items = "".join(f'<li><a href="#{i}">{html.escape(titulos[i])}</a></li>' for i in titulos if i.startswith("ap"))
indice.append(f"<div><h3>Apéndices</h3><ul>{items}</ul></div>")

plantilla = (BASE / "web_plantilla.html").read_text(encoding="utf-8")
salida = (plantilla
          .replace("@@ATAJOS@@", "".join(f'<a href="#{d}">{n}</a>' for n, d in ATAJOS))
          .replace("@@INDICE@@", "".join(indice))
          .replace("@@CONTENIDO@@", "\n".join(secciones)))
(BASE / "manual-roma.html").write_text(salida, encoding="utf-8")
print("manual-roma.html:", len(salida.encode()) // 1024, "KB")
