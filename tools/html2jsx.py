#!/usr/bin/env python3
"""Convierte el HTML del sitio inkuby (generado por build.py) a JSX para Next.js.

Uso:
  python3 tools/html2jsx.py <archivo.html> --route /proyectos --out app/proyectos/page.jsx
  python3 tools/html2jsx.py <archivo.html> --part main        # imprime el JSX de <main>
  python3 tools/html2jsx.py <archivo.html> --part body        # imprime todo el <body>

Reglas: atributos a camelCase, style="..." a objetos, texto con llaves/espacios
delicados como {"..."}, enlaces *.html a rutas limpias y assets/ a /assets/.
"""
import argparse, html, json, os, re, sys
from html.parser import HTMLParser

VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}

ATTR = {
    'class':'className','for':'htmlFor','tabindex':'tabIndex','readonly':'readOnly',
    'maxlength':'maxLength','minlength':'minLength','colspan':'colSpan','rowspan':'rowSpan',
    'autocomplete':'autoComplete','autofocus':'autoFocus','novalidate':'noValidate',
    'enctype':'encType','accept-charset':'acceptCharset','contenteditable':'contentEditable',
    'spellcheck':'spellCheck','crossorigin':'crossOrigin','referrerpolicy':'referrerPolicy',
    'allowfullscreen':'allowFullScreen','srcset':'srcSet','usemap':'useMap','frameborder':'frameBorder',
    'datetime':'dateTime','step':'step','inputmode':'inputMode','enterkeyhint':'enterKeyHint',
    'itemprop':'itemProp','itemscope':'itemScope','itemtype':'itemType','accesskey':'accessKey',
}

SVG_ATTR = {
    'stroke-width':'strokeWidth','stroke-linecap':'strokeLinecap','stroke-linejoin':'strokeLinejoin',
    'stroke-dasharray':'strokeDasharray','stroke-dashoffset':'strokeDashoffset','stroke-miterlimit':'strokeMiterlimit',
    'stroke-opacity':'strokeOpacity','fill-rule':'fillRule','fill-opacity':'fillOpacity',
    'clip-rule':'clipRule','clip-path':'clipPath','stop-color':'stopColor','stop-opacity':'stopOpacity',
    'text-anchor':'textAnchor','font-size':'fontSize','font-weight':'fontWeight','font-family':'fontFamily',
    'font-style':'fontStyle','letter-spacing':'letterSpacing','dominant-baseline':'dominantBaseline',
    'shape-rendering':'shapeRendering','color-interpolation-filters':'colorInterpolationFilters',
    'xlink:href':'href','xmlns:xlink':'xmlnsXlink','vector-effect':'vectorEffect',
    'marker-start':'markerStart','marker-end':'markerEnd','paint-order':'paintOrder',
}

CASE = {'viewbox':'viewBox','preserveaspectratio':'preserveAspectRatio','gradienttransform':'gradientTransform',
        'gradientunits':'gradientUnits','patternunits':'patternUnits','patterncontentunits':'patternContentUnits',
        'markerwidth':'markerWidth','markerheight':'markerHeight','refx':'refX','refy':'refY','basefrequency':'baseFrequency',
        'numoctaves':'numOctaves','stddeviation':'stdDeviation','spreadmethod':'spreadMethod'}

BOOL_ATTR = {'hidden','disabled','required','selected','checked','multiple','readonly','novalidate',
             'autofocus','inert','open','controls','loop','muted','playsinline','download','reversed'}

UNITLESS = {'opacity','zIndex','fontWeight','lineHeight','flex','flexGrow','flexShrink','order','zoom','columnCount','fillOpacity','strokeWidth'}

def camel(prop):
    if prop.startswith('--'):
        return None
    p = prop.strip()
    if '-' in p:
        head, *rest = p.split('-')
        return head + ''.join(w[:1].upper()+w[1:] for w in rest)
    return p

def style_to_obj(css):
    out = []
    for decl in [d for d in css.split(';') if d.strip()]:
        if ':' not in decl:
            continue
        k, v = decl.split(':', 1)
        k, v = k.strip(), v.strip()
        if k.startswith('--'):
            out.append("'%s': %s" % (k, json.dumps(v)))
            continue
        key = camel(k)
        num = re.fullmatch(r'-?\d+(\.\d+)?', v)
        val = v if not (num and key in UNITLESS) else v
        out.append('%s: %s' % (key, json.dumps(val)))
    return '{{%s}}' % ', '.join(out)

def rewrite_url(u):
    if re.match(r'^(https?:|mailto:|tel:|#|data:|//)', u):
        return u
    if u.startswith('assets/'):
        return '/' + u
    m = re.fullmatch(r'(index)\.html(#.*)?', u)
    if m:
        return '/' + (m.group(2) or '')
    m = re.fullmatch(r'([a-z0-9\-]+)\.html(#.*)?', u)
    if m:
        return '/' + m.group(1) + (m.group(2) or '')
    return u

class Node:
    __slots__ = ('tag','attrs','children','parent')
    def __init__(self, tag, attrs=None, parent=None):
        self.tag, self.attrs, self.children, self.parent = tag, attrs or [], [], parent

class Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root'); self.stack=[self.root]; self.warnings=[]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.stack[-1])
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, attrs, self.stack[-1]))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        for i in range(len(self.stack)-1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return
        self.warnings.append('cierre sin apertura: </%s>' % tag)

    def handle_data(self, data):
        if data.strip() or ' ' in data:
            self.stack[-1].children.append(data)
        elif data:
            self.stack[-1].children.append(data)

    def handle_comment(self, data):
        self.stack[-1].children.append(('comment', data.strip()))

def collapse(t):
    return re.sub(r'[ \t]*\n[ \t]*', ' ', t)

def text_jsx(t, raw=False):
    s = t if raw else collapse(t)
    if not s:
        return ''
    if raw:
        return '{%s}' % json.dumps(s, ensure_ascii=False) if s else ''
    if s.strip() == '' :
        return '' if s != ' ' else '{" "}'
    if any(c in s for c in '{}<>') or s != s.strip():
        return '{%s}' % json.dumps(s, ensure_ascii=False)
    return s

def attr_jsx(tag, name, value):
    if name == 'style':
        return 'style=%s' % style_to_obj(value)
    if name in ('href','src','action'):
        value = rewrite_url(value)
    elif name == 'srcset':
        value = ', '.join(rewrite_url(p.strip().split(' ')[0]) + (' ' + p.strip().split(' ')[1] if len(p.strip().split(' '))>1 else '') for p in value.split(','))
    key = SVG_ATTR.get(name) or ATTR.get(name) or CASE.get(name) or name
    if value is None or (value == '' and name in BOOL_ATTR):
        return key
    return '%s=%s' % (key, json.dumps(value, ensure_ascii=False))

def esc_html(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def to_html(node):
    """HTML exacto (conserva espacios y saltos) para bloques <pre>."""
    if isinstance(node, str):
        return esc_html(node)
    if isinstance(node, tuple):
        return ''
    attrs = ''.join(' %s="%s"' % (k, esc_html(v or '')) for k, v in node.attrs)
    if node.tag in VOID:
        return '<%s%s>' % (node.tag, attrs)
    return '<%s%s>%s</%s>' % (node.tag, attrs, ''.join(to_html(c) for c in node.children), node.tag)


def render(node, depth=0, out=None, raw=False):
    out = out if out is not None else []
    pad = '  ' * depth
    if isinstance(node, str):
        t = text_jsx(node, raw)
        if t:
            out.append(pad + t)
        return out
    if isinstance(node, tuple) and node[0] == 'comment':
        out.append(pad + '{/* %s */}' % node[1].replace('*/','* /'))
        return out
    attrs = ''.join(' ' + attr_jsx(node.tag, k, v) for k, v in node.attrs)
    if node.tag in VOID:
        out.append('%s<%s%s />' % (pad, node.tag, attrs))
        return out
    if node.tag == 'pre':
        inner = ''.join(to_html(c) for c in node.children)
        out.append('%s<%s%s dangerouslySetInnerHTML={{__html: %s}} />' % (pad, node.tag, attrs, json.dumps(inner, ensure_ascii=False)))
        return out
    raw = raw or node.tag == 'textarea'
    kids = [c for c in node.children if raw or not (isinstance(c, str) and not c.strip() and '\n' in c)]
    if not kids:
        out.append('%s<%s%s></%s>' % (pad, node.tag, attrs, node.tag))
        return out
    inline = all(isinstance(c, str) for c in kids) and sum(len(collapse(c)) for c in kids) < 90
    if inline and not raw:
        inner = ''.join(text_jsx(c) for c in kids)
        out.append('%s<%s%s>%s</%s>' % (pad, node.tag, attrs, inner, node.tag))
        return out
    out.append('%s<%s%s>' % (pad, node.tag, attrs))
    for c in kids:
        render(c, depth + 1, out, raw)
    out.append('%s</%s>' % (pad, node.tag))
    return out

def parse(html_text):
    b = Builder(); b.feed(html_text); b.close()
    return b

def find(node, tag):
    if isinstance(node, Node) and node.tag == tag:
        return node
    if isinstance(node, Node):
        for c in node.children:
            r = find(c, tag)
            if r is not None:
                return r
    return None

def jsx_of(nodes, depth=0):
    out = []
    for n in nodes:
        if isinstance(n, str) and not n.strip():
            continue
        render(n, depth, out)
    return '\n'.join(out)

def page_jsx(path, route, name=None):
    src = open(path, encoding='utf-8').read()
    b = parse(src)
    head = find(b.root, 'head')
    main = find(b.root, 'main')
    title = re.search(r'<title>(.*?)</title>', src, re.S).group(1).strip()
    desc = re.search(r'<meta name="description" content="(.*?)">', src, re.S).group(1).strip()
    cls = dict(main.attrs).get('class') if main else None
    body = jsx_of([c for c in main.children], 2)
    comp = name or 'Page'
    out = []
    out.append('// Generado desde se-pay-landing%s por tools/html2jsx.py' % path.split('se-pay-landing')[1])
    out.append('export const metadata = {')
    out.append('  title: %s,' % json.dumps(title, ensure_ascii=False))
    out.append('  description: %s,' % json.dumps(desc, ensure_ascii=False))
    out.append('};')
    out.append('')
    out.append('export default function %s() {' % comp)
    out.append('  return (')
    out.append('    <main%s>' % ((' className="%s"' % cls) if cls else ''))
    out.append(body)
    out.append('    </main>')
    out.append('  );')
    out.append('}')
    if b.warnings:
        sys.stderr.write('avisos %s: %s\n' % (os.path.basename(path), '; '.join(b.warnings[:6])))
    return '\n'.join(out) + '\n'


def select(node, sel):
    tag, cls, id_ = None, None, None
    if sel.startswith('#'):
        id_ = sel[1:]
    elif sel.startswith('.'):
        cls = sel[1:]
    elif '.' in sel:
        tag, cls = sel.split('.', 1)
    else:
        tag = sel
    def walk(n):
        if isinstance(n, Node):
            attrs = dict(n.attrs)
            if (not tag or n.tag == tag) and (cls is None or cls in (attrs.get('class') or '').split()) \
               and (id_ is None or attrs.get('id') == id_):
                return n
            for c in n.children:
                r = walk(c)
                if r is not None:
                    return r
        return None
    return walk(node)

def component_jsx(path, sel, name):
    b = parse(open(path, encoding='utf-8').read())
    node = select(b.root, sel)
    if node is None:
        raise SystemExit('no se encontro %s en %s' % (sel, path))
    body = jsx_of([node], 2)
    return 'export default function %s() {\n  return (\n%s\n  );\n}\n' % (name, body)

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('file')
    ap.add_argument('--route')
    ap.add_argument('--name')
    ap.add_argument('--out')
    ap.add_argument('--part', default='page')
    ap.add_argument('--component')
    ap.add_argument('--select')
    a = ap.parse_args()
    if a.component:
        code = component_jsx(a.file, a.select, a.component)
    elif a.part == 'page':
        code = page_jsx(a.file, a.route, a.name)
    else:
        b = parse(open(a.file, encoding='utf-8').read())
        node = find(b.root, 'body') if a.part == 'body' else find(b.root, 'main')
        code = jsx_of([c for c in node.children if not (isinstance(c, Node) and c.tag == 'script')])
    if a.out:
        os.makedirs(os.path.dirname(a.out), exist_ok=True)
        open(a.out, 'w', encoding='utf-8').write(code)
    else:
        print(code)
