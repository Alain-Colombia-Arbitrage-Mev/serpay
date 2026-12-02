/* Animaciones de entrada, contadores y barra fija de acción. Sin dependencias. */
(function () {
  var d = document, w = window;
  var calm = w.matchMedia && w.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };

  /* 1. Entrada escalonada */
  if (!calm && 'IntersectionObserver' in w) {
    d.documentElement.classList.add('fx');
    var SEL = 'h1,h2,h3,p,li,img,figure,form,table,article,.btn,.pcard,.box,.fig,.calc,.round,.cond,.tl,.cats,.fac>*,.fail>*,.four>*,.flow3>.c,.svc>a,.how>*,.risk3>*,.fee>*,.chat,.lbook,.cards,.faq details,.eyebrow,.chip,.crumbs,.pd-ph,.pd-cta,.hero-cta,.refs,.tabs,.filters';
    var all = $$(SEL, $('main') || d.body).filter(function (e) { return !e.closest('.stick,.calc-out,.chat,[hidden]') || e.matches('.chat'); });
    var set = new Set(all);
    var els = all.filter(function (e) { for (var p = e.parentElement; p; p = p.parentElement) if (set.has(p)) return false; return true; });
    els.forEach(function (e) { e.classList.add('rv'); });
    var io = new IntersectionObserver(function (en) {
      var k = 0;
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var e = x.target; io.unobserve(e);
        e.style.setProperty('--d', Math.min(k++, 6) * 80 + 'ms');
        e.classList.add('in');
        setTimeout(function () { e.classList.remove('rv', 'in'); e.style.removeProperty('--d'); }, 1500);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    els.forEach(function (e) { io.observe(e); });

    /* Barras de avance que crecen al verse */
    var bio = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { bio.unobserve(x.target); x.target.classList.add('in'); } }); }, { threshold: .2 });
    $$('.bar i').forEach(function (b) { b.classList.add('grow'); bio.observe(b); });

    /* Cifras que cuentan hasta su valor */
    var cio = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return; cio.unobserve(x.target);
        var n = x.target, txt = n.textContent, m = txt.match(/\d[\d.,]*/); if (!m) return;
        var raw = m[0], dec = /[.,]\d{1,2}$/.test(raw) && !/[.,]\d{3}$/.test(raw) ? raw.match(/[.,](\d+)$/) : null;
        var sep = (raw.match(/[.,](?=\d{3})/) || [''])[0], ds = dec ? raw.charAt(raw.length - dec[1].length - 1) : '';
        var val = parseFloat(raw.replace(dec ? new RegExp('\\' + (sep || '§'), 'g') : /[.,]/g, '').replace(ds || '§', '.'));
        if (!isFinite(val)) return;
        var t0 = performance.now(), fmt = function (v) {
          var s = v.toFixed(dec ? dec[1].length : 0).split('.');
          if (sep) s[0] = s[0].replace(/\B(?=(\d{3})+$)/g, sep);
          return txt.replace(raw, s[0] + (dec ? ds + s[1] : ''));
        };
        (function step(t) { var k = Math.min(1, (t - t0) / 1200), e = 1 - Math.pow(1 - k, 3); n.textContent = k < 1 ? fmt(val * e) : txt; if (k < 1) requestAnimationFrame(step); })(t0);
      });
    }, { threshold: .6 });
    $$('.fig .amt b,.price b,.ledger b,[data-up]').forEach(function (n) { if (!n.children.length) cio.observe(n); });
  }

  /* 2. Barra fija de acción: aparece al pasar la portada y se oculta junto al destino */
  var A = '<svg class="ico"><use href="#i-arrow-r"/></svg>', cta = null;
  if ($('#presenta')) cta = [['#presenta', 'Presentar mi proyecto'], $('#inversionistas') ? ['#inversionistas', 'Invertir'] : null, '#presenta,#inversionistas form'];
  else if ($('#calc')) cta = [['#calc', 'Simular mi inversión'], [(($('.pd-cta .btn-line') || {}).getAttribute ? $('.pd-cta .btn-line').getAttribute('href') : 'registro.html'), 'Participar'], '#calc,.ctaend'];
  else if ($('#pgrid')) cta = [['registro.html?goal=proyectos', 'Recibir nuevas rondas'], null, '.news,.ctaend'];
  else if ($('.pl-hero')) cta = [['proyectos.html', 'Explorar proyectos'], ['registro.html', 'Empezar'], '.endcta'];
  if (cta) {
    var bar = d.createElement('div'); bar.className = 'stick'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Acción principal');
    bar.innerHTML = '<a class="btn btn-lime" href="' + cta[0][0] + '">' + cta[0][1] + ' ' + A + '</a>' + (cta[1] ? '<a class="btn btn-glass" href="' + cta[1][0] + '">' + cta[1][1] + '</a>' : '');
    d.body.appendChild(bar);
    var hide = $$(cta[2] + ',footer,.ftr'), near = false, upd = function () {
      var h = w.innerHeight; near = hide.some(function (e) { var r = e.getBoundingClientRect(); return r.top < h - 80 && r.bottom > 80; });
      var on = w.scrollY > h * .8 && !near; bar.classList.toggle('on', on);
      $$('a', bar).forEach(function (a) { a.tabIndex = on ? 0 : -1; });
    };
    w.addEventListener('scroll', upd, { passive: true }); w.addEventListener('resize', upd); upd();
  }
})();
