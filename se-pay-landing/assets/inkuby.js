/* inkuby · scripts de las páginas nuevas (navegación, catálogo, ficha de proyecto y calculadora) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var usd = function (n) { return (n < 0 ? '−' : '') + 'US$' + Math.round(Math.abs(n)).toLocaleString('de-DE'); };
  var compact = function (n) { return n >= 1e6 ? 'US$' + String(+(n / 1e6).toFixed(2)).replace('.', ',') + 'M' : n >= 1e3 ? 'US$' + Math.round(n / 1e3) + 'k' : 'US$' + n; };
  var pc = function (n, d) { return n.toFixed(d == null ? 1 : d).replace('.', ',') + ' %'; };
  var riskTxt = function (r) { return r === 'high' ? 'Alto' : 'Medio-alto'; };
  var rates = function (p) { var m = (p.target.match(/[\d,.]+/g) || ['16']).map(function (x) { return parseFloat(x.replace(',', '.')) / 100; }); return [m[0], m[m.length - 1]]; };
  var arrow = '<svg class="ico"><use href="#i-arrow-ur"/></svg>';
  var P = window.PROJECTS || [];

  /* Navegación, idiomas y formularios */
  var mb = $('#menu'), np = $('#navpill');
  if (mb && np) {
    var setM = function (o) { np.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
    mb.addEventListener('click', function () { setM(!np.classList.contains('open')); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') setM(false); });
  }
  $$('.lang').forEach(function (l) {
    var b = $('.lang-btn', l);
    b.addEventListener('click', function (e) { e.stopPropagation(); var o = !l.classList.contains('open'); l.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function (e) { if (!l.contains(e.target)) { l.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
  });
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  $$('.js-lead').forEach(function (f) {
    var m = $('.msg', f), btn = $('button[type=submit]', f);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = { form: 'incubadora', kind: f.dataset.kind, email: f.email.value.trim(), project: f.project ? f.project.value.trim() : '', website: f.website.value, page: location.pathname + location.search };
      m.className = 'msg';
      if (!re.test(d.email)) { m.textContent = 'Escribe un correo válido.'; m.classList.add('err'); f.email.focus(); return; }
      if (f.project && f.project.required && !d.project) { m.textContent = 'Cuéntanos brevemente tu proyecto.'; m.classList.add('err'); f.project.focus(); return; }
      btn.disabled = true; m.textContent = 'Enviando…';
      fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw 0; }); })
        .then(function () { f.reset(); m.textContent = 'Listo. Te escribiremos a tu correo.'; m.classList.add('ok'); })
        .catch(function () { m.textContent = 'No pudimos enviar el formulario. Inténtalo de nuevo en un momento.'; m.classList.add('err'); })
        .then(function () { btn.disabled = false; });
    });
  });

  /* Tarjeta de proyecto */
  function card(p) {
    var pct = Math.min(100, p.raised / p.hardcap * 100), soft = p.softcap / p.hardcap * 100;
    return '<a class="pcard" href="proyecto.html?p=' + p.slug + '">' +
      '<div class="ph" style="background-image:url(assets/img/' + p.slug + '.jpg)" role="img" aria-label="' + p.name + '"></div><div class="tx">' +
      '<h3>' + p.name + '</h3><div class="loc">' + p.sector + ' · ' + p.country + '</div><p class="sum">' + p.summary + '</p>' +
      '<div class="tags"><span class="st">' + p.status + '</span><span class="rk ' + p.risk + '">Riesgo ' + riskTxt(p.risk).toLowerCase() + '</span></div>' +
      '<div class="trio"><div><small>Desde</small><b>US$' + p.ticket + '</b></div><div><small>Plazo</small><b>' + p.term + ' meses</b></div><div><small>Tasa E.A.</small><b>' + p.target + '</b></div></div>' +
      '<div class="rz"><div class="t"><span>RECAUDADO</span><b>' + compact(p.raised) + '</b></div><div class="bar"><i style="width:' + pct + '%"></i><s style="left:' + soft + '%" title="Soft cap"></s></div>' +
      '<div class="t"><span>Soft cap ' + compact(p.softcap) + ' · Hard cap ' + compact(p.hardcap) + '</span><span>' + pc(pct) + '</span></div></div>' +
      '<span class="go">Ver ficha y simular mi inversión' + arrow + '</span></div></a>';
  }

  /* Catálogo */
  var grid = $('#pgrid');
  if (grid && P.length) {
    var st = 'Todos', sector = '', q = '';
    var tabs = $('#ptabs'), sel = $('#psector'), cnt = { Todos: P.length };
    P.forEach(function (p) { cnt[p.status] = (cnt[p.status] || 0) + 1; });
    tabs.innerHTML = [['Todos', 'Todos'], ['Abierto', 'Abiertos'], ['Próximamente', 'Próximamente'], ['Financiado', 'Financiados']].map(function (t, i) {
      return '<button type="button" data-s="' + t[0] + '" class="' + (i ? '' : 'on') + '" aria-pressed="' + !i + '">' + t[1] + ' · ' + (cnt[t[0]] || 0) + '</button>';
    }).join('');
    var secs = P.map(function (p) { return p.sector; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    sel.innerHTML = '<option value="">Todos los sectores</option>' + secs.map(function (s) { return '<option>' + s + '</option>'; }).join('');
    var draw = function () {
      var l = P.filter(function (p) { return (st === 'Todos' || p.status === st) && (!sector || p.sector === sector) && (!q || (p.name + ' ' + p.sector + ' ' + p.country + ' ' + p.summary).toLowerCase().indexOf(q) > -1); });
      grid.innerHTML = l.length ? l.map(card).join('') : '<p class="empty">Ningún proyecto coincide con tu búsqueda.</p>';
    };
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st = b.dataset.s; $$('button', tabs).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); draw(); });
    sel.addEventListener('change', function () { sector = sel.value; draw(); });
    $('#pq').addEventListener('input', function (e) { q = e.target.value.trim().toLowerCase(); draw(); });
    $$('[data-count]').forEach(function (n) { n.textContent = P.length; });
    draw();
  }

  /* Portada de la plataforma: proyectos destacados y agente de ejemplo */
  var pf = $('#pfeat');
  if (pf && P.length) {
    pf.innerHTML = ['hub-bajio', 'atacama-ii', 'credito-vecino'].map(function (s) { return P.filter(function (x) { return x.slug === s; })[0]; }).filter(Boolean).map(card).join('');
    $$('[data-count]').forEach(function (n) { n.textContent = P.length; });
  }
  var chat = $('#chat');
  if (chat) {
    var log = $('.log', chat), A = [
      [/cobra|fee|cuesta|precio/i, 'El fee administrativo es de US$9,99 al mes y puede descontarse de las comisiones pendientes. Las comisiones por aporte, liberación de fondos y utilidades se detallan en las condiciones de cada proyecto.'],
      [/riesgo|perder|segur/i, 'Puedes perder parte o todo el capital aportado, la liquidez es limitada durante el plazo y conviene diversificar. Cada ficha de proyecto lista sus riesgos principales.'],
      [/retir|salir|antes|liquidez/i, 'Tu capital queda comprometido durante el plazo del proyecto. Salir antes depende de que exista un mecanismo de venta y un comprador.'],
      [/comisi|calcul|utilidad|reparto/i, 'Hay tres bases de comisión: el aporte confirmado, el capital liberado contra un hito y el resultado neto elegible. En la ficha de cada proyecto puedes simularlas con la calculadora.']
    ];
    var say = function (q) {
      if (!q) return;
      var r = A.filter(function (x) { return x[0].test(q); })[0];
      var m = document.createElement('p'); m.className = 'me'; m.textContent = q; log.appendChild(m);
      var b = document.createElement('p'); b.textContent = r ? r[1] : 'Esta es una demostración con respuestas de ejemplo. Prueba con una de las preguntas sugeridas o revisa la ficha del proyecto.'; log.appendChild(b);
      log.scrollTop = log.scrollHeight;
    };
    $('.qs', chat).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) say(b.textContent); });
    $('form', chat).addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', chat); say(i.value.trim()); i.value = ''; });
  }

  /* Ficha de proyecto */
  var root = $('#pd');
  if (!root || !P.length) return;
  var p = P.filter(function (x) { return x.slug === new URLSearchParams(location.search).get('p'); })[0] || P[0];
  document.title = p.name + ' — inkuby';
  var R = rates(p), pct = Math.min(100, p.raised / p.hardcap * 100), soft = p.softcap / p.hardcap * 100, years = p.term / 12;
  var dl = new Date(p.deadline + 'T12:00'), live = new Date(dl); live.setMonth(live.getMonth() + p.golive);
  var fd = function (d) { return d.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }); };
  var capMsg = p.status === 'Próximamente' ? 'La ronda aún no abre. El mínimo (soft cap) es ' + usd(p.softcap) + ' y el máximo (hard cap) ' + usd(p.hardcap) + '.'
    : p.raised >= p.hardcap ? 'La ronda alcanzó su meta máxima (hard cap) de ' + usd(p.hardcap) + '.'
    : p.raised >= p.softcap ? 'Faltan ' + usd(p.hardcap - p.raised) + ' para la meta máxima. El mínimo de ' + usd(p.softcap) + ' se superó en ' + usd(p.raised - p.softcap) + '.'
    : 'Faltan ' + usd(p.softcap - p.raised) + ' para el mínimo (soft cap) de ' + usd(p.softcap) + '. Sin ese mínimo la ronda no cierra.';

  /* Factores que cambian el resultado, por categoría */
  var F = {
    energia: ['la planta', [['Generación y disponibilidad', 'Menos radiación, fallas o restricciones de conexión reducen la energía entregada. A igual precio, vender un 10 % menos de MWh reduce un 10 % los ingresos.', 'MWh vendidos · disponibilidad', 1], ['Precio y cobro de la energía', 'La tarifa del contrato, sus ajustes y la capacidad de pago del comprador determinan cuánto efectivo ingresa y cuándo.', 'Precio por MWh · facturas pendientes', 1]]],
    inmueble: ['el activo', [['Ocupación y renta', 'Cada mes sin inquilino o sin venta es un mes sin ingresos. La renta firmada y su ajuste por inflación fijan el flujo.', 'Ocupación · renta por m²', 1], ['Costo y plazo de obra', 'Los sobrecostos de construcción y los atrasos en licencias consumen caja antes del primer ingreso.', 'Avance de obra · desvío del presupuesto', 1]]],
    agro: ['el proyecto', [['Volumen y clima', 'Una cosecha menor por clima o plagas reduce las unidades vendidas en la misma proporción.', 'Toneladas · rendimiento por hectárea', 1], ['Precio de venta', 'El precio internacional y los contratos con compradores definen el ingreso por unidad.', 'Precio por unidad · contratos firmados', 1]]],
    tech: ['el producto', [['Usuarios que pagan', 'Los ingresos dependen de cuántos clientes pagan cada mes y de cuánto cuesta conseguirlos.', 'Clientes activos · costo de adquisición', 1], ['Cancelaciones', 'Si más clientes cancelan de lo previsto, el ingreso recurrente cae aunque entren nuevos.', 'Cancelación mensual · ingreso por cliente', 1]]],
    credito: ['la cartera', [['Mora e impagos', 'Cada punto adicional de cartera vencida reduce directamente lo disponible para distribuir.', 'Cartera vencida · recuperación', 1], ['Costo del dinero', 'El margen entre la tasa cobrada y el costo de fondeo define la utilidad de cada crédito.', 'Tasa cobrada · costo de fondeo', 0]]],
    flota: ['la flota', [['Utilización', 'Los vehículos parados no generan ingresos. La demanda de las plataformas fija cuántas horas trabajan.', 'Horas en uso · vehículos activos', 1], ['Mantenimiento y reposición', 'Baterías, repuestos y siniestros consumen caja y acortan la vida útil del activo.', 'Costo por vehículo · siniestros', 0]]]
  };
  var fk = /Energ/.test(p.sector) ? 'energia' : /Log|Inmob/.test(p.sector) ? 'inmueble' : /Agro|ambiente/.test(p.sector) ? 'agro' : /Banca/.test(p.sector) ? 'credito' : /Movil/.test(p.sector) ? 'flota' : 'tech';
  var fac = F[fk][1].concat([
    ['Gastos y calendario', 'Reparaciones, sobrecostos o atrasos en la puesta en marcha consumen caja y pueden retrasar distribuciones, incluso si hay ventas.' + (p.golive ? ' Cada mes extra de espera es un mes sin rendimiento.' : ''), 'Costo operativo · desvío del presupuesto', 1],
    ['Monto y plazo de tu aporte', 'La tasa se compone cada año: un aporte mayor o más tiempo en operación aumentan el interés acumulado, y salir antes lo reduce.', 'Aporte · meses en operación', 0],
    ['Comisiones y reparto', 'El fee de depósito, la administración, el success fee y el fee de retiro reducen lo que recibes. Actívalos en la calculadora para ver el neto.', 'Comisiones · caja distribuible', 0]
  ]);

  /* Tiempo de espera por categoría */
  var by = {};
  P.forEach(function (x) { (by[x.sector] = by[x.sector] || []).push(x.golive); });
  var cats = Object.keys(by).map(function (k) { var a = by[k]; return [k, a.reduce(function (s, v) { return s + v; }, 0) / a.length]; }).sort(function (a, b) { return a[1] - b[1]; });
  var mx = Math.max.apply(null, cats.map(function (c) { return c[1]; })) || 1;
  var mes = function (n) { n = Math.round(n); return n ? n + (n === 1 ? ' mes' : ' meses') : 'Ya opera'; };

  root.innerHTML =
    '<section class="pd-top"><div class="wrap"><div>' +
      '<nav class="crumbs" aria-label="Ruta"><a href="proyectos.html">Proyectos</a><i>/</i>' + p.sector + '<i>/</i>' + p.country + '<i>/</i>Ficha ilustrativa</nav>' +
      '<h1>' + p.name + '</h1><p class="lead">' + p.about + '</p>' +
      '<div class="pd-cta"><a href="#calc" class="btn btn-pet">Calcular mi inversión <svg class="ico"><use href="#i-arrow-d"/></svg></a><a href="registro.html?p=' + p.slug + '" class="btn btn-line">' + (p.status === 'Abierto' ? 'Quiero participar' : 'Avisarme de la ronda') + '</a></div>' +
    '</div><div class="pd-ph" style="background-image:url(assets/img/' + p.slug + '.jpg)" role="img" aria-label="' + p.name + '"></div></div></section>' +

    '<section class="pd-kpi"><div class="wrap">' +
      '<div class="prog"><small>Ronda ilustrativa · ' + p.status + ' · Sin conexión en tiempo real</small><span class="pc">' + pc(pct) + '</span><b>' + usd(p.raised) + ' recaudados de ' + usd(p.hardcap) + '</b>' +
        '<div class="bar" role="img" aria-label="Recaudado ' + pc(pct) + ' del hard cap. Soft cap en ' + pc(soft, 0) + '"><i style="width:' + pct + '%"></i><s style="left:' + soft + '%"></s></div>' +
        '<div class="scale"><span>US$0</span><span>Soft cap ' + compact(p.softcap) + '</span><span>Hard cap ' + compact(p.hardcap) + '</span></div><p>' + capMsg + '</p></div>' +
      '<div class="cond"><div><small>Aporte mínimo</small><b>US$' + p.ticket + '</b></div><div><small>Plazo</small><b>' + p.term + ' meses</b></div>' +
        '<div><small>Tasa E.A. estimada</small><b>' + p.target + '</b></div><div><small>Nivel de riesgo</small><b>' + riskTxt(p.risk) + '</b></div>' +
        '<div><small>Participantes</small><b>' + p.investors.toLocaleString('de-DE') + '</b></div><div><small>En marcha</small><b>' + (p.golive ? mes(p.golive) + ' tras el cierre' : 'Ya opera') + '</b></div></div>' +
    '</div></section>' +

    '<section class="sec mint" id="calc"><div class="wrap"><h2 class="h2">Calcula tu inversión</h2>' +
      '<p class="sub">Mueve el monto y el escenario para ver los intereses estimados al final de los ' + p.term + ' meses. La tasa es efectiva anual (E.A.): los intereses se componen cada año.</p>' +
      '<div class="calc"><div class="calc-in">' +
        '<label for="c-amt">Tu inversión</label><div class="amt"><span>US$</span><input id="c-amt" type="number" inputmode="numeric" min="' + p.ticket + '" max="1000000" step="50"></div>' +
        '<input id="c-rng" type="range" min="' + p.ticket + '" max="50000" step="50" aria-label="Monto de la inversión"><div class="rng"><span>US$' + p.ticket + '</span><span>US$50.000</span></div>' +
        '<div class="chips" id="c-chips">' + [500, 1000, 5000, 10000, 25000].filter(function (v) { return v >= p.ticket; }).map(function (v) { return '<button type="button" data-v="' + v + '">' + compact(v) + '</button>'; }).join('') + '</div>' +
        '<span class="lb" id="c-sl">Escenario de tasa E.A.</span><div class="seg" id="c-seg" role="group" aria-labelledby="c-sl">' +
          '<button type="button" data-r="0">Mínimo ' + pc(R[0] * 100, 0) + '</button><button type="button" data-r="1" class="on">Medio ' + pc((R[0] + R[1]) * 50, 1) + '</button><button type="button" data-r="2">Máximo ' + pc(R[1] * 100, 0) + '</button></div>' +
        '<label class="sw"><span>Descontar comisiones de inkuby</span><input id="c-fee" type="checkbox" checked><i></i></label>' +
      '</div><div class="calc-out" aria-live="polite">' +
        '<div class="res"><div><small>Inversión</small><b id="o-inv"></b><em id="o-inv2"></em></div><div><small>Intereses estimados</small><b id="o-int"></b><em id="o-int2"></em></div><div class="hl"><small>Total estimado al final</small><b id="o-tot"></b><em id="o-tot2"></em></div></div>' +
        '<div class="chart" id="c-chart" role="img" aria-label="Valor estimado de la inversión por año"></div><div class="xs" id="c-xs"></div>' +
        '<div class="lg"><span>Capital</span><span class="l2">Intereses acumulados</span>' + (p.golive ? '<span class="l3">Espera sin rendimiento</span>' : '') + '</div>' +
        '<div class="brk" id="c-brk"></div>' +
        '<div class="calc-cta"><a id="c-go" href="registro.html?p=' + p.slug + '" class="btn btn-lime"></a><p>Sin compromiso de aportar. Antes de decidir, solicita los documentos del proyecto.</p></div>' +
      '</div></div>' +
      '<div class="tscroll"><table class="scn"><thead><tr><th scope="col">Escenario</th><th scope="col">Tasa E.A.</th><th scope="col">Ganancia o pérdida</th><th scope="col">Total recibido</th><th scope="col">ROI a ' + p.term + ' meses</th></tr></thead><tbody id="c-scn"></tbody></table></div>' +
      '<p class="fine" style="margin-top:16px">Total = aporte × (1 + tasa E.A.)^años en operación. ' + (p.golive ? 'De los ' + p.term + ' meses, ' + mes(p.golive) + ' son de espera hasta que el proyecto esté en marcha y no generan rendimiento. ' : '') + 'Comisiones: 1,5 % al depositar, 2 % anual de administración, 20 % de la ganancia que supere el 8 % anual y 1,5 % al retirar. Es una estimación, no una promesa: puedes recibir menos de lo aportado o perderlo todo. ¹ Se recupera solo el aporte. ² Se pierde todo el capital.</p>' +
    '</div></section>' +

    '<section class="sec white"><div class="wrap"><h2 class="h2">Contrato y trazabilidad</h2><div class="duo">' +
      '<div class="box"><small>Contrato inteligente</small><b>Dirección sin publicar</b><p>Se publica al desplegar la ronda. Red y explorador pendientes de confirmación.</p><div class="kvs">' +
        '<div><span>Red</span><b>Avalanche C-Chain</b></div><div><span>Estándar</span><b>ERC-6960 · Dual Layer Token</b></div><div><span>mainId · subId</span><b class="mono">' + p.mainId + ' · ' + p.subId + ' (Serie A)</b></div><div><span>Precio por token</span><b>US$1</b></div><div><span>Wallet del proyecto</span><b>Multisig 2 de 3</b></div></div></div>' +
      '<div class="box"><small>Reglas de la ronda en el contrato</small><b>Soft cap y hard cap</b><p>El contrato solo libera capital si se alcanza el mínimo y deja de recibir aportes al llegar al máximo.</p><div class="kvs">' +
        '<div><span>Mínimo · soft cap</span><b>' + usd(p.softcap) + '</b></div><div><span>Máximo · hard cap</span><b>' + usd(p.hardcap) + '</b></div><div><span>Cierre de la ronda</span><b>' + dl.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></div><div><span>Si no llega al soft cap</span><b>Devolución del 100 %</b></div><div><span>Actualización del recaudo</span><b>Sin lectura en vivo</b></div></div></div>' +
    '</div></div></section>' +

    '<section class="sec pet"><div class="wrap"><h2 class="h2">Tiempo de espera hasta estar en marcha</h2>' +
      '<p class="sub">' + (p.golive ? 'Este proyecto necesita ' + mes(p.golive) + ' desde el cierre de la ronda para empezar a operar. Durante la espera no hay distribuciones.' : 'Este proyecto ya opera: no hay tiempo de espera después del cierre de la ronda.') + ' El plazo depende de la categoría.</p>' +
      '<div class="tl"><div class="pt done"><span></span><small>Hoy</small><b>Ronda ' + (p.status === 'Financiado' ? 'cerrada' : p.status === 'Próximamente' ? 'por abrir' : 'abierta') + '</b></div><div class="ln"></div>' +
        '<div class="pt' + (p.status === 'Financiado' ? ' done' : '') + '"><span></span><small>' + fd(dl) + '</small><b>Cierre de la ronda</b></div><div class="ln wait"><em>' + (p.golive ? mes(p.golive) + ' de espera' : 'Sin espera') + '</em></div>' +
        '<div class="pt' + (p.golive ? '' : ' done') + '"><span></span><small>' + (p.golive ? fd(live) : 'Ya opera') + '</small><b>En marcha</b></div></div>' +
      '<div class="cats" aria-label="Espera promedio por categoría">' + cats.map(function (c) { return '<div class="r' + (c[0] === p.sector ? ' me' : '') + '"><span>' + c[0] + '</span><div class="bar"><i style="width:' + Math.max(2, c[1] / mx * 100) + '%"></i></div><b>' + mes(c[1]) + '</b></div>'; }).join('') + '</div>' +
      '<p class="fine" style="margin-top:18px">Espera estimada según los proyectos ilustrativos del catálogo. Si el proyecto se retrasa más de 90 días sobre la fecha comprometida, el contrato lo marca como retrasado.</p>' +
    '</div></section>' +

    '<section class="sec white"><div class="wrap"><h2 class="h2">Uso de los fondos e hitos de desembolso</h2><p class="sub">El capital sale por tramos, contra hitos verificados. Calendario ilustrativo.</p>' +
      '<div class="duo"><div class="use">' + p.use.map(function (u) { return '<div class="r"><span>' + u[0] + '</span><b>' + u[1] + ' %</b><div class="bar"><i style="width:' + u[1] + '%"></i></div></div>'; }).join('') + '</div>' +
      '<div class="box"><div class="kvs" style="margin:0;border:0">' + p.milestones.map(function (m) { return '<div><span>' + m[0] + ' · ' + m[1] + '</span><b>' + (m[2] ? 'Cumplido' : 'Pendiente') + '</b></div>'; }).join('') + '</div></div></div>' +
    '</div></section>' +

    '<section class="sec mint"><div class="wrap"><h2 class="h2">Qué hace que tu inversión cambie</h2><p class="sub">El resultado depende de cómo le vaya a ' + F[fk][0] + ' y de las condiciones de tu aporte. Estos son los factores que más pesan.</p>' +
      '<div class="fac">' + fac.map(function (f) { return '<div class="r"><h3>' + f[0] + '</h3><p>' + f[1] + '</p><div><small>' + f[2] + '</small><br><span class="imp' + (f[3] ? ' hi' : '') + '">Impacto ' + (f[3] ? 'alto' : 'medio') + '</span></div></div>'; }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec pet"><div class="wrap"><h2 class="h2">Factores de riesgo</h2>' +
      '<div class="rmeter"><div class="sc" role="img" aria-label="Nivel de riesgo: ' + riskTxt(p.risk) + '"><i class="on"></i><i class="on"></i><i class="on"></i><i class="' + (p.risk === 'high' ? 'on' : '') + '"></i><i></i></div><b>Riesgo ' + riskTxt(p.risk).toLowerCase() + '</b></div>' +
      '<ul class="rlist">' + p.risks.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' +
      '<h2 class="h2" style="margin-top:48px">¿Qué pasa si el proyecto fracasa?</h2><div class="fail">' +
        '<div><h3>Si la ronda no cierra</h3><p>Si no se alcanza el soft cap de ' + usd(p.softcap) + ', el contrato devuelve los aportes. Alcanzar el mínimo no confirma por sí solo el cierre: revisa los documentos de la ronda.</p></div>' +
        '<div><h3>Si se detiene la operación</h3><p>Pueden suspenderse las distribuciones. Parte del aporte puede haberse gastado en equipos u obras; el dinero ya desembolsado puede perderse.</p></div>' +
        '<div><h3>Si se liquida el proyecto</h3><p>La recuperación depende del valor realizable de los activos, los costos de liquidación y la prioridad de cada acreedor o participante. Puede ser cero.</p></div></div>' +
      '<p class="fine" style="margin-top:18px">La salida anticipada requiere un mecanismo de venta y un comprador. El plazo de ' + p.term + ' meses no garantiza liquidez ni devolución del aporte.</p>' +
    '</div></section>' +

    '<section class="sec mint"><div class="wrap"><h2 class="h2">Qué revisar antes de participar</h2><p class="sub">Solicita los documentos del proyecto y revisa el destino del aporte, las comisiones, el orden de pagos, las garantías y los derechos de salida.</p>' +
      '<ul class="docs">' + p.docs.map(function (d) { return '<li><svg class="ico"><use href="#i-doc"/></svg>' + d + '</li>'; }).join('') + '</ul>' +
      '<div class="ctaend" style="margin-top:32px"><p class="fine" style="max-width:640px">Ficha ilustrativa. La información no constituye asesoramiento financiero, legal ni fiscal.</p><div class="pd-cta" style="margin:0"><a href="registro.html?p=' + p.slug + '" class="btn btn-pet">' + (p.status === 'Abierto' ? 'Quiero participar' : 'Avisarme de la ronda') + ' <svg class="ico"><use href="#i-arrow-r"/></svg></a><a href="proyectos.html" class="btn btn-line">Ver otros proyectos</a></div></div>' +
    '</div></section>';

  /* Calculadora */
  var amt = $('#c-amt'), rng = $('#c-rng'), fee = $('#c-fee'), seg = $('#c-seg'), ri = 1;
  var FEES = { dep: .015, adm: .02, hurdle: .08, succ: .20, wd: .015 };
  var rateOf = function (i) { return i === 0 ? R[0] : i === 2 ? R[1] : (R[0] + R[1]) / 2; };
  function sim(A, ea, months, withFees) {
    var prod = Math.max(0, months - p.golive) / 12, base = withFees ? A * (1 - FEES.dep) : A;
    var gross = base * Math.pow(1 + ea, prod), o = { dep: A - base, adm: 0, succ: 0, wd: 0, gross: gross };
    if (withFees) {
      o.adm = base * FEES.adm * (months / 12);
      o.succ = Math.max(0, gross - base * Math.pow(1 + FEES.hurdle, prod)) * FEES.succ;
      o.wd = Math.max(0, gross - o.adm - o.succ) * FEES.wd;
    }
    o.total = Math.max(0, gross - o.adm - o.succ - o.wd); o.gain = o.total - A;
    return o;
  }
  function draw() {
    var A = Math.min(1e6, Math.max(p.ticket, +amt.value || p.ticket)), wf = fee.checked, ea = rateOf(ri), o = sim(A, ea, p.term, wf);
    rng.value = Math.min(A, +rng.max); rng.style.setProperty('--p', (rng.value - rng.min) / (rng.max - rng.min) * 100 + '%');
    $('#o-inv').textContent = usd(A); $('#o-inv2').textContent = p.term + ' meses · ' + pc(ea * 100, 1) + ' E.A.';
    $('#o-int').textContent = (o.gain >= 0 ? '+' : '') + usd(o.gain); $('#o-int').className = o.gain < 0 ? 'neg' : '';
    $('#o-int2').textContent = wf ? 'después de comisiones' : 'antes de comisiones';
    $('#o-tot').textContent = usd(o.total); $('#o-tot2').textContent = 'ROI ' + pc(o.gain / A * 100) + ' · ' + pc((Math.pow(Math.max(o.total, .01) / A, 1 / years) - 1) * 100) + ' anual neto';
    $('#c-go').innerHTML = (p.status === 'Abierto' ? 'Quiero participar con ' + usd(A) : 'Avisarme cuando abra la ronda') + ' <svg class="ico"><use href="#i-arrow-r"/></svg>';
    var n = Math.ceil(years), cols = [], top = 0, i;
    for (i = 1; i <= n; i++) { var m = Math.min(12 * i, p.term), s = sim(A, ea, m, wf), cap = Math.min(A, s.total); cols.push([cap, s.total - cap, m <= p.golive, m]); top = Math.max(top, s.total, A); }
    $('#c-chart').innerHTML = cols.map(function (c) { return '<div class="col"><span>' + (c[0] + c[1] < 1e5 ? usd(c[0] + c[1]) : compact(Math.round(c[0] + c[1]))) + '</span><u style="height:' + (c[1] / top * 150) + 'px"></u><i class="' + (c[2] ? 'wait' : '') + '" style="height:' + (c[0] / top * 150) + 'px"></i></div>'; }).join('');
    $('#c-xs').innerHTML = cols.map(function (c, k) { return '<span>' + (c[3] % 12 ? 'Mes ' + c[3] : 'Año ' + (k + 1)) + '</span>'; }).join('');
    $('#c-brk').innerHTML = '<div><span>Tu inversión</span><b>' + usd(A) + '</b></div>' +
      '<div><span>Intereses brutos · ' + pc(ea * 100, 1) + ' E.A. durante ' + mes(Math.max(0, p.term - p.golive)) + ' en operación</span><b>+' + usd(o.gross - (A - o.dep)) + '</b></div>' +
      (wf ? '<div><span>Fee de depósito (1,5 %)</span><b>' + usd(-o.dep) + '</b></div><div><span>Administración (2 % anual)</span><b>' + usd(-o.adm) + '</b></div><div><span>Success fee (20 % sobre el 8 % anual)</span><b>' + usd(-o.succ) + '</b></div><div><span>Fee de retiro (1,5 %)</span><b>' + usd(-o.wd) + '</b></div>' : '') +
      '<div class="tot"><span>Total estimado al final</span><b>' + usd(o.total) + '</b></div>';
    var row = function (n2, r, t, bad) { var g = t - A; return '<tr class="' + (bad ? 'bad' : '') + '"><td>' + n2 + '</td><td>' + r + '</td><td>' + (g > 0 ? '+' : '') + usd(g) + '</td><td>' + usd(t) + '</td><td>' + pc(g / A * 100, 0) + '</td></tr>'; };
    $('#c-scn').innerHTML = row('Mínimo del rango', pc(R[0] * 100, 0), sim(A, R[0], p.term, wf).total) + row('Máximo del rango', pc(R[1] * 100, 0), sim(A, R[1], p.term, wf).total) + row('Sin utilidad¹', '0 %', A) + row('Pérdida total²', 'No aplica', 0, 1);
  }
  amt.value = rng.value = Math.max(p.ticket, 1000);
  amt.addEventListener('input', draw);
  amt.addEventListener('blur', function () { amt.value = Math.min(1e6, Math.max(p.ticket, +amt.value || p.ticket)); draw(); });
  rng.addEventListener('input', function () { amt.value = rng.value; draw(); });
  fee.addEventListener('change', draw);
  $('#c-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { amt.value = b.dataset.v; draw(); } });
  seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; ri = +b.dataset.r; $$('button', seg).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); draw(); });
  draw();
  if (location.hash === '#calc') $('#calc').scrollIntoView();
})();
