import re, os
import os as _os
SP=_os.path.dirname(_os.path.abspath(__file__))+'/'
NEWCALC=open(SP+'red_calc.js').read()
D=_os.path.join(SP,'..','se-pay-landing')+'/'
s=open(SP+'onepage-backup.html').read()
def between(a,b):
    i=s.index(a); j=s.index(b,i); return s[i:j]

css=s[s.index('<style>')+7:s.index('</style>')]
css=css.replace('@media (max-width:980px){.links{display:none}}','@media (max-width:1120px){.links{display:none}}')
css+=open(SP+'extra.css').read()
css+='''
  /* MULTIPAGE */
  .links a.on{color:var(--ink);background:var(--panel-2)}
  .menu-btn{display:none;width:42px;height:42px;border-radius:12px;border:1px solid var(--line);background:var(--panel-2);color:var(--ink);font-size:18px;cursor:pointer;place-items:center}
  .nav-r{display:flex;gap:10px;align-items:center}
  @media (max-width:1120px){.menu-btn{display:grid}.links.open{display:flex;flex-direction:column;position:absolute;top:72px;left:0;right:0;background:var(--bg);padding:12px 20px 20px;border-bottom:1px solid var(--line)}.links.open a{padding:12px 14px;font-size:16px}}
  @media (max-width:480px){nav .btn-lime{display:none}}
  main.sub > section:first-child{padding-top:90px!important}
  .page-title{font-size:clamp(40px,6.2vw,76px);font-weight:600;letter-spacing:-.045em;line-height:1.03;margin:22px auto 22px;max-width:960px}
  .page-title em{font-style:normal;color:var(--lime)}
  .vox-hero{padding-bottom:60px!important;background:radial-gradient(60% 60% at 50% 0%,rgba(212,255,30,.10),transparent 70%)}
  .paths{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .path{padding:26px;display:flex;flex-direction:column;gap:12px;transition:.2s}
  .path:hover{border-color:rgba(212,255,30,.45);transform:translateY(-3px)}
  .path .ic{width:44px;height:44px;border-radius:12px;background:var(--panel-2);display:grid;place-items:center;color:var(--lime);font-size:20px}
  .path h3{font-size:20px;font-weight:600;letter-spacing:-.02em;margin-top:18px}
  .path p{font-size:14px;color:var(--mute);flex:1}
  .path span.go{font-size:14px;color:var(--lime);font-weight:600}
  @media (max-width:1000px){.paths{grid-template-columns:1fr 1fr}}
  @media (max-width:560px){.paths{grid-template-columns:1fr}}
  .camp{padding:24px;display:flex;flex-direction:column;gap:16px}
  .camp-top{display:flex;gap:8px;flex-wrap:wrap}
  .camp h3{font-size:20px;font-weight:600;letter-spacing:-.02em}
  .pays{list-style:none;display:grid;gap:8px}
  .pays li{display:flex;justify-content:space-between;gap:12px;font-size:13px;color:var(--soft);padding:10px 12px;background:var(--panel-2);border-radius:10px}
  .pays b{color:var(--lime);font-weight:600;white-space:nowrap}
  .vox-pro{display:grid;grid-template-columns:1.3fr .8fr;gap:40px;padding:40px;align-items:center;background:radial-gradient(70% 90% at 100% 0%,rgba(212,255,30,.10),transparent 60%),var(--panel)}
  .vox-price{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:28px;display:grid;gap:14px}
  .vox-price .big{font-size:48px;font-weight:600;letter-spacing:-.04em}
  .vox-price p{font-size:14px;color:var(--mute)}
  @media (max-width:900px){.vox-pro{grid-template-columns:1fr;padding:26px}}
'''
defs=between('<svg width="0" height="0" style="position:absolute">','<!-- NAV -->').replace('<symbol id="s-logo"','<symbol id="ik-logo" viewBox="13 29 351 318"><path fill="currentColor" d="M21 35H156L202 81V130H181L137 86H77V292H132L184 239H202V293L155 341H21Z M137 150H200V217H137Z M301 35H356V70L242 184L202 144V135Z M242 187L356 301V341H310L202 232V227Z"/></symbol><symbol id="s-logo"',1)
hero=between('<!-- HERO -->','<!-- PILLARS -->')
pillars=between('<!-- PILLARS -->','<!-- PROJECTS -->')
projects=between('<!-- PROJECTS -->','<!-- STEPS -->')
steps=between('<!-- STEPS -->','<!-- TRANSPARENCY -->')
transp=between('<!-- TRANSPARENCY -->','<!-- FEES / WATERFALL -->')
fees=between('<!-- FEES / WATERFALL -->','<!-- TRADING -->')
trading=open(SP+'trading_body.html').read()
plans=between('<!-- PLANS -->','<!-- RED -->')
red=between('<!-- RED -->','<!-- AGENT -->')
agent=between('<!-- AGENT -->','<!-- RISK -->')
risk=between('<!-- RISK -->','<!-- FAQ -->')
faq=between('<!-- FAQ -->','<!-- FINAL -->').replace('2 % anual de cuota de administración sobre el capital, 20 % de success fee solo sobre la ganancia que supere el 8 % anual para el participante, y 0,75 % por operación en el mercado secundario. El plan Pro cuesta US$20 al mes y es opcional.','1,5 % al depositar y 1,5 % al retirar; 2 % anual de administración sobre el capital aportado; 20 % de success fee solo sobre la ganancia que supere el 8 % anual; y 0,75 % en el mercado secundario. Los proyectos pagan una comisión de desembolso de 3 %. El detalle completo está en la página Cómo ganamos.')
final=between('<!-- FINAL -->','<footer>')
footer=between('<footer>','<div class="toast"')
toast='''<aside class="ik-ptoast" id="ik-ptoast" role="status" aria-live="polite" hidden>
  <span class="ik-pav" aria-hidden="true"><img alt="" hidden><em></em><i></i></span>
  <div class="pt-b"><small><span class="pt-live"></span>Aporte reciente<span class="pt-demo" hidden>DEMO</span></small><b class="pt-n"></b><p class="pt-t"></p><span class="pt-h"></span></div>
  <button class="pt-x" type="button" aria-label="Cerrar">×</button>
</aside>
'''
js=s[s.index('<script>')+8:s.index('</script>')]
# el aviso lateral antiguo (banderas + hash inventado) se sustituye por inkuby/site_js.js
_a=js.index('  // toast\n'); _b=js.index('setTimeout(()=>{show();setInterval(show,FEED.interval)},4000);\n',_a)
js=js[:_a]+js[_b+len('setTimeout(()=>{show();setInterval(show,FEED.interval)},4000);\n'):]
js=re.sub(r"const DEMO_FEED=\[.*?\n\];\n","",js,count=1,flags=re.S)

# --- link rewrites
def links(h):
    for a,b in [('href="#proyectos"','href="proyectos.html"'),('href="#transparencia"','href="tecnologia.html"'),
                ('href="#comisiones"','href="negocio.html#comisiones"'),('href="#trading"','href="trading.html"'),
                ('href="#red"','href="red.html"'),('href="#agente"','href="index.html#agente"')]:
        h=h.replace(a,b)
    return h
footer=links(footer).replace('<div><b>Legal</b>','<div><b>Código</b><a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay" target="_blank" rel="noopener">GitHub ↗</a><a href="safe.html">Multisig Safe</a><a href="tecnologia.html#avalanche">Avalanche</a></div><div><b>Legal</b>').replace('<div><b>Plataforma</b><a href="proyectos.html">Proyectos</a><a href="tecnologia.html">Transparencia</a><a href="negocio.html#comisiones">Comisiones</a></div>','<div><b>Plataforma</b><a href="proyectos.html">Proyectos</a><a href="tecnologia.html">Tecnología</a><a href="negocio.html">Cómo ganamos</a><a href="registro.html">Empezar</a></div>').replace('<div><b>Programa</b><a href="red.html">Vox Populi</a>','<div><b>Programas</b><a href="vox-populi.html">Vox Populi · Campañas</a><a href="trading.html">SE Quant</a>').replace('<a href="#" class="logo">','<a href="index.html" class="logo">')
footer=footer.replace('y el programa Vox Populi están sujetos','y el programa Vox Populi están sujetos')
footer=footer.replace('© 2026 INKUBY.','INKUBY tiene en trámite su registro como Money Services Business (MSB); hasta su aprobación, los servicios de remesas y conversión de dinero se prestan a través de socios regulados. © 2026 INKUBY.')
final=open(SP+'form_final.html').read()
# hero copy polish
hero=hero.replace('<p class="lead">INKUBY tokeniza proyectos productivos y registra cada entrada, gasto y distribución en blockchain. Sabes dónde está tu capital, qué cobramos y cuándo, en tiempo real.</p>',
 '<p class="lead">INKUBY convierte proyectos productivos en tokens y registra cada ingreso, gasto y distribución en blockchain, a la vista de todos.</p>')
hero=links(hero)
hero=hero.replace('<a href="proyectos.html" class="btn btn-lime">Explorar proyectos →</a>\n      <a href="index.html#agente" class="btn btn-ghost">Preguntar al Agente SE</a>',
  '<a href="registro.html" class="btn btn-lime btn-lg">Empezar en 2 minutos →</a>\n      <a href="proyectos.html" class="btn btn-ghost btn-lg">Explorar proyectos</a>')
hero=hero.replace('<div class="trust">','<p class="hero-micro">Sin compromiso de aportar · Tú eliges cómo y cada cuánto te contactamos</p>\n    <div class="trust">',1)
plans=links(plans)

paths='''<!-- PATHS -->
<section>
  <div class="wrap">
    <div class="sec-head reveal">
      <span class="eyebrow">Un ecosistema, tres caminos</span>
      <h2>Elige cómo quieres<br>que trabaje tu dinero.</h2>
      <p class="lead">Aporta, diversifica o gana construyendo comunidad. Todo con la misma regla: cada movimiento, visible en la cadena.</p>
    </div>
    <div class="paths">
      <a href="proyectos.html" class="card path reveal"><span class="ic">▦</span><h3>Proyectos tokenizados</h3><p>Energía, logística, agro. Participa desde US$100 en activos reales con contabilidad abierta.</p><span class="go">Explorar proyectos →</span></a>
      <a href="trading.html" class="card path reveal"><span class="ic">⌁</span><h3>SE Quant</h3><p>Trading algorítmico cripto opcional desde tu propia wallet multisig. Objetivo 30 % anual, alto riesgo.</p><span class="go">Ver el terminal →</span></a>

      <a href="vox-populi.html" class="card path reveal"><span class="ic">◉</span><h3>Vox Populi · Campañas</h3><p>Gana promoviendo proyectos que necesitan darse a conocer. Pago por acción verificada.</p><span class="go">Ver campañas →</span></a>
    </div>
  </div>
</section>

'''

def nav(active):
    active={'proyecto.html':'proyectos.html'}.get(active,active)
    groups=[
      ('La incubadora',[('presentar-proyecto.html','◆','Presentar proyecto','Listing fee US$15.000 · evaluación e informe'),
                        ('lanza-tu-proyecto.html','↗','Lanza tu proyecto','Programa de lanzamiento para fundadores'),
                        ('vox-populi.html','⌘','Comercialización de proyectos','Ventas atribuidas y campañas'),
                        ('negocio.html','$','Cómo ganamos','Modelo de negocio y comisiones')]),
      ('Programa',[('proyectos.html','▦','Proyectos','Rondas con soft cap y hard cap'),
                   ('trading.html','⌁','inkuby Quant','EA para MQL5 con factura mensual'),
                   ('credito.html','%','Crédito y lending','Pools de la tarjeta y de remesas'),
                   ('remesas.html','✈','Remesas','Desde 1,2 %, sin recargo en la cotización'),
                   ('economia-apps.html','◔','Ingresos recurrentes','Economía de las apps por suscripción')]),
      ('Inversionistas',[('proyectos.html#caps','◎','Cómo funcionan las rondas','Soft cap, hard cap y devoluciones'),
                         ('negocio.html#comisiones','⇄','Comisiones por operación','Venta, liberación y utilidades'),
                         ('safe.html','⛨','Smart wallet','Firmas, límites y recuperación'),
                         ('registro.html','→','Empezar','Crea tu cuenta en 2 minutos')]),
      ('Recursos',[('tecnologia.html','⛓','Tecnología','Bitcoin Lightning, contratos y repositorio'),
                   ('tesoreria.html','◉','Tesorería','Nuestro dinero, en vivo'),
                   ('red.html','◌','Comunidad','Programa de recomendación'),
                   ('https://github.com/Alain-Colombia-Arbitrage-Mev/serpay','⌥','GitHub','Código abierto del sitio y los contratos')]),
    ]
    NL='\n      '
    html=''
    for g,items in groups:
        on=any(h.split('#')[0]==active for h,_,_,_ in items)
        html+=NL+'<div class="ng'+(' on' if on else '')+'"><button type="button" class="ng-btn" aria-haspopup="true" aria-expanded="false">'+g+' <span class="car">▾</span></button><div class="dd"><small class="dd-h">'+g+'</small>'
        for h,ic,t,d in items:
            ext=' target="_blank" rel="noopener"' if h.startswith('http') else ''
            html+='<a href="'+h+'"'+ext+' class="dd-i'+(' on' if h==active else '')+'"><span class="dd-ic">'+ic+'</span><span><b>'+t+'</b><small>'+d+'</small></span></a>'
        html+='</div></div>'
    html+=NL+'<a href="filantropia.html"'+(' class="on"' if active=='filantropia.html' else '')+'>Filantropía</a>'
    langs=[('es','🇪🇸','Español'),('en','🇺🇸','English'),('hi','🇮🇳','हिन्दी'),('pt','🇧🇷','Português (Brasil)'),('ar','🇸🇦','العربية')]
    lis=''.join(f'<li><button type="button" data-l="{c}" lang="{c}"{" aria-current=\"true\"" if c=="es" else ""}><span class="ik-flag">{f}</span>{n}</button></li>' for c,f,n in langs)
    return f"""<nav class="ik-nav" aria-label="Principal">
  <div class="ik-bar">
    <a href="index.html" class="ik-brand" aria-label="inkuby, inicio"><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#ik-logo"/></svg><b>inkuby</b></a>
    <div class="ik-links" id="links">{html}
    </div>
    <div class="ik-right">
      <div class="ik-lang" id="lang"><button type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Idioma: Español"><span class="ik-flag">🇪🇸</span><span class="lbl">ES</span><span class="car">▾</span></button><ul role="listbox">{lis}</ul></div>
      <a href="presentar-proyecto.html" class="ik-cta"><span class="t">Presentar proyecto</span> ↗</a>
      <button type="button" class="ik-icon-btn" id="srch-btn" aria-label="Buscar (Ctrl+K)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
      <button class="ik-icon-btn ik-menu" id="menu" aria-label="Abrir menú" aria-expanded="false" aria-controls="links">☰</button>
    </div>
  </div>
</nav>
<div class="ik-search" id="srch" role="dialog" aria-modal="true" aria-label="Buscar en inkuby"><div class="ik-search-box"><label><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="Buscar páginas: proyectos, comisiones, remesas…" aria-label="Buscar"><kbd>Esc</kbd></label><div class="ik-search-res"></div></div></div>
"""

red=open(SP+'red_body.html').read()
css+=open(SP+'design.css').read()
hero=hero.replace('<div class="arc">','''<div class="chip c1"><span class="ci">✓</span><div><b>Soft cap alcanzado</b><small>Hub Logístico Bajío · hace 2 h</small></div></div>
  <div class="chip c2"><span class="ci">⇄</span><div><b>+US$31.900 distribuidos</b><small>Atacama II · 1.284 wallets</small></div></div>
  <div class="arc">''',1)
footer='''<footer class="ik-foot">
  <div class="wrap">
    <div class="ik-foot-top">
      <div><a href="index.html" class="ik-brand"><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#ik-logo"/></svg><b>inkuby</b></a><p>Plataforma tecnológica para el financiamiento de proyectos.</p></div>
      <div><h4>Plataforma</h4><a href="proyectos.html">Proyectos</a><a href="tecnologia.html">Tecnología</a><a href="negocio.html">Cómo ganamos</a><a href="registro.html">Empezar</a></div>
      <div><h4>Operaciones</h4><a href="negocio.html#comisiones">Comisiones por operación</a><a href="vox-populi.html">Comercialización de proyectos</a><a href="trading.html">inkuby Quant</a><a href="index.html#agente">Agente inkuby</a></div>
      <div><h4>Incubadora</h4><a href="presentar-proyecto.html">Presentar mi proyecto</a><a href="lanza-tu-proyecto.html">Lanza tu proyecto</a><a href="filantropia.html">Filantropía</a><a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay" target="_blank" rel="noopener">GitHub ↗</a></div>
      <div><h4>Legal</h4><a href="index.html#riesgos">Aviso de riesgos</a><a href="safe.html">Smart wallet</a><a href="tesoreria.html">Tesorería</a></div>
    </div>
    <p class="ik-foot-legal">inkuby es una plataforma de proyectos y servicios fintech con smart wallets y pagos Bitcoin Lightning. Las comisiones corresponden a ventas confirmadas, fondos liberados y utilidades del proyecto, según las condiciones de cada operación. Participar implica riesgo, baja liquidez y posible pérdida del capital. Los datos de ejemplo son ilustrativos y la información no constituye asesoramiento financiero, legal ni fiscal. inkuby tiene en trámite su registro como Money Services Business (MSB); hasta su aprobación, los servicios de remesas y conversión de dinero se prestan a través de socios regulados.</p>
    <p class="ik-foot-copy">© 2026 inkuby. Todos los derechos reservados.</p>
  </div>
</footer>
'''
import time as _t
VER=str(int(_t.time()))
COMMUNITY='''<div class="comm" id="comm">
  <div class="comm-panel" id="comm-panel" role="dialog" aria-label="Comunidad INKUBY">
    <div class="comm-h"><b>Únete a la comunidad</b><small>Resuelve dudas y conoce a otros miembros de la red.</small></div>
    <a class="comm-i wa" data-net="whatsapp" target="_blank" rel="noopener"><span class="comm-ic">✆</span><span><b>WhatsApp</b><small>Canal de novedades y soporte</small></span><em>→</em></a>
    <a class="comm-i dc" data-net="discord" target="_blank" rel="noopener"><span class="comm-ic">◈</span><span><b>Discord</b><small>Comunidad, rangos y eventos</small></span><em>→</em></a>
    <a class="comm-i tg" data-net="telegram" target="_blank" rel="noopener"><span class="comm-ic">➤</span><span><b>Telegram</b><small>Anuncios de proyectos y rondas</small></span><em>→</em></a>
  </div>
  <button class="comm-btn" id="comm-btn" aria-expanded="false" aria-controls="comm-panel" aria-label="Abrir comunidad"><span class="o">💬</span><span class="c">✕</span><em>Comunidad</em></button>
</div>
'''
CTAS={
  'index.html':('', 'Esto no es para todos', 'Es para quienes quieren ver<br><em>cada dólar antes de decidir.</em>', 'Si lees la letra pequeña, revisas los números y prefieres verificar antes que creer, aquí vas a estar cómodo. Empieza por lo que te interesa y nosotros hacemos el resto.', 'Empezar en 2 minutos', ('proyectos.html','Ver proyectos primero')),
  'proyectos.html':('proyectos', 'Las rondas tienen cupo', 'Cuando llega al hard cap,<br><em>la ronda se cierra.</em>', 'No es una táctica: es una regla escrita en el contrato. Déjanos tu contacto y te avisamos antes de que abra o se llene la próxima ronda.', 'Avisarme de las rondas', ('proyectos.html#caps','Cómo funcionan las rondas')),
  'proyecto.html':('proyectos', 'Las rondas tienen cupo', 'Cuando llega al hard cap,<br><em>la ronda se cierra.</em>', 'No es una táctica: es una regla escrita en el contrato. Déjanos tu contacto y te avisamos de esta ronda y de las próximas.', 'Avisarme de esta ronda', ('proyectos.html','Ver otros proyectos')),
  'trading.html':('quant', 'Para quienes miden el riesgo', 'Tú cobras primero.<br><em>Nosotros, solo si llegas al 30 %.</em>', 'Si prefieres un socio que gane contigo y no a costa tuya, empieza por conocer tu Safe y los límites del bot. Te escribimos cuando haya cupo.', 'Quiero activar SE Quant', ('safe.html','Cómo se protege mi dinero')),
  'red.html':('vox', 'Gente que recomienda lo que usa', 'Si ya lo recomiendas,<br><em>que tu comunidad también te pague.</em>', 'Vox Populi es para quienes comparten lo que les funciona. Tu código llega con tu acceso, sin aportar un dólar.', 'Obtener mi código Vox Populi', ('red.html#simulador','Calcular mis ingresos')),
  'vox-populi.html':('vox', 'La voz de la gente', 'Cuenta proyectos en los que crees.<br><em>Cobra por cada acción real.</em>', 'Para quienes ya hablan de lo que les gusta. Te enviamos las campañas que encajan contigo, cuando las haya.', 'Unirme a Vox Populi', ('vox-populi.html#para-proyectos','Tengo un proyecto')),
  'credito.html':('credito', 'Tu dinero, trabajando', 'Presta a quien mueve dinero real,<br><em>con dos capas antes que tú.</em>', 'Para quienes quieren un retorno claro y saber exactamente a quién le prestan: titulares de la tarjeta o empresas de remesas. Te avisamos cuando haya cupo.', 'Quiero prestar y ganar intereses', ('credito.html#pedir','Quiero mi línea de crédito')),
  'remesas.html':('tarjeta', 'Para quienes cuidan cada dólar', 'Tu familia recibe más.<br><em>Tú ves cada centavo.</em>', 'Déjanos tu contacto y te avisamos cuando las remesas estén disponibles en tu país, por el canal que elijas.', 'Quiero enviar con INKUBY', ('#rm-sim','Calcular otro envío')),
  'lanza-tu-proyecto.html':('financiar', 'Para fundadores que quieren hacerlo bien', 'Primero la verdad sobre tus números.<br><em>Después, 300.000 inversionistas.</em>', 'Presenta tu solicitud, revísala y paga el listing fee de US$15.000 en cripto con NOWPayments.', 'Presentar mi proyecto', ('proyectos.html','Ver proyectos aprobados')),
  'tesoreria.html':('explorar', 'Nada que esconder', 'Si mostramos nuestro dinero,<br><em>imagina cómo cuidamos el tuyo.</em>', 'Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.', 'Empezar en 2 minutos', ('safe.html','Cómo protegemos el dinero de clientes')),
  'tecnologia.html':('explorar', 'Ya viste cómo funciona', 'Ahora decide con calma.<br><em>Nosotros te acompañamos.</em>', 'Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.', 'Empezar en 2 minutos', ('safe.html','Cómo funciona la multisig')),
  'safe.html':('explorar', 'Ya viste cómo se protege', 'Tu dinero, en tu Safe.<br><em>Tus reglas, en el contrato.</em>', 'Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.', 'Empezar en 2 minutos', ('trading.html','Ver SE Quant')),
  'negocio.html':('explorar', 'Sin letra pequeña', 'Ya sabes cómo ganamos.<br><em>Ahora decide tú.</em>', 'Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.', 'Empezar en 2 minutos', ('negocio.html#comisiones','Ver todas las comisiones')),
  'economia-apps.html':('vox', 'Números a la vista', 'Cada suscripción, contada.<br><em>Cada comisión, pagada al instante.</em>', 'Si quieres ser parte de la comunidad que recomienda estas apps, tu código Vox Populi llega con tu acceso.', 'Obtener mi código Vox Populi', (None,None)),
}
def cta_block(fn):
    if fn not in CTAS: return ''
    goal,k,t,s,p,(sh,sl)=CTAS[fn]
    href='presentar-proyecto.html' if fn=='lanza-tu-proyecto.html' else 'registro.html'+('?goal='+goal if goal else '')
    return f'''<!-- CTA -->
<section id="final" class="cta-end">
  <div class="wrap">
    <div class="card cta-card reveal">
      <span class="eyebrow">{k}</span>
      <h2>{t}</h2>
      <p class="lead">{s}</p>
      <div class="cta-row"><a href="{href}" class="btn btn-lime btn-lg">{p} →</a>{f'<a href="{sh}" class="btn btn-ghost btn-lg">{sl}</a>' if sh else ''}</div>
      <ul class="cta-trust"><li>2 minutos</li><li>Sin compromiso de aportar</li><li>Tú eliges canal y frecuencia</li></ul>
    </div>
  </div>
</section>
'''
def BRAND(t):
    for a,b2 in [('Agente SE','Agente inkuby'),('SE Quant','inkuby Quant'),('INKUBY','inkuby')]:
        t=t.replace(a,b2)
    return t
def page(fn,title,desc,body,sub=True):
    goal=CTAS.get(fn,('',))[0]
    href='registro.html'+('?goal='+goal if goal else '')
    body=(body+cta_block(fn)).replace('href="#final"','href="'+href+'"')
    html=f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<link rel="icon" type="image/png" href="assets/img/inkuby-logo.png">
<meta name="description" content="{desc}">
<meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<meta name="theme-color" content="#103D40">
<link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/styles.css?v={VER}">
</head>
<body>

{defs}{nav(fn).replace('href="registro.html" class="btn btn-lime"','href="'+href+'" class="btn btn-lime"')}
<main{' class="sub"' if sub else ''}>
{body}</main>

{footer}{COMMUNITY}{toast}<script src="assets/projects.js?v={VER}"></script>
<script src="assets/app.js?v={VER}"></script>
</body>
</html>
'''
    html=BRAND(html)
    open(D+fn,'w').write(html)

# --- JS guards + additions
def rj(a,b):
    global js
    assert a in js, a[:60]; js=js.replace(a,b,1)
rj("const box=document.getElementById('txs');let i=0;","const box=document.getElementById('txs');if(!box)return;let i=0;")
rj("(function(){\n  const D=EA_DATA,","(function(){\n  if(!document.getElementById('eq'))return;\n  const D=EA_DATA,")
rj("  let lb=LEADERBOARD.endpoint?","  if(document.getElementById('lbody')){\n  let lb=LEADERBOARD.endpoint?")
rj("  if(lbDemo)document.getElementById('lbsrc').innerHTML='<span class=\"dot\" style=\"background:var(--mute);box-shadow:none\"></span> Datos de demostración';",
   "  if(lbDemo)document.getElementById('lbsrc').innerHTML='<span class=\"dot\" style=\"background:var(--mute);box-shadow:none\"></span> Datos de demostración';\n  }")
rj("  const SUB=[.25,.10,.07,.05,.03]","  if(!document.getElementById('n1')||!document.getElementById('cap'))return;\n  const SUB=[.25,.10,.07,.05,.03]")
rj("  const msgs=document.getElementById('msgs');","  const msgs=document.getElementById('msgs');if(!msgs)return;")
rj("document.querySelectorAll('.calc input')","document.querySelectorAll('#simulador input')")
rj("[/red|refer|nivel|ganar|invit/i,","[/vox|populi|campa|promo|marketing/i,'<b>Vox Populi</b> es nuestro programa de marketing de comunidad. Cada proyecto aprobado paga US$15.000 y el 40 % (US$6.000) se reparte en la comunidad, en garantía on-chain: cobras por cada acción verificada: contenido, personas registradas y eventos. Además ganas hasta 5 niveles sobre la actividad de tu equipo (10 %, 6 %, 4 %, 3 % y 2 %). En proyectos tokenizados nunca se paga por el monto aportado.'],\n    [/red|refer|nivel|ganar|invit/i,")
js+='''
/* Menú móvil */
(function(){
  const b=document.getElementById('menu'),l=document.getElementById('links');if(!b)return;
  const set=o=>{l.classList.toggle('open',o);document.body.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'};
  b.onclick=()=>set(!l.classList.contains('open'));
  l.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
  addEventListener('resize',()=>{if(innerWidth>1120)set(false)});
})();

/* Vox Populi simulator */
(function(){
  if(!document.getElementById('vx-c'))return;
  const OV=[.10,.06,.04,.03,.02], names=['Enlace','Conector','Comunidad','Comunidad Pro','Embajador'];
  const $=id=>document.getElementById(id), fmt=n=>'US$'+Math.round(n).toLocaleString('de-DE');
  function calc(){
    const c=+$('vx-c').value,l=+$('vx-l').value,e=+$('vx-e').value,n1=+$('vx-1').value,d=+$('vx-d').value,a=+$('vx-a').value;
    $('vx-c-v').textContent=c;$('vx-l-v').textContent=l;$('vx-e-v').textContent=e;$('vx-1-v').textContent=n1;$('vx-d-v').textContent=d;$('vx-a-v').textContent=fmt(a);
    const team=n1+d, own=c*20+l*8+e*150;
    const unlocked=[true,n1>=3,n1>=5,n1>=8&&team>=25,n1>=10&&team>=60];
    const per=[n1,d/4,d/4,d/4,d/4];
    let tot=own, rank=0, html=`<div class="res-row"><span>Tu actividad</span><b>${fmt(own)}</b></div>`;
    per.forEach((p,k)=>{
      if(unlocked[k]){rank=k;const v=p*a*OV[k];tot+=v;html+=`<div class="res-row"><span>Equipo N${k+1} · ${Math.round(OV[k]*100)} %</span><b>${fmt(v)}</b></div>`}
      else html+=`<div class="res-row lock"><span>Equipo N${k+1} · bloqueado</span><b>requiere ${names[k]}</b></div>`;
    });
    $('vx-rows').innerHTML=html;$('vx-tot').textContent=fmt(tot);$('vx-sub').textContent='≈ '+fmt(tot*12)+' al año · '+team+' promotores en tu equipo';
    $('vx-rank').innerHTML='<span class="dot"></span> Rango: '+names[rank];
  }
  document.querySelectorAll('#vox-sim input').forEach(x=>x.addEventListener('input',calc));calc();
})();
'''
js=re.sub(r"\[/cobra\|comisi\|fee\|cuota\|costo\|precio/i,'.*?'\],","[/cobra|comisi|fee|cuota|costo|precio/i,'Al depositar cobramos <b>1,5 %</b> y al retirar <b>1,5 %</b>. En proyectos: <b>2 % anual</b> de administración y <b>20 % del excedente</b> solo si superas el 8 % anual. El proyecto paga una comisión de desembolso de 3 %. Si una ronda no alcanza su soft cap, te devolvemos el 100 %, fee incluido. Todo está en la página Cómo ganamos.'],",js,count=1,flags=re.S)
js=re.sub(r"/\* Comunidad ⇄ calculator \*/.*?(?=/\* Agente SE)",lambda m:NEWCALC,js,count=1,flags=re.S)
js=js.replace("const names=['Enlace','Conector','Comunidad','Comunidad Pro','Embajador'], names2=0;","")
js=js.replace("const OV=[.10,.06,.04,.03,.02], names=['Enlace','Conector','Comunidad','Comunidad Pro','Embajador'];","const OV=[.10,.06,.04,.03,.02], names=['Conector','Comunidad','Esmeralda','Rubí','Diamante'];")
for a,b2 in [("'Embajador',184","'Embajador Corona',184"),("'Embajador',152","'Diamante',152"),("'Comunidad Pro',97","'Rubí',97"),("'Comunidad Pro',81","'Rubí',81"),("'Comunidad',46","'Esmeralda',46"),("'Comunidad',39","'Esmeralda',39"),("'Conector',21","'Comunidad',21")]:
    js=js.replace(a,b2)
js=re.sub(r"\[/red\|refer\|nivel\|ganar\|invit/i,'.*?'\],","[/red|refer|nivel|ganar|invit|rango/i,'Vox Populi te paga por tres caminos y <b>no necesitas aportar</b>: 1) hasta el 18 % del ingreso neto de cada suscripción a nuestras apps (5 niveles: 18, 7, 5, 3 y 2 %), y 2) hasta el 15 % del success fee que INKUBY cobra cuando los aportes de tu comunidad generan ganancias (15, 6, 4, 3 y 2 %), y 3) un bonus del 50 % del excedente de SE Quant sobre 39 % (20, 12, 8, 6 y 4 %). Todo se paga al instante en USDC, y INKUBY se reserva su parte antes de repartir. Nunca pagamos sobre el dinero depositado. Rangos: Conector, Comunidad, Esmeralda, Rubí, Diamante y Embajador Corona.'],",js,count=1,flags=re.S)
js=re.sub(r"/\* SE Quant terminal.*?(?=/\* Prueba social)",lambda m:open(SP+'quant_js.js').read(),js,count=1,flags=re.S)
js=re.sub(r"\[/trading\|\\bea\\b.*?'\],","[/trading|\\bea\\b|bot|algoritm|forex|quant|multisig|safe/i,'SE Quant es opcional y opera desde tu propia <b>Safe multisig</b> en Avalanche. El reparto anual va en este orden: <b>tú cobras primero</b> hasta 30 % anual; después INKUBY cobra 30 % sobre ese 30 % (9 puntos); lo que supere 39 % se divide 50 % para INKUBY y 50 % como bonus para la comunidad Vox Populi. Sin cuota de administración. Límites: 1 % de riesgo por operación, −3 % diario, freno a −15 %. El 30 % es un objetivo, no una garantía: es operación cripto de alto riesgo.'],",js,count=1,flags=re.S)
js=js.replace("  ];\n  function answer(q){","    [/cr[eé]dito|prest|lending|borrow|pr[eé]stamo|tarjeta|remesa/i,'Puedes prestar en dos pools. <b>Tarjeta INKUBY:</b> recibes 15 % anual; los titulares pagan 1,8 % mensual y están evaluados en buró y con garantía. <b>Empresas de remesas:</b> recibes 1,3 % mensual (≈15,6 % anual); las empresas pagan 2,7 % mensual por liquidez de corto plazo y INKUBY toma el resto. Ambos pools tienen fondo de protección y el respaldo del capital de INKUBY. No es un depósito bancario: si las pérdidas superan esas protecciones, podrías recibir menos.'],\n  ];\n  function answer(q){",1)
js=js.replace("  ];\n  function answer(q){","    [/remesa|enviar dinero|env[ií]o|transfer/i,'Las remesas de INKUBY cuestan desde <b>1,2 %</b>: EE. UU. 1,2 %, Colombia 1,9 %, Brasil 2,2 %, Asia 2,5 % y resto del mundo 3,5 %, con un mínimo por envío. La comisión no depende del tipo de cambio: la cotización es la del mercado, sin recargo. Prueba la calculadora en la página de Remesas.'],\n    [/tesorer|okx|nuestro dinero/i,'La tesorería de INKUBY es dinero propio (las comisiones que cobramos) y se opera en OKX solo en BTC/USD y AVAX/USD. En la página de Tesorería ves cada posición y cada resultado, leídos del exchange con una clave de solo lectura. Nunca operamos con dinero de clientes.'],\n    [/lanzar|aplicar|mi proyecto|fundador|revisi[oó]n/i,'Para lanzar tu proyecto en INKUBY pagas <b>US$15.000</b>: nuestro agente experto revisa negocio, runway y finanzas, con informe completo aunque no se apruebe. Si se aprueba, sin costo adicional, mejoramos el proyecto, la landing, los anuncios y las redes, activamos un bot de atención 24/7 y hacemos 4 campañas por email y WhatsApp a un mínimo de 100.000 personas con permiso.'],\n  ];\n  function answer(q){",1)
js+=open(SP+'pages.js').read()
js+=open(SP+'apps_js.js').read()
js+=open(SP+'credit_js.js').read()
js+=open(SP+'onboarding_js.js').read()
js+=open(SP+'remesas_js.js').read()
js+=open(SP+'tesoreria_js.js').read()
js+=open(SP+'inkuby/site_js.js').read()
js+=open(SP+'inkuby/presentar_js.js').read()
js+='''
/* Botón de comunidad. Reemplaza los enlaces por los de tus grupos. */
const COMMUNITY={whatsapp:'https://wa.me/', discord:'https://discord.gg/', telegram:'https://t.me/'};
(function(){
  const w=document.getElementById('comm'); if(!w)return;
  const b=document.getElementById('comm-btn');
  w.querySelectorAll('[data-net]').forEach(a=>a.href=COMMUNITY[a.dataset.net]||'#');
  const set=o=>{w.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  b.onclick=e=>{e.stopPropagation();set(!w.classList.contains('open'))};
  document.addEventListener('click',e=>{if(!w.contains(e.target))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
})();
'''
js+='''
/* Nav al hacer scroll + reveal escalonado */
(function(){
  const n=document.querySelector('nav'); const on=()=>n.classList.toggle('scrolled',scrollY>20); addEventListener('scroll',on,{passive:true}); on();
  document.querySelectorAll('.reveal').forEach(el=>{const sib=[...el.parentElement.children].filter(x=>x.classList.contains('reveal'));const i=sib.indexOf(el);if(i>0)el.style.transitionDelay=Math.min(i,5)*70+'ms'});
})();
'''
# --- Identidad inkuby: tema claro petróleo y lima sobre los estilos heredados
for a,b2 in [('rgba(212,255,30,','rgba(23,86,79,'),('rgba(255,255,255,.0','rgba(16,61,64,.0'),('rgba(242,243,238,','rgba(16,61,64,'),('rgba(10,11,12,','rgba(13,41,44,'),('rgba(34,38,42,','rgba(207,220,217,'),('rgba(18,20,21,','rgba(255,255,255,'),('rgba(23,26,28,','rgba(255,255,255,'),
             ('background:var(--lime)','background:var(--lime-bg)'),('#0a0b0c','#103D40'),('#121415','#FFFFFF'),('#171a1c','#EAF1EF'),('#1c1f22','#E4ECEA'),('#2a2e32','#CFDCD9'),('#3a4046','#90AAA4'),('#e3ff5c','#D9F78C'),('#d4ff1e','#CCF36B')]:
    css=css.replace(a,b2)
css+=open(SP+'inkuby/inkuby.css').read()
os.makedirs(D+'assets',exist_ok=True)
open(D+'assets/styles.css','w').write(css.strip()+'\n')
open(D+'assets/app.js','w').write(BRAND(js).strip()+'\n')

vox=open(SP+'vox_body.html').read()
def rd(n): return open(SP+n).read()
VERIFY='''<!-- VERIFY -->
<section class="verify">
  <div class="wrap">
    <p class="verify-kicker reveal">La regla que nos define</p>
    <h2 class="verify-h reveal">Tú no tienes que creernos.<br><em>Puedes verificarlo.</em></h2>
    <div class="verify-row reveal">
      <div><b>Cada movimiento</b><span>con su transacción en Avalanche</span></div>
      <div><b>Cada comisión</b><span>cobrada por contrato, con tope</span></div>
      <div><b>Cada wallet</b><span>administrativa, pública y separada</span></div>
    </div>
    <div class="verify-cta reveal"><a href="tecnologia.html#avalanche" class="btn btn-lime">Verlo en la blockchain →</a><a href="negocio.html" class="btn btn-ghost">Cómo ganamos dinero</a></div>
  </div>
</section>

'''
HOMECARD='''<!-- HOME CARD -->
<section style="padding-top:0">
  <div class="wrap">
    <div class="card homecard reveal">
      <div>
        <span class="eyebrow">Cuenta y tarjeta INKUBY</span>
        <h2>Gana en la red.<br>Gasta en la calle.</h2>
        <p class="lead">Tus comisiones y ganancias llegan a tu cuenta en dólares digitales. Úsalas con tu tarjeta de débito o envíalas a tu familia en minutos.</p>
        <div style="display:flex;gap:12px;margin-top:28px;flex-wrap:wrap"><a href="negocio.html#tarjeta" class="btn btn-lime">Conocer la tarjeta →</a><a href="negocio.html" class="btn btn-ghost">Remesas y comisiones</a></div>
      </div>
      '''+open(SP+'cards_snippet.html').read()+'''
    </div>
  </div>
</section>

'''
FEATURED='''<!-- FEATURED -->
<section style="padding-top:0">
  <div class="wrap">
    <div class="sec-head reveal" style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;max-width:none">
      <div><span class="eyebrow">Proyectos abiertos</span><h2>Rondas activas ahora.</h2></div>
      <a href="proyectos.html" class="btn btn-ghost">Ver los <span id="pcount"></span> proyectos →</a>
    </div>
    <div class="projects" id="featured"></div>
  </div>
</section>

'''
HOME=open(SP+'inkuby/home_body.html').read().replace('%%AGENT%%','<section class="ik-sec white" id="agente-wrap">'+agent.replace('<section id="agente" style="padding-top:40px">','<div id="agente">').replace('</section>','</div>',1).replace('Pregunta lo que quieras antes de aportar un dólar.','Entiende el proyecto.<br>Antes de decidir.').replace('El Agente SE lee la contabilidad, los documentos y los riesgos de cada proyecto, y te los explica en lenguaje simple, a cualquier hora.','Consulta documentos, movimientos y riesgos en un mismo lugar. El Agente inkuby te ayuda a interpretar la información del proyecto en lenguaje claro.').replace('Calcula escenarios con tu monto y el reparto de ganancias.','Explica las bases de comisión y las condiciones de reparto.').replace('color="#d4ff1e"','color="#CCF36B"')+'</section>')
CTAS.pop('index.html',None)
page('index.html','inkuby — Proyectos con smart wallet','Antes de invertir, conoce el proyecto. Proyectos con smart wallet, contabilidad abierta y comisiones con base, tasa y tope definidos.',
     HOME, sub=False)
page('presentar-proyecto.html','Presentar proyecto — inkuby','Presenta tu plan de crecimiento: evaluación, informe de validación, tokenización y difusión a 300.000 inversionistas. Pago único de US$15.000 en cripto con NOWPayments.',
     open(SP+'inkuby/presentar_body.html').read(), sub=False)
page('filantropia.html','Filantropía — inkuby','Educación y empleo digno: inkuby colabora con Ser Especial en Brasil.',
     open(SP+'inkuby/filantropia_body.html').read(), sub=False)
page('proyectos.html','Proyectos — INKUBY','Catálogo de proyectos tokenizados con soft cap, hard cap y contabilidad on-chain.',
     rd('proyectos_body.html')+open(SP+'inkuby/slider.html').read())
page('proyecto.html','Proyecto — INKUBY','Ficha del proyecto: ronda, soft cap, hard cap, uso de fondos, hitos, contrato ERC-6960 y contabilidad.',
     '<section class="pd"><div class="wrap" id="pd"></div></section>\n')
page('trading.html','SE Quant — INKUBY','Trading algorítmico cripto opcional desde tu propia wallet multisig, con terminal transparente de ganancias y pérdidas.',
     trading)
page('red.html','Vox Populi · Comunidad — INKUBY','Programa de referidos de INKUBY: cobra cada mes por los clientes de tu comunidad, hasta 5 niveles, pagado en USDC on-chain.',
     links(red))
page('vox-populi.html','Vox Populi · Campañas — INKUBY','Marketing de comunidad en blockchain: los proyectos pagan por darse a conocer y la comunidad cobra por cada acción verificada.',
     vox)
page('tecnologia.html','Tecnología — INKUBY','Cómo funcionan la blockchain y los smart contracts de INKUBY: arquitectura, ERC-6960, ciclo de una ronda y repositorio.',
     rd('tecnologia_body.html'))
page('negocio.html','Cómo ganamos dinero — INKUBY','Todas las comisiones de INKUBY: depósito, retiro, administración, desembolso, remesas, rampas fiat, banca y tarjetas.',
     rd('negocio_body.html'))
page('economia-apps.html','Economía de las apps — INKUBY','Flujo económico de las apps de bienestar a US$29,99 al mes y runway de la reserva de comisiones de la comunidad.',
     rd('apps_body.html'))
page('credito.html','Crédito y lending — INKUBY','Presta en dos pools: tarjeta INKUBY (15 % anual) y empresas de remesas (1,3 % mensual).',
     rd('credito_body.html'))
page('safe.html','Multisig Safe — INKUBY','Cómo funcionan las wallets multisig Safe de INKUBY en Avalanche: 2 de 3 firmas, permisos limitados para el bot y qué pasa si algo sale mal.',
     rd('safe_body.html'))
page('remesas.html','Remesas — INKUBY','Envía dinero desde 1,2 %: una comisión clara y la cotización del mercado, sin recargo.',
     rd('remesas_body.html'))
page('lanza-tu-proyecto.html','Lanza tu proyecto — INKUBY','US$15.000: revisión experta de negocio, runway y finanzas y, si se aprueba, programa de lanzamiento incluido con 4 campañas a 100.000 personas.',
     rd('lanza_body.html'))
page('tesoreria.html','Tesorería — INKUBY','La tesorería de INKUBY en OKX, en vivo: solo BTC/USD y AVAX/USD, con cada posición y resultado a la vista.',
     rd('tesoreria_body.html'))
page('registro.html','Empieza en 2 minutos — INKUBY','Cuéntanos qué te interesa y cómo quieres que te contactemos. Sin compromiso.',
     rd('onboarding_body.html'))
print('ok')
